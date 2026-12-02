// burada ger.ek koddan yardım aldım

exports.toJson = async(schema) => {
    schema.options.toJson = schema.options.toJson || {}
    schema.options.toJson.transform = (doc,ret,options) => {
        const id = ret._id.toString()
        delete ret._id
        delete ret.__v
    } 
}