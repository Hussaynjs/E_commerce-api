const Product = require('../models/Product');
const Review = require('../models/Review');
const { StatusCodes } = require('http-status-codes');
const CustomError = require('../errors')
const checkPermissions = require('../utils/checkPermissions');

const createReviews = async (req, res) => {
    req.body.user = req.user.userId;
    const product = req.body.product;
    const isProductValid = await Product.findOne({ _id: product })
    if (!isProductValid) {
        throw new CustomError.NotFoundError(`no product with this ID`)
    }

    const reviewAlreadyMade = await Review.findOne({
        product,
        user: req.user.userId
    })

    if (reviewAlreadyMade) {
        throw new CustomError.BadRequestError('review already made')
    }

    const review = await Review.create(req.body)
    res.status(StatusCodes.CREATED).json({ success: true, data: { review } })
}

const getAllReviews = async (req, res) => {
    const reviews = await Review.find({}).populate({path: 'product', select: 'name company price'})
    res.status(StatusCodes.OK).json({ nbhits: reviews.length, data: reviews })
}

const getSingleReview = async (req, res) => {
    const review = await Review.findOne({ _id: req.params.id })
    if (!review) {
        throw CustomError.NotFoundError('no review with this id found')
    }
    res.status(StatusCodes.OK).json({ data: review })
}

const updateReview = async (req, res) => {
    const { rating, title, comment } = req.body;
    if (!rating || !title || !comment) {
        throw new CustomError.BadRequestError('please provide all values')
    }
    const review = await Review.findOne({ _id: req.params.id })
    if (!review) {
        throw new CustomError.NotFoundError('no id with review')
    }

    review.rating = rating;
    review.title = title;
    review.comment = comment;
    await review.save()
    res.status(StatusCodes.OK).json({ success: true, data: review })

}

const deleteReview = async (req, res) => {
    const review = await Review.findOneAndDelete({ _id: req.params.id })
    if (!review) {
        throw new CustomError.NotFoundError('no review with this id found')
    }
    checkPermissions(req.user.role, review.user)
    res.status(StatusCodes.OK).json({ success: true, msg: 'review deleted' })
}

module.exports = { createReviews, getAllReviews, getSingleReview, updateReview, deleteReview }