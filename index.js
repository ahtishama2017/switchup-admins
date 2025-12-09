const express = require('express');
const { ApolloServer, gql } = require('apollo-server-express');

// Temporary in-memory database
let users = [];
let items = [];

const typeDefs = gql`
  type User {
    id: ID
    name: String
    email: String
  }

  type Item {
    id: ID
    name: String
    description: String
    owner: String
  }

  type Query {
    getUsers: [User]
    getItems: [Item]
  }

  type Mutation {
    addUser(name: String!, email: String!): User
    addItem(name: String!, description: String!, owner: String!): Item
  }
`;

const resolvers = {
  Query: {
    getUsers: () => users,
    getItems: () => items,
  },
  Mutation: {
    addUser: (_, { name, email }) => {
      const newUser = { id: users.length + 1, name, email };
      users.push(newUser);
      return newUser;
    },
    addItem: (_, { name, description, owner }) => {
      const newItem = { id: items.length + 1, name, description, owner };
      items.push(newItem);
      return newItem;
    },
  },
};

async function startServer() {
  const app = express();
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  app.listen(4000, () => {
    console.log('Server running at http://localhost:4000/graphql');
  });
}

startServer();
