const authors = ['Patrick Beach', 'MacKenzie Miller'];

const up = async (Author) => {
    for (const name of authors) {
        await Author.updateOne(
            { name },
            { $set: { name } },
            { upsert: true, runValidators: true }
        );
    }
};

module.exports = { up };