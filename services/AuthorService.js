class AuthorService {
    constructor(authorRepository) {
        this.authorRepository = authorRepository;
    }

    getAllAuthors = async () => this.authorRepository.findAll();

    getAuthorById = async (id) => this.authorRepository.findById(id);
}

module.exports = AuthorService;