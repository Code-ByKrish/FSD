# Experiment 06: Express Static HTML Server

## Aim
To create an Express.js application that serves static HTML pages (`Home`, `About`, `Contact`) with CSS styling and navigation.

## Requirements
- Visual Studio Code
- Node.js & npm
- `express`, `dotenv`

## Procedure
1. Create HTML pages (`index.html`, `about.html`, `contact.html`) and `styles.css` inside `public/`.
2. Configure `express.static()` middleware to serve static files.
3. Add routes for `/`, `/about`, and `/contact` using `res.sendFile()`.
4. Run `npm test` to verify all routes return `200 OK`.

## Execution Commands
```powershell
cd Experiment-06
npm install
npm test
npm start
```

## Sample Input
Browser / HTTP requests to:
- `http://localhost:3006/`
- `http://localhost:3006/about`
- `http://localhost:3006/contact`

## Expected Output
```text
[PASS] GET / -> 200 OK (Home Page)
[PASS] GET /about -> 200 OK (About Page)
[PASS] GET /contact -> 200 OK (Contact Page)
[PASS] GET /styles.css -> 200 OK (Stylesheet)
All Experiment 6 Express HTML Server tests passed!
```

## Result
Successfully built and verified an Express static HTML server with Home, About, and Contact pages.

## Short Viva Questions
1. **What does `express.static('public')` do?** It serves static assets such as HTML, CSS, images, and client-side JS directly from the `public` directory.
2. **Why use `path.join(__dirname, ...)` with `res.sendFile()`?** `res.sendFile()` requires an absolute file path, and `path.join` builds it safely across OS platforms.
3. **What is middleware in Express?** Functions with access to `req`, `res`, and `next` that run during the request-response cycle.
