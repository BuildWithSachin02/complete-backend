const express = require('express')

const authRoutes = require('./routes/auth.routes.js')
const productRoutes = require('./routes/product.routes.js')

const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.send('ecommerce app')
})

// AUTH ROUTES
app.use('/api/auth', authRoutes)

// PRODUCT ROUTES
app.use('/api/store', productRoutes)

module.exports = app