const mongoose = require('mongoose')
const {toJson} = require('./plugins/toJson.js')
const { paginatePlugin,aggPaginatePlugin } = require('./plugins/paginator.js')
const {NewDate} = require('../utils/date.js')

const schema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    is_active: {
        type: Boolean,
        required: true
    },
    parent: {
        type: mongoose.Types.ObjectId,
        ref: 'Category',
        required: false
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

exports.Category = mongoose.model('Category',schema)