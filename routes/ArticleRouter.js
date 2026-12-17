const express = require('express');

class ArticleRouter {
    constructor(articleController) {
        this.router = express.Router();
        this.router.get('/', articleController.getAllArticles);
        this.router.get('/:slug', articleController.getArticleBySlug);
    }

    getRouter() {
        return this.router;
    }
}

module.exports = ArticleRouter;