class ArticleMapper {
    static toObject(value) {
        return value && typeof value.toObject === 'function'
            ? value.toObject()
            : value;
    }

    static map(value) {
        if (!value) return null;

        const article = ArticleMapper.toObject(value);
        const { _id, __v, author_id: authorReference, ...fields } = article;
        const author = ArticleMapper.toObject(authorReference);
        const mapped = {
            id: String(_id ?? article.id),
            ...fields,
            author_id: String(author?._id ?? authorReference),
        };

        if (author && typeof author === 'object' && author._id) {
            const { _id: authorId, __v: authorVersion, ...authorFields } = author;
            mapped.author = { id: String(authorId), ...authorFields };
        }

        return mapped;
    }

    static mapMany(values) {
        return values.map(ArticleMapper.map);
    }
}

module.exports = ArticleMapper;