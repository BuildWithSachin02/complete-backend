const express = require('express')
const authRoutes = require('./routes/auth.routes.js')
const productRoutes = require('./routes/product.routes.js')

const app = express()
app.use(express.json())


app.get('/', (req, res) => {
    res.send('ecommerce app')
})
// app.use('/api/auth', authRoutes)//FOR SINGUP-IN
// app.use('/api/adminpanel', adminRoutes)//FOR ADMIN-LOGIN OR SINGUP
// app.use('/api/products', productRoutes)//FOR PRODUCTS-CRUD OPERATIONS

app.use('/api/auth',authRoutes)
app.use('/api/store', productRoutes)

module.exports = app