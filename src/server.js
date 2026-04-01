import express from 'express'

import { createHandler } from 'graphql-http/lib/use/express'
import { ruruHTML } from 'ruru/server'
import { schema } from './graphql/schema.js'

const app = express()

app.all('/graphql', createHandler({ schema }))

app.get('/', (_req, res) => {
  res.type('html')
  res.end(ruruHTML({
    endpoint: '/graphql'
  }))
})

app.listen(4000, () => {
  console.log("🚀 ~ Server running in localhost:4000")
})
