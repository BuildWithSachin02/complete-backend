const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,

        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email address"
        ]
    },

    password: {
        type: String,
        required: true,
        minlength: 8
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    isActive: {
        type: Boolean,
        default: true
    },

    refreshToken: {
        type: String,
        default: null,
        select: false
    },

    passwordChangedAt: {
        type: Date,
        default: null
    },

    lastLoginAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});
const userModel = mongoose.model("users", userSchema)
module.exports = userModel