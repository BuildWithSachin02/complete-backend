require('dotenv').config()
const ecomDB = require('./src/config/db.js')
const app = require('./src/app.js')

ecomDB()
app.listen(process.env.PORT,()=>{
    console.log('server is running on this port: ',process.env.PORT)
})