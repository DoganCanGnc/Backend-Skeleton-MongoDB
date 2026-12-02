const express = require('express')
const router = express.Router()
const controller = require('../../controllers/v1/categories.controller.js')
const validation = require('../../validations/v1/categories.validation.js')
const validator = require('../../middlewares/validator.js')
const authenticate = require('../../middlewares/authentication.js')

router
    .route('/')
    .post(authenticate('ADMIN'),validator(validation.create), controller.create)
    .get(authenticate('USER'),validator(validation.gets), controller.gets)

router
    .route('/agg-gets')
    .get(authenticate('USER'),validator(validation.aggGets), controller.aggGets)

router
    .route('/:id')
    .get(authenticate('USER'),validator(validation.get), controller.get)
    .put(authenticate('SUPER_ADMIN'),validator(validation.update), controller.update)
    .delete(authenticate('SUPER_ADMIN'),validator(validation.delete), controller.delete)

module.exports = router