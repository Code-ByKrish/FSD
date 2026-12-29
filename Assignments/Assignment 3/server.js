const http = require("http");
const os = require("os");
const { URL } = require("url");

const PORT = process.env.PORT || 3000;
const HOST = "localhost";
const startedAt = Date.now();

function setCommonHeaders(res, contentType, cacheControl, extraHeaders = {}) {
  res.setHeader("Content-Type", contentType);
  res.setHeader("Cache-Control", cacheControl);
  res.setHeader("X-Powered-By", "Node.js-HTTP-Server");

  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value);
  }
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // 1. GET / -> Plain text greeting with 200
  if (method === "GET" && pathname === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=60",
      "X-Route-Handler": "plain-text-greeting",
    });
    return res.end("Hello! Welcome to the Node.js HTTP Server.\n");
  }

  // 2. GET /about -> Simple HTML page with custom headers
  if (method === "GET" && pathname === "/about") {
    setCommonHeaders(res, "text/html; charset=utf-8", "public, max-age=300", {
      "X-Page-Type": "about-page",
      "X-Server-Region": "local-dev",
    });
    res.statusCode = 200;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About - Node.js HTTP Server</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 720px; margin: 48px auto; padding: 0 16px; line-height: 1.6; }
    code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; }
  </style>
</head>
<body>
  <h1>About This Server</h1>
  <p>Built with Node.js's native <code>http.createServer()</code> module without external frameworks.</p>
  <ul>
    <li><code>GET /</code> — Plain text greeting</li>
    <li><code>GET /about</code> — HTML page with custom headers</li>
    <li><code>GET /info</code> — Server &amp; request metadata in JSON</li>
  </ul>
</body>
</html>`;
    return res.end(html);
  }

  // 3. GET /info -> Server & request metadata in JSON
  if (method === "GET" && pathname === "/info") {
    const metadata = {
      status: "ok",
      server: {
        nodeVersion: process.version,
        platform: os.platform(),
        architecture: os.arch(),
        pid: process.pid,
        uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
        port: PORT,
      },
      request: {
        method,
        path: pathname,
        query: Object.fromEntries(parsedUrl.searchParams.entries()),
        userAgent: req.headers["user-agent"] || "unknown",
        host: req.headers.host || `${HOST}:${PORT}`,
      },
      timestamp: new Date().toISOString(),
    };

    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Metadata-Version": "1.0",
    });
    return res.end(JSON.stringify(metadata, null, 2));
  }

  // 4. ANY /* -> 404 Not Found with error message
  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Error-Code": "NOT_FOUND",
  });
  return res.end(
    JSON.stringify(
      {
        error: "Not Found",
        message: `Cannot ${method} ${pathname}`,
        availableRoutes: ["GET /", "GET /about", "GET /info"],
      },
      null,
      2
    )
  );
});

server.listen(PORT, HOST, () => {
  console.log(`HTTP Server running at http://${HOST}:${PORT}`);
});