const Joi = require('joi')

exports.uploadFile = Joi.object({
  params: Joi.object({}).optional(),
  query: Joi.object({}).optional(),
  body: Joi.object({}).optional(),
  files: Joi.object({
    file: Joi.object({
      name: Joi.string().required(),
      data: Joi.required(),
      size: Joi.number().required(),
      encoding: Joi.string().required(),
      tempFilePath: Joi.string().allow('').required(),
      truncated: Joi.bool().required(),
      mimetype: Joi.string().required(),
      md5: Joi.string().required(),
      mv: Joi.required()
    }).required()
  }).required()
}).required()

exports.getFile = async () => {
  return Joi.object({
    params: Joi.object({
      id: Joi.string().required()
    }).required(),
    query: Joi.object({}).optional(),
    body: Joi.object({}).optional(),
    files: Joi.object({}).optional()
  }).required()
}
