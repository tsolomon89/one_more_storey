// Dependency-free. Run in place after extraction under docs/sprints.
import { fileURLToPath } from 'node:url'
import { dirname, basename, resolve, join } from 'node:path'
import { readFileSync, existsSync, lstatSync, copyFileSync, unlinkSync, constants } from 'node:fs'
import { createHash } from 'node:crypto'
const kit = dirname(dirname(fileURLToPath(import.meta.url)))
const root = resolve(kit,'../../..')
const flags = process.argv.slice(2)
if (flags.length > 1 || !['--install','--verify','--check',undefined].includes(flags[0])) throw Error('Use --verify, --check or --install')
const verifyOnly = flags[0] === '--verify'
const valid = basename(dirname(kit)).toLowerCase() === 'sprints' && basename(resolve(kit,'../..')).toLowerCase() === 'docs' && basename(kit) === 'One-More-Storey-Sprint'
if (!verifyOnly && !valid) throw Error('Expected <repo>/docs/sprints/One-More-Storey-Sprint. Check for extra nesting. No changes made.')
const json = f => JSON.parse(readFileSync(join(kit,f),'utf8'))
const normal = p => readFileSync(p,'utf8').replace(/\r\n/g,'\n')
const hash = p => createHash('sha256').update(/\.(md|json|mjs|txt)$/i.test(p) ? normal(p) : readFileSync(p)).digest('hex')
const queue = ['AGENTS.md','GEMINI.md'].map(n=>({n,from:join(kit,'root',n),to:join(root,n)}))
const manifest=json('checksums.json')
for (const [name,digest] of Object.entries(manifest)) {
  const p=join(kit,name)
  const job=queue.find(j=>j.from===p)
  if (job && !existsSync(p) && valid && existsSync(job.to) && lstatSync(job.to).isFile() && normal(job.to).includes('One More Storey')) continue
  if (!existsSync(p) || !lstatSync(p).isFile() || hash(p)!==digest) throw Error('Missing or changed sprint input: '+name+'. Compare with the supplied ZIP. No files moved.')
}
const balance=json('design/Spec/balance.json'), art=json('contracts/art.json'), visual=json('contracts/visuals.json')
const exportsSet = new Set(art.requiredExports)
if(balance.rooms.length!==15 || art.rooms.length!==15 || exportsSet.size!==155 || art.requiredExports.length!==155 || new Set(visual.targets.map(v=>v.id)).size!==76 || visual.targets.length!==76) throw Error('Incomplete contracts')
for (const r of art.rooms) {
  const config=balance.rooms.find(v=>v.id===r.room)
  if(!config || r.plate!=='design/'+config.art || !manifest[r.plate] || r.pairs.length!==3 || !exportsSet.has(r.shell) || r.pairs.some(p=>!exportsSet.has(p.a.id)||!exportsSet.has(p.b.id))) throw Error('Incorrect art links for '+r.room)
}
for(const v of visual.targets) if(v.ref && !manifest[v.ref]) throw Error('Missing plate for '+v.id)
console.log('Verified '+Object.keys(manifest).length+' sprint inputs. 15 rooms, 30 looks, 155 named SVG exports, 76 visual checks.')
if(!verifyOnly) {
  console.log('Repository: '+root)
  for(const j of queue) {
    if(existsSync(j.to) && (!lstatSync(j.to).isFile() || (existsSync(j.from) && normal(j.from)!==normal(j.to)))) {
      throw Error('Root instruction conflict at '+j.to+'. Preserve the existing file and merge the compatible project rules manually. No files moved.')
    }
  }
  if(flags[0]==='--install') {
    for(const j of queue) {
      if(!existsSync(j.from)) { console.log('Already installed '+j.n); continue }
      if(!existsSync(j.to)) copyFileSync(j.from,j.to,constants.COPYFILE_EXCL)
      if(normal(j.from)!==normal(j.to)) throw Error('Copy verification failed for '+j.n)
    }
    for(const j of queue) if(existsSync(j.from) && normal(j.from)===normal(j.to)) unlinkSync(j.from)
    console.log('Root files in place. Read both now and continue RUN.md.')
  } else console.log('Check only. Use --install to move the two root instructions.')
}
