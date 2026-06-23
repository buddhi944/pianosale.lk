import server from '../dist/server/server.js'

function getRequestUrl(req) {
  const protocol = req.headers['x-forwarded-proto'] || 'https'
  const host = req.headers.host
  return `${protocol}://${host}${req.url}`
}

function getHeaders(req) {
  const headers = new Headers()
  for (const [key, value] of Object.entries(req.headers || {})) {
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item != null) headers.append(key, item)
      }
    } else if (value != null) {
      headers.set(key, value)
    }
  }
  return headers
}

function getRequestBody(req) {
  if (req.method === 'GET' || req.method === 'HEAD') return undefined
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

async function toNodeResponse(res, response) {
  res.statusCode = response.status
  response.headers.forEach((value, name) => {
    res.setHeader(name, value)
  })

  if (!response.body) {
    res.end()
    return
  }

  const reader = response.body.getReader()
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (value) res.write(Buffer.from(value))
  }

  res.end()
}

export default async function handler(req, res) {
  const url = getRequestUrl(req)
  const init = {
    method: req.method,
    headers: getHeaders(req),
    body: await getRequestBody(req),
  }
  const request = new Request(url, init)
  const response = await server.fetch(request)
  await toNodeResponse(res, response)
}
