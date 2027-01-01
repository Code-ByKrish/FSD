# Experiment 09: REST API using Express and MongoDB

## Aim
To build a RESTful API using Express.js and MongoDB (Mongoose) with `models`, `controllers`, `routes`, input validation, and error handling.

## Requirements
- Visual Studio Code
- Node.js & npm
- `express`, `mongoose`, `dotenv`

## Procedure
1. Configure MongoDB connection in `config/db.js`.
2. Define `Student` Mongoose schema with validation rules in `models/Student.js`.
3. Implement CRUD controllers in `controllers/studentController.js`.
4. Map `POST /students`, `GET /students`, `GET /students/:id`, `PUT /students/:id`, and `DELETE /students/:id` in `routes/studentRoutes.js`.
5. Run `npm test` to verify all endpoints and error handling.

## Execution Commands
```powershell
cd Experiment-09
npm install
npm test
npm start
```

## Sample Input
`POST /students`:
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@university.edu",
  "age": 20,
  "department": "CSE",
  "semester": 3
}
```

## Expected Output
```text
[PASS] POST /students -> 201: Aarav Sharma
[PASS] POST /students (invalid input) -> 400: Validation failed
[PASS] GET /students -> 200 (count: 1)
[PASS] GET /students/:id -> 200
[PASS] PUT /students/:id -> 200 (updated age: 21)
[PASS] DELETE /students/:id -> 200
[PASS] GET /students/:id after delete -> 404
All Experiment 9 REST API tests passed!
```

## Result
Successfully built and tested a REST API connected to MongoDB using Express and Mongoose.

## Short Viva Questions
1. **What is Mongoose?** An Object Data Modeling (ODM) library for MongoDB and Node.js that provides schemas and validation.
2. **Why validate `mongoose.Types.ObjectId.isValid(id)`?** To return a clean `400 Bad Request` instead of a CastError when an invalid ID is passed.
3. **What is REST?** Representational State Transfer, an architectural style using standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) on resource URLs.
