const articleTags = [
    {
        slug: 'introduction-to-ashtanga',
        tags: ['yogapractice', 'wellness', 'spiritual'],
    },
    {
        slug: 'morning-vinyasa-flow-routine',
        tags: ['yogapractice', 'wellness', 'sports'],
    },
    {
        slug: 'secrets-of-a-yoga-teacher',
        tags: ['yogateacher', 'wellness', 'spiritual'],
    },
];

const up = async (Article, Tag) => {
    for (const articleTag of articleTags) {
        const tags = await Tag.find({ name: { $in: articleTag.tags } }).lean();
        if (tags.length !== articleTag.tags.length) {
            const found = new Set(tags.map((tag) => tag.name));
            const missing = articleTag.tags.filter((name) => !found.has(name));
            throw new Error(`Seed tags not found: ${missing.join(', ')}`);
        }

        const result = await Article.updateOne(
            { slug: articleTag.slug },
            { $addToSet: { tags: { $each: tags.map((tag) => tag._id) } } }
        );
        if (result.matchedCount === 0) {
            throw new Error(`Seed article not found: ${articleTag.slug}`);
        }
    }
};

module.exports = { up };