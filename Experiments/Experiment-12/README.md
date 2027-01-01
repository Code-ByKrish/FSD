# Experiment 12: Student Management System (React, Express, MongoDB, Docker & Render)

## Aim
To build a full-stack Student Management System using React (Vite), Express.js, and MongoDB supporting Add, View, Update, and Delete operations, along with Docker and Render deployment configurations.

## Requirements
- Visual Studio Code
- Node.js & npm
- MongoDB
- Backend: `express`, `mongoose`, `cors`, `dotenv`
- Frontend: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`
- DevOps: `Dockerfile`, `docker-compose.yml`, `render.yaml`

## Procedure
1. Build the Express + Mongoose REST API (`GET /api/students`, `POST /api/students`, `PUT /api/students/:id`, `DELETE /api/students/:id`).
2. Build the React + Vite frontend (`App.jsx`) to add, view, edit, and delete student records.
3. Add `Dockerfile` for backend and frontend, `docker-compose.yml` for multi-container orchestration, and `render.yaml` for Render deployment.
4. Test backend CRUD integration (`npm test`) and frontend production build (`npm run build`).

## Execution Commands
Backend:
```powershell
cd Experiment-12\backend
npm install
npm test
npm start
```
Frontend:
```powershell
cd Experiment-12\frontend
npm install
npm run dev
npm run build
```
Docker Compose:
```powershell
cd Experiment-12
docker compose up --build -d
```

## Sample Input
`POST /api/students`:
```json
{
  "rollNumber": "CSE2499",
  "name": "Diya Joshi",
  "email": "diya@campus.edu",
  "department": "CSE",
  "semester": 3
}
```

## Expected Output
Backend (`npm test`):
```text
[PASS] GET /api/health -> 200 OK
[PASS] POST /api/students -> 201: Diya Joshi
[PASS] GET /api/students -> 200 (count: 1)
[PASS] PUT /api/students/:id -> semester updated to 4
[PASS] DELETE /api/students/:id -> 200
All Experiment 12 Backend tests passed!
```
Frontend (`npm run build`):
```text
dist/index.html
dist/assets/...
built in ...s
```

## Result
Successfully built, tested, and verified the Student Management System using React, Express, and MongoDB with Docker and Render configurations.

## Short Viva Questions
1. **Why is `cors` needed between React and Express?** Because React (`localhost:5173`) and Express (`localhost:5000`) run on different origins/ports during development.
2. **What is Vite's role in the frontend?** Vite provides a fast development server and bundles React code into optimized static files (`dist/`) for production.
3. **What is `render.yaml` used for?** It is a Render Blueprint file that defines the backend Web Service and frontend Static Site for automated deployment.
