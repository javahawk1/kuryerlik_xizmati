const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Courier = sequelize.define("Courier", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    first_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    branch_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    phone_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            len: [9, 15] 
        }
    },
    email: {
        type: DataTypes.STRING,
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
    vehicle_type: {
        type: DataTypes.ENUM("bicycle", "scooter", "motorbike", "car"),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM("active", "inactive", "on_delivery"),
        allowNull: false,
        defaultValue: "inactive"
    },
    rating: {
        type: DataTypes.DECIMAL(3, 2), 
        defaultValue: 0.00
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING, 
        allowNull: true
    }
}, {
    timestamps: true,
    underscored: true,
});

module.exports = Courier;
