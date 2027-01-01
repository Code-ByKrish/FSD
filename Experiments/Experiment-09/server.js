require('dotenv').config();
const express = require('express');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/', (_req, res) => {
    res.json({ message: 'Experiment 9 Student REST API is running' });
  });

  app.use('/students', studentRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
  });

  app.use((err, _req, res, _next) => {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: 'Validation failed', details: messages });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A student with this email already exists' });
    }
    res.status(500).json({ error: err.message || 'Internal Server Error' });
  });

  return app;
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3009;
  connectDB()
    .then(() => {
      const app = createApp();
      app.listen(PORT, () => {
        console.log(`REST API server running at http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start server:', err.message);
      process.exit(1);
    });
}

module.exports = { createApp };
