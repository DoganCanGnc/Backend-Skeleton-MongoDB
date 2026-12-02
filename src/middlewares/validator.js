const {ApiError} = require('../utils/api-error')
const httpStatus = require('http-status')

const validateObj = (schema, req) => {
    let validateObj = {};
    Object.keys(schema.describe().keys).map((key) => {
        validateObj[key] = req[key];
    });
    return validateObj;
}
module.exports = (schema) => async (req, res, next) => {
    if (typeof schema === 'function') {
        schema = await schema();
    }
    const { value, error } = await schema
        .validate(validateObj(schema, req), {
            errors: { label: 'key' },
            abortEarly: false
        });

    if (error) {
        const errorMessage = error.details.map((details) => details.message).join(', ');

        return next(new ApiError(errorMessage,httpStatus.BAD_REQUEST));
    }
    Object.assign(req, value);
    return next();
}