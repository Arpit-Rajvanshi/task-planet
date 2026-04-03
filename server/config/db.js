const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas
 * In development, connection failure is a warning (not exit) so you can
 * start the server while configuring Atlas.
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI || '';

  // Detect unconfigured placeholder
  if (!uri || uri.includes('<username>') || uri.includes('<password>')) {
    console.warn('⚠️  MONGODB_URI not configured. API routes requiring DB will return 503.');
    console.warn('   Edit server/.env with your MongoDB Atlas connection string to enable full functionality.');
    return;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    } else {
      console.warn('⚠️  Running without MongoDB in development mode.');
    }
  }
};

module.exports = connectDB;
