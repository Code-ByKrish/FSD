require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const Student = require('./models/Student');

async function seedInitialStudents() {
  const count = await Student.countDocuments();
  if (count > 0) return;

  await Student.insertMany([
    {
      rollNumber: 'CSE2401',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@campus.edu',
      department: 'CSE',
      semester: 3,
    },
    {
      rollNumber: 'CSE2402',
      name: 'Priya Patel',
      email: 'priya.patel@campus.edu',
      department: 'CSE',
      semester: 3,
    },
    {
      rollNumber: 'IT2403',
      name: 'Rohan Verma',
      email: 'rohan.verma@campus.edu',
      department: 'IT',
      semester: 3,
    },
  ]);
  console.log('Seeded 3 initial student records.');
}

function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : '*',
      credentials: true,
    })
  );
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'OK', service: 'Student Management System API' });
  });

  app.use('/api/students', studentRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'API route not found' });
  });

  app.use((err, _req, res, _next) => {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue || {})[0] || 'field';
      return res.status(409).json({ error: `Duplicate value for ${field}` });
    }
    res.status(500).json({ error: err.message || 'Internal Server Error' });
  });

  return app;
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 5000;
  connectDB()
    .then(seedInitialStudents)
    .then(() => {
      const app = createApp();
      app.listen(PORT, () => {
        console.log(`SMS Backend running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start SMS Backend:', err.message);
      process.exit(1);
    });
}

module.exports = { createApp, seedInitialStudents };
