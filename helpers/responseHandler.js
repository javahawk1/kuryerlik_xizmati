const handleError = (res, statusCode, message, error = null) => {
    return res.status(statusCode).json({
        message,
        ...(error ? { error } : {})
    });
};

const handleSuccess = (res, statusCode, message, data = null) => {
    return res.status(statusCode).json({
        message,
        ...(data ? { data } : {})
    });
};

module.exports = { handleError, handleSuccess };
