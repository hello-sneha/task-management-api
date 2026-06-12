const express = require('express')
require('dotenv').config()

const taskRoutes = require('./routes/taskRoutes')
const authRoutes = require('./routes/authRoutes')
const logger = require('./middleware/logger')
const connectDB = require('./config/db')

const app = express()

// database connection
connectDB()

// middleware
app.use(express.json())
app.use(logger)

// routes
app.use('/tasks', taskRoutes)
app.use('/auth', authRoutes)

module.exports = app

