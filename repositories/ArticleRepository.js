const mapToEntity = require('../utils/mapToEntity');

const mapArticle = (article) => {
    if (!article) {
        return null;
    }

    const author = article.author_id && typeof article.author_id === 'object'
        && Object.hasOwn(article.author_id, 'name')
        ? mapToEntity(article.author_id)
        : null;
    const mapped = mapToEntity({
        ...article,
        author_id: author ? author.id : article.author_id ? String(article.author_id) : undefined,
    });

    if (author) {
        mapped.author = author;
    }

    return mapped;
};

const mapArticles = (articles) => articles.map(mapArticle);

class ArticleRepository {
    constructor(ArticleModel) {
        this.ArticleModel = ArticleModel;
    }

    findAll = async () => mapArticles(await this.ArticleModel.find()
        .populate('author_id', 'name')
        .sort({ published: -1 })
        .lean());

    findBySlug  = async (slug) => mapArticle(await this.ArticleModel.findOne({ slug })
        .populate({ path: 'author_id', select: 'name' })
        .lean());

    findById = async (id) => mapArticle(await this.ArticleModel.findById(id).lean());

    findByAuthorId = async (authorId) => mapArticles(await this.ArticleModel.find({
        author_id: authorId,
    }).populate({ path: 'author_id', select: 'name' }).sort({ published: -1 }).lean());

    count = async (filter = {}) => this.ArticleModel.countDocuments(filter);

    create = async (data) => mapArticle((await this.ArticleModel.create(data)).toObject());

    update = async (id, data) => mapArticle(await this.ArticleModel.findByIdAndUpdate(
        id,
        { $set: data },
        { new: true, runValidators: true }
    ).lean());

    delete = async (id) => mapArticle(await this.ArticleModel.findByIdAndDelete(id).lean());
}

module.exports = ArticleRepository;