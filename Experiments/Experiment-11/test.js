const assert = require('assert');
const http = require('http');
const { createApp, connectDB, disconnectDB } = require('./server');

function request(port, method, path, payload = null) {
  return new Promise((resolve, reject) => {
    const data = payload ? JSON.stringify(payload) : null;
    const headers = data
      ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
      : {};
    const req = http.request({ hostname: '127.0.0.1', port, method, path, headers }, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(body) }));
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function runTests() {
  await connectDB(true);
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();

  try {
    const health = await request(port, 'GET', '/health');
    assert.strictEqual(health.statusCode, 200);
    assert.strictEqual(health.body.database, 'connected');
    console.log('[PASS] GET /health -> database connected');

    const created = await request(port, 'POST', '/students', {
      name: 'Docker Student',
      department: 'CSE',
    });
    assert.strictEqual(created.statusCode, 201);
    console.log('[PASS] POST /students -> saved to MongoDB');

    const list = await request(port, 'GET', '/students');
    assert.strictEqual(list.body.count, 1);
    console.log('[PASS] GET /students -> count: 1');

    console.log('\nAll Experiment 11 application tests passed!');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
