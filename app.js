const express = require('express')
const app = express()
const cors = require('cors')
const status = require('http-status')
const fileUpload = require('express-fileupload')
const {errorHandler, errorConverter} = require('./src/middlewares/error.js')
const {ApiError} = require('./src/utils/api-error.js')
const {__error} = require('./src/middlewares/logger.js')
const i18nConfig = require('./src/middlewares/i18nConfig.middleware.js')

global.__activeUser = null;
global.__clientInfo = null;

app.use(cors())
app.use(express.json({ extended: false }))
app.use(fileUpload())
app.use(express.urlencoded({
    extended: false,
    parameterLimit: 1
}))

app.use(i18nConfig)

app.use('/api', require('./src/routers/api.js'))

app.all('*', (req, res, next) => {
    __error('app-all','Wrong Url')
    throw new ApiError('Wrong Url',status.NOT_FOUND)
})

app.use(errorConverter)
app.use(errorHandler)

module.exports = app

