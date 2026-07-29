const  express = require('express');
const router = express.Router()
const {authenticateUser, authourizePermission} = require('../middleware/authentication'); 
const {createReviews, getAllReviews, getSingleReview, updateReview, deleteReview} = require('../controller/reviewController')


router.route('/').get(getAllReviews).post(authenticateUser,createReviews);
router.route('/:id').get(authenticateUser,getSingleReview).patch(authenticateUser,updateReview).delete(authenticateUser,deleteReview)

module.exports = router;