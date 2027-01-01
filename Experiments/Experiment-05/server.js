const http = require('http');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key && !process.env[key]) process.env[key] = rest.join('=').trim();
  }
}

function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function createRoutingServer() {
  let students = [
    { id: 1, name: 'Aarav Sharma', course: 'B.Tech CSE', semester: 3 },
    { id: 2, name: 'Priya Patel', course: 'B.Tech CSE', semester: 3 },
  ];
  let nextId = 3;

  return http.createServer(async (req, res) => {
    const urlPath = req.url.split('?')[0];
    const method = req.method;
    const idMatch = urlPath.match(/^\/api\/students\/(\d+)$/);

    try {
      if (urlPath === '/api/students' && method === 'GET') {
        return sendJSON(res, 200, { count: students.length, data: students });
      }

      if (idMatch && method === 'GET') {
        const id = Number(idMatch[1]);
        const student = students.find((s) => s.id === id);
        if (!student) return sendJSON(res, 404, { error: 'Student not found' });
        return sendJSON(res, 200, { data: student });
      }

      if (urlPath === '/api/students' && method === 'POST') {
        const body = await parseRequestBody(req);
        if (!body.name || !body.course) {
          return sendJSON(res, 400, { error: 'name and course are required' });
        }
        const newStudent = {
          id: nextId++,
          name: body.name,
          course: body.course,
          semester: Number(body.semester) || 3,
        };
        students.push(newStudent);
        return sendJSON(res, 201, { message: 'Student created', data: newStudent });
      }

      if (idMatch && method === 'PUT') {
        const id = Number(idMatch[1]);
        const index = students.findIndex((s) => s.id === id);
        if (index === -1) return sendJSON(res, 404, { error: 'Student not found' });

        const body = await parseRequestBody(req);
        students[index] = {
          ...students[index],
          name: body.name ?? students[index].name,
          course: body.course ?? students[index].course,
          semester: body.semester !== undefined ? Number(body.semester) : students[index].semester,
        };
        return sendJSON(res, 200, { message: 'Student updated', data: students[index] });
      }

      if (idMatch && method === 'DELETE') {
        const id = Number(idMatch[1]);
        const index = students.findIndex((s) => s.id === id);
        if (index === -1) return sendJSON(res, 404, { error: 'Student not found' });

        const [deleted] = students.splice(index, 1);
        return sendJSON(res, 200, { message: 'Student deleted', data: deleted });
      }

      return sendJSON(res, 404, { error: 'Route not found', method, url: urlPath });
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  });
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3005;
  const HOST = process.env.HOST || '127.0.0.1';
  const server = createRoutingServer();
  server.listen(PORT, HOST, () => {
    console.log(`Node.js Routing Server running at http://${HOST}:${PORT}`);
  });
}

module.exports = { createRoutingServer };
