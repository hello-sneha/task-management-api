const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Register
const register = async(req, res) => {
    try{
        const { name, email, password } = req.body

        if(!name || !email || !password) {
            return res.status(400).json({ message: 'All fields required!' })
        }

        // check if user already exists
        const existingUser = await User.findOne({ email })
        if(existingUser) {
            return res.status(400).json({ message: 'User already exists!' })
        }

        // hash password
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)

        // create user
        const user = new User({
            name, email, password: hashPassword
        })
        
        await user.save()

        res.status(201).json({ message: 'User registered successfully!'})
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// login
const login = async (req, res) => {
    try {
        const { email, password} = req.body

        if(!email || !password) {
            return res.status(400).json({ message: 'All fields required'})
        }

        // check if user exists
        const user = await User.findOne({ email })
        if(!user) {
            return res.status(400).json({ message: 'Invalid credentials!'})
        }
        // check password
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials'})
        }

        // generate JWT token
        const token = jwt.sign(
            { id: user._id, email:user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.status(200).json({ token })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// get profile
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req. user.id).select('-password')
        res.status(200).json(user)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { register, login, getProfile }