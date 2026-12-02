const status = require('http-status')
const config = require('../../../config.json')
const { uploadFile, getFile } = require('../../services/v1/uploads.service.js')
const catchAsync = require('../../utils/catch-async')

exports.uploadFile = catchAsync(async (req, res) => {
    const fileName = await uploadFile(req)
    res.status(status.OK).end(`${config.bucketBaseUrl}/${fileName}`)
})

exports.getFile = catchAsync(async (req, res) => {
    const fileData = await getFile(req.params.id)
    res.writeHead(200)
    res.status(status.OK).end(fileData)
})