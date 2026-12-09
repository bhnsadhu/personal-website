import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../output/startup-site');
async function walk(directory) {
  const entries = await readdir(directory, {withFileTypes:true});
  return (await Promise.all(entries.filter(entry=>!entry.name.startsWith('.')).map(entry => entry.isDirectory() ? walk(path.join(directory,entry.name)) : path.join(directory,entry.name)))).flat();
}
const files = await walk(root);
const htmlFiles = files.filter(file=>file.endsWith('.html'));
const ids = new Map();
const html = new Map();
for(const file of htmlFiles){
  const source=await readFile(file,'utf8');html.set(file,source);
  const pageIds=[...source.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(pageIds).size,pageIds.length,`Duplicate IDs: ${file}`);
  ids.set(file,new Set(pageIds));
  assert.equal((source.match(/<h1\b/g)||[]).length,1,`Expected one main heading: ${file}`);
  assert(!/https:\/\/bhanusadhu.com\/(experience|projects)/.test(source),`Old design link in ${file}`);
  assert(!/A design exploration|\{cambioPlayers\}/.test(source),`Unfinished content in ${file}`);
}
let localLinks=0;
for(const [file,source] of html) {
  for(const [,href] of source.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if(!href.startsWith('/')&&!href.startsWith('#'))continue;
    const url=new URL(href,'https://preview.test/'+path.relative(root,file));
    let target=path.join(root,decodeURIComponent(url.pathname));
    if((await stat(target).catch(()=>null))?.isDirectory()) target=path.join(target,'index.html');
    assert(await stat(target).catch(()=>null),`Missing ${href} on ${file}`);
    if(url.hash) assert(ids.get(target)?.has(decodeURIComponent(url.hash.slice(1))),`Missing anchor ${href} on ${file}`);
    localLinks++;
  }
}
for(const item of JSON.parse(await readFile(path.join(root,'search.json'),'utf8'))){
  const url=new URL(item.href,'https://preview.test');
  const target=path.join(root,url.pathname,'index.html');
  assert(html.has(target),`Search target missing: ${item.href}`);
  if(url.hash)assert(ids.get(target)?.has(url.hash.slice(1)),`Search anchor missing: ${item.href}`);
}
const robots=await readFile(path.join(root,'robots.txt'),'utf8');
assert(/User-agent: GPTBot/.test(robots)&&/User-agent: \*\s+Disallow: \//.test(robots),'Crawler protection missing');
assert.equal(htmlFiles.length,17,'Expected home, three directory pages, 12 detail pages, and 404');
const routing=JSON.parse(await readFile(path.join(root,'.vercel/output/config.json'),'utf8'));
assert.equal(routing.version,3);
assert.deepEqual(routing.routes.at(-1),{src:'/(.*)',dest:'/404.html',status:404},'Unknown routes must return the custom 404');
console.log(`Verified ${htmlFiles.length} pages, ${localLinks} local links, all search targets, and crawler rules.`);
