const assert = require('assert');
const http = require('http');
const { connectDB, disconnectDB } = require('./config/db');
const { createApp } = require('./server');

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
    const createRes = await request(port, 'POST', '/students', {
      name: 'Aarav Sharma',
      email: 'aarav@university.edu',
      age: 20,
      department: 'CSE',
      semester: 3,
    });
    assert.strictEqual(createRes.statusCode, 201);
    const id = createRes.body.data._id;
    console.log('[PASS] POST /students -> 201:', createRes.body.data.name);

    const badRes = await request(port, 'POST', '/students', {
      name: 'A',
      email: 'invalid-email',
      age: 10,
    });
    assert.strictEqual(badRes.statusCode, 400);
    console.log('[PASS] POST /students (invalid input) -> 400:', badRes.body.error);

    const listRes = await request(port, 'GET', '/students');
    assert.strictEqual(listRes.statusCode, 200);
    assert.strictEqual(listRes.body.count, 1);
    console.log('[PASS] GET /students -> 200 (count: 1)');

    const oneRes = await request(port, 'GET', `/students/${id}`);
    assert.strictEqual(oneRes.statusCode, 200);
    assert.strictEqual(oneRes.body.data.email, 'aarav@university.edu');
    console.log('[PASS] GET /students/:id -> 200');

    const updRes = await request(port, 'PUT', `/students/${id}`, { age: 21 });
    assert.strictEqual(updRes.statusCode, 200);
    assert.strictEqual(updRes.body.data.age, 21);
    console.log('[PASS] PUT /students/:id -> 200 (updated age: 21)');

    const delRes = await request(port, 'DELETE', `/students/${id}`);
    assert.strictEqual(delRes.statusCode, 200);
    console.log('[PASS] DELETE /students/:id -> 200');

    const notFoundRes = await request(port, 'GET', `/students/${id}`);
    assert.strictEqual(notFoundRes.statusCode, 404);
    console.log('[PASS] GET /students/:id after delete -> 404');

    console.log('\nAll Experiment 9 REST API tests passed!');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
