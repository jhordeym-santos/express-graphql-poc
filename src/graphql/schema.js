import {
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from 'graphql'

import { authors } from '../data/authors.js'
import { books } from '../data/books.js'

const AuthorType = new GraphQLObjectType({
  name: 'Author',
  description: 'This represents an Author',
  fields: () => ({
    id: {
      type: GraphQLID,
    },
    name: {
      type: new GraphQLNonNull(GraphQLString),
    },
    books: {
      type: new GraphQLList(BookType),
      resolve: (author) => {
        return books.filter((book) => book.authorId === author.id) ?? []
      },
    },
  }),
})

const BookType = new GraphQLObjectType({
  name: 'Book',
  description: 'This represents a book written by an author',
  fields: () => ({
    id: {
      type: GraphQLID,
    },
    name: {
      type: new GraphQLNonNull(GraphQLString),
    },
    author: {
      type: AuthorType,
      resolve: (book) => {
        return authors.find((author) => author.id === book.authorId) ?? []
      },
    },
  }),
})

const RootQueryType = new GraphQLObjectType({
  name: 'Query',
  description: 'Root Query',
  fields: () => ({
    author: {
      type: AuthorType,
      description: 'A single Author',
      args: {
        id: {
          type: GraphQLID,
        },
      },
      resolve: (_parent, args) =>
        authors.find((author) => author.id === args.id),
    },
    authors: {
      type: new GraphQLList(AuthorType),
      description: 'List of All Authors',
      resolve: () => authors,
    },
    book: {
      type: BookType,
      description: 'A single Book',
      args: {
        id: {
          type: GraphQLID,
        },
      },
      resolve: (_parent, args) => books.find((book) => book.id === args.id),
    },
    books: {
      type: new GraphQLList(BookType),
      description: 'List of All Books',
      resolve: () => books,
    },
  }),
})

const RootMutationType = new GraphQLObjectType({
  name: 'Mutation',
  description: 'Root Mutation',
  fields: () => ({
    addBook: {
      type: BookType,
      description: 'Add a Book',
      args: {
        name: {
          type: new GraphQLNonNull(GraphQLString),
        },
        authorId: {
          type: new GraphQLNonNull(GraphQLString),
        },
      },
      resolve: (_parent, args) => {
        const newBook = {
          id: books.length + 1,
          name: args.name,
          authorId: args.authorId,
        }
        books.push(newBook)
        return newBook
      },
    },
    addAuthor: {
      type: AuthorType,
      description: 'Add an Author',
      args: {
        name: {
          type: new GraphQLNonNull(GraphQLString),
        },
      },
      resolve: (_parent, args) => {
        const newAuthor = {
          id: authors.length + 1,
          name: args.name,
        }
        authors.push(newAuthor)
        return newAuthor
      },
    },
  }),
})

export const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: RootMutationType,
})
