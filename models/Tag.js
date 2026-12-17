const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema({
    name: {type: String, required: true}},
    {timestamps: true, autoCreate: false, autoIndex: false, collection: 'tags', versionKey: false});

module.exports = mongoose.model('Tag', tagSchema);
