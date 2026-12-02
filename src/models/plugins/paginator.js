const mongoosePaginate = require("mongoose-paginate-v2")
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");
// buraada yardım aldım ...... sorun paginator ü callback yapmammış neden sorun çıkardı bilmiyom
//ve aggregate i populateleme konusunda yardım aldım
exports.paginatePlugin = (schema) => {
    schema.plugin(mongoosePaginate)
    schema.statics.paginator = async function (req, populate) {
        const res = await this.paginate({}, {
            page: req.query.page,
            limit: req.query.limit,
            populate: populate,
        })
        return (req.query.paginate == 1) ? {
            data: res.docs,
            pagination_info: {
                total: res.totalDocs,
                page: res.page,
                limit: res.limit,
                total_pages: res.totalPages
            }
        }
            : await this.find().populate(populate)
    }
}

exports.aggPaginatePlugin = (schema) => {
    schema.plugin(aggregatePaginate)
    schema.statics.aggPaginator = async function (req,aggregate) {
        const pagination =  req.query.paginate==1 ? true : false
        const res = await this.aggregatePaginate(aggregate,
            {
                pagination: pagination,
                page: req.query.page,
                limit: req.query.limit,
            })
        return (req.query.paginate != 0) ? {
            data: res.docs,
            pagination_info: {
                total: res.totalDocs,
                page: res.page,
                limit: res.limit,
                total_pages: res.totalPages
            }
        }
            : await res.docs
    }
}
