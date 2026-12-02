const express = require('express')
const router = express.Router()
const controller = require('../../controllers/v1/brands.controller.js')
const validation = require('../../validations/v1/brands.validation.js')
const validator = require('../../middlewares/validator.js')

router
    .route('/')
    .post(validator(validation.create), controller.create)
    .get(validator(validation.gets), controller.gets)

router
    .route('/agg-gets')
    .get(validator(validation.aggGets), controller.aggGets)

router
    .route('/:id')
    .get(validator(validation.get), controller.get)
    .put(validator(validation.update), controller.update)
    .delete(validator(validation.delete), controller.delete)

module.exports = router