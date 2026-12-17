const articles = [
    {
        name: 'Introduction to Ashtanga',
        slug: 'introduction-to-ashtanga',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
        body: 'An introduction to Ashtanga yoga and its traditional practice.',
        published: new Date('2024-04-15T08:00:00.000Z'),
        authorName: 'MacKenzie Miller',
    },
    {
        name: 'Morning Vinyasa Flow Routine',
        slug: 'morning-vinyasa-flow-routine',
        image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1200&q=80',
        body: 'A gentle morning vinyasa sequence to build energy and focus.',
        published: new Date('2024-04-18T08:00:00.000Z'),
        authorName: 'Patrick Beach',
    },
    {
        name: 'Secrets of a Yoga Teacher',
        slug: 'secrets-of-a-yoga-teacher',
        image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80',
        body: 'Practical lessons from teaching yoga and supporting students.',
        published: new Date('2024-04-20T08:00:00.000Z'),
        authorName: 'MacKenzie Miller',
    },
];

const up = async (Article, Author) => {
    for (const article of articles) {
        const author = await Author.findOne({ name: article.authorName });
        if (!author) {
            throw new Error(`Seed author not found: ${article.authorName}`);
        }

        const { authorName, ...articleData } = article;
        await Article.updateOne(
            { slug: article.slug },
            { $set: { ...articleData, author_id: author._id } },
            { upsert: true, runValidators: true }
        );
    }
};

module.exports = { up };