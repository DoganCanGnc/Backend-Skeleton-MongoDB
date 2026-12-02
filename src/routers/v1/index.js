const express = require('express')
const router = express.Router()

router.use('/uploads', require('./uploads.route.js'))
router.use('/categories', require('./categories.route.js'))
router.use('/brands', require('./brands.route.js'))
router.use('/auth', require('./authentication.route.js'))

module.exports = router