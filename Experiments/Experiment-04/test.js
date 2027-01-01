const assert = require('assert');
const http = require('http');
const { createApp } = require('./server');

function graphqlRequest(port, query) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ query });
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: '/graphql',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(data) }));
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function runTests() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();

  try {
    const allRes = await graphqlRequest(port, '{ students { id name age department } }');
    assert.strictEqual(allRes.statusCode, 200);
    assert.strictEqual(allRes.body.data.students.length, 3);
    console.log('[PASS] Query students:', JSON.stringify(allRes.body.data.students));

    const oneRes = await graphqlRequest(port, '{ student(id: "2") { id name department } }');
    assert.strictEqual(oneRes.body.data.student.name, 'Priya Patel');
    console.log('[PASS] Query student(id: "2"):', JSON.stringify(oneRes.body.data.student));

    const addRes = await graphqlRequest(
      port,
      'mutation { addStudent(name: "Neha Singh", age: 20, department: "CSE", semester: 3) { id name age } }'
    );
    assert.strictEqual(addRes.body.data.addStudent.name, 'Neha Singh');
    console.log('[PASS] Mutation addStudent:', JSON.stringify(addRes.body.data.addStudent));

    const updRes = await graphqlRequest(
      port,
      'mutation { updateStudentAge(id: "1", age: 22) { id name age } }'
    );
    assert.strictEqual(updRes.body.data.updateStudentAge.age, 22);
    console.log('[PASS] Mutation updateStudentAge:', JSON.stringify(updRes.body.data.updateStudentAge));

    const delRes = await graphqlRequest(port, 'mutation { deleteStudent(id: "3") }');
    assert.ok(delRes.body.data.deleteStudent.includes('deleted successfully'));
    console.log('[PASS] Mutation deleteStudent:', delRes.body.data.deleteStudent);

    console.log('\nAll Experiment 4 GraphQL tests passed!');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
