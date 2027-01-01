const assert = require('assert');
const http = require('http');
const { createApp } = require('./server');

function fetchPage(port, path) {
  return new Promise((resolve, reject) => {
    http.get({ hostname: '127.0.0.1', port, path }, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

async function runTests() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();

  try {
    const home = await fetchPage(port, '/');
    assert.strictEqual(home.statusCode, 200);
    assert.ok(home.body.includes('Welcome to the Home Page'));
    console.log('[PASS] GET / -> 200 OK (Home Page)');

    const about = await fetchPage(port, '/about');
    assert.strictEqual(about.statusCode, 200);
    assert.ok(about.body.includes('About This Project'));
    console.log('[PASS] GET /about -> 200 OK (About Page)');

    const contact = await fetchPage(port, '/contact');
    assert.strictEqual(contact.statusCode, 200);
    assert.ok(contact.body.includes('Contact Us'));
    console.log('[PASS] GET /contact -> 200 OK (Contact Page)');

    const css = await fetchPage(port, '/styles.css');
    assert.strictEqual(css.statusCode, 200);
    assert.ok(css.headers['content-type'].includes('text/css'));
    console.log('[PASS] GET /styles.css -> 200 OK (Stylesheet)');

    console.log('\nAll Experiment 6 Express HTML Server tests passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
