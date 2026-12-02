const mongoose = require('mongoose')
const { toJson } = require('../models/plugins/toJson')
const { paginatePlugin, aggPaginatePlugin } = require('./plugins/paginator.js')
const { NewDate } = require('../utils/date.js')

const schema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    is_active: {
        type: Boolean,
        required: true
    },
    category: {
        type: mongoose.Types.ObjectId,
        ref: 'Category',
        required: true
    }
}, {
    virtuals: true,
    timestamps: {
        currentTime: () => NewDate(),
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
})

schema.plugin(toJson)
schema.plugin(paginatePlugin)
schema.plugin(aggPaginatePlugin)

exports.Brand = mongoose.model('Brand', schema)