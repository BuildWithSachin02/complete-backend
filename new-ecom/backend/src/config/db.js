require('dotenv').config()
const mongoose = require('mongoose')

async function ecomDB() {
    try {
        await mongoose.connect(process.env.DATABASE_URL)
        console.log('MongoDB is connected successfully ✔️')
    } catch (err) {
        console.log('MongoDB is not connected! ❌')
    }
}
module.exports = ecomDB