import {kit,root,out,req,must,config,methods,targets,sanity,checkedLabel,emit,hash,sha,dir,work,hold} from './shared.mjs';
import {loadArt} from './assets.mjs';
import fs from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const [action,method,round]=process.argv.slice(2);
sanity();
if(action==='init'){
  for(const id of methods.slice(1)){
    const folder=work(id);
    fs.mkdirSync(folder,{recursive:true});
    const name=join(folder,'entry.json');
    if(!fs.existsSync(name))emit(name,{assets:{},slots:{}});
  }
  const starter=join(work('drawn'),'chair-study.svg');
  if(!fs.existsSync(starter))fs.copyFileSync(join(kit,'reference/study/Strawberry-Chair.svg'),starter);
  console.log('Candidate folders ready in '+out+'. Existing files left intact.');
}else if(action==='capture'){
  must(methods.includes(method),'Specify base, drawn, layered or hybrid');
  if(method!=='base')checkedLabel(round);
  const dest=dir(method,round);
  must(!fs.existsSync(dest),'Existing evidence at '+dest+'. Use a new round or archive it.');
  req('tsx/cjs');
  const {room,getAsset,stats}=await loadArt(method);
  must(method==='base'||Object.keys(stats.files).length>0,'Register artwork in entry.json first');
  const {createElement:h}=req('react'),{renderToStaticMarkup:render}=req('react-dom/server');
  const {RoomScene}=req('./src/rendering/RoomScene.tsx'),{HouseCutaway}=req('./src/rendering/HouseCutaway.tsx');
  const {ItemStrip}=req('./src/rendering/ItemStrip.tsx');
  const {ROOM_ART_BY_ID}=req('./src/artwork/registry.ts');
  const {chromium}=req('@playwright/test');
  const books=Array.from({length:8},(_,i)=>({workId:'fiction-'+i,title:'Story '+(i+1),colourSeed:'spine-'+i}));
  const mixed={...room.lookA,'side-light':'living-room-side-light-b'};
  function markup(state){
    if(state==='items')return render(h(ItemStrip,{captureMode:true,items:config.pairIds.map(getAsset)}));
    if(state==='mini'){
      const roomsById={...ROOM_ART_BY_ID,'living-room':room};
      const layoutsByRoom=Object.fromEntries(Object.values(roomsById).map(r=>[r.roomId,r.lookA]));
      return render(h(HouseCutaway,{roomsById,layoutsByRoom,getAsset,unlockedRoomIds:new Set(Object.keys(roomsById)),artworkOnly:true,showTitleRibbon:true,finishedBooks:books}));
    }
    const equippedSlots=({a:room.lookA,b:room.lookB,mixed,eight:room.lookA,guest:mixed})[state]??room.starterLayout;
    const previewOverride=state==='preview'?{slotId:'rug',assetId:'living-room-rug-a'}:null;
    const finishedBooks=['one','preview'].includes(state)?books.slice(0,1):['eight','guest'].includes(state)?books:[];
    return render(h(RoomScene,{room,getAsset,equippedSlots,previewOverride,finishedBooks,anonymousBookshelf:state==='guest',useFullLookbookShelf:['a','b','mixed'].includes(state),instanceSalt:'lab-'+state}));
  }
  const browser=await chromium.launch({executablePath:process.env.OMS_GRAPHICS_CHROME||undefined});
  const temp=dest+'.pending-'+process.pid;
  try{
    hold(temp);
    let commit='unversioned';
    try{commit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{}
    const receipt={method,round:method==='base'?'control':round,commit,chromium:browser.version(),created:new Date().toISOString(),input:stats,outputs:{}};
    const page=await browser.newPage({deviceScaleFactor:1,reducedMotion:'reduce'});
    await page.route('**/*',r=>r.abort());
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,240))});
    for(const key of targets){
      const [state,preset]=key.split('-'),[width,height,sceneWidth]=config.viewports[preset]??[1500,300,1500];
      const w=state==='mini'?Math.min(sceneWidth,500):sceneWidth;
      const html=markup(state);
      await page.setViewportSize({width,height});
      await page.setContent('<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:"><style>*{box-sizing:border-box}body{margin:0;background:#fff5e3}main{width:'+w+'px;margin:auto}.oms-room-viewport{aspect-ratio:5/4;width:100%;position:relative}svg{display:block}</style><main>'+html+'</main>');
      const info=await page.evaluate(async()=>{
        await Promise.all([...document.querySelectorAll('image')].map(el=>{const img=new Image();img.src=el.getAttribute('href');return img.decode()}));
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const ids=[...document.querySelectorAll('[id]')].map(n=>n.id);
        const seen=new Set(ids);
        const dangling=[];
        for(const e of document.querySelectorAll('svg *'))for(const a of e.attributes){
          const value=a.value;
          if(value.startsWith('data:'))continue;
          const ref=value.match(/^url\(#([^)]+)\)$/)?.[1]??(a.name==='href'&&value.startsWith('#')?value.slice(1):null);
          if(ref&&!seen.has(ref))dangling.push(ref);
        }
        const b=document.querySelector('main').getBoundingClientRect();
        return {nodes:document.querySelectorAll('main *').length,duplicates:ids.length-seen.size,dangling,w:b.width,h:b.height};
      });
      must(!info.duplicates&&!info.dangling.length&&info.h>0,'Inspect '+key+' '+JSON.stringify(info));
      const file=key+'.png', png=await page.locator('main').screenshot({path:join(temp,file),animations:'disabled',timeout:30000});
      must(!errors.length,errors.join('\n'));
      receipt.outputs[key]={file,sha256:hash(png),htmlBytes:Buffer.byteLength(html),...info};
    }
    emit(join(temp,'receipt.json'),receipt);
    fs.renameSync(temp,dest);
    console.log(targets.length+' captures at '+dest);
  }finally{await browser.close()}
}else if(['gallery','verify'].includes(action)){
  checkedLabel(method);
  const {review}=await import('./review.mjs');
  await review(method,action==='verify');
}else{
  throw Error('Usage: node <sprint>/tools/lab.mjs init | capture base | capture <method> <round> | gallery <round> | verify <round>');
}
