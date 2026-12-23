import fs from 'node:fs';
import {join} from 'node:path';
import {root,kit,sanity,req,json,must,checkedLabel,hold,emit,hash} from './shared.mjs';
sanity();
const [label,subset='all',mode='both']=process.argv.slice(2);
checkedLabel(label);
must(['both','pairs','shop'].includes(mode),'Use both, pairs or shop');
req('tsx/cjs');
const h=req('react').createElement,render=req('react-dom/server').renderToStaticMarkup;
const {ROOM_ART_DEFINITIONS:rooms,getSvgAsset}=req('./src/artwork/registry.ts');
const {ALL_CATALOGUE_ITEMS:catalogue,getCompatibleItemsForSlot:allowed}=req('./src/artwork/catalogue.ts');
const {RoomScene}=req('./src/rendering/RoomScene.tsx');
const contract=json(join(kit,'contracts/art.json')).rooms;
const jobs=[],shop=new Set(),links=[];
for(const r of rooms){
 if(subset!=='all'&&r.roomId!==subset)continue;
 const id=r.roomId,brief=contract.find(x=>x.room===id);
 must(brief?.pairs.length===3,'Update the sprint mapping for '+id+' if new rooms exist.');
 const pairs=[],single=[];
 if(mode!=='shop'){
  for(const context of ['a','b'])for(let j=0;j<8;j++){
   const slots={...(context==='a'?r.lookA:r.lookB)},code=[];
   brief.pairs.forEach((p,k)=>{
     const ch=j&(1<<k)?'b':'a',asset=p[ch].id;
     must((ch==='a'?r.lookA:r.lookB)[p.position]===asset,'Updated slot mapping needed '+asset);
     slots[p.position]=asset;code.push(ch.toUpperCase());
   });
   pairs.push({title:'Look '+context.toUpperCase()+' • '+code.join(' / '),slots});
  }
 }
 if(mode!=='pairs')for(const slot of r.slots)for(const item of allowed(id,slot.slotId)){
   must(getSvgAsset(item.assetId),'Missing item '+item.id);
   shop.add(item.id);
   single.push({title:slot.slotId+' • '+item.id,slots:r.lookA,override:{slotId:slot.slotId,assetId:item.assetId}});
 }
 for(const [type,list,size] of [['pairs',pairs,8],['shop',single,9]])for(let i=0;i<list.length;i+=size){
   jobs.push({id,type,file:[id,type,1+Math.floor(i/size)].join('-')+'.png',rows:list.slice(i,i+size),positions:brief.pairs.map(p=>p.position)});
 }
}
must(jobs.length,'No rooms matched.');
if(subset==='all'&&mode!=='pairs')for(const item of catalogue)must(shop.has(item.id),'Item without an eligible slot '+item.id);
const folder=join(root,'artifacts/oms/full-graphics/swaps',label),tmp=folder+'.pending-'+process.pid;
must(!fs.existsSync(folder),'Preserving earlier evidence. Use a fresh round name.');
hold(tmp);
const browser=await req('@playwright/test').chromium.launch({executablePath:process.env.OMS_GRAPHICS_CHROME||undefined});
try{
 const page=await browser.newPage({viewport:{width:1550,height:1250},deviceScaleFactor:1,reducedMotion:'reduce'});
 await page.route('**/*',r=>r.abort());const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,120))});
 for(const job of jobs){
  const r=rooms.find(x=>x.roomId===job.id),pairs=job.type==='pairs',cols=pairs?4:3;
  const grid=h('main',{style:{gridTemplateColumns:'repeat('+cols+', 375px)'}},
    ...job.rows.map((t,k)=>h('article',{key:k},h('strong',null,t.title),h(RoomScene,{
       room:r,getAsset:getSvgAsset,equippedSlots:t.slots,previewOverride:t.override,
       instanceSalt:'matrix'+k,useFullLookbookShelf:true
    }))));
  const html=render(grid);
  job.sourceDigest=hash(html);
  await page.setContent('<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><style>*{box-sizing:border-box}body{margin:0;background:#f8eddd;color:#402318;font:14px system-ui}main{display:grid;width:max-content;gap:4px}article{background:#fff9ed;padding:7px}strong{display:block;height:40px;overflow-wrap:anywhere}.oms-room-viewport{position:relative;aspect-ratio:5/4;width:100%}</style>'+html);
  must((await page.locator('[data-room-id] > svg').count())===job.rows.length,'Missing scene in '+job.file);
  const duplicates=await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(el=>el.id);return ids.length-new Set(ids).size});
  must(!duplicates,'Duplicate SVG IDs in '+job.file);
  const bytes=await page.locator('main').screenshot({path:join(tmp,job.file),animations:'disabled'});
  must(!errors.length,errors.join('\n'));
  job.imageDigest=hash(bytes);
  const title=job.file.slice(0,-4)+(pairs?' · '+job.positions.join(' / '):' · preview');
  links.push('<section><h2>'+title+'</h2><a href="'+job.file+'"><img loading="lazy" alt="'+title+'" src="'+job.file+'"></a></section>');
  if(links.length%25===0)console.log(links.length+' of '+jobs.length+' sheets');
 }
}finally{await browser.close()}
const counts={rooms:new Set(jobs.map(j=>j.id)).size,pairs:0,shop:0,uniqueItems:shop.size};
for(const job of jobs)counts[job.type]+=job.rows.length;
emit(join(tmp,'manifest.json'),{counts,jobs});
fs.writeFileSync(join(tmp,'index.html'),'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>One More Storey • Mixed looks</title><style>body{margin:2% auto;width:94%;max-width:1560px;background:#faf4e6;color:#452817;font:17px system-ui}h1,h2{font-family:Georgia;font-weight:normal}img{width:100%}section{margin:2em 0;content-visibility:auto;contain-intrinsic-size:750px}</style><h1>Mixed looks and shop previews</h1><p>'+counts.pairs+' pair combinations · '+counts.shop+' compatible previews · '+shop.size+' different items. Open any sheet at full size.</p>'+links.join(''));
fs.renameSync(tmp,folder);
console.log(counts,join(folder,'index.html'));
