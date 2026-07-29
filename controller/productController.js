const Product = require("../models/Product")
const { StatusCodes } = require('http-status-codes')
const CustomError = require('../errors')
const path = require('path');


const createProducts = async (req, res) => {
    req.body.user = req.user.userId;
    const product = await Product.create(req.body)
    res.status(StatusCodes.CREATED).json({ success: true, data: product })
}

const getAllProducts = async (req, res) => {
    const products = await Product.find({});
    res.status(StatusCodes.OK).json({ success: true, nbhits: products.length, data: products })
}

const getSingleProduct = async (req, res) => {
    const productID = req.params.id;
    const product = await Product.findOne({ _id: productID }).populate('reviews');
    if (!product) {
        throw new CustomError.NotFoundError(`no product with id: ${productID}`)
    }
    res.status(StatusCodes.OK).json({ success: true, data: product })
}

const updateProducts = async (req, res) => {
    const productID = req.params.id;
    req.body.user = req.user.userId
    const product = await Product.findOneAndUpdate({ _id: productID }, req.body, {
        new: true,
        runValidators: true
    });
    if (!product) {
        throw new CustomError.NotFoundError(`no product with id: ${productID}`)
    }
    res.status(StatusCodes.OK).json({ success: true, data: product })
}

const deleteProducts = async (req, res) => {
    const productID = req.params.id;
    const product = await Product.findOne({ _id: productID });
    if (!product) {
        throw new CustomError.NotFoundError(`no product with id: ${productID}`)
    }
    product.remove()
    res.status(StatusCodes.OK).json({ success: true })
}

const uploadImage = async (req, res) => {
    if (!req.files) {
        throw new CustomError.BadRequestError('please provide a file')
    }

    const productImage = req.files.image;
    if (!productImage.mimetype.startsWith('image')) {
        throw new CustomError.BadRequestError('please provide a file')
    }
     const imageSize = 1024 * 1024
     if (productImage.size > imageSize) {
         throw new CustomError.BadRequestError('please provide a file less that 1mb')
     }

    const imagePath = path.join(__dirname, '../public/images.', + `${productImage.name}`);
    await productImage.mv(imagePath);
    res.status(StatusCodes.CREATED).json({image: `/uploads/${productImage.name}`})
   

}

module.exports = { createProducts, uploadImage, getAllProducts, getSingleProduct, updateProducts, deleteProducts }