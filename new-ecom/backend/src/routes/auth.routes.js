const express = require('express')
const router = express.Router()

const { createAdmin, loginAdmin } = require('../controllers/createAdmin.controllers.js')

const { userSignUp, userSingIn } = require('../controllers/users.controller.js')

// USER AUTH ROUTES
router.post('/signup', userSignUp)
router.post('/login', userSingIn)

// ADMIN AUTH ROUTES
router.post('/admin/login', loginAdmin)

module.exports = router