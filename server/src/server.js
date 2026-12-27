
require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 5000

const healthRoutes = require('./routes/healthRoutes')
const errorHandler = require('./middleware/errorMiddleware')

// Middleware
app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173',
}))

// API Routes
app.use('/api/health', healthRoutes)

// Test API
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to CodeGuardian AI Backend!',
  })
})

// Global Error Handler
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
