# Full Stack Development (FSD)

Coursework repository containing **Assignments (1–4)** and **Experiments (01–12)** for Full Stack Development (B.Tech CSE Semester 3), covering core Node.js, Express.js, GraphQL, MongoDB/Mongoose, React (Vite), and Docker.

## Tech Stack

- **Runtime & Package Manager**: Node.js, npm
- **Backend**: Core Node.js (`http`, `fs`, `events`), Express.js, GraphQL (`express-graphql`, `graphql`)
- **Database**: MongoDB (`mongodb`, `mongoose`), `mongodb-memory-server` (for testing/in-memory fallback)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, React 19 + Vite 6
- **DevOps & Config**: `dotenv`, `cors`, Docker, Docker Compose, Render (`render.yaml`)

## Project Structure

```text
FSD/
├── package.json                  # Root manifest (Express for Assignments)
├── Assignments/
│   ├── Assignment 1/             # Express REST API: In-memory product catalog
│   ├── Assignment 2/             # Express + static frontend: Book catalog (/api/books)
│   ├── Assignment 3/             # Native Node.js http.createServer() routing & headers
│   └── Assignment 4/             # Express + GraphQL railway booking API
└── Experiments/
    ├── README.md                 # Detailed index of all 12 experiments
    ├── Experiment-01/            # Node.js Events & Event Loop
    ├── Experiment-02/            # File System (fs) Sync & Async CRUD
    ├── Experiment-03/            # Native HTTP Server & Routes
    ├── Experiment-04/            # GraphQL API (express-graphql)
    ├── Experiment-05/            # Node.js HTTP CRUD Routing
    ├── Experiment-06/            # Express Static HTML Server
    ├── Experiment-07/            # MongoDB Setup (studentDB)
    ├── Experiment-08/            # MongoDB CRUD Queries
    ├── Experiment-09/            # Express + Mongoose MVC REST API
    ├── Experiment-10/            # GitHub-Ready Project Template
    ├── Experiment-11/            # Dockerized Node.js + MongoDB App
    └── Experiment-12/            # Full-Stack Student Management System (MERN + Docker + Render)
```

## Running Locally

### Assignments (1–4)

Install dependencies at the root and run any assignment server:

```powershell
npm install
node "Assignments\Assignment 1\server.js"
```

- Assignments 1–3 listen on port `3000` by default.
- Assignment 4 listens on port `4000` by default.

### Experiments (01–11)

Each experiment is self-contained with its own `package.json`, `.env`, and `README.md`:

```powershell
cd Experiments\Experiment-09
npm install
npm test
npm start
```

### Experiment 12 (Student Management System)

**Run Backend & Frontend manually:**

```powershell
# Terminal 1 - Backend (http://localhost:5000)
cd Experiments\Experiment-12\backend
npm install
npm test
npm start

# Terminal 2 - Frontend (http://localhost:5173)
cd Experiments\Experiment-12\frontend
npm install
npm run dev
```

**Or run with Docker Compose:**

```powershell
cd Experiments\Experiment-12
docker compose up --build -d
```

This starts MongoDB (`27017`), the Express backend (`5000`), and the frontend (`3000`).
