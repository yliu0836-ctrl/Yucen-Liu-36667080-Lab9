import { createServer } from 'node:http'

const response = JSON.stringify({ count: 2, source: 'Firestore books collection (local test)' })

createServer((req, res) => {
  if (req.url !== '/countBooks' || req.method !== 'GET') {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Not found' }))
    return
  }

  res.writeHead(200, {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  })
  res.end(response)
}).listen(8787, () => {
  console.log('countBooks test function listening on http://localhost:8787/api/countBooks')
})
