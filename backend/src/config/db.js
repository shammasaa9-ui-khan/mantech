const mongoose = require('mongoose');
require('dotenv').config();

const cached = globalThis;

async function connectToDatabase() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (cached.__mantechMongoose && mongoose.connection.readyState === 1) {
    return cached.__mantechMongoose;
  }

  const connection = await mongoose.connect(MONGODB_URI, {
    dbName: 'mantuch',
  });

  cached.__mantechMongoose = connection;
  return connection;
}

module.exports = {
  connectToDatabase,
  isConfigured: () => Boolean(process.env.MONGODB_URI),
};
