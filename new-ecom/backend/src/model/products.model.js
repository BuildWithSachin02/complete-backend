
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please enter product name'],
            trim: true
        },

        price: {
            type: Number,
            required: [true, 'Please enter product price'],
            min: [0, 'Price cannot be negative']
        },

        details: {
            type: String,
            required: [true, 'Please add product details'],
            trim: true
        },

        brand: {
            type: String,
            required: [true, 'Please enter product brand'],
            trim: true
        },

        image: {
            type: String,
            required: [true, 'Please add product image URL']
        },

        stock: {
            type: Number,
            required: [true, 'Please enter stock quantity'],
            default: 0,
            min: [0, 'Stock cannot be negative'],
            validate: {
                validator: Number.isInteger,
                message: 'Stock must be a whole number'
            }
        },

        category: {
            type: String,
            required: [true, 'Please enter product category'],
            trim: true
        },

        discount: {
            type: Number,
            default: 0,
            min: [0, 'Discount cannot be less than 0'],
            max: [100, 'Discount cannot exceed 100']
        },

        rating: {
            type: Number,
            default: 0,
            min: [0, 'Rating cannot be less than 0'],
            max: [5, 'Rating cannot exceed 5']
        }
    },
    {
        timestamps: true
    }
);

const productModel = mongoose.model('products', productSchema);

module.exports = productModel;
