const mongoose = require('mongoose');

dotenv = require('dotenv');
dotenv.config("./.env");

const mongo_url = process.env.MONGO_CONN;

console.log('Connecting to MongoDB at:', mongo_url);

const connectDB = async () => {
  try {
    await mongoose.connect(mongo_url, {
        dbName: 'auth-db',
    });
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;