const  express = require('express');
const router = express.Router();
const {authenticateUser, authourizePermission} = require('../middleware/authentication'); 
const {createProducts, getAllProducts, uploadImage,getSingleProduct, updateProducts, deleteProducts} = require('../controller/productController')

router
.route('/').get(getAllProducts)
.post(authenticateUser, authourizePermission('admin'),createProducts)
router
.post('/uploadImage', authenticateUser, authourizePermission('admin'), uploadImage)
router
.route('/:id')
.get(getSingleProduct)
.patch(authenticateUser, authourizePermission('admin'),updateProducts)
.delete(authenticateUser, authourizePermission('admin'),deleteProducts)


module.exports = router