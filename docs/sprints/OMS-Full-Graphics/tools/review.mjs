import fs from 'node:fs';
import {join,relative,sep} from 'node:path';
import {kit,config,out,dir,methods,targets,must,sha,hash,emit,json,work,local} from './shared.mjs';

const text=x=>typeof x==='string'&&x.trim().length>12;
const roles=['a','b'];
const missingScore=()=>Object.fromEntries(Object.keys(config.weights).map(x=>[x,null]));
function score(values){
 let s=0;
 for (const [axis,weight] of Object.entries(config.weights)){
    const n=values[axis];
    must(Number.isFinite(n)&&n>=0&&n<=5,'Enter 0–5 for '+axis);
    s+=weight*n/5;
 }
 return Math.round(s*10)/10;
}
export async function review(round,verify){
 const folder=join(out,'reviews',round);
 const report=join(folder,'judgements.json');
 const phase=verify?'Verifying':'Opening';
 const rows={}, empty={round,methods:{}}, issues=[];
 const rel=f=>relative(folder,f).split(sep).map(c=>encodeURIComponent(c)).join('/');
 const references={
   a:'details/look-a.png', b:'details/look-b.png', mixed:'boards/08-Decorating-on-a-laptop.png',
   items:'details/items.png',starter:'boards/01-Welcome-Home.png',one:'boards/01-Welcome-Home.png',
   eight:'boards/01-Welcome-Home.png',guest:'boards/05-House-Visits.png',preview:'boards/04-Decorating.png',
   mini:'boards/One-More-Storey.png'
 };
 const refs={},rs=[];
 for(const [key,value] of Object.entries(references)){
   const file=join(kit,'reference',value);refs[key]=rel(file);rs.push(sha(file));
 }
 const seen=new Map();
 for(const id of methods){
   const run=dir(id,round), receipt=join(run,'receipt.json');
   if(!fs.existsSync(receipt)){issues.push('No captures for '+id);continue}
   const logged=json(receipt);
   must(id===logged.method&&logged.round===(id==='base'?'control':round),'Mismatched capture metadata');
   const urls={};
   for(const k of targets){
     const f=join(run,k+'.png');
     must(sha(f)===logged.outputs[k].sha256,'Changed PNG '+id+' '+k);
     urls[k]=rel(f);
   }
   const digest=hash([sha(receipt),...rs].join('|'));
   rows[id]={title:config.methods[id],urls,stats:logged.input,digest};
   empty.methods[id]={digest,a:missingScore(),b:missingScore(),seen:[],observationA:'',observationB:'',mixedAndShelf:'',remainingGap:'',nextChange:'',sourceAndWorkflow:'',runtimeEvidence:'',status:'unreviewed'};
   if(verify){
     const m=rows[id].stats;
     if(id!=='base'){
       const cand=work(id);
       must(m.manifest===sha(local(cand,'entry.json')),'Entry changed for '+id);
       for(const [asset,info] of Object.entries(m.files))must(sha(local(cand,info.filename))===info.sha256,'Stale art '+asset);
       for(const key of config.pairIds)if(!m.files[key])issues.push(id+' has no separate '+key);
       if(id==='hybrid'&&!Object.values(m.files).some(x=>/\.(png|webp)$/i.test(x.filename)))issues.push('Hybrid has no raster layer');
       if(id==='layered'&&!fs.existsSync(join(cand,'provenance.md')))issues.push('Record the model route and raw outputs in layered/provenance.md');
     }
     for(const key of ['a-master','b-master','items']){
       const value=logged.outputs[key].sha256;
       if(seen.has(value))issues.push('Duplicate render '+key+' in '+id+' and '+seen.get(value));
       seen.set(value,id);
     }
   }
 }
 if(!verify){
   fs.mkdirSync(folder,{recursive:true});
   must(rows.base,'Capture base first.');
   if(!fs.existsSync(report))emit(report,empty);
   else {
     const prior=json(report);
     for(const [id,rec] of Object.entries(empty.methods)){
       if(!prior.methods[id])prior.methods[id]=rec;
       else must(prior.methods[id].digest===rec.digest,'Judgement belongs to a different capture. Preserve the old round and capture again.');
     }
     fs.writeFileSync(report,JSON.stringify(prior,null,2)+'\n');
   }
   const gallery=fs.readFileSync(join(kit,'tools/viewer.html'),'utf8')
     .replace('/*PAYLOAD*/null',JSON.stringify({rows,refs,targets,states:config.states,round}).replaceAll('<','\\u003c'));
   fs.writeFileSync(join(folder,'index.html'),gallery);
   console.log('Open '+join(folder,'index.html')+'\nRecord review in '+report);
   if(issues.length)console.log('Partial gallery. '+issues.join('. '));
   return;
 }
 const review=json(report);
 must(review.round===round,'Round label differs');
 const results={};
 for(const [id,entry] of Object.entries(rows)){
   const notes=review.methods[id];
   if(!notes||notes.digest!==entry.digest){issues.push('Missing or stale review for '+id);continue}
   if(!['assessed','rejected','proxy'].includes(notes.status))issues.push(id+' needs an honest review status');
   if(notes.status==='proxy')issues.push(id+' is proxy evidence only');
   if(targets.some(k=>!notes.seen.includes(k)))issues.push(id+' has unviewed targets');
   for(const f of ['observationA','observationB','mixedAndShelf','remainingGap','nextChange','sourceAndWorkflow','runtimeEvidence']){
      if(!text(notes[f]))issues.push(id+' needs '+f);
   }
   try{
     const [a,b]=roles.map(r=>score(notes[r]));
     results[id]={status:notes.status,a,b,mean:(a+b)/2,weaker:Math.min(a,b)};
   }catch(e){issues.push(id+' '+e.message)}
 }
 console.table(results);
 if(issues.length){console.error(issues.join('\n'));process.exitCode=1;return}
 fs.writeFileSync(join(folder,'tally.json'),JSON.stringify({round,judgementsSha:sha(report),results},null,2)+'\n');
 console.log('Files and recorded reviews verified. Visual fidelity and playability require actual inspection.');
}
