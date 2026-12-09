import { constants } from 'node:fs'
import { lstat, mkdir, open, readFile, realpath } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const source = path.dirname(fileURLToPath(import.meta.url))
const repository = path.resolve(source, '../..')
const publicRoot = path.join(repository, 'public')
const assetRoot = path.join(source, 'assets')
const entryFiles = ['index.html', 'styles.css', 'interactions.js']
const within = (root, file) => file === root || file.startsWith(`${root}${path.sep}`)

async function canonicalDestination(target) {
  try {
    return await realpath(target)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    const parent = path.dirname(target)
    if (parent === target) throw error
    return path.join(await canonicalDestination(parent), path.basename(target))
  }
}

function references(text) {
  return [...text.matchAll(/(?:\.\.\/\.\.\/public\/|\.\/assets\/)[^\s"'`()<>?#;,]+/g)]
    .map(([value]) => value)
}

async function asset(reference) {
  const isPublic = reference.startsWith('../../public/')
  const prefix = isPublic ? '../../public/' : './assets/'
  const relative = decodeURIComponent(reference.slice(prefix.length))
  if (!relative || relative.includes('\\') || relative.includes('\0') || relative.split('/').some((part) => !part || part.startsWith('.'))) {
    throw new Error(`Unsafe asset reference: ${reference}`)
  }
  const expectedRoot = isPublic ? publicRoot : assetRoot
  const root = await realpath(expectedRoot)
  if (root !== expectedRoot) throw new Error(`Asset directories must not be symbolic links: ${reference}`)
  const filename = await realpath(path.resolve(root, relative))
  if (!within(root, filename) || !(await lstat(filename)).isFile()) {
    throw new Error(`Asset must be a file inside its asset directory: ${reference}`)
  }
  return { filename, output: path.join('assets', relative) }
}

async function checkOutput(destination, relative) {
  const output = path.resolve(destination, relative)
  if (!within(destination, output) || output === destination) throw new Error('Unsafe output path.')
  let current = destination
  for (const segment of relative.split(path.sep)) {
    current = path.join(current, segment)
    try {
      const stat = await lstat(current)
      if (stat.isSymbolicLink()) throw new Error(`Refusing to overwrite a symbolic link: ${current}`)
      if (current !== output && !stat.isDirectory()) throw new Error(`Expected a directory: ${current}`)
      if (current === output && !stat.isFile()) throw new Error(`Expected a regular file: ${current}`)
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
  return output
}

async function main() {
  if (process.argv.length > 3) throw new Error('Usage: node export.mjs [destination-directory]')
  const requested = process.argv[2] ?? path.join(homedir(), 'Desktop', 'Bhanu Startup Concept')
  const expanded = requested.startsWith('~/') ? path.join(homedir(), requested.slice(2)) : requested
  const destination = await canonicalDestination(path.resolve(expanded))
  const actualRepository = await realpath(repository)
  if (within(actualRepository, destination) || within(destination, actualRepository)) {
    throw new Error('Choose a destination outside the repository, not an ancestor of it.')
  }

  const files = new Map()
  const sources = new Map()
  for (const entry of entryFiles) {
    const filename = path.join(source, entry)
    const actual = await realpath(filename)
    if (actual !== filename) throw new Error(`Entry files must not be symbolic links: ${entry}`)
    const contents = await readFile(filename, 'utf8')
    files.set(entry, Buffer.from(contents.replaceAll('../../public/', './assets/')))
    for (const reference of references(contents)) {
      const item = await asset(reference)
      if (sources.has(item.output) && sources.get(item.output) !== item.filename) {
        throw new Error(`Two different assets map to ${item.output}.`)
      }
      sources.set(item.output, item.filename)
    }
  }
  const fontLicense = await asset('./assets/OFL.txt')
  sources.set(fontLicense.output, fontLicense.filename)
  for (const [output, filename] of sources) files.set(output, await readFile(filename))

  // Preflight all named outputs before writing; unrelated destination files are untouched.
  for (const relative of files.keys()) await checkOutput(destination, relative)
  await mkdir(destination, { recursive: true })
  for (const [relative, contents] of files) {
    const output = await checkOutput(destination, relative)
    await mkdir(path.dirname(output), { recursive: true })
    const handle = await open(output, constants.O_WRONLY | constants.O_CREAT | constants.O_TRUNC | constants.O_NOFOLLOW, 0o644)
    try {
      await handle.writeFile(contents)
    } finally {
      await handle.close()
    }
  }
  console.log(`Exported ${files.size} files to ${destination}`)
  console.log(`Open ${path.join(destination, 'index.html')}`)
}

main().catch((error) => {
  console.error(`Export failed: ${error.message}`)
  process.exitCode = 1
})
