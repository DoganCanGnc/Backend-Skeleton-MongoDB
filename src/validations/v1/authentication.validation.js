const Joi = require('joi');

exports.register = Joi.object({
    query: Joi.object({}).optional(),
    params: Joi.object({}).optional(),
    body: Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
        role: Joi.string().required(),
    }).required()
}).required();

exports.login = Joi.object({
    query: Joi.object({}).optional(),
    params: Joi.object({}).optional(),
    body: Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
        device_id: Joi.string().required(),
    }).required()
}).required();

exports.refresh = Joi.object({
    params: Joi.object({}).optional(),
    query: Joi.object({}).optional(),
    body: Joi.object({
        refresh_token: Joi.string().required(),
        device_id: Joi.string().required()
    }).optional(),
}).required()
