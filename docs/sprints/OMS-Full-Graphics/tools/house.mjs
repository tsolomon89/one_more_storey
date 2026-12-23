import fs from 'node:fs';
import {join,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import {root,kit,req,must,hash,sha,json,emit,hold,sanity,checkedLabel} from './shared.mjs';

sanity();
const [command,name]=process.argv.slice(2);
const atlas=join(root,'artifacts/oms/full-graphics/atlas');
const inventory=json(join(kit,'contracts/inventory.json'));
const known=new Map(inventory.assets.map(a=>[a.id,a]));
const contract=json(join(kit,'contracts/art.json'));
const visuals=json(join(kit,'contracts/visuals.json')).targets;
const refs=join(kit,'reference/boards');
const stages=['house-new','house-complete',...contract.rooms.flatMap(r=>['a','b','mixed','items'].map(k=>r.room+'-'+k))];
const imgKeys=visuals.flatMap(t=>t.render.map(v=>t.id+'--'+v));
const text=x=>typeof x==='string'&&x.trim().length>12;
const sharp=req('sharp');
const snapshot=id=>join(atlas,'runs',id);
const checkFile=(f,v)=>must(fs.existsSync(f)&&sha(f)===v,'Missing or changed evidence '+f);
function runtime(){
 req('tsx/cjs');
 const {REGISTERED_ASSET_RECORDS:records}=req('./src/artwork/registry.ts');
 const {buildStandaloneSvg}=req('./src/artwork/sanitize.ts');
 const map=new Map(records.map(rec=>[rec.asset.id,rec]));
 for(const id of known.keys())must(map.has(id),'Missing stable ID '+id);
 for(const id of contract.requiredExports)must(map.has(id),'Missing original ID '+id);
 return records.map(({asset,roomId,sourceFile,group})=>{
   must(/^[a-z0-9-]+$/.test(asset.id),'Bad ID');
   const svg=buildStandaloneSvg(asset,asset.id);
   must(!/<(?:image|feImage|script|iframe|foreignObject|object|embed)\b|<!DOCTYPE|<!ENTITY|\son[a-z]+=|data:|javascript:|@import/i.test(svg),'Non-vector or unsafe asset '+asset.id);
   const old=known.get(asset.id);
   return {id:asset.id,source:sourceFile,room:roomId,group,ref:old?.reference??basename(contract.rooms.find(r=>r.room===roomId)?.plate??'One-More-Storey.png'),svg};
 });
}
function tracked(){
 const result={};
 function walk(base){
  for(const entry of fs.readdirSync(join(root,base),{withFileTypes:true})){
   const key=base+'/'+entry.name;
   if(entry.isDirectory())walk(key);
   else if(entry.isFile()&&/\.(?:ts|tsx|svg|png|css|js|jsx|webp)$/.test(entry.name))result[key]=sha(join(root,key));
  }
 }
 walk('src');walk('public');
 return hash(JSON.stringify(Object.entries(result).sort()));
}
function extraSurfaces(){
 const entries=new Map(inventory.other.map(a=>[a.source,a.scope]));
 function scan(base){
  for(const entry of fs.readdirSync(join(root,base),{withFileTypes:true})){
   const key=base+'/'+entry.name;
   if(entry.isDirectory()){
    if(!['src/tests','src/artwork'].includes(key))scan(key);
   }else if(entry.isFile()&&!entries.has(key)){
    if(/\.svg$/i.test(key)||(/\.(?:tsx?|jsx?|css)$/.test(key)&&/(?:<svg\b|<path\s|<circle\s|<polygon\s|data:image\/svg)/i.test(fs.readFileSync(join(root,key),'utf8'))))
      entries.set(key,'Inspect additional inline SVG or renderer. Identify where the drawn content appears.');
   }
  }
 }
 scan('src');scan('public');
 return [...entries].map(([source,scope])=>({source,scope,digest:fs.existsSync(join(root,source))?sha(join(root,source)):'moved'}));
}
async function capture(){
 const destination=snapshot(name);
 must(!fs.existsSync(destination),'Existing capture. Use a new round.');
 const before=tracked(),records=runtime(),tmp=destination+'.pending-'+process.pid;
 hold(tmp);fs.mkdirSync(join(tmp,'assets'));fs.mkdirSync(join(tmp,'scenes'));
 const log={label:name,source:before,assets:{},scenes:{},surfaces:extraSurfaces()};
 try{log.revision=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{log.revision='no git'}
 for(const {svg,...a} of records){
  const img=await sharp(Buffer.from(svg),{density:96,limitInputPixels:42000000}).resize(512,512,{fit:'contain',background:'#00000000'}).ensureAlpha().raw().toBuffer();
  const file='assets/'+a.id+'.png';
  await sharp(img,{raw:{width:512,height:512,channels:4}}).png().toFile(join(tmp,file));
  log.assets[a.id]={...a,file,svg:hash(svg),pixels:hash(img),png:sha(join(tmp,file)),bytes:Buffer.byteLength(svg)};
 }
 console.log('Rendered '+records.length+' registry previews.');
 const {createElement:h}=req('react'),{renderToStaticMarkup}=req('react-dom/server'),{CaptureStage}=req('./src/components/CaptureStage.tsx');
 const browser=await req('@playwright/test').chromium.launch({executablePath:process.env.OMS_GRAPHICS_CHROME||undefined});
 try{
   log.engine=browser.version();
   const page=await browser.newPage({viewport:{width:1500,height:1300},deviceScaleFactor:1,reducedMotion:'reduce'});
   await page.route('**/*',route=>route.abort());
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,180))});
   for(const id of stages){
     const html=renderToStaticMarkup(h(CaptureStage,{targetId:id}));
     const content='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><style>body{margin:0;background:#fff5e3}.oms-room-viewport{aspect-ratio:5/4;width:100%;position:relative}</style>'+html;
     await page.setContent(content);
     const f='scenes/'+id+'.png';
     const elem=page.locator('[data-capture-root="'+id+'"]');
     must(await elem.count()===1,'Missing or duplicated fixture '+id);
     const bad=await page.evaluate(()=>{
       const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
       return ids.length-new Set(ids).size;
     });
     must(bad===0,'Duplicate mounted IDs in '+id);
     const bytes=await elem.screenshot({animations:'disabled',path:join(tmp,f)});
     must(!errors.length,errors.join('\n'));
     log.scenes[id]={file:f,png:hash(bytes),nodes:await elem.locator('*').count()};
   }
 }finally{await browser.close()}
 must(tracked()===before,'Source changed during capture. Re-run under a fresh name.');
 emit(join(tmp,'snapshot.json'),log);fs.renameSync(tmp,destination);
 console.log('Saved '+stages.length+' compositions plus '+log.surfaces.length+' additional source checks in '+destination);
}
async function attach(){
 const s=snapshot(name),m=json(join(s,'snapshot.json'));
 must(tracked()===m.source,'Capture code changed. Take a new matching snapshot.');
 const images={},tmp=join(s,'ui.pending-'+process.pid),dest=join(s,'ui');
 must(!fs.existsSync(dest),'UI already attached. Use a new round.');
 const originalSet=new Set(fs.readdirSync(refs).map(f=>sha(join(refs,f))));
 const png=new Set();
 for(const key of imgKeys){
   const src=join(root,'artifacts/oms/captures',key+'.png');
   must(fs.existsSync(src),'Missing '+key+'. Run the complete app capture first.');
   const digest=sha(src),meta=await sharp(src).metadata();
   must(meta.format==='png'&&meta.width>=80&&meta.height>=80&&!originalSet.has(digest)&&!png.has(digest),'Invalid, duplicate or substituted image '+key);
   png.add(digest);images[key]={file:'ui/'+key+'.png',png:digest};
 }
 hold(tmp);
 for(const k of imgKeys){
   const destFile=join(tmp,k+'.png');
   fs.copyFileSync(join(root,'artifacts/oms/captures',k+'.png'),destFile);
   checkFile(destFile,images[k].png);
 }
 emit(join(tmp,'receipt.json'),images);fs.renameSync(tmp,dest);
 console.log('Attached '+imgKeys.length+' app captures to '+name);
}

function getRun(k){
 const folder=snapshot(k);
 const result=json(join(folder,'snapshot.json'));
 const uiFile=join(folder,'ui/receipt.json');
 result.ui=fs.existsSync(uiFile)?json(uiFile):{};
 for(const id of stages)must(result.scenes[id],'Missing '+id);
 for(const id of known.keys())must(result.assets[id],'Missing '+id);
 for(const item of [...Object.values(result.assets),...Object.values(result.scenes),...Object.values(result.ui)])checkFile(join(folder,item.file),item.png);
 return result;
}
const roomCrops=json(join(kit,'contracts/crops.json'));
const referenceCrop={left:[0,.066,.5,.642],right:[.5,.066,.5,.642],strip:[0,.718,1,.282],first:[0,.055,1/3,.945],second:[1/3,.055,1/3,.945],third:[2/3,.055,1/3,.945]};
const out=join(atlas,'reviews',name||'');
async function compare(){
 must(name!=='base','Compare a candidate round with base.');
 const before=getRun('base'),next=getRun(name);
 const rows=[],notes={round:name,assets:{},surfaces:{},scenes:{},ui:{}};
 const dir=out+'.pending-'+process.pid;
 must(!fs.existsSync(out),'Preserving existing review. Use a fresh round.');
 hold(dir);
 const copies=new Map();
 function copy(f){
   if(!f)return null;
   if(copies.has(f))return copies.get(f);
   const url='media/'+sha(f)+'.'+f.split('.').pop();
   fs.mkdirSync(join(dir,'media'),{recursive:true});fs.copyFileSync(f,join(dir,url));copies.set(f,url);return url;
 }
 const path=(label,item)=>item?copy(join(snapshot(label),item.file)):null;
 function push(kind,id,group,ref,region,old,current,fields){
    const proof=id==='living-room-a'||id==='living-room-a--laptop'||id==='living-room-a--phone';
    const row={kind,id,group,ref:ref?copy(join(refs,basename(ref))):null,crop:roomCrops[id.split('--')[0]]??referenceCrop[region]??null,original:path('base',old),candidate:path(name,current),study:proof?copy(join(kit,'reference/study/Strawberry-Sunday.svg')):null,changed:!old||(old.pixels??old.png)!==(current.pixels??current.png),...fields};
    rows.push(row);
    const digest=hash(JSON.stringify(row));
    notes[kind][id]={digest,status:'open',observation:'',action:'',...(proof?{beatsStudy:null,comparison:''}:{})};
 }
 for(const id of stages){
    const t=visuals.find(t=>t.id===id),room=contract.rooms.find(x=>id.startsWith(x.room+'-'));
    push('scenes',id,room?.room??'house',t?.ref??room?.plate,t?.region,before.scenes[id],next.scenes[id],{check:t?.check??'Mixed layout. Check compatibility and contacts against both supplied looks.'});
 }
 for(const [id,a] of Object.entries(next.assets)){
    push('assets',id,a.room??a.group,a.ref,'full',before.assets[id],a,{check:a.source+' · '+a.group,assetGroup:a.group,svg:a.svg});
 }
 for(const t of visuals)for(const v of t.render){
   const id=t.id+'--'+v;
   if(next.ui[id])push('ui',id,t.kind,t.ref,t.region,before.ui[id],next.ui[id],{check:t.check});
 }
 for(const a of next.surfaces)notes.surfaces[a.source]={...a,status:'open',evidence:'',observation:'',action:''};
 const doc=fs.readFileSync(join(kit,'tools/atlas.html'),'utf8').replace('/*DATA*/null',JSON.stringify(rows).replaceAll('<','\\u003c'));
 fs.writeFileSync(join(dir,'index.html'),doc);
 emit(join(dir,'judgements.json'),notes);
 const input={base:sha(join(snapshot('base'),'snapshot.json')),next:sha(join(snapshot(name),'snapshot.json')),rows,source:next.source};
 emit(join(dir,'data.json'),input);
 fs.renameSync(dir,out);
 console.log('Open '+join(out,'index.html')+' | '+rows.length+' comparisons | '+Object.keys(notes.assets).length+' assets | '+Object.keys(notes.ui).length+'/'+imgKeys.length+' app shots');
}
function verify(){
 const original=getRun('base'),current=getRun(name),data=json(join(out,'data.json')),notes=json(join(out,'judgements.json'));
 const issues=[];
 must(name!=='base'&&notes.round===name&&tracked()===current.source&&data.source===current.source,'Stale sources or review.');
 checkFile(join(snapshot(name),'snapshot.json'),data.next);checkFile(join(snapshot('base'),'snapshot.json'),data.base);
 const grouped={};for(const r of data.rows)(grouped[r.kind]??=[]).push(r);
 const need={assets:Object.keys(current.assets),scenes:stages,ui:imgKeys};
 for(const [kind,ids] of Object.entries(need)){
    const existing=new Set((grouped[kind]||[]).map(r=>r.id));
    for(const id of ids)if(!existing.has(id))issues.push('Missing '+kind+' '+id);
 }
 for(const id of imgKeys)if(!original.ui[id]||!current.ui[id])issues.push('Need before and after for '+id);
 for(const row of data.rows){
   const record=notes[row.kind]?.[row.id],msg=row.kind+' '+row.id;
   for(const url of [row.ref,row.original,row.candidate,row.study].filter(Boolean))checkFile(join(out,url),basename(url).split('.')[0]);
   if(!record||record.digest!==hash(JSON.stringify(row))||!text(record.observation)||!text(record.action)||!['improved','retained'].includes(record.status)){issues.push('Review '+msg);continue}
   if(!row.changed&&record.status==='improved')issues.push('Unchanged pixels marked improved '+msg);
   if(row.kind==='assets'&&!row.changed&&['room-pair','room-shell'].includes(row.assetGroup))issues.push('Unchanged named artwork '+msg);
   if(row.kind==='scenes'&&!row.changed)issues.push('Unchanged scene '+msg);
   if(record.status==='retained'&&!text(record.reason))issues.push('Justify retention '+msg);
   if(row.study&&(record.beatsStudy!==true||!text(record.comparison)))issues.push('Study comparison unresolved '+msg);
 }
 for(const s of current.surfaces){
   const n=notes.surfaces[s.source];
   if(!n||n.digest!==s.digest||!text(n.observation)||!text(n.action)||!text(n.evidence)||!['improved','retained'].includes(n.status)||(n.status==='retained'&&!text(n.reason)))issues.push('Inspect surface '+s.source);
 }
 const retained=Object.entries(notes.assets).filter(([,v])=>v.status==='retained').map(([key])=>key);
 const report={round:name,assets:Object.keys(current.assets).length,retained,scenes:stages.length,ui:Object.keys(current.ui).length,issues};
 fs.writeFileSync(join(out,'verification.json'),JSON.stringify(report,null,2)+'\n');
 console.log(issues.length+' outstanding checks. See verification.json. Visual acceptance requires genuine image inspection.');
 if(issues.length){console.error(issues.slice(0,6));process.exitCode=1}
}
if(!name)throw Error('Run from repo root. Use capture base, attach base, capture <round>, attach <round>, compare <round> or verify <round>.');
checkedLabel(name);
switch(command){
 case 'capture': await capture();break;
 case 'attach': await attach();break;
 case 'compare': await compare();break;
 case 'verify': verify();break;
 default: throw Error('Unknown command '+command);
}
