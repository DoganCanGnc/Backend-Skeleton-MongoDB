const mongoose = require('mongoose')
const config = require('../../config.json')

exports.connectionDb = ()=>mongoose.connect(config.uri)