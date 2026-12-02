const fs = require('fs')
const path = require('path')
const uuid = require('uuid')
const config = require('../../../config.json')
const { __error} = require('../../middlewares/logger.js')

exports.uploadFile = async (req) => {
    const file = req.files.file;
    const fileName = `${uuid.v4()}_${file.name}`
    const filePath = path.join(__dirname, '..', '..', '..', `${config.bucket}/${fileName}`)
    await file.mv(filePath)
    return fileName
}

exports.getFile = async (reqId) => {
    try {
        const data = fs.readFileSync(`${config.bucket}/${reqId}`);
        return data;
    } catch (err) {
        __error('uploads.service-getFile', err.message, err);
        throw err
    }
};