const config = require('../../config.json')
const httpStatus = require('http-status')
const { ApiError } = require('../utils/api-error')
const { __error } = require('./logger')

exports.errorHandler = (err, req, res, next) => {
    let { statusCode, message, errorConst, isOperational, stack } = err
    if (config.env === "Prod" && !isOperational) {
        statusCode = httpStatus.INTERNAL_SERVER_ERROR
        message = httpStatus[httpStatus.INTERNAL_SERVER_ERROR]
    }
    res.locals.errorMessage = message
    const response = { message, status_code: statusCode, error_const: errorConst, stack }
    __error('error-errorHandler',err.message,err)
    return res.status(statusCode).json(['Dev', 'Test'].includes(config.env) ? response : { message })
}

exports.errorConverter = (err, req, res, next) => {
    let error = err
    if (!(error instanceof ApiError)) {
        const statusCode = error.statusCode ?? httpStatus.INTERNAL_SERVER_ERROR
        const message = error.message ?? httpStatus[statusCode]
        error = new ApiError(message, statusCode, null, false, err.stack)
    }
    next(error)
}
