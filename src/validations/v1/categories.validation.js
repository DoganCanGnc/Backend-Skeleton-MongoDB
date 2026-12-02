const Joi = require('joi')

exports.create = Joi.object({
    params: Joi.object({}).optional(),
    query: Joi.object({}).optional(),
    body: Joi.object({
        name: Joi.string().required(),
        is_active: Joi.bool().required(),
        parent: Joi.string().required().allow(null)
    }).optional()
}).required()

exports.get = Joi.object({
    params: Joi.object({
        id: Joi.string().required()
    }).required(),
    query: Joi.object({}).optional(),
    body: Joi.object({}).optional()
}).required()

exports.gets = Joi.object({
    params: Joi.object({}).optional(),
    query: Joi.object({
        page: Joi.number().required(),
        limit:Joi.number().required(),
        paginate:Joi.number().required(),
    }).required(),
    body: Joi.object({}).optional()
}).required()

exports.aggGets = Joi.object({
    params: Joi.object({}).optional(),
    query: Joi.object({
        page: Joi.number().required(), 
        limit: Joi.number().required(),
        paginate: Joi.number().required(),
    }).required(),
    body: Joi.object({}).optional()
}).required()

exports.update = Joi.object({
    params: Joi.object({
        id: Joi.string().required()
    }).required(),
    query: Joi.object({}).optional(),
    body: Joi.object({
        name: Joi.string().required(),
        is_active: Joi.bool().required(),
        parent: Joi.string().required().allow(null)
    }).required()
}).required()

exports.delete = Joi.object({
    params: Joi.object({
        id: Joi.string().required()
    }).required(),
    query: Joi.object({}).optional(),
    body: Joi.object({}).optional()
}).required()

