const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Order = require("./order.model")

const OrderItem = sequelize.define("OrderItem", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    order_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },

    item_name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },

    weight: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        comment: "Kg yoki boshqa o'lchov birligi"
    },

    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    note: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
}, {
    timestamps: true,
    underscored: true
});

module.exports = OrderItem;
