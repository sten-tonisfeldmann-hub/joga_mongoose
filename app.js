const express = require('express');
const Author = require('./models/Author');
const Article = require('./models/Article');
const AuthorRepository = require('./repositories/AuthorRepository');
const ArticleRepository = require('./repositories/ArticleRepository');
const ArticleAdminRepository = require('./repositories/admin/ArticleAdminRepository');
const AuthorService = require('./services/AuthorService');
const ArticleService = require('./services/ArticleService');
const ArticleAdminService = require('./services/admin/ArticleAdminService');
const AuthorController = require('./controllers/AuthorController');
const ArticleController = require('./controllers/ArticleController');
const ArticleAdminController = require('./controllers/admin/ArticleAdminController');
const AuthorRouter = require('./routes/AuthorRouter');
const ArticleRouter = require('./routes/ArticleRouter');
const ArticleAdminRouter = require('./routes/admin/ArticleAdminRouter');
const ErrorHandler = require('./middleware/errorHandler');

class Application {

    constructor(database) {
        this.database = database;
        this.app = express();
        this.port = process.env.PORT || 3012;

        this.initMiddlewares();
        this.initRoutes();
    }

    initMiddlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    initRoutes() {
        const authorService = new AuthorService(
            new AuthorRepository(Author)
        );
        const articleService = new ArticleService(
            new ArticleRepository(Article, Author)
        );
        const articleAdminService = new ArticleAdminService(
            new ArticleAdminRepository(Article, Author)
        );

        this.app.use('/api/authors', new AuthorRouter(
            new AuthorController(authorService)
        ).getRouter());
        this.app.use('/api/articles', new ArticleRouter(
            new ArticleController(articleService)
        ).getRouter());
        this.app.use('/api/admin/article', new ArticleAdminRouter(
            new ArticleAdminController(articleAdminService)
        ).getRouter());

        this.app.get('/', (req, res) => {
            res.json({
                ok: true,
                connected: true,
            });
        });

        this.app.use((req, res) => {
            res.status(404).json({ message: 'Route not found' });
        });
        this.app.use(ErrorHandler.handle);
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`Yoga Blog server is running on port ${this.port}`);
        });
    }
}

module.exports = Application;