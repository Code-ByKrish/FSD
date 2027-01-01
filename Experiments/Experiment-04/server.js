require('dotenv').config();
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

let students = [
  { id: '1', name: 'Aarav Sharma', age: 19, department: 'CSE', semester: 3 },
  { id: '2', name: 'Priya Patel', age: 20, department: 'CSE', semester: 3 },
  { id: '3', name: 'Rohan Verma', age: 21, department: 'IT', semester: 3 },
];

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    department: String!
    semester: Int!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, department: String!, semester: Int!): Student!
    updateStudentAge(id: ID!, age: Int!): Student
    deleteStudent(id: ID!): String!
  }
`);

const rootValue = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,

  addStudent: ({ name, age, department, semester }) => {
    const newStudent = {
      id: String(students.length ? Math.max(...students.map((s) => Number(s.id))) + 1 : 1),
      name,
      age,
      department,
      semester,
    };
    students.push(newStudent);
    return newStudent;
  },

  updateStudentAge: ({ id, age }) => {
    const student = students.find((s) => s.id === id);
    if (!student) return null;
    student.age = age;
    return student;
  },

  deleteStudent: ({ id }) => {
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) return `Student with ID ${id} not found.`;
    students.splice(index, 1);
    return `Student with ID ${id} deleted successfully.`;
  },
};

function createApp() {
  const app = express();

  app.get('/', (_req, res) => {
    res.json({ message: 'GraphQL API ready. Visit /graphql for GraphiQL.' });
  });

  app.use(
    '/graphql',
    graphqlHTTP({
      schema,
      rootValue,
      graphiql: true,
    })
  );

  return app;
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3004;
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
  });
}

module.exports = { createApp };
