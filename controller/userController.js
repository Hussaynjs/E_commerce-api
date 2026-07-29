const User = require('../models/User');
const { StatusCodes } = require('http-status-codes');
const CustomError = require('../errors');
const createTokenUser = require('../utils/createTokenUser');
const { attachCookiesToResponse } = require('../utils');
const checkPermissions = require('../utils/checkPermissions');

const getAllUsers = async (req, res) => {
    const users = await User.find({ role: 'user' }).select('-password');
    res.status(StatusCodes.OK).json({ success: true, count: users.length, data: { users } });
}

const getSingleUser = async (req, res) => {
    const user = await User.findOne({ _id: req.params.id }).select('-password');
    if (!user) {
        throw new CustomError.NotFoundError(`no user with id: ${req.params.id}`)
    }
     checkPermissions(req.user, user._id)
     
    res.status(StatusCodes.OK).json({ success: true,  user  });
}

const showCurrentUser = async (req, res) => {
    res.status(StatusCodes.OK).json({ user: req.user })
}

const updateUser = async (req, res) => {
    const { email, name } = req.body;
    if (!email || !name) {
        throw new CustomError.BadRequestError('please provide all values')
    }
    const user = await User.findOne({ _id: req.user.userId });

    //    return res.send(user)
    const tokenUser = createTokenUser(user);
    attachCookiesToResponse({ res, user: tokenUser })
    user.email = email;
    user.name = name;
    await user.save()
    res.status(StatusCodes.OK).json({ success: true, data: { user } });

}

const updateUserPassword = async (req, res) => {
    const { oldPassword, newPassword, confirmPassword } = req.body
    if (!oldPassword || !newPassword || !confirmPassword) {
        throw new CustomError.BadRequestError('please provide all values')
    }
    if (newPassword !== confirmPassword) {
        throw new CustomError.BadRequestError('new password and confirm password does not match')
    }
    const user = await User.findOne({ _id: req.user.userId })
    const validPassword = await user.compareCandidatesPassword(oldPassword);
    if (!validPassword) {
        throw new CustomError.BadRequestError('your former password does not match with the old password')
    }
    user.password = newPassword;
    await user.save();
    res.status(StatusCodes.OK).json({ success: true, msg: 'password saved successfully' });

}

module.exports = {
    getAllUsers,
    getSingleUser,
    showCurrentUser,
    updateUser,
    updateUserPassword
}