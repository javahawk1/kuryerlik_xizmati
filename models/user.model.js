const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    first_name: {
        type: DataTypes.STRING(50),
        allowNull: false
    },

    last_name: {
        type: DataTypes.STRING(50),
        allowNull: false
    },

    phone_number: {
        type: DataTypes.STRING(15),
        allowNull: false,
        unique: true
    },

    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },

    password: {
        type: DataTypes.STRING,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM("active", "inactive", "blocked"),
        allowNull: false,
        defaultValue: "inactive"
    },

    address: {
        type: DataTypes.STRING(255),
        allowNull: true
    },

    location: {
        type: DataTypes.STRING,
        allowNull: true,
        comment: "Format: 'lat,lng' (e.g. '41.311081,69.240562')"
    },
}, {
    timestamps: true, 
    underscored: true
});

module.exports = User;
