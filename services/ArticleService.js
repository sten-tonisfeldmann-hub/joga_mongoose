class ArticleService {
    constructor(articleRepository) {
        this.articleRepository = articleRepository;
    }

    getAllArticles = async () => this.articleRepository.findAll();

    getArticleBySlug = async (slug) => this.articleRepository.findBySlug(slug);

    getArticleById = async (id) => this.articleRepository.findById(id);

    createArticle = async (data) => this.articleRepository.create(data);

    updateArticle = async (id, data) => this.articleRepository.update(id, data);

    deleteArticle = async (id) => Boolean(await this.articleRepository.delete(id));
}

module.exports = ArticleService;