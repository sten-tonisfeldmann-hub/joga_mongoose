const ArticleMapper = require('../mappers/ArticleMapper');

class ArticleRepository {
    constructor(ArticleModel) {
        this.ArticleModel = ArticleModel;
    }

    findAll = async () => ArticleMapper.mapMany(await this.ArticleModel.find()
        .populate('author_id', 'name')
        .sort({ published: -1 })
        .lean());

    findBySlug = async (slug) => ArticleMapper.map(await this.ArticleModel.findOne({ slug })
        .populate({ path: 'author_id', select: 'name' })
        .lean());

    findById = async (id) => ArticleMapper.map(await this.ArticleModel.findById(id).lean());

    findByAuthorId = async (authorId) => ArticleMapper.mapMany(await this.ArticleModel.find({
        author_id: authorId,
    }).populate({ path: 'author_id', select: 'name' }).sort({ published: -1 }).lean());

    count = async (filter = {}) => this.ArticleModel.countDocuments(filter);

    create = async (data) => ArticleMapper.map(await this.ArticleModel.create(data));

    update = async (id, data) => ArticleMapper.map(await this.ArticleModel.findByIdAndUpdate(
        id,
        { $set: data },
        { new: true, runValidators: true }
    ));

    delete = async (id) => ArticleMapper.map(await this.ArticleModel.findByIdAndDelete(id));
}

module.exports = ArticleRepository;