const express = require('express');

class ArticleAdminRouter {
    constructor(articleAdminController) {
        this.router = express.Router();
        this.router.post('/create', articleAdminController.createArticle);
        this.router.post('/', articleAdminController.createArticle);
        this.router.get('/:id', articleAdminController.getArticleById);
        this.router.put('/:id', articleAdminController.updateArticle);
        this.router.delete('/:id', articleAdminController.deleteArticle);
    }

    getRouter() {
        return this.router;
    }
}

module.exports = ArticleAdminRouter;