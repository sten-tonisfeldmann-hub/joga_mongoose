const mapToEntity = require('../utils/mapToEntity');
const Tag = require('../models/Tag');

const mapArticle = (article, { author = false, tags = false } = {}) => {
    if (!article) {
        return null;
    }

    return {
        ...mapToEntity(article),
        ...(author && article.author_id ? {
            author_id: mapToEntity(article.author_id),
        } : {}),
        ...(tags ? {
            tags: (article.tags || []).map(mapToEntity),
        } : {}),
    };
};

const populateArticleRelations = (query, AuthorModel) => query
    .populate({ path: 'author_id', model: AuthorModel, select: 'name' })
    .populate({ path: 'tags', model: Tag, select: 'name' });

const mapArticles = (articles, options) => articles.map((article) => mapArticle(article, options));

class ArticleRepository {
    constructor(ArticleModel, AuthorModel) {
        this.ArticleModel = ArticleModel;
        this.AuthorModel = AuthorModel;
    }

    findAll = async () => mapArticles(await populateArticleRelations(
        this.ArticleModel.find(),
        this.AuthorModel
    )
        .sort({ published: -1 })
        .lean(), { author: true, tags: true });

    findBySlug = async (slug) => mapArticle(await populateArticleRelations(
        this.ArticleModel.findOne({ slug }),
        this.AuthorModel
    ).lean(), { author: true, tags: true });

    findById = async (id) => mapArticle(await this.ArticleModel.findById(id).lean());

    findByAuthorId = async (authorId) => mapArticles(await populateArticleRelations(
        this.ArticleModel.find({ author_id: authorId }),
        this.AuthorModel
    ).sort({ published: -1 }).lean(), { author: true, tags: true });

    count = async (filter = {}) => this.ArticleModel.countDocuments(filter);

    create = async (data) => mapArticle((await this.ArticleModel.create(data)).toObject());

    update = async (id, data) => mapArticle(await this.ArticleModel.findByIdAndUpdate(
        id,
        { $set: data },
        { returnDocument: 'after', runValidators: true }
    ).lean());

    delete = async (id) => mapArticle(await this.ArticleModel.findByIdAndDelete(id).lean());
}

module.exports = ArticleRepository;