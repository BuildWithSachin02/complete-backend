
const express = require('express');
const router = express.Router();

const {
    getProduct,
    addProduct,
    deleteProduct,
    updateProduct
} = require('../controllers/products.controllers.js');

const {
    authMiddlerware,
    adminMiddleware
} = require('../middleware/auth.middleware.js');
const upload = require('../middleware/upload.middleware.js')

// GET - All Products (Public)
router.get('/products', getProduct);

// POST - Add Product (Admin Only)
router.post('/postproducts', authMiddlerware, adminMiddleware, upload.single('image'), addProduct);

// DELETE - Product (Admin Only)
router.delete('/:id', authMiddlerware, adminMiddleware, deleteProduct);

// PUT - Update Product (Admin Only)
router.put('/:id', authMiddlerware, adminMiddleware, upload.single('image'), updateProduct);

module.exports = router;
