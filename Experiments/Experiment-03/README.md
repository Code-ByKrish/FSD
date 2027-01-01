# Experiment 03: Node.js HTTP Server

## Aim
To create an HTTP server using `http.createServer()`, respond with `"Hello World"`, return appropriate HTTP headers and status codes, and test multiple routes.

## Requirements
- Visual Studio Code
- Node.js & npm
- Built-in `http` module

## Procedure
1. Import Node.js `http` module and create a server with `http.createServer()`.
2. Handle `GET /` (`200 OK`, `Hello World`), `GET /about` (`200 OK`, HTML), `GET /api/status` (`200 OK`, JSON), `404` for unknown routes, and `405` for non-GET methods.
3. Run automated route tests using `test.js`.

## Execution Commands
```powershell
cd Experiment-03
npm test
npm start
```

## Sample Input
- `GET http://127.0.0.1:3003/`
- `GET http://127.0.0.1:3003/about`
- `GET http://127.0.0.1:3003/api/status`

## Expected Output
```text
[PASS] GET / -> 200: Hello World
[PASS] GET /about -> 200: <h1>About Experiment 3</h1><p>Built with Node.js core http module.</p>
[PASS] GET /api/status -> 200: {"status":"OK",...}
[PASS] GET /unknown -> 404: {"error":"Route Not Found","requestedUrl":"/unknown"}
[PASS] POST / -> 405: {"error":"Method Not Allowed","method":"POST"}
All Experiment 3 HTTP Server tests passed!
```

## Result
Successfully created an HTTP server using `http.createServer()` with proper status codes, headers, and route handling.

## Short Viva Questions
1. **What does `res.writeHead(200, { 'Content-Type': 'text/plain' })` do?** Sets the HTTP response status code and headers before sending the body.
2. **What do HTTP status codes `200`, `404`, and `405` mean?** `200` is OK, `404` is Not Found, and `405` is Method Not Allowed.
3. **What is the role of `res.end()`?** Signals that all response headers and body have been sent and completes the response.
