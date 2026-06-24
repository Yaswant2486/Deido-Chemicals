const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/deido-chemicals', {
      serverSelectionTimeoutMS: 2000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[DATABASE NOTICE] MongoDB connection failed: ${error.message}`);
    console.warn('[DATABASE NOTICE] Switching to local JSON database and in-memory mock storage...');
    process.env.USE_MEMORY_DB = 'true';
  }
};

module.exports = connectDB;
