const ArticleRepository = require('../ArticleRepository');

class ArticleAdminRepository extends ArticleRepository {
    constructor(ArticleModel, AuthorModel) {
        super(ArticleModel, AuthorModel);
    }
}

module.exports = ArticleAdminRepository;