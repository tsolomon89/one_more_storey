import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,join,relative,sep} from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
export const kit=fileURLToPath(new URL('../',import.meta.url)),root=process.cwd();
export const out=join(root,'artifacts/oms/full-graphics/pilot');
export const req=createRequire(join(root,'package.json'));
export const must=(ok,msg)=>{if(!ok)throw Error(msg)};
export const json=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\ufeff/,''));
export const emit=(f,v)=>fs.writeFileSync(f,JSON.stringify(v,null,2)+'\n',{flag:'wx'});
export const hash=x=>createHash('sha256').update(x).digest('hex');
export const sha=f=>hash(fs.readFileSync(f));
export const config=json(join(kit,'contracts/lab.json'));
export const methods=Object.keys(config.methods);
export const targets=Object.keys(config.states).flatMap(id=>Object.keys(config.viewports).filter(v=>v!=='master'||['a','b','mixed'].includes(id)).map(v=>id+'-'+v)).concat('items');
export const dir=(id,round)=>join(out,'runs',id==='base'?'control':round,id);
export function sanity(){
  must(fs.existsSync(join(root,'src/artwork/rooms/living-room.ts'))&&fs.existsSync(join(root,'package.json')),'Run from the One More Storey repository root.');
}
export function checkedLabel(s){
  must(/^[a-z0-9][a-z0-9-]{0,23}$/.test(s??'')&&s!=='control','Supply a short round name such as r1 or r2');
  return s;
}
export function local(where,name){
  must(typeof name==='string'&&/^[a-zA-Z0-9_./-]+$/.test(name),'Use relative paths with simple filenames');
  const file=fs.realpathSync(resolve(where,name)),r=relative(fs.realpathSync(where),file);
  must(r&&!r.split(sep).includes('..')&&!r.includes(':')&&fs.statSync(file).isFile(),'File must be within the candidate directory');
  return file;
}
export function work(id){return join(out,'candidates',id)}
export function hold(dirName){
  fs.mkdirSync(resolve(dirName,'..'),{recursive:true});
  must(!fs.existsSync(dirName),'Preserving prior evidence in '+dirName+'. Use a fresh round or archive it first.');
  fs.mkdirSync(dirName);
}
