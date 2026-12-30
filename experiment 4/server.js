const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

// Define GraphQL schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, course: String!): Student
  }
`);

// Sample in-memory data
const studentsData = [
  { id: '1', name: 'Aarav Sharma', age: 21, course: 'B.Tech CSE' },
  { id: '2', name: 'Priya Verma', age: 20, course: 'BCA' },
];

// Root resolver
const root = {
  hello: () => 'Hello from GraphQL API!',
  students: () => studentsData,
  student: ({ id }) => studentsData.find((s) => s.id === id),
  addStudent: ({ name, age, course }) => {
    const newStudent = {
      id: String(studentsData.length + 1),
      name,
      age,
      course,
    };
    studentsData.push(newStudent);
    return newStudent;
  },
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true, // Interactive GraphiQL UI at http://localhost:4000/graphql
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
