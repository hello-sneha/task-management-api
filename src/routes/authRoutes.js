const express = require('express')
const router = express.Router()
const { register, login, getProfile } = require('../controllers/authController')
const authMiddleware = require('../middleware/authMiddleware')

// public routes
router.post('/register', register)
router.post('/login', login)

// producted route
router.get('/profile', authMiddleware, getProfile)

module.exports = router