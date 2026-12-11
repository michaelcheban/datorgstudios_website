import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
const root=resolve('dist');
const files=[];
async function walk(path){for(const entry of await readdir(path,{withFileTypes:true})){const full=join(path,entry.name);if(entry.isDirectory())await walk(full);else files.push(full)}}
await walk(root);
const html=files.filter(file=>file.endsWith('.html'));
const missing=[];
for(const file of html){const source=await readFile(file,'utf8');for(const match of source.matchAll(/(?:href|src)="(\/[^"]*)"/g)){const url=new URL(match[1],'https://local.invalid');let pathname=decodeURIComponent(url.pathname);if(pathname==='/')pathname='/index.html';else if(pathname==='/404')pathname='/404.html';let target=resolve(root,'.'+pathname);try{if((await stat(target)).isDirectory())target=join(target,'index.html');await stat(target)}catch{if(!pathname.includes('.')){try{target=join(resolve(root,'.'+pathname),'index.html');await stat(target)}catch{missing.push(`${file.slice(root.length+1)} -> ${pathname}`)}}else missing.push(`${file.slice(root.length+1)} -> ${pathname}`)}}}
if(missing.length){console.error('Broken local links:\n'+missing.join('\n'));process.exit(1)}
console.log(`Checked ${html.length} generated HTML pages and their local asset links.`);
