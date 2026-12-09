import http from 'node:http';
import path from 'node:path';
import { readFile, realpath, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../output/startup-site');
const port = Number(process.argv[2] || 4320);
if(!Number.isInteger(port) || port<1 || port>65535) throw Error('Expected a port between 1 and 65535');
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.ttf':'font/ttf','.pdf':'application/pdf','.txt':'text/plain'};
http.createServer(async(req,res)=>{
  res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return;}
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(pathname.split('/').some(part=>part.startsWith('.')) || pathname.includes('\\'))throw Error();
    let filename=path.join(root,pathname);
    if((await stat(filename)).isDirectory())filename=path.join(filename,'index.html');
    filename=await realpath(filename);
    if(!filename.startsWith(root+path.sep))throw Error();
    const buffer=await readFile(filename);res.writeHead(200,{'Content-Type':mime[path.extname(filename)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:buffer);
  } catch {
    res.writeHead(404,{'Content-Type':'text/html'});res.end(req.method==='HEAD'?undefined:await readFile(path.join(root,'404.html')));
  }
}).listen(port,'127.0.0.1',()=>console.log(`Complete website: http://127.0.0.1:${port}/`));
