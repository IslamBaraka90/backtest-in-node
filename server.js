import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { report, coverage } from './src/report.js'
import { execute, ticket } from './src/fill.js'
import { sessions } from './src/prices.js'

const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' }
const port = Number(process.env.PORT || 4321)

createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'"
  )
  const send = (data) => {
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(data))
  }
  try {
    if (
      req.method !== 'GET' ||
      !['localhost', '127.0.0.1'].includes(req.headers.host?.split(':')[0])
    ) {
      res.writeHead(403).end()
      return
    }
    const { pathname, searchParams: q } = new URL(req.url, 'http://localhost')
    if (pathname === '/report')
      return send(await report(q.get('symbol') || 'DEMO', q.get('open')))
    if (pathname === '/coverage') {
      const day = q.get('day')
      if (!sessions().includes(day)) throw Error('Choose a trading day')
      return send(await coverage(day))
    }
    if (pathname === '/order') {
      const number = Number(q.get('available'))
      if (!Number.isInteger(number) || number < 0 || number > 100)
        throw Error('Choose 0 to 100')
      return send(execute({ ...ticket, available: number }))
    }
    const path = pathname === '/' ? '/index.html' : pathname
    if (!/^\/(fonts\/)?[\w-]+\.(html|js|css|woff2)$/.test(path)) {
      res.writeHead(404).end()
      return
    }
    const file = await readFile(new URL('./web' + path, import.meta.url))
    res.setHeader('Content-Type', types[path.split('.').at(-1)])
    res.end(file)
  } catch (error) {
    res.statusCode = 400
    send({
      error:
        error.code === 'ENOENT' ? 'Run node fetch.js for this symbol first.' : error.message
    })
  }
}).listen(port, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + port))
