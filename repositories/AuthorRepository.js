const mongoose = require('mongoose');
const mapToEntity = require('../utils/mapToEntity');

class AuthorRepository {
    constructor(AuthorModel) {
        this.AuthorModel = AuthorModel;
    }

    findAll = async () => (await this.AuthorModel.find().lean()).map(mapToEntity);

    findByIdWithArticles = async (id) => {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        const author = await this.AuthorModel.findById(id)
            .populate('articles', 'name slug')
            .lean({ virtuals: true });

        if (!author) {
            return null;
        }

        return {
            ...mapToEntity(author),
            articles: (author.articles || []).map(mapToEntity),
        };
    };

    findById = async (id) => this.findByIdWithArticles(id);
}

module.exports = AuthorRepository;