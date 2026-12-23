import {join,resolve,extname} from 'node:path';
import {readFileSync,copyFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {checkedLabel,out,kit,hold,sanity,targets,sha,must} from './shared.mjs';
sanity();
const round=checkedLabel(process.argv[2]);
const source=join(out,'reviews',round);
const text=readFileSync(join(source,'index.html'),'utf8');
const match=text.match(/const data=(\{.*\});\r?\nif\(data\)/);
must(match,'Use gallery first.');
const data=JSON.parse(match[1]);
const name=checkedLabel(process.argv[3]||'portable');
const dest=join(source,name);
hold(dest);mkdirSync(join(dest,'images'));
function copy(url){
 const file=resolve(source,decodeURIComponent(url));
 must(extname(file)==='.png','Only PNG lab outputs and references may be packaged');
 const short='images/'+sha(file)+'.png';
 if(!existsSync(join(dest,short)))copyFileSync(file,join(dest,short));
 return short;
}
for(const k of Object.keys(data.refs))data.refs[k]=copy(data.refs[k]);
for(const method of Object.values(data.rows))for(const k of targets)method.urls[k]=copy(method.urls[k]);
writeFileSync(join(dest,'index.html'),readFileSync(join(kit,'tools/viewer.html'),'utf8').replace('/*PAYLOAD*/null',JSON.stringify(data).replaceAll('<','\\u003c')));
console.log('Keep the images folder beside index.html in '+dest);
