# Experiment 10: GitHub Project Upload & Documentation

## Aim
To prepare a GitHub-ready Node.js project with `.gitignore`, `.env.example`, project structure documentation, and Git commands to push to GitHub.

## Requirements
- Visual Studio Code
- Git & GitHub account
- Node.js & npm

## Procedure
1. Create `.gitignore` to exclude `node_modules/` and `.env` files.
2. Provide `.env.example` for environment variable templates.
3. Document installation steps, screenshot placeholders, and Git push commands in `README.md`.
4. Verify the sample application runs with `npm start`.

## Execution Commands
```powershell
cd Experiment-10
npm start
```

GitHub upload commands:
```powershell
git init
git status
git add .
git commit -m "feat: initial commit for Experiment 10"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## Sample Input
`.env`:
```env
PORT=3010
APP_ENV=development
```

## Expected Output
```text
Experiment 10: GitHub-Ready Project
Environment: development
Configured Port: 3010
Project is clean, documented, and ready for Git version control.
```

## Result
Successfully prepared a GitHub-ready project with proper `.gitignore`, documentation, and Git workflow commands.

## Short Viva Questions
1. **Why should `.env` and `node_modules/` be in `.gitignore`?** `.env` contains sensitive configuration/secrets, and `node_modules/` is large and reproducible via `npm install`.
2. **What is the difference between `git add .` and `git commit`?** `git add .` stages changes for commit; `git commit` records the staged snapshot into Git history.
3. **What does `git push -u origin main` do?** Pushes the local `main` branch to the `origin` remote and sets it as the upstream tracking branch.
