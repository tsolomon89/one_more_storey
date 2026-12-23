import fs from 'node:fs';
import {join} from 'node:path';
import {kit,root,sanity,checkedLabel,config,json,must,emit} from './shared.mjs';
sanity();
const [action,round]=process.argv.slice(2);checkedLabel(round);
const rooms=json(join(kit,'contracts/art.json')).rooms,folder=join(root,'artifacts/oms/full-graphics/measure',round);
const file=join(folder,'observations.json');
const study={frame:[14,12,986,779],seat:[79,291,442,652],rug:[229,625,831,738],lamp:[507,329,642,499],case:[647,113,928,627],picture:[414,124,584,281],tableContact:[505,495,645,495]};
const livingA={frame:[14,12,986,779],seat:[143,346,435,680],rug:[307,599,693,742],lamp:[507,329,642,499],case:[666,145,928,638],picture:[434,146,604,304],tableContact:[505,495,645,495]};
function template(keys){return Object.fromEntries(keys.map(k=>[k,null]))}
const labels=rooms.flatMap(room=>['a','b'].map(v=>room.room+'-'+v));
if(action==='init'){
 const entries={};
 for(const room of rooms)for(const v of ['a','b']){
    const lr=room.room==='living-room',first=lr&&v==='a';
    const keys=lr?Object.keys(config.referenceBoxes[v]):['frame',...room.pairs.map(p=>p.position),'fixed-feature','contact'];
    entries[room.room+'-'+v]={reference:lr?config.referenceBoxes[v]:template(keys),before:first?livingA:template(keys),...(first?{study}:{}),after:template(keys)};
 }
 fs.mkdirSync(folder,{recursive:true});emit(file,entries);
 console.log('Fill observed left, top, right, bottom bounds in '+file+'. Prefilled bounds are estimates. Confirm them visually before use.');
}else if(action==='report'){
 const entries=json(file),report={},issues=[];
 function relative(record){
   const [x,y,right,bottom]=record.frame,w=right-x,h=bottom-y;
   must(w>0&&h>0,'Invalid frame');
   return Object.fromEntries(Object.entries(record).filter(([k])=>k!=='frame').map(([k,[l,t,r,b]])=>{
     must(l<=r&&t<=b,'Invalid bounds '+k);
     return [k,[(l-x)/w,(t-y)/h,(r-x)/w,(b-y)/h]];
   }));
 }
 function measure(ref,other){
   const errors=Object.entries(ref).map(([feature,box])=>{
     const delta=box.map((x,i)=>100*(other[feature][i]-x));
     return {feature,edges:delta.map(n=>+n.toFixed(2)),max:Math.max(...delta.map(Math.abs)),mean:delta.reduce((a,n)=>a+Math.abs(n),0)/4};
   }).sort((a,b)=>b.max-a.max);
   return {mean:+(errors.reduce((a,e)=>a+e.mean,0)/errors.length).toFixed(3),worst:errors[0].feature,errors};
 }
 for(const key of labels){
   const value=entries[key],required=['reference','before','after'];
   if(key==='living-room-a')required.push('study');
   const keys=Object.keys(value?.reference??{});
   if(!keys.includes('frame')||keys.length<6||required.some(p=>keys.some(k=>{const a=value[p]?.[k];return !Array.isArray(a)||a.length!==4||!a.every(Number.isFinite)}))){
      issues.push(key+' needs actual bounds');continue;
   }
   const ref=relative(value.reference),before=measure(ref,relative(value.before)),after=measure(ref,relative(value.after));
   const prior=key==='living-room-a'?measure(ref,relative(value.study)):null;
   const flags=[];
   if(after.mean>=before.mean)flags.push('No decrease in mean deviation. Inspect before claiming improvement.');
   if(prior&&after.mean>=prior.mean)flags.push('Geometry has yet to beat the earlier SVG study.');
   if(after.errors[0].max>2)flags.push('Inspect '+after.worst+' first. At least one edge exceeds 2 percentage points.');
   report[key]={before,after,prior,flags};
 }
 fs.writeFileSync(join(folder,'residuals.json'),JSON.stringify({units:'absolute mean and signed edge differences in percentage points of the visible frame',report,issues},null,2)+'\n');
 console.table(Object.entries(report).map(([look,x])=>({look,before:x.before.mean,study:x.prior?.mean,after:x.after.mean,worst:x.after.worst,flags:x.flags.length})));
 if(issues.length){console.error('Incomplete measurements for '+issues.length+' looks. Consult residuals.json.');process.exitCode=1}
}else throw Error('Use init or report, then a round label.');
