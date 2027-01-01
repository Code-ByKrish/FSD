# Experiment 11: Dockerize Node.js and MongoDB Application

## Aim
To containerize a Node.js + Express + MongoDB application using `Dockerfile` and `docker-compose.yml` and verify database connectivity.

## Requirements
- Visual Studio Code
- Node.js & npm
- Docker Desktop (for container execution)
- `express`, `mongoose`, `dotenv`

## Procedure
1. Write `Dockerfile` using `node:20-alpine` to build the Node.js application image.
2. Define `mongo` (`mongo:7`) and `app` services in `docker-compose.yml` with environment variables and healthchecks.
3. Implement `/health`, `GET /students`, and `POST /students` in `server.js`.
4. Verify application and MongoDB connectivity using `npm test` (or `docker compose up --build`).

## Execution Commands
Local verification:
```powershell
cd Experiment-11
npm install
npm test
```
Docker Compose (when Docker Desktop is running):
```powershell
docker compose up --build -d
docker compose ps
docker compose down
```

## Sample Input
`POST /students`:
```json
{
  "name": "Docker Student",
  "department": "CSE"
}
```

## Expected Output
```text
[PASS] GET /health -> database connected
[PASS] POST /students -> saved to MongoDB
[PASS] GET /students -> count: 1
All Experiment 11 application tests passed!
```

## Result
Successfully created Docker and Docker Compose configurations and verified the Node.js and MongoDB application.

## Short Viva Questions
1. **What is the difference between a Docker image and a container?** An image is a read-only template; a container is a running instance of an image.
2. **Why do we use `depends_on` with `condition: service_healthy`?** To ensure MongoDB is ready to accept connections before the Node.js app starts.
3. **Why use a named Docker volume (`mongo_data`)?** To persist MongoDB data even when containers are stopped or recreated.
