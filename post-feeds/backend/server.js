require('dotenv').config()
const dbConnection = require("./src/config/dbConnection.js")
const app = require("./src/app.js")
const PORT = process.env.PORT || 4321
// console.log(PORT)
dbConnection()
app.listen(PORT,()=>{
    console.log("Server is running on this port number :", PORT + " ✅")
})