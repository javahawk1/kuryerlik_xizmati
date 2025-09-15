const { DataTypes } = require("sequelize")
const sequelize = require("../config/db")

const Branch = sequelize.define("Branch",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false
        },
        location: {
            type: DataTypes.STRING,
            allowNull: false
        },
        phone_number: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM("active", "inactive", "pending", "closed", "suspended"),
            allowNull: false,
            defaultValue: "pending"
        }
    }, {
    timestamps: true,
    underscored: true
})

module.exports = Branch
