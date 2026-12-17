const mongoose = require('mongoose');
const ArticleController = require('../ArticleController');

const articleFields = ['name', 'slug', 'image', 'body', 'published', 'author_id', 'tags'];

function pickArticleFields(body) {
    return Object.fromEntries(articleFields
        .filter((field) => body[field] !== undefined)
        .map((field) => [field, body[field]]));
}

class ArticleAdminController extends ArticleController {
    constructor(articleService) {
        super(articleService);
    }

    createArticle = async (req, res, next) => {
        try {
            const { name, slug, image, body, author_id } = req.body;
            if (!name || !slug || !image || !body || !author_id) {
                return res.status(400).json({ message: 'Missing required fields' });
            }
            if (!mongoose.isValidObjectId(author_id)) {
                return res.status(400).json({ message: 'Invalid author ID' });
            }

            const article = await this.articleService.createArticle({
                ...pickArticleFields(req.body),
                published: req.body.published || new Date(),
            });
            res.status(201).json({ message: 'New article created', article });
        } catch (error) {
            next(error);
        }
    };

    getArticleById = async (req, res, next) => {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({ message: 'Invalid article ID' });
            }
            const article = await this.articleService.getArticleById(req.params.id);
            if (!article) {
                return res.status(404).json({ message: 'Article not found' });
            }
            res.status(200).json(article);
        } catch (error) {
            next(error);
        }
    };

    updateArticle = async (req, res, next) => {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({ message: 'Invalid article ID' });
            }
            const data = pickArticleFields(req.body);
            if (Object.keys(data).length === 0) {
                return res.status(400).json({ message: 'No article fields provided to update' });
            }
            if (data.author_id && !mongoose.isValidObjectId(data.author_id)) {
                return res.status(400).json({ message: 'Invalid author ID' });
            }
            if (data.published !== undefined && Number.isNaN(new Date(data.published).getTime())) {
                return res.status(400).json({ message: 'Invalid published date' });
            }
            if (data.tags !== undefined && (!Array.isArray(data.tags)
                || data.tags.some((tagId) => !mongoose.isValidObjectId(tagId)))) {
                return res.status(400).json({ message: 'Tags must be an array of valid IDs' });
            }
            const article = await this.articleService.updateArticle(req.params.id, data);
            if (!article) {
                return res.status(404).json({ message: 'Article not found' });
            }
            res.status(200).json({ message: 'Article updated', article });
        } catch (error) {
            next(error);
        }
    };

    deleteArticle = async (req, res, next) => {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({ message: 'Invalid article ID' });
            }
            if (!await this.articleService.deleteArticle(req.params.id)) {
                return res.status(404).json({ message: 'Article not found' });
            }
            res.status(200).json({ message: 'Article deleted' });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = ArticleAdminController;