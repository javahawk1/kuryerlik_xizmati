const { DataTypes } = require("sequelize")
const sequelize = require("../config/db")

const Admin = sequelize.define("Admin",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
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
        role: {
            type: DataTypes.ENUM("admin", "super_admin", "manager", "support", "creator"),
            allowNull: false,
            defaultValue: "admin"
        },
        status: {
            type: DataTypes.ENUM("active", "inactive", "blocked"),
            allowNull: false,
            defaultValue: "active"
        },
    }, {
    timestamps: true,
    underscored: true
})


module.exports = Admin