const CustomError = require('../errors');
const { StatusCodes } = require('http-status-codes');
const { isTokenValid } = require('../utils/index');

const authenticateUser =  (req, res, next) => {
    const token = req.signedCookies.token;
    if (!token) {
        throw new CustomError.UnauthenticatedError('Authentication failed')
    }
    try {
        const payload = isTokenValid({ token })
        req.user = { name: payload.name, userId: payload.userId, role: payload.role }
        next();

    } catch (error) {
        throw new CustomError.UnauthenticatedError('Authentication failed')
    }

}

const authourizePermission = (...roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)){
            console.log('not an admin')
            throw new CustomError.UnAuthourizeError('you are not authourize to access these routes');
        }
        next();
    }
}

// const authourizePermission =  (req, res, next) => {
//     if (req.user.role !== 'admin') {
//         throw new CustomError.UnAuthourizeError('you are not authourize to access these routes');
//     }
//     next();
// }

module.exports = { authenticateUser, authourizePermission };