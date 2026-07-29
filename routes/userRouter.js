const express = require('express');
const router = express.Router();
const  {
    getAllUsers,
    getSingleUser,
    showCurrentUser,
    updateUser,
    updateUserPassword
} = require('../controller/userController');

const {authenticateUser, authourizePermission} = require('../middleware/authentication');

router.get('/', authenticateUser,authourizePermission('admin', 'owner') ,getAllUsers);
router.get('/showMe',authenticateUser ,showCurrentUser);
router.patch('/updateUser',authenticateUser ,updateUser);
router.patch('/updateUserPassword',authenticateUser ,updateUserPassword);
router.get('/:id',authenticateUser ,getSingleUser);


module.exports = router;