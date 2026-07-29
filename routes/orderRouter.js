const express = require('express');
const router = express.Router();
const {authenticateUser, authourizePermission} = require('../middleware/authentication');
const {
    getAllOrders,
    getSingleOrder,
    createOrder,
    updateOrder,
     getCurrentUserOrders
} = require('../controller/orderController');

router.route('/').post(authenticateUser,createOrder).get(authenticateUser,authourizePermission('admin'),getAllOrders);
router.route('/:id').get(authenticateUser,getSingleOrder).patch(authenticateUser,updateOrder).delete(authenticateUser,getCurrentUserOrders);

module.exports = router;