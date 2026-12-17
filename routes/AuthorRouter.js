const express = require('express');

class AuthorRouter {
    constructor(authorController) {
        this.router = express.Router();
        this.router.get('/', authorController.getAllAuthors);
        this.router.get('/:id', authorController.getAuthorById);
    }

    getRouter() {
        return this.router;
    }
}

module.exports = AuthorRouter;