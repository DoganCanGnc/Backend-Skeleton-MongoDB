const mongoose = require('mongoose')
const {toJson} = require('./plugins/toJson.js')
const { paginatePlugin,aggPaginatePlugin } = require('./plugins/paginator.js')
const {NewDate} = require('../utils/date.js')

const schema = new mongoose.Schema({
    token: {
        type: String,
        required: true
    },
    user: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: true
    },
    device_id: {
        type: String,
        required: true
    },
    type: {
        type: String,
        Enum: ["ACCESS_TOKEN","REFRESH_TOKEN"],
        required: true
    },
    expires_at: {
        type: Date,
        required: true
    }
}, {
    virtuals: true,
    timestamps: {
        currentTime: () =>  NewDate(),
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
})

schema.plugin(toJson)
schema.plugin(paginatePlugin)
schema.plugin(aggPaginatePlugin)

exports.Token = mongoose.model('Token',schema)