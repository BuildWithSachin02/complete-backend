const express = require("express")
const userAuthRoutes = require("../src/routes/auth.routes.js")
const cookieParser = require("cookie-parser")
const routerPosts = require("./routes/post.routes.js")

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",userAuthRoutes)
app.use("/app", routerPosts)

module.exports = app