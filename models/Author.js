const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
    name: {type: String, required: true, trim: true},
}, {collection: 'authors', versionKey: false});

authorSchema.virtual('articles', {
    ref: 'Article',
    localField: '_id',
    foreignField: 'author_id',
    justOne: false,
});

module.exports = mongoose.model('Author', authorSchema);