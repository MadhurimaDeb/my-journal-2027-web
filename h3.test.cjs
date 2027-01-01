// Run from a full clone with Node 22+ or supply the previous index.html as argv[2].
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {execFileSync} = require('node:child_process')
const {createHash} = require('node:crypto')
const ref = '0b4d2ecb231864e73568dcbff34378f1e85152ec'
const prior = process.argv[2] ? readFileSync(process.argv[2]) :
  execFileSync('git',['show',ref+':index.html'],{cwd:__dirname,maxBuffer:8*1024*1024})
assert.equal(createHash('sha1').update('blob '+prior.length+'\0').update(prior).digest('hex'),
  '524cdc2676b60cea057ca3715b1e1dd02f1f73bc')

function client(html){
  const elements = new Map()
  const document = {
    addEventListener(){},
    getElementById(id){
      if(!elements.has(id)) elements.set(id,{close(){},showModal(){},querySelector(){return {}}})
      return elements.get(id)
    },
    body:{style:{setProperty(){}}}
  }
  const script = html.toString().split('<script>')[1].split('</script>')[0]
  return new Function('document','window','setInterval','location','alert','fetch',script+
    '\nreturn {fresh,makeRow,migrate11,packJournal,unpackJournal,services11}')(
    document,{},()=>{},undefined,()=>{},()=>assert.fail('Unexpected network request'))
}

async function rehearse(){
  const current = client(readFileSync(__dirname+'/index.html'))
  const old = client(prior)
  assert.deepEqual(old.services11,{albums:false,sharing:false})
  assert.deepEqual(current.services11,{albums:true,sharing:true})
  const seed = structuredClone(current.fresh)
  for(let i=0;i<365;i++){
    const day = new Date(Date.UTC(2027,0,i+1)).toISOString().slice(0,10)
    seed.rows.push(current.makeRow('Journal','Sketch '+i,day,'A fictional note'))
  }
  const memory = current.makeRow('Memories','Pixel','2027-01-01')
  memory._photo = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
  seed.rows.push(memory)
  const journal = current.migrate11(seed).draft
  assert.equal(journal.rows.length,366)
  const archive = await current.packJournal(journal,'fictional',7)
  assert.equal(archive.version,2)
  const raw = JSON.stringify(archive)
  const restored = await old.unpackJournal(raw)
  assert.deepEqual(restored,journal)
  const again = await old.packJournal(restored,'fictional',8)
  assert.deepEqual(await current.unpackJournal(JSON.stringify(again)),journal)
  archive.journal.rows[0].Title = 'Changed'
  for(const app of [old,current]) await assert.rejects(app.unpackJournal(JSON.stringify(archive)),/damaged/)
  console.log('Passed bidirectional backup and corruption checks', {
    journalBytes:Buffer.byteLength(JSON.stringify(journal)),archiveBytes:Buffer.byteLength(raw)
  })
}
rehearse().catch(error=>{ console.error(error.message.slice(0,400)); process.exitCode=1 })
