import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=new URL('../',import.meta.url);
const listing=JSON.parse(read(new URL('checksums.json',here),'utf8'));
for (const [name,hash] of Object.entries(listing)) {
  const file=fileURLToPath(new URL(name,here));
  if(createHash('sha256').update(read(file)).digest('hex')!==hash)throw Error('Changed sprint input '+name);
}
console.log('Verified '+Object.keys(listing).length+' packaged inputs.');
