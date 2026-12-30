require("dotenv").config()
const userModel = require("../models/user.model.js")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body
        const userExits = await userModel.findOne({email})
        if(userExits){
            return res.status(409).json({
                message:"Email is already registered!",
                // userExits
            })
        } 
        if(!password || password.length < 8 ){
            return res.status(400).json({
                status:false,
                message:"Password must be 8 char or more then"
            })
        }
        const hashPassword = await bcrypt.hash(password, 12)
        const result = await userModel.create({
            name, email, password: hashPassword
        })
        res.status(201).json({
            status: true,
            message: "user is created successfully",
            result
        })

    } catch (error) {
        res.status(404).json({
            status: false,
            message: "cant register this users"
        })
    }
}

async function login(req,res) {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(404).json({
                status: false,
                message: "cant find the user maybe your not register yet!"
            })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(404).json({
                status: false,
                message: "password is incorrect!"
            })
        }
        const token = jwt.sign({
            name: user.name,
            email: user.email,
            _id:user._id
        },
            process.env.JWT_SCRETE,
            {
                expiresIn: "5m"
            }

        )
        res.cookie("token", token)
        // console.log(res.body)
        res.status(200).json({
            status: true,
            message: "login successfully!"
        })
    } catch (error) {
        res.status(404).json({
            status: false,
            message: "cant login at this momment or make sure you giving a true values !"
        })
    }
}


module.exports = { registerUser , login  }