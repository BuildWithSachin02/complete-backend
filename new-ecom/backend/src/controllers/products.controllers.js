const productModel = require('../model/products.model.js')
const imgKit = require('../config/imagekit.js')

//PRODUCT - ADD - REQUEST
async function addProduct(req, res) {
    try {
        //step.1- check the img
        if (!req.file) {
            return res.status(500).json({
                status: false,
                message: 'Please upload the product image!'
            })
        }
        //step.2- upload the img to imgkit
        const imgResult = await imgKit(req.file.buffer, req.file.originalname)
        //step.3- get url
        const imageUrl = imgResult.url

        // Step 4: Product data
        const {
            name,
            price,
            details,
            brand,
            stock,
            category,
            discount
        } = req.body;

        // Step 5: Save product in MongoDB
        const result = await productModel.create({
            name,
            price,
            details,
            brand,
            image: imageUrl,
            stock,
            category,
            discount
        });
        res.status(201).json({
            status: true,
            message: 'Product is created successfully!',
            result
        })
    } catch (err) {
        res.status(500).json({
            status: false,
            message: 'cant create the products',
            err: err.message
        })
    }
}

//PRODUCT - GET - REQUEST
async function getProduct(req, res) {
    try {
        // const data = req.body
        const result = await productModel.find()
        res.status(200).json({
            status: true,
            message: 'Product fetched successfully!',
            result
        })
    } catch (err) {
        res.status(500).json({
            status: false,
            message: 'cant fetched the Products',
            err: err.message
        })
    }
}

//PRODUCT - DELETE - REQUEST
async function deleteProduct(req, res) {
    try {
        const id = req.params.id
        const result = await productModel.findByIdAndDelete(id)
        res.status(200).json({
            status: true,
            message: 'product is deleted successfully',
            result
        })
    } catch (err) {
        res.status(500).json({
            status: false,
            message: 'cant delete this product',
            err: err.message
        })
    }
}

//PRODUCT - UPDATE - REQUEST
async function updateProduct(req, res) {
    try {
        //pehle URL se id mangao
        const id = req.params.id
        //aur uss id se us product ka data
        const updateProduct = req.body
        const result = await productModel.findByIdAndUpdate(id, updateProduct, {
            new: true,
            runValidators: true
        })
        //agr product nhi mila toh pehle error dedo 
        if (!result) {
            return res.status(500).json({
                status: false,
                message: 'Product not found!',

            })
        }
        res.status(200).json({
            status: true,
            message: 'Product is updated successfully',
            result
        })
    } catch (err) {
        return res.status(500).json({
            status: false,
            message: 'Failed to update product!',
            error: err.message
        });
    }
}

module.exports = { getProduct, addProduct, deleteProduct, updateProduct }