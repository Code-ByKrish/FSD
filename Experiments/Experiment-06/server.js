require('dotenv').config();
const express = require('express');
const path = require('path');

function createApp() {
  const app = express();
  const publicDir = path.join(__dirname, 'public');

  app.use(express.static(publicDir));

  app.get('/', (_req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'));
  });

  app.get('/about', (_req, res) => {
    res.sendFile(path.join(publicDir, 'about.html'));
  });

  app.get('/contact', (_req, res) => {
    res.sendFile(path.join(publicDir, 'contact.html'));
  });

  return app;
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3006;
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Express HTML Server running at http://localhost:${PORT}`);
  });
}

module.exports = { createApp };
