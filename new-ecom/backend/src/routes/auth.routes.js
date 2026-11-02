const express = require('express')
const router = express.Router()
const { createAdmin, loginAdmin } = require('../controllers/createAdmin.controllers.js')
const { userSignUp, userSingIn } = require('../controllers/users.controller.js')
const { authMiddlerware, adminMiddleware } = require('../middleware/auth.middleware.js')

//USER-AUTH-REQUEST
router.post('/singup', userSignUp)
router.post('/login', userSingIn)

//ADMIN AUTH ROUTES
router.post('/admin/login', loginAdmin)

module.exports = router