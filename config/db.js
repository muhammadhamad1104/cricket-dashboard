// config/db.js
const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  const localURL = process.env.DB_LOCAL;
  const remoteURL = process.env.DB_URL;
  const useRemote = process.env.USE_REMOTE === 'true';

  const dbURI = useRemote ? remoteURL : localURL;

  if (!dbURI) {
    console.error('No database URI found. Check DB_LOCAL / DB_URL / USE_REMOTE in your .env file.');
    process.exit(1);
  }

  try {
    console.log(`Trying to connect to MongoDB (${useRemote ? 'REMOTE' : 'LOCAL'})...`);
    await mongoose.connect(dbURI);
    console.log(`MongoDB connected successfully (${useRemote ? 'REMOTE' : 'LOCAL'})`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
