class AuthorMapper {
    static map(value) {
        if (!value) return null;

        const author = typeof value.toObject === 'function' ? value.toObject() : value;
        const { _id, __v, articles, ...fields } = author;
        return {
            id: String(_id ?? author.id),
            ...fields,
            ...(articles ? { articles: articles.map((article) => ({
                id: String(article._id ?? article.id),
                name: article.name,
                slug: article.slug,
            })) } : {}),
        };
    }

    static mapMany(values) {
        return values.map(AuthorMapper.map);
    }
}

module.exports = AuthorMapper;