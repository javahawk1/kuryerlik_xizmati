const express = require("express")
const cors = require("cors")
const config = require("config")
const sequelize = require("./config/db")
const cookieParser = require("cookie-parser");

const app = express()

app.use(express.json())
app.use(cors())
app.use(cookieParser());

const mainRouter = require("./routes")
const errorHandling = require("./middlewares/error/error.handling")

app.use("/api", mainRouter)

app.use(errorHandling)

const PORT = config.get("port") || 3001

async function start() {
    try {
        sequelize.sync({ alter: true })
        app.listen(PORT, () => {
            console.log(`server started at port: ${PORT}`)
        })
    } catch (err) {
        console.log(err)
    }
}

start()