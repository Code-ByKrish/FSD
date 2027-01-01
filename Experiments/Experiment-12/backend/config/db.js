const mongoose = require('mongoose');

let memoryServer = null;

async function connectDB(forceMemory = false) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/student_management_db';

  if (!forceMemory) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
      console.log(`Connected to MongoDB: ${uri}`);
      return;
    } catch (err) {
      if (process.env.FALLBACK_MEMORY_DB !== 'true') {
        throw err;
      }
      console.log('[Info] Local MongoDB not detected. Starting in-memory MongoDB server...');
    }
  }

  const { MongoMemoryServer } = require('mongodb-memory-server');
  memoryServer = await MongoMemoryServer.create();
  await mongoose.connect(memoryServer.getUri());
  console.log('Connected to in-memory MongoDB server.');
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = { connectDB, disconnectDB };
