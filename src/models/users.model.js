const mongoose = require('mongoose')
const {toJson} = require('./plugins/toJson.js')
const { paginatePlugin,aggPaginatePlugin } = require('./plugins/paginator.js')
const {NewDate} = require('../utils/date.js')
const bcrypt = require('bcrypt')

const schema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        Enum: ["USER","ADMIN","SUPER_ADMIN"],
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

exports.User = mongoose.model('User',schema)