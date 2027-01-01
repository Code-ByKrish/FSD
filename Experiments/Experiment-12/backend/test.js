const assert = require('assert');
const http = require('http');
const { connectDB, disconnectDB } = require('./config/db');
const { createApp } = require('./server');

function request(port, method, path, payload = null) {
  return new Promise((resolve, reject) => {
    const data = payload ? JSON.stringify(payload) : null;
    const headers = {};
    if (data) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(data);
    }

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
    const healthRes = await request(port, 'GET', '/api/health');
    assert.strictEqual(healthRes.statusCode, 200);
    console.log('[PASS] GET /api/health -> 200 OK');

    const addRes = await request(port, 'POST', '/api/students', {
      rollNumber: 'CSE2499',
      name: 'Diya Joshi',
      email: 'diya@campus.edu',
      department: 'CSE',
      semester: 3,
    });
    assert.strictEqual(addRes.statusCode, 201);
    const studentId = addRes.body.data._id;
    console.log('[PASS] POST /api/students -> 201:', addRes.body.data.name);

    const listRes = await request(port, 'GET', '/api/students');
    assert.strictEqual(listRes.statusCode, 200);
    assert.strictEqual(listRes.body.count, 1);
    console.log('[PASS] GET /api/students -> 200 (count: 1)');

    const updRes = await request(port, 'PUT', `/api/students/${studentId}`, {
      semester: 4,
    });
    assert.strictEqual(updRes.statusCode, 200);
    assert.strictEqual(updRes.body.data.semester, 4);
    console.log('[PASS] PUT /api/students/:id -> semester updated to 4');

    const delRes = await request(port, 'DELETE', `/api/students/${studentId}`);
    assert.strictEqual(delRes.statusCode, 200);
    console.log('[PASS] DELETE /api/students/:id -> 200');

    console.log('\nAll Experiment 12 Backend tests passed!');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
