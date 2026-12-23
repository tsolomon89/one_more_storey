import {config,local,must,sha,work,req,json} from './shared.mjs';
import {readFileSync,statSync} from 'node:fs';
import {extname} from 'node:path';

// Accept canonical local SVG only. This helper is an extra check for reviewed assets.
// It does not replace the repo's production validator or make untrusted art safe.
function parseVector(f){
  const {XMLValidator,XMLParser}=req('fast-xml-parser');
  const {SVG_ALLOWED_TAGS}=req('./src/artwork/sanitize.ts');
  let raw=readFileSync(f,'utf8').replace(/^\ufeff/,'').trim().replace(/^<\?xml[^>]*\?>/,'').trim();
  must(!/<!DOCTYPE|<!ENTITY|<\?|<!\[CDATA|&#|\\|url\s*\(\s*[^#]|(?:data|javascript|vbscript):/i.test(raw),'Disallowed markup in '+f);
  must(XMLValidator.validate(raw)===true,'Invalid XML in '+f);
  const tree=new XMLParser({preserveOrder:true,ignoreAttributes:false,attributeNamePrefix:'',parseTagValue:false,processEntities:false}).parse(raw);
  const ids=new Set(), refs=new Set();
  function walk(nodes){
    for (const node of nodes) {
      const tag=Object.keys(node).find(t=>t!==':@');
      if(tag==='#text')continue;
      must(SVG_ALLOWED_TAGS.has(tag),'SVG tag '+tag+' rejected in '+f);
      for(const [attr,v] of Object.entries(node[':@']??{})){
        if(attr==='xmlns'&&tag==='svg'&&v==='http://www.w3.org/2000/svg')continue;
        must(!/^on|^style$|:|^xmlns/i.test(attr)&&!/(?:https?:|\/\/|url\s+\()/i.test(v),'Bad attribute '+attr+' in '+f);
        if(attr==='id'){
          must(/^[a-zA-Z_][\w.-]*$/.test(v)&&!ids.has(v),'Bad or duplicate ID '+v);
          ids.add(v);
        }
        if(attr==='href'){must(/^#[\w.-]+$/.test(v),'Only local references allowed');refs.add(v.slice(1))}
        for(const m of String(v).matchAll(/url\(#([\w.-]+)\)/g))refs.add(m[1]);
      }
      walk(node[tag]);
    }
  }
  walk(tree);
  for(const ref of refs)must(ids.has(ref),'Unresolved reference '+ref);
  const m=raw.match(/^<svg\b([^>]*)>([\s\S]+)<\/svg>$/);
  must(m&&tree.length===1,'Single SVG root required in '+f);
  const vb=tree[0][':@']?.viewBox;
  must(vb&&/^0 0 [\d.]+ [\d.]+$/.test(vb)&&vb.split(' ').slice(2).every(x=>Number(x)>0),'Use viewBox="0 0 width height" in '+f);
  const body=m[2].replace(/\bid\s*=\s*(['"])([\w.-]+)\1/g,'id="{{id}}-$2"')
      .replace(/\bhref\s*=\s*(['"])#([\w.-]+)\1/g,'href="#{{id}}-$2"')
      .replace(/url\(#([\w.-]+)\)/g,'url(#{{id}}-$1)');
  return {body,viewBox:vb};
}

export async function loadArt(method){
 const {getSvgAsset,ROOM_ART_BY_ID}=req('./src/artwork/registry.ts');
 const original=ROOM_ART_BY_ID['living-room'], overrides=new Map(), files={};
 const folder=work(method), spec=method==='base'?{assets:{},slots:{}}:json(local(folder,'entry.json'));
 const allowed=new Set([...config.pairIds,...config.supportIds]);
 let rawBytes=0, px=0;
 for(const [id,filename] of Object.entries(spec.assets)){
   must(allowed.has(id)&&getSvgAsset(id),'Unsupported art ID '+id);
   const file=local(folder,filename), ext=extname(file).toLowerCase();
   let art;
   if(ext==='.svg') art=parseVector(file);
   else {
     must(method==='hybrid'&&['.png','.webp'].includes(ext),'Only hybrid permits local WebP or PNG');
     const sharp=req('sharp'), meta=await sharp(file,{limitInputPixels:24000000}).metadata();
     must(meta.format===ext.slice(1)&&!((meta.pages??1)>1),'Require a single static image');
     const {width:w,height:h}=meta;
     if(!['detail-wall-strawberries','detail-wall-stars','detail-oak-floor'].includes(id)){
        must(meta.hasAlpha,'Transparent cutout required for '+id);
        const {data}=await sharp(file).extractChannel('alpha').raw().toBuffer({resolveWithObject:true});
        must(data.some(a=>a<5)&&data.some(a=>a>100),'Alpha must include clear and visible regions for '+id);
     }
     px+=w*h;
     // Disposable test DOM only. The source raster is always a separate named local file.
     const url='data:image/'+meta.format+';base64,'+readFileSync(file).toString('base64');
     art={viewBox:'0 0 '+w+' '+h,body:'<image width="'+w+'" height="'+h+'" href="'+url+'"/>'};
   }
   files[id]={filename,sha256:sha(file),bytes:statSync(file).size,viewBox:art.viewBox};
   rawBytes+=files[id].bytes;
   overrides.set(id,{...getSvgAsset(id),...art,thumbnailViewBox:undefined});
 }
 const slots=structuredClone(original.slots);
 for(const [key,changes] of Object.entries(spec.slots??{})){
    const slot=slots.find(s=>s.slotId===key);
    must(slot,'No such slot '+key);
    for(const [field,value] of Object.entries(changes)){
      must(['x','y','width','height'].includes(field)&&Number.isFinite(value)&&Math.abs(value)<=2000,'Unsupported slot change');
      if(['width','height'].includes(field))must(value>0,'Dimensions must be positive');
      slot[field]=value;
    }
 }
 const getAsset=id=>overrides.get(id)??getSvgAsset(id);
 const room={...original,slots,shell:getAsset(original.shell.id),shellOverlay:getAsset(original.shellOverlay.id)};
 return {room,getAsset,stats:{rawBytes,rasterPixels:px,files,slots:spec.slots??{},manifest:method==='base'?null:sha(local(folder,'entry.json'))}};
}
