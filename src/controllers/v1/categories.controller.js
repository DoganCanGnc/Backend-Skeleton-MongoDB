const status = require('http-status')
const service = require('../../services/v1/categories.service.js')
const catchAsync = require('../../utils/catch-async')

exports.create = catchAsync(async (req, res) => {
    res.status(status.CREATED).json(await service.create(req))
})

exports.get = catchAsync(async (req, res) => {
    res.status(status.OK).json(await service.get(req))
})

exports.gets = catchAsync(async (req, res) => {
    res.status(status.OK).json(await service.gets(req))
})

exports.aggGets = catchAsync(async (req, res) => {
    res.status(status.OK).json(await service.aggGets(req))
})

exports.aggPaginateGets = catchAsync(async (req, res) => {
    res.status(status.OK).json(await service.aggPaginateGets(req))
})

exports.update = catchAsync(async (req, res) => {
    res.status(status.OK).json(await service.update(req))
})

exports.delete = catchAsync(async (req, res) => {
    res.status(status.NO_CONTENT).json(await service.delete(req))
})