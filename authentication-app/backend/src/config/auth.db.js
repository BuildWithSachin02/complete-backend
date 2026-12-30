require("dotenv").config()
const mongoose = require("mongoose")

console.log(process.env.DB_URL)
async function dbConnection() {
    try{
        await mongoose.connect(process.env.DB_URL)
        console.log("Database is connected successfully")
    }catch(error){
        console.log("database is not connected")
    }
}
module.exports = dbConnection