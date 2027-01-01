require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

let memoryServer = null;

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    department: { type: String, default: 'CSE' },
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', itemSchema);

async function connectDB(forceMemory = false) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dockerStudentDB';
  if (!forceMemory) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
      console.log(`Connected to MongoDB at ${uri}`);
      return;
    } catch (err) {
      if (process.env.FALLBACK_MEMORY_DB !== 'true') {
        throw err;
      }
      console.log('[Info] MongoDB container/service not reachable. Using in-memory MongoDB for local verification...');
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

function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    const dbState = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    res.json({ status: 'OK', database: dbState });
  });

  app.get('/students', async (_req, res) => {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ count: students.length, data: students });
  });

  app.post('/students', async (req, res) => {
    if (!req.body.name) {
      return res.status(400).json({ error: 'Student name is required' });
    }
    const student = await Student.create({
      name: req.body.name,
      department: req.body.department || 'CSE',
    });
    res.status(201).json({ message: 'Student saved to MongoDB', data: student });
  });

  return app;
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3011;
  connectDB()
    .then(() => {
      const app = createApp();
      app.listen(PORT, () => {
        console.log(`Dockerized App running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Startup failed:', err.message);
      process.exit(1);
    });
}

module.exports = { createApp, connectDB, disconnectDB };
