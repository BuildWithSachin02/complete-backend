const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: Number,
        required: true,
        unique: true
    },
    address: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: [true, 'maximum 8 charcter and like user@#123!']
    },
    role:{
        type:String,
        enum:['user', 'admin'],
        default:'user'
    }
}, { timestamps: true })

const userModel = mongoose.model('users', userSchema)
module.exports = userModel