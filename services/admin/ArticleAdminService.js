const ArticleService = require('../ArticleService');

class ArticleAdminService extends ArticleService {
    createArticle = async (data) => this.articleRepository.create({
        ...data,
        published: data.published ? new Date(data.published) : new Date(),
    });

    updateArticle = async (id, data) => this.articleRepository.update(id, {
        ...data,
        ...(data.published !== undefined ? { published: new Date(data.published) } : {}),
    });
}

module.exports = ArticleAdminService;