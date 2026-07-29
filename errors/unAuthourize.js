const { StatusCodes } = require('http-status-codes');
const CustomAPIError = require('./custom-api');

class UnauthourizeError extends CustomAPIError {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.FORBIDDEN;
  }
}

module.exports = UnauthourizeError;
