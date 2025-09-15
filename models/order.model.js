const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Order = sequelize.define("Order", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    service_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    courier_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },

    pickup_address: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    pickup_location: {
        type: DataTypes.STRING,
        allowNull: true,
        comment: "Format: 'lat,lng' (e.g. '41.311081,69.240562')"
    },

    delivery_address: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    delivery_location: {
        type: DataTypes.STRING,
        allowNull: true,
        comment: "Format: 'lat,lng' (e.g. '41.311081,69.240562')"
    },

    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    paid_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0
    },

    remaining_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
    },

    status: {
        type: DataTypes.ENUM("pending", "in_progress", "delivered", "cancelled"),
        allowNull: false,
        defaultValue: "pending"
    },

    delivered_at: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    timestamps: true,    
    underscored: true   
});

module.exports = Order;
