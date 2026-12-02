const mongoose = require("mongoose");
const {Brand} = require('../../models/brands.model')
const {Category} = require('../../models/categories.model')

exports.create = async (req) => {
    return await Category.create(req.body)
}

exports.get = async (req) => {
    return await Category.findById(req.params.id).populate('parent')
};

exports.gets = async (req) => {
    return await Category.paginator(req, ['parent'])
};

exports.aggGets = async (req) => {
    const aggregate = Category.aggregate();
    aggregate.match({})
    aggregate.lookup({
        from: 'categories',
        localField: 'parent',
        foreignField: '_id',
        pipeline: [
            {
               $project: {
                _id: 0,
                id: '$_id',
                username: 1,
                password: 1,
                role: 1
               } 
            }
        ],
        as: 'parent'
    })
    aggregate.project ({
        _id: 0,
        id: '$_id',
        name: 1,
        is_active: 1,
        parent: { $ifNull: [{ $arrayElemAt: ['$parent', 0] }, null] },
        created_at: 1,
        updated_at: 1,
    })
    return await Category.aggPaginator(req,aggregate)
};

exports.update = async (req) => {
    const category = await Category.findById(req.params.id)
    let body = req.body
    Object.keys(body).map((key) => {
        category[key] = body[key]
    })
    // i took the then to populate from the other code
    return category.save().then(async (result) => {
        return await result.populate('parent')
    })
};

exports.delete = async (req) => {
    await Category.deleteOne(await Category.findById(req.params.id))
    return null
};