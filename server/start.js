import { createReadStream, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { createApi } from './api.js'

const api = createApi(process.env)
const root = resolve('dist')
const index = resolve(root, 'index.html')
statSync(index)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon' }

const server = createServer((req, res) => {
  let path
  try { path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname) }
  catch { res.writeHead(400).end(); return }
  if (path.startsWith('/api/')) { void api.handle(req, res); return }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return }
  let file = resolve(root, '.' + path)
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(404).end(); return }
  if (file === root || !statSync(file, { throwIfNoEntry: false })?.isFile()) {
    if (extname(path)) { res.writeHead(404).end(); return }
    file = index
  }
  res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cache-Control', file === index ? 'no-cache' : 'public, max-age=3600')
  if (req.method === 'HEAD') { res.end(); return }
  const stream = createReadStream(file)
  stream.on('error', () => res.destroy())
  stream.pipe(res)
})
server.listen(Number(process.env.PORT || 5173), process.env.HOST || '127.0.0.1')
