const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Service = sequelize.define("Service", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    name: {
        type: DataTypes.ENUM("standard", "express", "night_delivery"),
        allowNull: false
    },

    description: {
        type: DataTypes.STRING(255),
        allowNull: true
    },

    base_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    price_per_km: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    estimated_time: {
        type: DataTypes.STRING(50), 
        allowNull: true
    },

    status: {
        type: DataTypes.ENUM("active", "inactive"),
        allowNull: false,
        defaultValue: "active"
    }
}, {
    timestamps: true,
    underscored: true
});

module.exports = Service;
