const bcrypt = require("bcrypt");
const config = require("config");
const jwt = require("jsonwebtoken");

const { User } = require("../models");
const { handleError, handleSuccess } = require("../helpers/responseHandler");
const { loginValidationSchema } = require("../validation/user.auth.joi");

const login = async (req, res) => {
  try {
    const { error, value } = loginValidationSchema.validate(req.body);

    if (error) {
      return handleError(res, 400, error.details.map(d => d.message).join(", "));
    }

    const { email, password } = value;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return handleError(res, 400, "User not found");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return handleError(res, 400, "Password incorrect");
    }

    const accessToken = jwt.sign(
      { id: user.id, email: user.email, status: user.status },
      config.get("access_key"),
      { expiresIn: config.get("access_time") }
    );

    const refreshToken = jwt.sign(
      { id: user.id, email: user.email, status: user.status },
      config.get("refresh_key"),
      { expiresIn: config.get("refresh_time") }
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000 
    });

    return handleSuccess(res, 200, "Login successful", { accessToken });
  } catch (err) {
    return handleError(res, 500, "There was an error logging in", err.message);
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("refreshToken");
    return handleSuccess(res, 200, "Logout successful");
  } catch (err) {
    return handleError(res, 500, "Logout error", err.message);
  }
};

const refresh = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return handleError(res, 401, "No refresh token provided");

    jwt.verify(token, config.get("refresh_key"), (err, decoded) => {
      if (err) return handleError(res, 403, "Invalid refresh token");

      const accessToken = jwt.sign(
        { id: decoded.id, email: decoded.email, status: decoded.status },
        config.get("access_key"),
        { expiresIn: config.get("access_time") }
      );

      return handleSuccess(res, 200, "Token refreshed", { accessToken });
    });
  } catch (err) {
    return handleError(res, 500, "Refresh token error", err.message);
  }
};

module.exports = { login, logout, refresh };
