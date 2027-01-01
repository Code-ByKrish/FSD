const assert = require('assert');
const http = require('http');
const { createRoutingServer } = require('./server');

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
  const server = createRoutingServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const getAll = await request(port, 'GET', '/api/students');
    assert.strictEqual(getAll.statusCode, 200);
    assert.strictEqual(getAll.body.count, 2);
    console.log('[PASS] GET /api/students:', JSON.stringify(getAll.body));

    const created = await request(port, 'POST', '/api/students', {
      name: 'Kabir Mehta',
      course: 'B.Tech IT',
      semester: 3,
    });
    assert.strictEqual(created.statusCode, 201);
    assert.strictEqual(created.body.data.id, 3);
    console.log('[PASS] POST /api/students:', JSON.stringify(created.body));

    const getOne = await request(port, 'GET', '/api/students/3');
    assert.strictEqual(getOne.statusCode, 200);
    assert.strictEqual(getOne.body.data.name, 'Kabir Mehta');
    console.log('[PASS] GET /api/students/3:', JSON.stringify(getOne.body));

    const updated = await request(port, 'PUT', '/api/students/3', {
      name: 'Kabir Mehta',
      course: 'B.Tech CSE',
      semester: 4,
    });
    assert.strictEqual(updated.statusCode, 200);
    assert.strictEqual(updated.body.data.course, 'B.Tech CSE');
    console.log('[PASS] PUT /api/students/3:', JSON.stringify(updated.body));

    const deleted = await request(port, 'DELETE', '/api/students/3');
    assert.strictEqual(deleted.statusCode, 200);
    console.log('[PASS] DELETE /api/students/3:', JSON.stringify(deleted.body));

    const missing = await request(port, 'GET', '/api/students/3');
    assert.strictEqual(missing.statusCode, 404);
    console.log('[PASS] GET /api/students/3 after delete -> 404');

    console.log('\nAll Experiment 5 Node.js Routing tests passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
