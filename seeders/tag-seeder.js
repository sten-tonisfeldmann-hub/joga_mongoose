const tags = [
    'yogapractice',
    'wellness',
    'nature',
    'spiritual',
    'sports',
    'yogateacher',
];

const up = async (Tag) => {
    for (const name of tags) {
        await Tag.updateOne(
            { name },
            { $setOnInsert: { name } },
            { upsert: true, runValidators: true }
        );
    }
};

module.exports = { up };