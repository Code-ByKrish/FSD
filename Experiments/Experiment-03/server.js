const http = require('http');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key && !process.env[key]) {
      process.env[key] = rest.join('=').trim();
    }
  }
}

const PORT = Number(process.env.PORT) || 3003;
const HOST = process.env.HOST || '127.0.0.1';

function createAppServer() {
  return http.createServer((req, res) => {
    const { method, url } = req;

    if (method !== 'GET') {
      res.writeHead(405, {
        'Content-Type': 'application/json',
        Allow: 'GET',
      });
      res.end(JSON.stringify({ error: 'Method Not Allowed', method }));
      return;
    }

    if (url === '/') {
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Powered-By': 'Node.js-HTTP',
      });
      res.end('Hello World');
    } else if (url === '/about') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>About Experiment 3</h1><p>Built with Node.js core http module.</p>');
    } else if (url === '/api/status') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          status: 'OK',
          message: 'HTTP Server is running',
          timestamp: new Date().toISOString(),
        })
      );
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          error: 'Route Not Found',
          requestedUrl: url,
        })
      );
    }
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, HOST, () => {
    console.log(`HTTP Server running at http://${HOST}:${PORT}/`);
    console.log('Available routes: GET /, GET /about, GET /api/status');
  });
}

module.exports = { createAppServer };
