# Experiment 05: Node.js HTTP Routing (GET, POST, PUT, DELETE)

## Aim
To implement HTTP routing in Node.js handling `GET`, `POST`, `PUT`, and `DELETE` methods for CRUD operations on an in-memory student array.

## Requirements
- Visual Studio Code
- Node.js & npm
- Built-in `http` module

## Procedure
1. Create an HTTP server that inspects `req.method` and `req.url`.
2. Implement `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PUT /api/students/:id`, and `DELETE /api/students/:id`.
3. Parse JSON request bodies for `POST` and `PUT` and return JSON responses.
4. Run `npm test` to verify all four HTTP methods.

## Execution Commands
```powershell
cd Experiment-05
npm test
npm start
```

## Sample Input
`POST /api/students`:
```json
{
  "name": "Kabir Mehta",
  "course": "B.Tech IT",
  "semester": 3
}
```

## Expected Output
```text
[PASS] GET /api/students: {"count":2,"data":[...]}
[PASS] POST /api/students: {"message":"Student created","data":{"id":3,"name":"Kabir Mehta",...}}
[PASS] GET /api/students/3: {"data":{"id":3,"name":"Kabir Mehta",...}}
[PASS] PUT /api/students/3: {"message":"Student updated","data":{"id":3,"name":"Kabir Mehta","course":"B.Tech CSE","semester":4}}
[PASS] DELETE /api/students/3: {"message":"Student deleted","data":{...}}
[PASS] GET /api/students/3 after delete -> 404
All Experiment 5 Node.js Routing tests passed!
```

## Result
Successfully implemented and tested all four HTTP CRUD routes (`GET`, `POST`, `PUT`, `DELETE`) in Node.js.

## Short Viva Questions
1. **How is the request body read in core Node.js `http`?** By collecting `'data'` chunks from `req` and parsing them on the `'end'` event.
2. **What is the difference between `PUT` and `POST`?** `POST` creates a new resource (`201`); `PUT` updates an existing resource (`200`).
3. **Why do we strip query strings from `req.url`?** So `/api/students?page=1` still matches the `/api/students` route path.
