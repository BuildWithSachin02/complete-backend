
require('dotenv').config()
const userModel = require('../model/user.model.js')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

//user auth signup
async function userSignUp(req, res) {
    try {
        const { email, name, password, address, phone } = req.body

        const hashPassword = await bcrypt.hash(password, 15)

        const result = await userModel.create({
            name,
            email,
            password: hashPassword,
            address,
            phone
        })

        res.status(201).json({
            status: true,
            message: 'user is signup successfully!',
            result
        })

    } catch (err) {
        res.status(401).json({
            status: false,
            message: 'cant signup check the connection!',
            err: err.message
        })
    }
}

//singIN - check the user is exits or not and give a token to use the our features

async function userSingIn(req, res) {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(401).json({
                status: false,
                message: 'user or email not found!'
            })
        }
        const isMatched = await bcrypt.compare(password, user.password)
        if (!isMatched) {
            return res.status(401).json({
                status: false,
                message: 'password is not matched!'
            })
        }
        const token = jwt.sign(
            {
                name: user.name,
                email: user.email,
                role: user.role
            },
            process.env.SCRETE_CODE,
            {
                expiresIn: '10m'
            }
        )
        res.status(200).json({
            status: true,
            message: 'singIn is successfully',
            token
        })
    } catch (err) {
        res.status(401).json({
            status: false,
            message: "cant fetch successfully!",
            err: err.message
        })
    }
}

module.exports = { userSignUp, userSingIn }

