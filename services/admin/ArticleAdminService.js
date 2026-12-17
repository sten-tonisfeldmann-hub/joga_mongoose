const ArticleService = require('../ArticleService');

class ArticleAdminService extends ArticleService {
    createArticle = async (data) => this.articleRepository.create({
        ...data,
        published: data.published ? new Date(data.published) : new Date(),
    });
}

module.exports = ArticleAdminService;