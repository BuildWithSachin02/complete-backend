require("dotenv").config()
const express = require("express")
const app = require("./src/app.js")
const dbConnection = require("./src/config/auth.db.js")

dbConnection()

app.listen(process.env.PORT,()=>{
    console.log("Server is listing on this port", process.env.PORT)
})