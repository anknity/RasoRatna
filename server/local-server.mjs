import 'dotenv/config'
import http from 'node:http'
import { pingCloudinary } from './cloudinary.mjs'
import { getDb } from './db.mjs'
import { handleApiRequest } from './router.mjs'

const PORT = Number(process.env.API_PORT || 8787)

const server = http.createServer(async (nodeReq, nodeRes) => {
  try {
    const url = `http://${nodeReq.headers.host || `127.0.0.1:${PORT}`}${nodeReq.url || '/'}`
    const chunks = []
    for await (const chunk of nodeReq) chunks.push(chunk)
    const body = chunks.length > 0 ? Buffer.concat(chunks) : undefined

    const headers = new Headers()
    for (const [k, v] of Object.entries(nodeReq.headers)) {
      if (v === undefined) continue
      if (Array.isArray(v)) headers.set(k, v.join(', '))
      else headers.set(k, String(v))
    }

    const webReq = new Request(url, {
      method: nodeReq.method,
      headers,
      body: nodeReq.method === 'GET' || nodeReq.method === 'HEAD' ? undefined : body,
    })

    const webRes = await handleApiRequest(webReq)
    nodeRes.statusCode = webRes.status
    webRes.headers.forEach((value, key) => {
      nodeRes.setHeader(key, value)
    })
    const buf = Buffer.from(await webRes.arrayBuffer())
    nodeRes.end(buf)
  } catch (err) {
    console.error('[local-api-server]', err)
    nodeRes.statusCode = 500
    nodeRes.setHeader('Content-Type', 'application/json')
    nodeRes.end(JSON.stringify({ message: 'Local API server failure' }))
  }
})

server.listen(PORT, '127.0.0.1', async () => {
  console.log(`[shree-ratna-api] listening on http://127.0.0.1:${PORT}`)

  await Promise.all([
    (async () => {
      try {
        const db = await getDb()
        await db.command({ ping: 1 })
        console.log(`[shree-ratna-api] MongoDB connected (db: ${db.databaseName})`)
      } catch (err) {
        console.error(`[shree-ratna-api] MongoDB connection failed: ${err?.message || err}`)
      }
    })(),
    (async () => {
      try {
        const cloud = await pingCloudinary()
        if (cloud.ok) {
          console.log(`[shree-ratna-api] Cloudinary connected (cloud: ${cloud.cloudName})`)
        } else {
          console.warn(`[shree-ratna-api] Cloudinary not configured (${cloud.reason})`)
        }
      } catch (err) {
        console.error(`[shree-ratna-api] Cloudinary connection failed: ${err?.message || err}`)
      }
    })(),
  ])

  console.log(
    `[shree-ratna-api] Admin panel ready -> http://127.0.0.1:5173/admin (ID: ${process.env.ADMIN_USER || 'shreeraso_admin'})`
  )
})
