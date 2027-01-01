# Experiment 04: GraphQL API using Express-GraphQL

## Aim
To build a basic GraphQL API using `express` and `express-graphql` with schema definitions, queries, and mutations for student records.

## Requirements
- Visual Studio Code
- Node.js & npm
- `express`, `express-graphql`, `graphql@15`, `dotenv`

## Procedure
1. Define a GraphQL schema using `buildSchema()` with `Student`, `Query`, and `Mutation` types.
2. Implement `rootValue` resolvers for `students`, `student(id)`, `addStudent`, `updateStudentAge`, and `deleteStudent`.
3. Mount `graphqlHTTP({ schema, rootValue, graphiql: true })` on `/graphql`.
4. Test queries and mutations using `npm test`.

## Execution Commands
```powershell
cd Experiment-04
npm install
npm test
npm start
```

## Sample Input
```graphql
{
  students {
    id
    name
    age
    department
  }
}
```

## Expected Output
```text
[PASS] Query students: [{"id":"1","name":"Aarav Sharma","age":19,"department":"CSE"},...]
[PASS] Query student(id: "2"): {"id":"2","name":"Priya Patel","department":"CSE"}
[PASS] Mutation addStudent: {"id":"4","name":"Neha Singh","age":20}
[PASS] Mutation updateStudentAge: {"id":"1","name":"Aarav Sharma","age":22}
[PASS] Mutation deleteStudent: Student with ID 3 deleted successfully.
All Experiment 4 GraphQL tests passed!
```

## Result
Successfully created and tested a GraphQL API using `express` and `express-graphql`.

## Short Viva Questions
1. **What is the difference between a GraphQL Query and a Mutation?** A Query reads data; a Mutation creates, updates, or deletes data.
2. **What is GraphiQL?** An in-browser interactive IDE provided by `express-graphql` for testing GraphQL queries.
3. **Why is `graphql@15` used with `express-graphql@0.12.0`?** Because `express-graphql@0.12.0` requires `graphql` v14 or v15 as its peer dependency.
