const status = require('http-status')
const service = require('../../services/v1/authentication.service.js')
const catchAsync = require('../../utils/catch-async')

exports.register = catchAsync(async (req, res) => {
    res.status(status.CREATED).json(await service.register(req))
})
exports.login = catchAsync(async (req, res) => {
    res.status(status.CREATED).json(await service.login(req))
})
exports.refresh = catchAsync(async (req, res) => {
    res.status(status.CREATED).json(await service.refresh(req))
})