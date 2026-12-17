const AuthorMapper = require('../mappers/AuthorMapper');

class AuthorRepository {
    constructor(AuthorModel) {
        this.AuthorModel = AuthorModel;
    }

    findAll = async () => AuthorMapper.mapMany(await this.AuthorModel.find().lean());

    findById = async (id) => AuthorMapper.map(await this.AuthorModel.findById(id).populate({
        path: 'articles',
        select: 'name slug',
    }).lean({ virtuals: true }));
}

module.exports = AuthorRepository;