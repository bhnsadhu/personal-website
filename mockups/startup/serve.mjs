import http from 'node:http'
import { lstat, readFile, realpath } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const source = path.dirname(fileURLToPath(import.meta.url))
const repository = path.resolve(source, '../..')
const entryFiles = ['index.html', 'styles.css', 'interactions.js']
const baseUrl = '/mockups/startup/'
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.pdf': 'application/pdf',
}

async function allowedFiles() {
  const allowed = new Map(entryFiles.map((entry) => [`${baseUrl}${entry}`, path.join(source, entry)]))
  for (const entry of entryFiles) {
    let contents
    try {
      const filename = path.join(source, entry)
      if (!(await lstat(filename)).isFile()) continue
      contents = await readFile(filename, 'utf8')
    } catch (error) {
      if (error.code === 'ENOENT') continue
      throw error
    }
    for (const [reference] of contents.matchAll(/(?:\.\.\/\.\.\/public\/|\.\/assets\/)[^\s"'`()<>?#;,]+/g)) {
      const isPublic = reference.startsWith('../../public/')
      const prefix = isPublic ? '../../public/' : './assets/'
      const relative = decodeURIComponent(reference.slice(prefix.length))
      if (!relative || relative.includes('\\') || relative.includes('\0') || relative.split('/').some((part) => !part || part.startsWith('.'))) continue
      const url = `${isPublic ? '/public/' : `${baseUrl}assets/`}${relative}`
      allowed.set(url, path.join(isPublic ? path.join(repository, 'public') : path.join(source, 'assets'), relative))
    }
  }
  return allowed
}

function reply(response, status, content, type = 'text/plain; charset=utf-8', head = false) {
  response.writeHead(status, { 'Content-Type': type, 'Content-Length': Buffer.byteLength(content) })
  response.end(head ? undefined : content)
}

const argument = process.argv[2] ?? '4317'
if (process.argv.length > 3 || !/^\d+$/.test(argument) || Number(argument) < 1 || Number(argument) > 65535) {
  console.error('Usage: node serve.mjs [port 1–65535]')
  process.exit(1)
}

const server = http.createServer(async (request, response) => {
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  const head = request.method === 'HEAD'
  if (request.method !== 'GET' && !head) {
    response.setHeader('Allow', 'GET, HEAD')
    reply(response, 405, 'Method not allowed.\n')
    return
  }
  try {
    const pathname = decodeURIComponent((request.url ?? '/').split('?')[0])
    if (!pathname.startsWith('/') || pathname.includes('\\') || pathname.includes('\0') || pathname.split('/').includes('..')) {
      reply(response, 400, 'Invalid path.\n', undefined, head)
      return
    }
    if (pathname === '/') {
      response.writeHead(302, { Location: `${baseUrl}index.html` })
      response.end()
      return
    }
    if (pathname === '/robots.txt') {
      reply(response, 200, 'User-agent: *\nDisallow: /\n', undefined, head)
      return
    }
    const filename = (await allowedFiles()).get(pathname)
    if (!filename) {
      reply(response, 404, 'Not found.\n', undefined, head)
      return
    }
    const actual = await realpath(filename)
    const root = pathname.startsWith('/public/') ? path.join(repository, 'public')
      : pathname.startsWith(`${baseUrl}assets/`) ? path.join(source, 'assets') : source
    const actualRoot = await realpath(root)
    if (actualRoot !== root || !actual.startsWith(`${actualRoot}${path.sep}`) || !(await lstat(actual)).isFile()) {
      reply(response, 404, 'Not found.\n', undefined, head)
      return
    }
    const contents = await readFile(actual)
    reply(response, 200, contents, mime[path.extname(actual).toLowerCase()] ?? 'application/octet-stream', head)
  } catch (error) {
    reply(response, error instanceof URIError ? 400 : 404, 'Not found.\n', undefined, head)
  }
})

server.on('error', (error) => {
  console.error(`Preview server failed: ${error.message}`)
  process.exitCode = 1
})
server.listen(Number(argument), '127.0.0.1', () => {
  console.log(`Local concept: http://127.0.0.1:${argument}/`)
})
