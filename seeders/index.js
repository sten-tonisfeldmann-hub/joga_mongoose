require('dotenv').config();

const mongoose = require('mongoose');
const connectToDatabase = require('../database/connection');
const Author = require('../models/Author');
const Article = require('../models/Article');
const Tag = require('../models/Tag');
const authorSeeder = require('./author-seeder');
const articleSeeder = require('./article-seeder');
const tagSeeder = require('./tag-seeder');
const articleTagSeeder = require('./article-tag-seeder');

const seed = async () => {
    try {
        await connectToDatabase();
        await authorSeeder.up(Author);
        await articleSeeder.up(Article, Author);
        await tagSeeder.up(Tag);
        await articleTagSeeder.up(Article, Tag);
        console.log('Seed data inserted successfully.');
    } catch (error) {
        console.error('Seeding failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seed();