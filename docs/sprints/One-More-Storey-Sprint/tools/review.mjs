// Local-only artwork review gallery and evidence checks. This script never assigns visual approval.
import { fileURLToPath } from 'node:url'
import { dirname,join,relative,resolve,sep } from 'node:path'
import { readFileSync,writeFileSync,existsSync,mkdirSync,readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const kit=dirname(dirname(fileURLToPath(import.meta.url))), root=resolve(kit,'../../..')
if (relative(root,kit).split(sep).join('/')!=='docs/sprints/One-More-Storey-Sprint') throw Error('Run from the installed sprint location.')
const out=join(root,'artifacts/oms'), capture=join(out,'captures'), svg=join(out,'svg')
const mode=process.argv[2]||'--draft'
if (!['--draft','--final'].includes(mode)) throw Error('Use --draft or --final')
for(const dir of [out,capture,svg]) mkdirSync(dir,{recursive:true})
const json=p=>JSON.parse(readFileSync(p,'utf8'))
const art=json(join(kit,'contracts/art.json')), checks=json(join(kit,'contracts/visuals.json')).targets
const hash=b=>createHash('sha256').update(b).digest('hex')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const url=p=>relative(out,p).split(sep).map(encodeURIComponent).join('/')
const notesFile=join(out,'notes.json'), notes=existsSync(notesFile)?json(notesFile):{}
let errors=[], seen=new Map(), numPng=0, numSvg=0
const sheetHashes=new Set(checks.filter(v=>v.ref).map(v=>hash(readFileSync(join(kit,v.ref)))))
const expected=new Set(art.requiredExports)
for(const f of readdirSync(svg)) if(f.endsWith('.svg')) {
  if(!/^[a-z0-9][a-z0-9-]*\.svg$/.test(f)) errors.push('Use lowercase dashed export names: '+f)
  else expected.add(f.slice(0,-4))
}
const html=[], vectors=[], vectorHashes=[]
for(const id of expected) {
 const p=join(svg,id+'.svg')
 if(!existsSync(p)) {errors.push('Missing vector '+id);continue}
 const b=readFileSync(p),s=b.toString('utf8')
 // Deliberately a quick diagnostic. The app also needs parser-based checks before rendering.
 if(!/<svg\b/i.test(s)||!/\bviewBox\s*=/.test(s)||!/<(?:path|rect|circle|ellipse|polyline|polygon|line|use)\b/i.test(s)||/<(?:image|feImage|script|foreignObject|iframe|object|embed)\b|<!DOCTYPE|<!ENTITY|\son\w+\s*=|(?:href\s*=\s*["']\s*(?!#)[^"'\s])|data:|javascript:|@import|url\(\s*["']?\s*(?:https?:|\/\/)/i.test(s)) {errors.push('Unsafe, raster or incomplete vector '+id);continue}
 numSvg++
 vectorHashes.push(id+':'+hash(b))
 vectors.push('<figure><img loading="lazy" src="'+url(p)+'" alt="'+esc(id)+'"><figcaption>'+esc(id)+'</figcaption></figure>')
}
const vectorDigest=hash(vectorHashes.sort().join('\n'))
const regions={left:[0,.065,.5,.655],right:[.5,.065,.5,.655],strip:[0,.71,1,.29],first:[0,.055,1/3,.945],second:[1/3,.055,1/3,.945],third:[2/3,.055,1/3,.945],full:[0,0,1,1]}
const current={}, nav=[]
function register(id,digest) {
 current[id]=digest
 const n=notes[id],ok=n?.status==='pass'&&n.digest===digest&&typeof n.observation==='string'&&n.observation.trim().length>0&&typeof n.action==='string'&&n.action.trim().length>0
 if(!ok) errors.push('Needs fresh visual judgement: '+id)
 nav.push('<a href="#'+id+'">'+(ok?'✓ ':'○ ')+id+'</a>')
 return '<div class="note">'+(ok?'Reviewed':'Check')+' · '+esc(n?.observation??'')+' '+esc(n?.action??'')+'</div>'
}
for(const v of checks){
 const ref=v.ref?join(kit,v.ref):null, rh=ref?hash(readFileSync(ref)):''
 let reference='<div>Supporting state. Check usability and the shared house styling.</div>'
 if(ref) {
  const [x,y,w,h]=regions[v.region], aspect=v.ref.includes('/House/')?2/3:3/2
  reference='<a href="'+url(ref)+'" target="_blank"><div class="crop" style="aspect-ratio:'+aspect*w/h+'"><img loading="lazy" alt="Reference" src="'+url(ref)+'" style="width:'+100/w+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%"></div>Full board · p. '+v.page+'</a>'
 }
 const parts=[v.id,rh],actual=[]
 for(const size of v.render){
   const name=v.id+'--'+size+'.png',p=join(capture,name)
   if(!existsSync(p)){errors.push('Missing '+name);actual.push('<span>'+name+' missing</span>');continue}
   const b=readFileSync(p),dig=hash(b)
   if(b.length<33||b.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||b.toString('ascii',12,16)!=='IHDR'||b.readUInt32BE(16)<80||b.readUInt32BE(20)<80||b.toString('ascii',b.length-8,b.length-4)!=='IEND')errors.push('Invalid or tiny PNG '+name)
   if(sheetHashes.has(dig)) errors.push('Reference submitted as capture: '+name)
   if(seen.has(dig))errors.push('Same image for '+name+' and '+seen.get(dig))
   seen.set(dig,name);numPng++;parts.push(name,dig)
   actual.push('<a target="_blank" href="'+url(p)+'"><img loading="lazy" src="'+url(p)+'" alt="'+name+'">'+size+'</a>')
 }
 const digest=hash(parts.join('|')),tag=register(v.id,digest)
 html.push('<section id="'+v.id+'"><h2>'+v.id+'</h2><p>'+esc(v.check)+'</p><div class="pair">'+reference+actual.join('')+'</div>'+tag+'</section>')
}
html.push('<section id="vectors"><h2>SVG library</h2>'+register('vectors',vectorDigest)+'<div class="grid">'+vectors.join('')+'</div></section>')
const summary={captures:numPng,expectedCaptures:checks.reduce((a,v)=>a+v.render.length,0),exports:numSvg,expectedExports:expected.size,issues:errors}
writeFileSync(join(out,'current.json'),JSON.stringify(current,null,2)+'\n')
writeFileSync(join(out,'report.json'),JSON.stringify(summary,null,2)+'\n')
writeFileSync(join(out,'index.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>One More Storey · Review</title>
<style>body{font:16px system-ui;background:#fdf5e6;color:#283a32;margin:0}main{margin:0 auto;max-width:1500px;padding:3%}h1,h2{font-family:Georgia,serif}section{padding:20px 0;border-top:1px solid #c4b593}nav{display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:32px}a{color:#225b49;display:block;overflow-wrap:anywhere}.pair{display:flex;gap:18px;align-items:flex-start}.pair>*{flex:1;min-width:0}.crop{overflow:hidden;position:relative}.crop img{position:absolute}img{display:block;width:100%;height:auto}.grid{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(155px,1fr))}figure{background:#fff;margin:0;padding:.6rem;overflow-wrap:anywhere}figure img{height:138px;object-fit:contain}figure:hover{background:#9bb4ae}.note{margin:1em 0;color:#77571c}@media(max-width:640px){.pair{display:block}.pair>*{margin-bottom:15px}}</style>
<main><h1>One More Storey · Visual review</h1><p>Reference first, then live captures. Open any image at full size. Only the source boards have been cropped for display. Inspect all controls and each individual piece.</p><nav>${nav.join('')}</nav>${html.join('')}</main></html>`)
console.log('Review: '+join(out,'index.html')+' | PNGs '+numPng+'/'+summary.expectedCaptures+' | SVGs '+numSvg+'/'+expected.size+' | Issues '+errors.length)
if(errors.length){console.log(errors.slice(0,5).join('\n')); if(mode==='--final') process.exitCode=1}
