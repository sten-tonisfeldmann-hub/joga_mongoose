module.exports = {
  async up(db) {
    await db.createCollection('tags');

    await db.collection('tags').createIndex({ name: 1 }, { unique: true });
  },

  async down(db) {
    await db.collection('tags').drop();
  }
};