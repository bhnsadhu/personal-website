import { build } from 'esbuild';
import { mkdir, readFile, writeFile, copyFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderFullContent } from './full-content.mjs';
import { renderDetailPages } from './detail-pages.mjs';

const source = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(source, '../..');
const output = path.join(root, 'output/startup-site');
const bundled = await build({ stdin:{contents:'export * from "./src/data/index.ts"; export * from "./src/lib/worldDots.ts";',resolveDir:root,loader:'ts'}, bundle: true, platform: 'node', format: 'esm', write: false });
const data = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
const esc = (value) => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const links = [ ['Projects', '/#work'], ['Experience', '/#experience'], ['Skills', '/#skills'], ['About', '/#about'], ['Personal', '/#personal'], ['Contact', '/#contact'] ];
let template = await readFile(path.join(source, 'index.html'), 'utf8');
template = template.replaceAll('../../public/', '/assets/').replaceAll('https://bhanusadhu.com/projects/', '/projects/').replaceAll('https://bhanusadhu.com/experience/', '/experience/');
template = template.replace(/<div class="concept-bar">[\s\S]*?<\/div>/, '');
let header = template.match(/<header[\s\S]*?<\/header>/)[0];
header = header.replaceAll('href="#', 'href="/#').replace(/href="\/\#top"/, 'href="/"');
header = header.replace('<div class="nav-actions">', '<div class="nav-actions"><button type="button" class="search-trigger icon-button" aria-label="Search website" title="Search website"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button>');
header = header.replace('</header>', '<button type="button" class="menu-button icon-button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-navigation"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><nav id="mobile-navigation" class="mobile-navigation" aria-label="Mobile navigation" hidden>' + links.map(([label, href]) => `<a href="${href}">${label}</a>`).join('') + '<a href="/assets/Bhanu_Sadhu_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume ↗</a></nav></header>');
const footer = `<footer class="wrap site-footer"><a class="footer-name" href="/">bhanu.</a><span>Product &amp; Software</span><nav aria-label="Footer navigation">${links.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}</nav><div><a href="${esc(data.site.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="${esc(data.site.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:${esc(data.site.email)}">Email ↗</a><a href="/assets/Bhanu_Sadhu_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume ↗</a></div><small>Last updated ${esc(data.site.updated)}</small></footer>`;
const dialogs = `<dialog class="search-dialog" aria-labelledby="search-title"><div class="dialog-top"><h2 id="search-title">Search</h2><button class="icon-button dialog-close" aria-label="Close search" type="button">×</button></div><label class="search-label" for="site-search">Search projects, experience, skills, and interests</label><input id="site-search" type="search" autocomplete="off" placeholder="Projects, experience, skills…"><p class="search-status" aria-live="polite"></p><ul class="search-results"></ul></dialog><dialog class="gallery-dialog" aria-label="Screenshot viewer"><div class="dialog-top"><p id="gallery-caption"></p><button class="icon-button dialog-close" aria-label="Close screenshot" type="button">×</button></div><img id="gallery-image" alt=""><div class="gallery-controls"><button type="button" class="text-link" id="gallery-previous" aria-label="Previous screenshot">← Previous</button><span id="gallery-count" aria-live="polite"></span><button type="button" class="text-link" id="gallery-next" aria-label="Next screenshot">Next →</button></div></dialog><a class="back-to-top icon-button" href="#main" aria-label="Back to top" hidden>Top</a>`;
const head = (title, description) => `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#f6f5f8"><meta name="color-scheme" content="light dark"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><title>${esc(title)}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><link rel="preload" href="/assets/manrope-extrabold.ttf" as="font" type="font/ttf" crossorigin><script>try{if(localStorage.getItem('bhanu-startup-theme')==='dark'){document.documentElement.dataset.theme='dark';document.querySelector('meta[name="theme-color"]').content='#141218'}}catch{}</script><noscript><style>.resume-controls,.personal-controls{display:none}.personal-panel[hidden]{display:grid!important}.resume-panel[hidden]{display:block!important;margin-top:40px}.fc-panel-heading{display:block!important;margin-bottom:24px}.search-trigger,.menu-button{display:none!important}.navigation .mobile-navigation{position:static!important;display:flex!important;flex-wrap:wrap}.navigation:has(.mobile-navigation){flex-wrap:wrap}</style></noscript><script src="/interactions.js" defer></script><script src="/site.js" defer></script></head><body><a class="skip-link" href="#main">Skip to content</a>`;
function documentPage(title, description, main, home = false) {
  let html = `${head(title, description)}${header}<main id="main"${home ? '' : ' class="detail-main"'}>${main}</main>${footer}${dialogs}</body></html>`;
  html = html.replace(/(<a\b[^>]*href="\/(?:projects|experience)\/[^"#?]*")([^>]*)(>)/g, (_, a, b, c) => a.replace(/"$/, '/"').replace('//"', '/"') + b.replace(/\s+(?:target|rel)="[^"]*"/g, '') + c);
  return html.replace(/<span[^>]*>\s*[↗→←↓↑]\s*<\/span>/g, '').replace(/ ?[↗→←↓↑]/g, '');
}
const sections = renderFullContent(data);
let home = template.match(/<main id="main">([\s\S]*?)<\/main>/)[1];
home = home.replace(/<section class="experience-section"[\s\S]*?<\/section>/, sections.resume);
home = home.replace(/<section class="about-section[\s\S]*?<\/section>/, sections.about);
home = home.replace(/<section class="contact-section[\s\S]*?<\/section>/, sections.contact);
home = home.replace(sections.about, sections.skills + sections.about + sections.personal);
home = home.replace(/<noscript>[\s\S]*?<\/noscript>/g, '');
const projectLabels = {cambio:'Multiplayer card game',accord:'Fragrance discovery',scentlens:'Bottle recognition',dishwise:'Menu recommendations',replay:'Music quiz'};
const projectIndex = `<div class="project-index" aria-label="All project details">${data.projects.map(p => `<a href="/projects/${p.slug}/">${esc(p.title)} <span>${esc(projectLabels[p.slug] || p.summary)}</span></a>`).join('')}</div>`;
home = home.replace('</article>\n', '</article>\n' + projectIndex);
const pages = [ {path:'index.html', content: documentPage(data.site.browserTitle, data.site.description, home, true)}, ...renderDetailPages(data).map(page => ({...page, content:documentPage(page.title, page.description, page.content)})), {path:'404.html', content:documentPage('Page not found | Bhanu Sadhu', 'Find your way back to Bhanu Sadhu’s projects and experience.', '<section class="wrap not-found"><h1>Page not found.</h1><p>Return home or use the navigation.</p><a class="button" href="/">Back to home →</a></section>')} ];
let css = (await Promise.all(['styles.css','full-content.css','detail-pages.css','site.css'].map(file => readFile(path.join(source,file),'utf8')))).join('\n').replaceAll('./assets/', '/assets/');
let interaction = (await readFile(path.join(source,'interactions.js'),'utf8')).replaceAll('../../public/', '/assets/').replaceAll('https://bhanusadhu.com/projects/', '/projects/');
const siteJS = await readFile(path.join(source,'site.js'),'utf8');
const search = [ ...links.map(([name,href]) => ({name,href,type:'Section',text:name})), ...data.projects.map(p => ({name:p.title,href:`/projects/${p.slug}/`,type:'Project',text:[p.title,p.summary,...p.tags,...p.stack].join(' ')})), ...data.experience.map(e => ({name:`${e.company} · ${e.role}`,href:`/experience/${e.slug}/`,type:'Experience',text:[e.company,e.role,e.summary,...e.tags].join(' ')})), ...data.leadership.map(e => ({name:e.organization,href:`/#leadership-${e.slug}`,type:'Leadership',text:[e.organization,e.role,e.summary,...e.tags].join(' ')})), ...data.skills.map(s => ({name:s.label,href:`/#skill-${s.id}`,type:'Skills',text:s.skills.join(' ')})), ...data.certifications.map(c=>({name:c.name,href:'/#certifications',type:'Credential',text:`${c.name} ${c.issuer}`})), ...data.personal.flatMap(c=>c.entries.map(e=>({name:e.name,href:`/#${c.slug}`,type:c.title,text:`${e.name} ${e.detail||''} ${e.note}`}))) ];
const files = new Map(pages.map(p=>[p.path,p.content]));
files.set('styles.css',css); files.set('interactions.js',interaction); files.set('site.js',siteJS); files.set('search.json',JSON.stringify(search));
files.set('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><style>text{fill:#111114}@media(prefers-color-scheme:dark){text{fill:#faf8ff}}</style><text x="10" y="42" font-family="Arial,sans-serif" font-size="48" font-weight="700">b</text></svg>`);
const robots = await readFile(path.join(root,'public/robots.txt'),'utf8');
files.set('robots.txt', robots.replace(/User-agent: \*\s+Allow: \/[^\n]*/,'User-agent: *\nDisallow: /').replace(/^Sitemap:.*$/gm,'') + '\n');
files.set('vercel.json', JSON.stringify({framework:null,buildCommand:null,outputDirectory:'.',trailingSlash:true,headers:[{source:'/(.*)',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow, noarchive'},{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'DENY'}]},{source:'/assets/(.*)',headers:[{key:'Cache-Control',value:'public, max-age=86400'}]}]},null,2));
files.set('package.json',JSON.stringify({name:'bhanu-startup-preview',private:true,version:'1.0.0'}));
const assets = new Set(['OFL.txt']);
for(const text of files.values()) for(const match of text.matchAll(/\/assets\/([^\s"'`()<>?#;,]+)/g)) assets.add(decodeURIComponent(match[1]));
await mkdir(output,{recursive:true});
for(const [relative,contents] of files){const dest=path.join(output,relative);await mkdir(path.dirname(dest),{recursive:true});await writeFile(dest,contents);}
for(const asset of assets){
  if(asset.includes('..') || path.isAbsolute(asset)) throw Error(`Invalid asset ${asset}`);
  const base = /^(manrope-|OFL)/.test(asset) ? path.join(source,'assets') : path.join(root,'public');
  const actual=await realpath(path.join(base,asset));
  if(!actual.startsWith(base+path.sep))throw Error(`Asset escapes public folder: ${asset}`);
  const dest=path.join(output,'assets',asset);await mkdir(path.dirname(dest),{recursive:true});await copyFile(actual,dest);
}
// Explicit static routing keeps unknown URLs from falling back to the homepage.
const prebuilt = path.join(output,'.vercel/output');
const staticRoot = path.join(prebuilt,'static');
const publishedFiles = [...files.keys()].filter(file => !['vercel.json','package.json'].includes(file));
for(const relative of [...publishedFiles,...[...assets].map(asset=>`assets/${asset}`)]) {
  const dest=path.join(staticRoot,relative);await mkdir(path.dirname(dest),{recursive:true});await copyFile(path.join(output,relative),dest);
}
await writeFile(path.join(prebuilt,'config.json'),JSON.stringify({version:3,routes:[
  {src:'/(.*)',headers:{'X-Robots-Tag':'noindex, nofollow, noarchive','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'DENY'},continue:true},
  {src:'/assets/(.*)',headers:{'Cache-Control':'public, max-age=86400'},continue:true},
  {src:'/',dest:'/index.html'},
  ...pages.filter(page=>page.path.includes('/')).map(page=>({src:`/${page.path.replace(/\/index\.html$/,'')}/?`,dest:`/${page.path}`})),
  {handle:'filesystem'},
  {src:'/(.*)',dest:'/404.html',status:404},
]},null,2));
console.log(`Built ${pages.length} pages and ${assets.size} assets → ${output}`);
