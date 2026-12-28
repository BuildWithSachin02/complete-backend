const mongoose = require('mongoose')

async function dbConnection() {
    try{
        await mongoose.connect('mongodb://localhost:27017/insta-posts')
        console.log('Database is connected successfull ✅')
    }catch(error){
        console.log(error.message)
    }
}
module.exports = dbConnection