require('dotenv').config()
const userModel = require('../model/user.model.js')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')


//createing a new admin controllers
async function createAdmin(req, res) {
    try {
        const { ADMIN_NAME, ADMIN_USERNAME, ADMIN_PASSWORD } = process.env
        if (!ADMIN_NAME || !ADMIN_USERNAME || !ADMIN_PASSWORD) {
            throw new Error('admin crendesial is missing in .env')
        }
        const exitsAdminEmail = await userModel.findOne({ username: ADMIN_USERNAME })
        if (exitsAdminEmail) {
            console.log('admin account is already created!')
            return;
        }
        const hashPassword = await bcrypt.hash(ADMIN_PASSWORD, 12)
        const result = await userModel.create({
            adminName: ADMIN_NAME,
            email: ADMIN_USERNAME,
            password: hashPassword,
            role: 'admin'
        })
        console.log('admin is created successfully!')
        return res.status(200).json({
            status: true,
            message: 'admin is created successfully',
            result
        })
    } catch (err) {
        res.status(401).json({
            status: false,
            message: 'admin is not created check the connection!',
            err: err.message
        })
    }
}


//login - admin
async function loginAdmin(req, res) {
    try {
        const { email, password } = req.body
        const exitsAdmin = await userModel.findOne({ email, role: 'admin' })
        if (!exitsAdmin) {
            return res.status(401).json({
                status: false,
                message: 'invalid admin crendensials!'
            })
        }
        const isMatched = await bcrypt.compare(password, exitsAdmin.password)
        if (!isMatched) {
            return res.status(401).json({
                status: false,
                message: 'Password is incorrect!',
            })
        }
        const token = await jwt.sign(
            {
                name: exitsAdmin.name,
                email: exitsAdmin.email,
                id:exitsAdmin.id,
                role:exitsAdmin.role
            },
            process.env.SCRETE_CODE,
            {
                expiresIn: '1m'
            }
        )
        res.status(200).josn({
            status: true,
            message: 'admin is login successfully',
            token
        })
    } catch (err) {
        res.status(401).json({
            status: false,
            message: ''
        })
    }
}
module.exports = { createAdmin, loginAdmin }