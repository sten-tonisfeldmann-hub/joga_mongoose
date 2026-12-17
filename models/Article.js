const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    name: {type: String, required: true},
    slug: {type: String, required: true, unique: true},
    image: {type: String, required: true},
    body: {type: String, required: true},
    published: {type: Date, default: Date.now},
    author_id: {type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true},
    tags: [{type: mongoose.Schema.Types.ObjectId, ref: 'Tag'}],
}, {collection: 'articles', versionKey: false});

module.exports = mongoose.model('Article', articleSchema);