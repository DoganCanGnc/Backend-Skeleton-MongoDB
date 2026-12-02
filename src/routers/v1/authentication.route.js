const express = require('express')
const router = express.Router()
const controller = require('../../controllers/v1/authentication.controller.js')
const validation = require('../../validations/v1/authentication.validation.js')
const validator = require('../../middlewares/validator.js')

router.post('/register', validator(validation.register), controller.register);
router.post('/login', validator(validation.login), controller.login);
router.post('/refresh',validator(validation.refresh), controller.refresh)

module.exports = router;