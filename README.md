# Simple GraphQL playground built in Express

A project where we can show case GraphQL API functionalities built in Express

## Requirements

Node + PNPM (recommended)

## Getting started

```bash
# Installing node dependencies
pnpm i

# Running the server with node
pnpm run dev

# Running the server with nodemon
pnpm run dev:watch

# Running GraphiQL
pnpm run graphi

```

## Dependencies/Packages

- Handles GraphQL Schema, types, queries & mutations
  - [graphql-js](https://github.com/graphql/graphql-js)

- Servers the GraphQL Schema as an HTTP Endpoint
  - [graphql-http](https://github.com/graphql/graphql-http)

- Enables a GraphQL IDE in the browser
  - [ruru](https://grafast.org/ruru)
