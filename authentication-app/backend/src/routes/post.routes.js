require("dotenv").config()
const express = require("express")
const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model.js")

const routerPosts = express.Router()

routerPosts.post("/create", async (req, res) => {
    try {
        const token = req.cookies.token

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized! Please login again."
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SCRETE)

        console.log("Decoded user ID:", decoded.id)

        const user = await userModel.findById(decoded._id)

        if (!user) {
            return res.status(404).json({
                message: "User not found!"
            })
        }

        console.log("Logged in user:", user)

        return res.status(200).json({
            message: "Authenticated user found!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })

    } catch (err) {
        console.error("CREATE ERROR:", err.message)

        return res.status(500).json({
            message: "Unable to process request"
        })
    }
})

module.exports = routerPosts