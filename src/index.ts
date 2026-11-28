import { serve } from '@hono/node-server'
import app from './server.js'

const PORT = Number(process.env.PORT) || 3002

serve({ fetch: app.fetch, port: PORT }, (info) => {
  console.log(`Conformance-as-a-Service listening on :${info.port}`)
})