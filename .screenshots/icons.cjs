const fs = require('fs');
const path = require('path');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>{const p=path.join(d,e.name);return e.isDirectory()?walk(p):p.endsWith('.tsx')?[p]:[]})}
const files=[...walk('app'),...walk('components')];
const counts={};
for(const f of files){
  const s=fs.readFileSync(f,'utf8');
  const im=[...s.matchAll(/import\s*\{([^}]+)\}\s*from\s*"lucide-react"/g)].flatMap(m=>m[1].split(',').map(x=>x.trim()).filter(Boolean));
  for(const n of im){
    const c=(s.match(new RegExp('<'+n+'[ >]','g'))||[]).length;
    if(c){counts[n]=(counts[n]||0)+c;console.log(String(c).padStart(2),n,f.replace(/\\/g,'/'));}
  }
}
console.log('--- totals ---');
Object.entries(counts).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log(v,k));
console.log('sum',Object.values(counts).reduce((a,b)=>a+b,0));
