const User = require('../models/User');
const { StatusCodes } = require('http-status-codes');
const CustomError = require('../errors');
const { createJwt, isTokenValid, attachCookiesToResponse, createTokenUser } = require('../utils/index');

const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        throw new CustomError.BadRequestError('please provide name, email and password');
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new CustomError.BadRequestError('email is already in use');
    }
    const isFirstAccount = await User.countDocuments({}) === 0;
    const role = isFirstAccount ? 'admin' : 'user';

    const user = await User.create({ name, email, password, role });
    const tokenUser = createTokenUser(user);
    attachCookiesToResponse({ res, user: tokenUser });
     res.status(StatusCodes.CREATED).json({ success: true, data: { user: tokenUser } });

}

const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(StatusCodes.BAD_REQUEST).json({ success: false, msg: 'please provide email and password' });
    }

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ success: false, msg: 'invalid credentials' });
    }
  
    const isPasswordCorrect = await user.compareCandidatesPassword(password);
    if (!isPasswordCorrect) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ success: false, msg: 'invalid credentials' });
    }

    const tokenUser = createTokenUser(user);
    attachCookiesToResponse({ res, user: tokenUser })
    res.status(StatusCodes.OK).json({ success: true, data: { user: tokenUser } });

}

const logout = async (req, res) => {
    res.cookie('token', '', {
        httpOnly: true,
        expires: new Date(Date.now()),
    })
     res.status(StatusCodes.OK).json({ success: true, msg: 'user logged out!'});
}

module.exports = {
    register,
    login,
    logout
};