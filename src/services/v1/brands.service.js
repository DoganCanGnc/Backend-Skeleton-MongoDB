const mongoose = require("mongoose");
const {Brand} = require('../../models/brands.model')
const {Category} = require('../../models/categories.model')

exports.create = async (req) => {
    return await Brand.create(req.body)
}

exports.get = async (req) => {
    return await Brand.findById(req.params.id).populate('category')
};

exports.gets = async (req) => {
    return await Brand.paginator(req, ['category'])
};

exports.aggGets = async (req) => {
    const aggregate = Brand.aggregate();
    aggregate.match({})
    aggregate.lookup({
        from: 'categories',
        localField: 'category',
        foreignField: '_id',
        pipeline: [
            {
               $project: {
                _id: 0,
                id: '$_id',
                name: 1,
                is_active: 1
               } 
            }
        ],
        as: 'category'
    })
    aggregate.project ({
        _id: 0,
        id: '$_id',
        name: 1,
        is_active: 1,
        catagory: { $ifNull: [{ $arrayElemAt: ['$category', 0] }, null] },
        created_at: 1,
        updated_at: 1,
    })
    return await Brand.aggPaginator(req,aggregate)
};

exports.update = async (req) => {
    const brand = await Brand.findById(req.params.id)
    let body = req.body
    Object.keys(body).map((key) => {
        brand[key] = body[key]
    })
    return brand.save().then(async (result) => {
        return await result.populate('category')
    })
};

exports.delete = async (req) => {
    await Brand.deleteOne(await Brand.findById(req.params.id))
    return null
};