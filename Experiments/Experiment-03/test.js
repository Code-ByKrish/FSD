const assert = require('assert');
const http = require('http');
const { createAppServer } = require('./server');

function makeRequest(port, path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, path, method }, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
    });
    req.on('error', reject);
    req.end();
  });
}

async function runTests() {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  console.log(`Test server started on http://127.0.0.1:${port}`);

  try {
    const home = await makeRequest(port, '/');
    assert.strictEqual(home.statusCode, 200);
    assert.strictEqual(home.body, 'Hello World');
    console.log('[PASS] GET / -> 200:', home.body);

    const about = await makeRequest(port, '/about');
    assert.strictEqual(about.statusCode, 200);
    assert.ok(about.headers['content-type'].includes('text/html'));
    console.log('[PASS] GET /about -> 200:', about.body);

    const status = await makeRequest(port, '/api/status');
    assert.strictEqual(status.statusCode, 200);
    assert.strictEqual(JSON.parse(status.body).status, 'OK');
    console.log('[PASS] GET /api/status -> 200:', status.body);

    const notFound = await makeRequest(port, '/unknown');
    assert.strictEqual(notFound.statusCode, 404);
    console.log('[PASS] GET /unknown -> 404:', notFound.body);

    const methodNotAllowed = await makeRequest(port, '/', 'POST');
    assert.strictEqual(methodNotAllowed.statusCode, 405);
    console.log('[PASS] POST / -> 405:', methodNotAllowed.body);

    console.log('\nAll Experiment 3 HTTP Server tests passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
