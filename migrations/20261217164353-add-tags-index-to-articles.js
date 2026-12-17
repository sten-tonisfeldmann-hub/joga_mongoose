module.exports = {
  async up(db) {
    await db.collection('articles').createIndex({ tags: 1 });
  },

  async down(db) {
    await db.collection('articles').dropIndex({ tags: 1 });
  }
};