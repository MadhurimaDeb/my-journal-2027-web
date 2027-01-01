// Run with node test.cjs. No real users, credentials or network requests.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const elements=new Map(),events={}
const document={addEventListener(name,fn){events[name]=fn},dispatch(name){events[name]()},getElementById(id){if(!elements.has(id))elements.set(id,{close(){},showModal(){},querySelector(){return {}}});return elements.get(id)},body:{style:{setProperty(){}}}}
new Function('document','window','setInterval','assert','location','alert',script+`
return (async()=>{

async function settleSaveH2(){
 for(let i=0;i<30&&busy;i++)await Promise.resolve()
 assert(!busy,'Mock save did not settle')
}
assert(!mailCallback(new URLSearchParams(''),'yes'))
assert(!mailCallback(new URLSearchParams('access_token=demo'),'yes'))
assert(!mailCallback(new URLSearchParams('access_token=demo&provider_token=sample&error=denied'),'yes'))
assert(!mailCallback(new URLSearchParams('access_token=demo&provider_token=sample'),null))
assert(mailCallback(new URLSearchParams('access_token=demo&provider_token=sample'),'yes'))
assert(app.innerHTML.includes('Fictional entries'))
assert(!app.innerHTML.includes('Write a reflection'))
assert.equal(view(),'')
access='approved'
for(let t of all()){page=t;view();if(schema(t))edit(t)}
assert(!dashboard().includes('undefined'))
account()
assert(box.innerHTML.includes('Forgot password?'))
assert(box.innerHTML.includes('class=on hidden'))
google=true;account();assert(!box.innerHTML.includes('class=on hidden'))
const f={email:{value:'test@example.invalid',reportValidity:()=>true},reportValidity:()=>true,password:{value:'placeholder'}}
let calls=[]
let gate='pending'
client={rpc:async n=>{assert.equal(n,'journal_access');return {data:gate}},auth:{
resetPasswordForEmail:async(email,o)=>{calls.push(o.redirectTo);return {}},
signInWithOAuth:async o=>{calls.push(o.provider);return {}},
signUp:async()=>({data:{session:null}}),
signInWithPassword:async()=>({data:{session:{user:{id:'test'}}}})
},from(table){
assert.equal(table,'journals')
return {select(){return this},eq(k,v){calls.push([k,v]);return this},maybeSingle:async()=>({data:{revision:4,journal:structuredClone(fresh)}}),update(r){assert.equal(r.owner,'test');assert.equal(r.revision,5);return this},single:async()=>({data:null,error:true})}
}}
await login(f,'reset');await login(f,'google');await login(f,'signup')
assert.match($('message').textContent,/confirm/)
access='guest';await login(f,'signin');assert.equal(user,undefined);assert.equal(access,'pending');assert.equal(calls.length,2);assert(app.innerHTML.includes('Awaiting admin approval'))
gate='approved';await refreshGate();assert.equal(rev,4);assert(!$('head').innerHTML.includes('Payment reviews'))
access='owner';render();assert($('head').innerHTML.includes('Payment reviews'));access='approved'
dirty=true;await sync();assert(dirty);assert.equal(rev,4)
assert.deepEqual(calls,[home,'google',['owner','test'],['owner','test'],['revision',4],['owner','test']])
assert.match(status,/Save failed/)
let net='down',stored
client.from=()=>({select(){return this},eq(){return this},update(r){stored=r;return this},
single:async()=>{if(net==='down')throw Error('connection lost');return net==='lost'?{error:true}:{data:{revision:stored.revision}}},
maybeSingle:async()=>({data:net==='down'?null:stored,error:net==='down'})})
D.rows=[{Title:'Offline edit',Date:day,type:'Journal',done:[]}]
dirty=true;await sync();assert(dirty);assert.equal(rev,4);assert.equal(D.rows.length,1)
net='up';await sync();assert(!dirty);assert.equal(rev,5)
net='lost';dirty=true;await sync();assert(!dirty);assert.equal(rev,6)
assert.equal(canonical({a:1,b:2}),canonical({b:2,a:1}))
gate='revoked';await refreshGate();assert(!user);assert(!D.rows.length);assert(!view());assert(app.innerHTML.includes('revoked'))
console.log('Passed guest, pending, approval, owner navigation and revocation checks')
assert.match(app.innerHTML,/Open My membership · Inbox for current payment options/)
{
 const prior=identity,oldRPC=client.rpc
 identity=null
 assert.match(offerInfo(),/Checking UPI availability/)
 for(const reply of [()=>{throw Error('network')},()=>({error:true}),()=>({data:null})]){
 client.rpc=reply;await refreshPublicCheckout14()
 assert.match($('offerInfo').innerHTML,/Retry checkout/)
 assert.doesNotMatch(offerInfo(),/closed|View payment QR/)
 }
 client.rpc=()=>({data:{}})
 await refreshPublicCheckout14()
 assert.match(offerInfo(),/checkout is closed/i)
 client.rpc=()=>({data:{upi:'demo@invalid',qr:'data:image/png;base64,AAAA'}})
 await refreshPublicCheckout14()
 assert.match(offerInfo(),/View payment QR/)
 client.rpc=()=>({error:true})
 await refreshPublicCheckout14()
 assert.doesNotMatch(offerInfo(),/demo@invalid|View payment QR/)
 identity=prior;client.rpc=oldRPC;offer={}
 console.log('Passed guest checkout loading, offline, retry, closed, configured and stale QR suppression')
}
assert(!app.innerHTML.includes('Admin · Payment reviews'))
assert.equal(validPicture('data:image/svg+xml;base64,AAAA'),false)
assert(!notice({body:'<script>',subject:'<b>',kind:'support'},false).includes('<script>'))
assert.match(orderCard({plan:'monthly',state:'pending'},true),/Verify and approve/)
assert(!orderCard({plan:'trial',state:'pending'},false).includes('Approve trial'))
assert.match(feedbackDraft('trial','user@example.com'),/mailto:/)
let fakeHome={email:'test@example.invalid',trial:true,orders:[],messages:[]}
client.rpc=async (name,p)=>({data:name==='journal_offer'?{}:p.op==='home'?fakeHome:{members:[],orders:[],messages:[]}})
await membership()
assert(panelF4.innerHTML.includes('Request free trial'))
assert(!panelF4.innerHTML.includes('Renew monthly'))
assert(panelF4.innerHTML.includes('Ask about monthly')&&panelF4.innerHTML.includes('Ask about lifetime'))
assert(!panelF4.innerHTML.includes('Choose monthly'))
assert(!planChoices({plan:'lifetime'},true,false))
assert(planChoices({},false,true).includes('Choose lifetime')&&planChoices({},false,true).includes('Choose monthly'))
assert(planChoices({plan:'monthly'},true,true).includes('Renew monthly'))
console.log('Passed optional trial, both paid enquiries, direct paid options, renewals and lifetime suppression')
fakeHome.orders=[{state:'pending',plan:'trial',submitted:new Date().toISOString()}]
await membership();assert(panelF4.innerHTML.includes('Awaiting review')&&!panelF4.innerHTML.includes('Ask about monthly'))
for(const open of [true,false]){
 const pendingTrial=planChoices({},false,open,fakeHome.orders[0])
 for(const k of ['monthly','lifetime'])assert(pendingTrial.includes(prices[k])&&pendingTrial.includes('Request switch to '+k))
 assert(pendingTrial.includes(prices.trial)&&!pendingTrial.includes('applyForm')&&!pendingTrial.includes('Request trial by email'))
 for(const k of ['monthly','lifetime']){
 const pendingPaid=planChoices({},false,open,{plan:k})
 assert(!pendingPaid.includes('Request switch to '+k)&&!pendingPaid.includes('applyForm'))
 }
}
console.log('Passed pending trial and paid plan comparisons without duplicate checkout')
access='owner';await reviews()
assert(panelF4.innerHTML.includes('Checkout closed'));assert(panelF4.innerHTML.includes('Community'));leaveF4()
console.log('Passed checkout, plan, trial, proof, inbox and admin tests')
console.log('Passed disconnect, retry and lost acknowledgment tests')
console.log('Passed view, provider visibility, reset, OAuth routing, signup, account load and stale-save checks')
const sample=structuredClone(fresh)
sample.custom=[{name:'Flowers',fields:'Colour'}]
for(const [type,spec] of Object.entries({...types,Flowers:'Colour'})){
 const row={type,Title:'Test',Notes:'🌷',Date:'2027-02-28',done:[]}
 for(const f of spec.split('|'))row[f.split(/[@=#]/)[0]]=f.includes('=')?f.split('=')[1].split(',')[0]:''
 sample.rows.push(row)
}
const archive=await packJournal(sample)
assert.deepEqual(await unpackJournal(js(archive)),sample)
assert.deepEqual(await unpackJournal(js(sample)),sample)
await assert.rejects(unpackJournal(js({...archive,version:2})))
await assert.rejects(unpackJournal(js({...archive,journal:fresh})))
await assert.rejects(unpackJournal('{'))
await assert.rejects(unpackJournal(js({...sample,hidden:['Backup']})))
await assert.rejects(unpackJournal(js({...sample,rows:[{...sample.rows[0],Date:'2027-02-29'}]})))
user='test';dirty=busy=false;rev=4;D=structuredClone(fresh)
const prior=vaultStamp()
const fakeFileA3=value=>({size:js(value).length,text:async()=>js(value)})
async function guardedReplaceA3(target,s=vaultStamp()){
 await verifySafetyA3(fakeFileA3(await packJournal(D)),s,target)
 return replaceCopy(target,s)
}
{
 const current=await packJournal(D)
 assert.equal(current.owner,user);assert.equal(current.revision,rev)
 const foreign=await packJournal(sample,'different',rev)
 assert.throws(()=>fileIdentityA3(foreign,sample,prior))
 assert.equal(fileIdentityA3(await packJournal(sample,null),sample,prior),false)
 assert.equal(fileIdentityA3(await packJournal(sample),sample,prior),true)
 assert.ok(matchesSavedA3(sample,structuredClone(sample)))
 assert.ok(!matchesSavedA3(sample,D))
 const rejected=[foreign,await packJournal(D,null),await packJournal(D,user,rev-1),await packJournal(sample),{...current,checksum:'bad'},{...current,practice:true}]
 for(const file of rejected){
 await assert.rejects(verifySafetyA3(fakeFileA3(file),prior,sample))
 assert.ok(!safetyA3.has(prior))
 }
 await assert.rejects(replaceCopy(sample,prior),/Verify a current backup/)
 await verifySafetyA3(fakeFileA3(current),prior,sample)
 await assert.rejects(replaceCopy({...sample,title:'Other'},prior),/Verify a current backup/)
 await verifySafetyA3(fakeFileA3(current),prior,sample)
 await assert.rejects(replaceCopy(sample,{...prior}),/Verify a current backup/)
 D.name='Changed'
 await assert.rejects(replaceCopy(sample,prior),/Verify a current backup/)
 D.name=fresh.name
 assert.deepEqual(D,fresh)
 const old=D
 D=structuredClone(sample);D.profile={...profileDefaults(),mode:'Creative',accounts:'private',start:'09:00',income:'private'}
 D.hidden=['Flowers','Focus'];D.theme='Sage'
 const kept=resetDraftA3(true)
 assert.equal(kept.rows.length+kept.custom.length,0)
 assert.equal(kept.profile.mode,'Creative');assert.equal(kept.profile.start,'09:00')
 assert.equal(kept.profile.accounts,'');assert.equal(kept.profile.income,'')
 assert.deepEqual(kept.hidden,['Focus']);assert.deepEqual(resetDraftA3(false),fresh)
 const before=structuredClone(D)
 assert.ok(takeOut11(2));assert.ok(takeOut11(0));assert.ok(takeTrackerA3(0))
 assert.ok(putBack11());assert.ok(putBack11());assert.ok(putBack11())
 assert.deepEqual(D,before);assert.ok(!canUndo11())
 D=old
 const previousOpen=box.open
 box.open=true;markDraftA3()
 let warned=false
 window.onbeforeunload({preventDefault(){warned=true}})
 assert.ok(warned)
 const savedConfirm=globalThis.confirm
 globalThis.confirm=()=>false;assert.equal(discardA3(),false);assert.ok(hasDraftA3())
 globalThis.confirm=()=>true;assert.ok(discardA3());assert.ok(!hasDraftA3())
 if(savedConfirm===undefined)delete globalThis.confirm;else globalThis.confirm=savedConfirm
 box.open=previousOpen
 console.log('Passed A3 owner, current safety copy, stale revision, mismatched target, reset preferences, multi-undo and discard checks')
}

{
 const priorClient=client,previous=D,session=identity,priorRev=rev
 let server={revision:rev,journal:structuredClone(D)},attempts=0,fail='',release,gateResult='approved'
 const pending=()=>new Promise(resolve=>{release=resolve})
 client={rpc:async()=>{await pending();return {data:gateResult}},from(name){
 assert.equal(name,'journals')
 const filters={}
 let record
 return {select(){return this},update(r){record=r;return this},eq(k,v){filters[k]=v;return this},
 async single(){
 attempts++
 assert.equal(filters.owner,'test')
 if(filters.revision!==server.revision)return {error:true}
 if(fail==='offline')throw Error('offline')
 if(fail==='slow')await pending()
 server=structuredClone(record)
 if(fail==='lost')throw Error('timeout after commit')
 if(fail==='wrong')return {data:{revision:0}}
 return {data:{revision:server.revision}}
 },async maybeSingle(){
 assert.equal(filters.owner,'test')
 if(fail==='offline')throw Error('unreachable')
 return {data:structuredClone(server)}
 }}
 }}
 const refresh=refreshGate()
 D=structuredClone(previous);D.name='While checking'
 save()
 assert.equal(attempts,0)
 release();await refresh
 assert.equal(attempts,1,'Edit during membership check must resume')
 assert.equal(server.journal.name,D.name);assert(!dirty&&!busy)
 fail='slow';dirty=true;D.name='First';const saving=sync()
 D.name='Newest';save();fail='';release();await saving
 assert.equal(server.journal.name,'Newest');assert.equal(attempts,3)
 fail='lost';D.name='Confirmed';dirty=true;await sync()
 assert(!dirty&&rev===server.revision&&status==='Saved')
 fail='wrong';D.name='Verify bad response';dirty=true;await sync()
 assert(!dirty&&rev===server.revision&&rev>0)
 const stopped=refreshGate(),n=attempts
 D.name='No confirmation';save();gateResult='unexpected';release();await stopped
 assert.equal(attempts,n);assert(dirty&&status.includes('Reconnect'))
 gateResult='approved'
 fail='offline';D.name='Disconnected';dirty=true;await sync()
 assert(dirty&&!busy);assert.equal(server.journal.name,'Verify bad response')
 const before=attempts
 const poll=refreshGate();release();await poll
 assert.equal(attempts,before,'Do not retry previously failed writes on a timer')
 fail='';await sync();assert.equal(server.journal.name,'Disconnected');assert(!dirty)
 // Another tab writes the same revision number with different contents.
 server={revision:rev+1,journal:{...D,name:'Other device'}}
 D.name='Local only';dirty=true;await sync()
 assert(dirty&&status.includes('Another session'));assert.equal(D.name,'Local only')
 assert(app.innerHTML.includes('Unsaved changes')&&app.innerHTML.includes('Export your edits'))
 assert.equal(server.journal.name,'Other device')
 assert.equal((await unpackJournal(js(await packJournal(D)))).name,'Local only')
 D=structuredClone(server.journal);rev=server.revision;dirty=false
 const snapshot=structuredClone(D)
 fail='lost';await guardedReplaceA3({...snapshot,name:'Recovery'})
 assert.equal(D.name,'Recovery');assert.equal(rev,server.revision)
 fail='';await guardedReplaceA3(snapshot)
 assert.equal(server.journal.name,'Other device');assert.equal(rev,server.revision)
 const stale=vaultStamp()
 await verifySafetyA3(fakeFileA3(await packJournal(D)),stale,sample)
 server={revision:rev+1,journal:{...D,name:'Later revision'}}
 await assert.rejects(replaceCopy(sample,stale))
 assert.equal(server.journal.name,'Later revision');assert.equal(D.name,'Other device')
 D=structuredClone(server.journal);rev=server.revision
 // A delayed reply for a previous identity must never move the new revision.
 fail='slow';D.name='Old tab';dirty=true
 const lateReply=sync()
 identity={user:{id:'another'}};user='another';D=structuredClone(fresh);rev=2;status='Connected'
 release();await lateReply
 assert.equal(rev,2);assert.equal(status,'Connected');assert.equal(D.name,fresh.name)
 identity=session;user='test';rev=server.revision;D=structuredClone(server.journal);fail=''
 const expiring=refreshGate(),count=attempts
 D.name='Pending edit';save();gateResult='locked';release();await expiring
 assert(!admitted()&&!user&&!dirty&&!D.rows.length);assert.equal(count,attempts)
 assert.equal(server.journal.name,'Old tab')
 client=priorClient;D=previous;identity=session;rev=priorRev;user='test';access='approved';dirty=busy=false;status='Saved'
 console.log('Passed H2 queued edits, interruption, readback, conflict export, replacement rollback, stale restore and expiry')
}
assert.throws(()=>ensureCurrent({...prior,revision:3}))
dirty=true;assert.throws(()=>ensureCurrent(prior));dirty=false
client.from=()=>({update(){return this},eq(){return this},select(){return this},single(){return {error:true}}})
await assert.rejects(guardedReplaceA3(sample,prior))
assert.deepEqual(D,fresh);assert.equal(rev,4)
client.from=()=>({update(){return this},eq(){return this},select(){return this},single(){return {data:{revision:rev+1}}}})
await guardedReplaceA3(sample,prior);assert.deepEqual(D,sample)
await guardedReplaceA3(structuredClone(fresh),vaultStamp());assert.deepEqual(D,fresh)
assert.throws(()=>ensureCurrent(prior))
console.log('Passed backup, legacy, corruption, conflict, restore and reset tests')
client.rpc=async()=>({data:['monthly','daily','recent'].map((kind,id)=>({kind,id,rev:2,period:'2027-01-01',saved:'2027-01-01T18:25:00Z',bytes:128}))})
await historyList()
for(const label of ['Monthly snapshots · 1 / 24','Daily snapshots · 1 / 30','Recent changes · 1 / 10','January 2027','historyList(1)'])assert(box.innerHTML.includes(label),label)
console.log('Passed grouped snapshot navigation')
assert(dueBackup({days:7}))
assert(!dueBackup({days:0}))
assert(!dueBackup({days:7,backed:new Date().toISOString()}))
assert(dueBackup({days:30,backed:new Date(Date.now()-31*86400000).toISOString()}))
const prefs={days:7,protected:true,copies:{daily:12,recent:10},journalBytes:10}
showData(prefs)
assert(box.innerHTML.includes('32 bytes'))
assert(!box.innerHTML.includes('Delete my account'))
showData({...prefs,protected:false,erase_after:new Date().toISOString()})
assert(box.innerHTML.includes('Cancel deletion'))
access='revoked';user=null;render()
assert(app.innerHTML.includes('My data'))
assert(!app.innerHTML.includes('Write a reflection'))
client.rpc=async(name,{action})=>({data:action==='export'?{journal:sample,messages:['fictional']}:prefs})
let downloaded
backupPrefs=prefs;downloadCopy=file=>downloaded=file
await exportAccount()
assert.deepEqual(await unpackJournal(js(downloaded)),sample)
assert.deepEqual(downloaded.account.messages,['fictional'])
assert(!downloaded.journal.messages)
dataChallenge('clear')
assert(box.innerHTML.includes('Type CLEAR'))
{
 const prior={identity,client,access,backupPrefs}
 const calls=[]
 identity={user:{id:'fixture'}}
 client={rpc:async(n,{action,choice})=>{
 assert.equal(n,'my_data')
 calls.push([action,choice])
 return {data:{...prefs,protected:false,erase_after:action==='erase'?'2027-01-08T00:00:00Z':null}}
 }}
 backupPrefs=null
 assert.match(accountControls(),/Delete my account/)
 await reviewDeletion()
 assert.match(box.innerHTML,/Keep my account/)
 const word=$('dataWord'),accept=$('dataAccept')
 word.value='delete';word.oninput();assert(accept.disabled)
 await accept.onclick();assert.equal(calls.length,1)
 word.value='DELETE';word.oninput();assert(!accept.disabled)
 const session=identity
 identity={user:{id:'different'}};await accept.onclick();assert.equal(calls.length,1)
 identity=session;await accept.onclick()
 assert.deepEqual(calls[1],['erase','DELETE'])
 assert.match(box.innerHTML,/Cancel deletion/)
 assert.match(accountControls(),/Review scheduled deletion/)
 await dataPanel('cancel')
 assert.match(box.innerHTML,/Deletion cancelled/)
 assert.deepEqual(calls[2],['cancel',''])
 access='owner';assert(!accountControls().includes('Delete my account'))
 await reviewDeletion();assert(!box.innerHTML.includes('Delete my account'))
 ;({identity,client,access,backupPrefs}=prior)
 console.log('Passed account removal preview, exact confirmation, session change, cancellation and owner protection')
}
console.log('Passed paused export, reminder timing, owner protection and storage checks')
const v2state={version:1,title:'V2',name:'Test',start:'2027-01-01',workStart:'',workEnd:'',workDays:[],finance:{settings:{},months:{},cards:[],revisions:[],daily:[],snapshots:[]}}
for(const k of 'routines todos events projects plants wardrobe inventory products hobbies learning achievements bucket creator memories vision goals custom health periods weight habits'.split(' '))v2state[k]=[]
for(const k of 'logs work meals journal reviews monthThemes privateSettings settings'.split(' '))v2state[k]={}
const photoSample='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='
v2state.memories.push({date:'2027-01-02',src:photoSample,caption:'Test'})
v2state.todos.push({text:'Walk',done:true})
v2state.journal['2027-02-02']={note:'Sample'}
v2state.books=[{title:'Sample',id:'abc',history:{},pages:10,read:4}]
const v2file={format:'my-journal-backup',archiveVersion:1,revision:1,owner:'test',state:v2state,checksum:await hashText(js(v2state))}
const converted=await unpackJournal(js(v2file))
assert.deepEqual(JSON.parse(converted.legacy),v2file)
assert.equal(converted.rows.length,4)
assert.equal(converted.rows[2]._photo,photoSample)
assert.equal(converted.rows[3]['Current page'],'4')
assert.deepEqual(await unpackJournal(js(await packJournal(converted))),converted)
await assert.rejects(unpackJournal(js({...v2file,checksum:'bad'})))
assert(!validPhoto('data:image/svg+xml;base64,AAAA'))
assert(!validPhoto('https://example.org/'))
await assert.rejects(unpackJournal(js({...archive,practice:true})))
console.log('Passed V2 conversion, photo round trip and practice file isolation')
{
 const original={user,access,page,client,boxOpen:box.open,show:box.showModal,close:box.close}
 const journal=D,unchanged=js({D,rev,dirty,busy}),oldImage=globalThis.Image
 let decoded=0,calls=0
 globalThis.Image=class{async decode(){assert.equal(this.src,photoSample);decoded++}}
 client=new Proxy({},{get(){calls++;throw Error('No network allowed')}})
 access='approved';user='test';page='Backup'
 box.showModal=()=>{box.open=true};box.close=()=>{box.open=false};box.close()
 $('checking11').isConnected=true
 const legacy=async state=>js({...v2file,state,checksum:await hashText(js(state))})
 const old=await report11(js(v2file))
 assert.equal(old.full,3);assert.equal(old.partial,1);assert.equal(decoded,1)
 const mixed=structuredClone(v2state)
 mixed.todos=[{date:'2027-01-03',text:'Buy milk',done:false},{date:'2027-01-03',text:'Call',completed:'2027-01-04',done:true}]
 mixed.events.push({date:'2027-01-04',title:'Meeting',time:'12:00'})
 mixed.books[0].date='2027-01-05';mixed.books[0].history={'2027-01-05':4}
 mixed.medicines=[{days:['Mon'],slots:['08:00']}];mixed.trips=[{title:'Lake'}]
 mixed.finance.daily.push({amount:200});mixed.finance.months['2027-01']={}
 mixed.focusSessions=[{minutes:30}]
 const raw=await legacy(mixed),r=await report11(raw)
 assert.deepEqual([r.full,r.partial,r.archive,r.invalid],[4,3,4,0])
 assert.equal(r.sections.get('Tasks').full,1);assert.equal(r.sections.get('Tasks').partial,1)
 assert.match(reportView11(r),/11 source records/)
 assert.equal(r.sections.get('Books').full,1)
 assert.match(reportView11(r),/Dated task/)
 assert.doesNotMatch(reportView11(r),/Buy milk|Meeting|2027-01|replaceCopy|previewCopy|data:image/)
 const source=structuredClone(mixed)
 source.settings.currency='USD'
 source.todos.push({text:'Someday',date:'',created:'2027-01-02'})
 source.books[0]={id:'test',title:'Rain',pages:25,read:25,status:'Finished',history:{'2027-02-04':25,'2027-02-01':10},photo:photoSample}
 source.medicines=[{name:'Sample A',from:'2027-01-02',days:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],slots:['09:00','17:00'],freq:'Daily',meal:'After food',note:'Test'},{name:'Sample B',days:['Fri'],slots:['10:00'],freq:'Selected weekdays'}]
 source.care={days:{'2027-01-02':{water:0,weight:60,workouts:[{mode:'Walking',minutes:15}]}}}
 source.banks=[{id:'b',title:'Checking',date:'2027-01-01',amount:100}]
 source.ledger=[{title:'Tea',kind:'Expense',amount:'12.50',bank:'b',date:'2027-01-01'},{title:'Pay',kind:'Salary',amount:200,date:'2027-01-02'}]
 source.finance.daily=[{date:'2027-01-02',cash:287.5,bill:0,byBank:{b:287.5}}]
 source.goals=[{title:'Trip',target:400,saved:80}]
 source.debts=[{title:'Loan',amount:500,rate:5,emi:20,date:'2027-02-01'}]
 source.meals['2027-01-02']={lunch:'Rice',dinner:'Soup'}
 source.trips=[{title:'Lake',date:'2027-02-14',end:'2027-02-16',amount:600,people:['A','B'],plans:[{date:'2027-02-15',time:'10:00',title:'Walk'}]}]
 source.custom=[{title:'Tea',fields:[{label:'Title',key:'f0'},{label:'Date',key:'f1'},{label:'Cups',key:'f2'}],records:[{f0:'Green',f1:'2027-01-11',f2:2,photo:photoSample}]}]
 source.routines=[{id:'r',title:'Stretch'}];source.logs['2027-01-02']={r:'done'}
 const originalRaw=await legacy(source)
 await readCopy({name:'fictional.json',size:originalRaw.length,text:async()=>originalRaw})
 assert.match(box.innerHTML,/What stays in the original/)
 assert.match(box.innerHTML,/Type RESTORE to confirm/)
 assert.match(box.innerHTML,/id=applyCopy disabled/)
 box.close()
 const draft=await unpackJournal(originalRaw),find=t=>draft.rows.find(x=>x.Title===t),byType=t=>draft.rows.filter(x=>x.type===t)
 assert.deepEqual(draft,await unpackJournal(originalRaw))
 assert.deepEqual(JSON.parse(draft.legacy).state,source)
 assert.deepEqual(draft,await unpackJournal(js(await packJournal(draft))))
 assert.equal(find('Meeting').Time,'12:00');assert.equal(find('Meeting').Date,'2027-01-04')
 assert.ok(noDate(find('Someday')));assert.equal(find('Someday').Date,'2027-01-02')
 assert.deepEqual(find('Call').done,['2027-01-03']);assert.match(find('Call').Notes,/Completed · 2027-01-04/)
 assert.deepEqual(find('Rain')._sessions.map(x=>x.amount),[10,15])
 assert.equal(find('Rain').Finished,'2027-02-04');assert.equal(find('Rain')._photo,photoSample)
 assert.equal(draft.currency,'USD');assert.equal(find('Tea').Account,'Checking')
 assert.equal(byType('Money').reduce((n,r)=>n+(r.Kind==='Income'?1:-1)*Number(r.Amount),0),187.5)
 assert.equal(find('Trip').Saved,'80');assert.equal(find('Loan').Principal,'500')
 assert.equal(find('Balance check').Cash,'287.5');assert.equal(byType('Balances').length,0)
 assert.deepEqual(byType('Wellness').filter(x=>x.Record==='Medication').map(x=>x.Time),['09:00','17:00'])
 assert.equal(find('Sample B').type,'Imported medicine schedules')
 assert.equal(find('Daily check-in')['Water glasses'],'0');assert.equal(find('Walking').Minutes,'15')
 assert.equal(find('Stretch').Result,'done');assert.equal(find('Rice').Type,'Lunch')
 assert.match(find('Lake').Itinerary,/2027-02-15 · 10:00 · Walk/);assert.equal(find('Lake').Budget,'')
 assert.equal(find('Green').Cups,'2');assert.equal(find('Green').Date,'2027-01-11');assert.equal(find('Green')._photo,photoSample)
 const linked=migrate11(draft).draft
 assert.equal(new Set(linked.rows.map(x=>x._uid)).size,draft.rows.length)
 assert.deepEqual(migrate11(linked).draft,linked)
 const changed=structuredClone(source)
 changed.books[0].history={'2027-01-10':19,'2027-01-11':12}
 changed.settings.currency='CHF'
 const corrected=await unpackJournal(await legacy(changed))
 const book=corrected.rows.find(x=>x.type==='Reading')
 assert.match(book.Notes,/page 19/);assert.equal(sessionTotal(book),0)
 assert.ok(!corrected.rows.some(x=>x.type==='Money'||x.type==='Loans'||x.type==='Savings'))
 console.log('Passed A2 dates, reading deltas, currency, ledger, medicine slots, meals, trips, photos, trackers and repeat conversion')
 const bad=structuredClone(mixed);bad.events[0].date='2027-02-30'
 const invalid=await legacy(bad)
 assert.equal((await report11(invalid)).sections.get('Calendar events').invalid,1)
 await assert.rejects(unpackJournal(invalid))
 await assert.rejects(report11(js({...v2file,checksum:'bad'})))
 await assert.rejects(report11(js({...v2file,practice:true})))
 await assert.rejects(report11('{'))
 const embedded=await report11(js(await packJournal(converted)))
 assert.equal(embedded.full,4);assert.ok(embedded.embedded);assert.equal(embedded.archive,0)
 for(const version of [1,2]){
 const web={...structuredClone(fresh),rows:[makeRow('Tasks','Buy milk','2027-02-01')]}
 if(version===2){web.linkVersion=1;web.rows[0]._uid=crypto.randomUUID()}
 const packed=await packJournal(web)
 assert.equal(packed.version,version)
 assert.equal((await report11(js(packed))).sections.get('Tasks').full,1)
 await assert.rejects(report11(js({...packed,checksum:'bad'})))
 }
 assert.match(vaultView(),/read-only report/)
 await inspectFile11({size:raw.length,text:async()=>raw})
 assert.match(box.innerHTML,/11 source records/);box.close()
 let release
 const pending=inspectFile11({size:raw.length,text:()=>new Promise(resolve=>{release=resolve})})
 box.close();release(raw);await pending
 assert.ok(!box.open);assert.doesNotMatch(box.innerHTML,/11 source records/)
 await inspectFile11({size:33*1024*1024,text:()=>{calls++}})
 assert.match(box.innerHTML,/under 32 MB/);box.close()
 await inspectFile11({size:5,text:async()=>'{oops'})
 assert.match(box.innerHTML,/Unreadable JSON/);box.close()
 assert.equal(calls,0);assert.equal(journal,D);assert.equal(unchanged,js({D,rev,dirty,busy}))
 ;({user,access,page,client}=original)
 Object.assign(box,{open:original.boxOpen,showModal:original.show,close:original.close})
 if(oldImage===undefined)delete globalThis.Image;else globalThis.Image=oldImage
 console.log('Passed A1 read-only V2/V3 and web report, counts, invalid files, cancel and zero client calls')
}
const setup=profileDefaults()
assert(validProfile(setup))
assert.equal(new Set(seasons).size,12)
assert.deepEqual(localClock({zone:'Asia/Kolkata'},new Date('2027-01-01T20:30:00Z')),{date:'2027-01-02',hour:2})
assert.equal(greeting(9,{language:'বাংলা'}),'সুপ্রভাত')
assert.equal(greeting(21,{language:'हिन्दी'}),'शुभ संध्या')
assert(!validProfile({...setup,order:Array(6).fill('Tasks')}))
assert(!validProfile({...setup,cover:'javascript:bad'}))
assert(!validProfile({...setup,zone:'unknown'}))
setup.months[0]='Rose'
setup.order=presets.Homemaking
setup.mode='Creative'
assert.deepEqual(paletteFor('Sage',setup,0),themes.Rose)
access='approved';D={...structuredClone(sample),profile:setup,hidden:['Journal']}
const original=js(D.rows)
assert(!dashboard().includes('Write a reflection'))
assert(dashboard().indexOf('On the menu')<dashboard().indexOf('Priorities'))
assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
assert.equal(js(D.rows),original)
assert(checkJournal(structuredClone(fresh)))
console.log('Passed personalisation, time zones, visibility, dashboard order and preference backup checks')
const habit=makeRow('Rituals','Stretch','2027-01-02')
habit._plan=blankPlan()
habit.Repeat='Weekdays'
assert(!due(habit,'2027-01-02'))
assert(due(habit,'2027-01-04'))
habit.Repeat='Weekly';habit._plan.week=[0,2];habit._plan.every=2
assert(!due(habit,'2027-01-04'))
assert(due(habit,'2027-01-11'))
assert(due(habit,'2027-01-13'))
habit._plan.until='2027-01-12'
assert(!due(habit,'2027-01-13'))
habit.Repeat='Monthly';habit.Date='2027-01-31';habit._plan=blankPlan()
assert(!due(habit,'2027-02-28'));assert(due(habit,'2027-03-31'))
habit.done=['2027-01-31']
D=structuredClone(fresh);D.rows=[habit]
const later=structuredClone(habit);later.Title='Stretch more'
assert(revise(habit,later,0,'2027-02-01'))
assert.equal(D.rows[1].Title,'Stretch')
assert.equal(D.rows[1].done.length,1)
assert(!due(D.rows[1],'2027-03-31'))
assert(!due(later,'2027-02-01'));assert(due(later,'2027-03-31'))
later._plan.skip=['2027-03-31']
assert.equal(tally('2027-03-31',1).count,0)
assert.equal(tally('2027-01-31',1).percent,100)
const task=makeRow('Tasks','Invoices','2027-02-03')
D.rows.push(task)
assert.deepEqual(overdue('2027-03-31'),[task])
task.done.push(task.Date)
assert.equal(overdue('2027-03-31').length,0)
const loan=makeRow('Loans','EMI','2027-01-01');loan.Due='2027-02-10'
D.rows.push(loan)
assert.deepEqual(deadlines('2027-02-10'),[loan])
assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
const broken=structuredClone(D);broken.rows[0]._plan.every=0
assert.throws(()=>checkJournal(broken))
assert.equal(remaining({end:Date.now()-500}),0)
assert.equal(remaining({end:0,left:22}),22)
console.log('Passed calendar deadlines, weekday recurrence, history splits, missed days, overdue tasks and timer tests')
day='2027-03-01'
const timed={...makeRow('Tasks','Workshop',day),Time:'09:00',interval:'1','Finish time':'11:00','Repeat until':'',steps:'Prepare'}
assert(readPlan(timed,{getAll:()=>[]}))
D.rows=[timed,{...timed,Time:'10:00',Title:'Meeting'}]
assert(scheduleNotes().includes('Time overlap'))
assert(agenda().includes('Prepare'))
assert(dayReview()===undefined)
assert(box.innerHTML.includes('Workshop'))
assert.deepEqual(checkJournal(D),D)
assert.equal(taskMatches('Workshop','Open').includes('Meeting'),false)
console.log('Passed task editor conversion, agenda overlap, review and search tests')
D=structuredClone(fresh)
D.profile={...profileDefaults(),start:'09:00',end:'18:00',zone:'Asia/Kolkata'}
day='2027-03-01'
assert.equal(workBlocks(day)[0].end,'18:00')
assert.equal(workBlocks('2027-03-06').length,0)
D.shifts={[day]:{kind:'Holiday',start:'',end:''},'2027-03-06':{kind:'Shift',start:'22:00',end:'06:00'}}
assert.equal(workBlocks(day).length,0)
assert.equal(workBlocks('2027-03-06')[0].end,'24:00')
assert.equal(workBlocks('2027-03-07')[0].end,'06:00')
const ny='America/New_York'
assert.equal(convertTime('2027-03-14','02:30',ny,'UTC'),null)
assert.deepEqual(convertTime(day,'20:00',ny,journalZone()),{date:'2027-03-02',time:'06:30'})
const event={...makeRow('Tasks','Remote call',day),Time:'20:00',Repeat:'Weekly',_event:{zone:ny,source:'',undated:false}}
assert(!due(event,day))
assert(due(event,'2027-03-02'))
assert.equal(eventSlot(event,'2027-03-16').time,'05:30')
const note=makeRow('Journal','Buy a book',day)
note._uid=crypto.randomUUID()
const inbox={...makeRow('Tasks','Visit the bookshop',day),undated:'on',steps:''}
assert(prepareEvent(inbox,null,{source:note._uid}))
assert(readPlan(inbox,{getAll:()=>[]}))
D.rows=[inbox,event,note]
assert(!due(inbox,inbox.Date))
assert(!overdue('2028-03-01').includes(inbox))
assert(taskMatches('','Undated').includes('bookshop'))
assert(linkedButtons(note,2).includes('Open linked task'))
assert(linkedButtons(inbox,0).includes('Buy a book'))
assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
const malformed=structuredClone(D)
malformed.rows[1]._event.zone='fake'
assert.throws(()=>checkJournal(malformed))
assert(weatherLine({place:'Sample',hours:[{time:'2027-03-01T14:00:00Z',data:{instant:{details:{air_temperature:18}}}}]},day).includes('18°'))
console.log('Passed holidays, overnight shifts, DST, linked tasks, undated tasks, weather formatting and backups')
const blocked={Date:'2027-03-02',Time:'10:00',Repeat:'Once'}
assert(!prepareEvent({...blocked},null,{}))
assert(prepareEvent({...blocked,allowWork:'on'},null,{}))
assert(prepareEvent({...blocked,Date:day},null,{}))
assert(!prepareEvent({...blocked,Date:day,Repeat:'Daily'},null,{}))
console.log('Passed work blocking and explicit override checks')
D=structuredClone(fresh)
D.financePrefs={start:26,cushion:30000}
day='2027-01-10'
const rec=(type,title,date,values)=>Object.assign(makeRow(type,title,date),values)
assert.deepEqual(cycle(),{from:'2026-12-26',to:'2027-01-25'})
const primary=rec('Balances','Main','2026-12-25',{Balance:'10000',Owner:'A'})
const second=rec('Balances','Other','2026-12-25',{Balance:'5000',Owner:'B'})
const visa=rec('Card bills','Card','2026-12-25',{Outstanding:'4000',Statement:'3000',Due:day,Owner:'A'})
const post=(Kind,Amount,Category='',Destination='',Account='Main')=>rec('Money',Kind,'2026-12-31',{Kind,Amount,Category,Destination,Account})
const planRent=rec('Commitments','Rent','2026-12-05',{Amount:'8000'})
const payPlan=rec('Commitments','Pay','2026-12-31',{Amount:'60000',Flow:'Income'})
D.rows=[primary,second,visa,planRent,payPlan,post('Income','50000','Pay'),post('Transfer','1000','','Other'),post('Expense','5000','Rent'),post('Expense','500','Food','','Card'),post('Card repayment','2000','','Card')]
const report1=financialReport(month(),day)
assert.equal(report1.funds,cents(58000))
assert.equal(report1.income,cents(50000))
assert.equal(report1.spent,cents(5500))
assert.equal(report1.expected[0].n,cents(10000))
assert.equal(report1.reserved,cents(4000))
assert.equal(report1.surplus,cents(54000))
assert.equal(report1.cards[0].current,cents(2500))
assert.equal(report1.unmatched.length,0)
assert.equal(report1.banks[0].current,cents(52000))
D.rows.push({...primary,Date:day,Balance:'51900'})
assert.equal(financialReport(month(),day).banks[0].difference,cents(-100))
assert.equal(financialReport(month(),day).funds,cents(57900))
assert(financeError({...primary},null))
assert(financeError(post('Transfer','1','','Main'),null))
const goal=rec('Savings','House','2026-11-01',{Target:'4000',Saved:'1000','Monthly contribution':'3000',Returns:'500'})
const car=rec('Loans','Car','2026-11-01',{Principal:'10000',Paid:'500','Annual rate (%)':'12','Monthly payment':'1000',Due:day})
D.rows.push(goal,car,post('Goal deposit','1000','House'),{...post('Loan payment','1000','Car'),'Principal portion':'900'})
assert.equal(progressMoney(goal,D.rows).left,cents(2000))
assert.equal(progressMoney(car,D.rows).left,cents(8600))
assert.equal(financialReport(month(),day).reserved,cents(6000))
const billSplit=rec('Shared','Dinner',day,{'Paid by':'A','Participants (comma separated)':'A, B, C',Amount:'100',Trip:'Goa'})
assert.deepEqual(splitExpense(billSplit).shares,[3334,3333,3333])
assert.deepEqual(splitExpense({...billSplit,Split:'Percent','Shares in participant order':'40,30,30'}).shares,[4000,3000,3000])
assert.equal(splitExpense({...billSplit,Split:'Amounts','Shares in participant order':'40,30,29'}),null)
D.rows.push(billSplit,rec('Settlements','Partial',day,{Amount:'10',From:'B',To:'A',Trip:'Goa'}))
assert.equal(groupBalances().get('goa').net.get('b'),-2333)
assert.equal([...groupBalances().get('goa').net.values()].reduce((a,b)=>a+b,0),0)
assert.equal(financialReport(month(),day).spent,cents(5500))
assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
const earlyFinance={...fresh,rows:[{type:'Money',Title:'Old',Date:day,Notes:'',done:[],Kind:'Expense',Amount:'50',Category:'',Account:'',Trip:''}]}
assert.deepEqual(await unpackJournal(js(earlyFinance)),earlyFinance)
console.log('Passed financial cycle, transfers, cards, reconciliation, plans, principal, group shares, settlements and legacy exports')
assert.equal(cycleName('2026-12-31'),'2027-01')
assert.equal(cycleName('2027-01-25'),'2027-01')
assert.equal(cycleName('2027-01-26'),'2027-02')
const override=rec('Plan changes','Rent',day,{Amount:'7000','Covered outside ledger':'1000'})
assert.equal(financeError(override,null),'')
D.rows.push(override)
assert.equal(financialReport(month(),day).reserved,cents(4000))
assert(financeError({...override},null))
assert.equal(financialReport('2027-02','2027-02-20').pending.find(x=>x.r===planRent).n,cents(8000))
for(const t of financeTypes){page=t;assert(view().includes(t));edit(t)}
annualMoney();assert(box.innerHTML.includes('Net logged bank flow'))
assert(sharedView().includes('Record payment'))
paymentSchedule(D.rows.indexOf(car));assert(box.innerHTML.includes('Estimated interest'))
console.log('Passed plan overrides, cycle boundaries, annual report and finance navigation')
D=structuredClone(fresh);access='approved';user=null;day='2027-03-01';page='Kitchen'
const oats=rec('Kitchen','Oats',day,{Type:'Pantry',Quantity:'2',Unit:'kg','Minimum stock':'1'})
const breakfast=rec('Kitchen','Overnight oats',day,{Ingredients:'oats: 1 kg, Milk: 2 L'})
const brunch=rec('Kitchen','Porridge',shift(day,2),{Ingredients:'Oats: 3 kg, milk: 1 l'})
D.rows=[oats,breakfast,brunch,rec('Kitchen','Milk',day,{Type:'Pantry',Quantity:'3',Unit:'l',Expiry:'2027-02-28'})]
assert.deepEqual(shoppingList().map(x=>x.count),[3,3])
groceryTasks();groceryTasks()
assert.equal(rows('Tasks').length,2)
stockUp(0)
assert.equal(shoppingList().length,1)
assert.equal(rows('Tasks').filter(x=>x.done.length).length,1)
stockUp(0)
assert.equal(shoppingList().length,0)
const gardenTest=rec('Garden','Fern',day,{'Water every (days)':'2','Feed every days':'7',Prune:'2027-04-03'})
assert.deepEqual(plantJobs(gardenTest).map(x=>x.date),['2027-03-03','2027-03-08','2027-04-03'])
assert.equal(plantJobs({...gardenTest,Plant:'Artificial'}).length,0)
const healthTest=rec('Wellness','Reminder',day,{Record:'Medication','Interval days':'2',Until:'2027-03-05'})
D.rows.push(gardenTest,healthTest)
assert(due(healthTest,'2027-03-03'))
assert(!due(healthTest,'2027-03-04'))
assert(!due(healthTest,'2027-03-07'))
assert(deadlines('2027-03-03').includes(gardenTest))
assert(careSchedule().includes('Reminder'))
toggle(D.rows.indexOf(healthTest),day)
assert(!careSchedule().includes('Reminder'))
assert(!healthTest.done.includes('2027-03-03'))
D.hidden=['Wellness']
assert(!deadlines('2027-03-03').includes(healthTest))
const weekly=movementPlan([{activity:'Yoga',date:day,minutes:15}])
assert.equal(weekly.filter(r=>r.Progress==='Rest').length,6)
assert.throws(()=>movementPlan([{activity:'Walking',date:'2027-04-01',minutes:20}]))
assert.throws(()=>movementPlan([{activity:'Yoga',date:day,minutes:12},{activity:'Gym',date:day,minutes:5}]))
D.rows.push(...weekly)
for(const t of lifeTypes){page=t;assert(view().includes('Filter entries'))}
assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
const previousHome={...fresh,rows:[{type:'Home',Title:'Test',Date:day,Notes:'',done:[],Room:'',Budget:'',Status:'Idea'}]}
assert.deepEqual(await unpackJournal(js(previousHome)),previousHome)
console.log('Passed care schedules, privacy, meal and pantry matching, shopping deduplication, movement import, plants and older backups')
{
 D=structuredClone(fresh);user=null;access='approved';day='2025-01-01'
 const book=makeRow('Reading','Sample',day)
 book['Total pages']='100';book['Current page']='10'
 for(const k of ['Started','Purchased','Finished'])delete book[k]
 assert.equal(logProgress(book,day,30),'')
 assert.ok(logProgress(book,day,30));assert.ok(logProgress(book,'2024-12-31',40))
 assert.equal(logProgress(book,day,50),'');assert.equal(sessionTotal(book),40)
 assert.equal(logProgress(book,'2025-01-02',100),'');assert.equal(book.Finished,'2025-01-02')
 assert.equal(book.Status,'Completed');assert.equal(sessionTotal(book),90)
 const hobby=makeRow('Hobbies','Drawing',day);assert.equal(logProgress(hobby,day,25),'');assert.equal(sessionTotal(hobby),25)
 const topic=makeRow('Learning','Shading',day);topic.Subtasks=['Values','Light'].join(String.fromCharCode(10))
 studySet(topic,[0],day);assert.ok(!studyComplete(topic));studySet(topic,[0,1],day);assert.ok(studyComplete(topic));studyToggle(topic);assert.equal(topic._ticks.length,0)
 const ideas=importIdeas([{title:'Light'},{title:'light '},{title:'Light',platform:'Video'}])
 assert.equal(ideas.skipped,1);assert.throws(()=>importIdeas([{title:'Example',bad:true}]))
 const spec={title:'Art log',fields:[{label:'Count',type:'number'},{label:'Painted',type:'checkbox'},{label:'Stage',type:'status'}]}
 const {c}=parseTracker(spec)
 assert.deepEqual(trackerDefinition(c),spec)
 const entry={type:c.name,Title:'Work',Date:day,Notes:'',done:[],Count:'1',Painted:'Yes',Stage:'Active'}
 const file={format:'journal-tracker-1',definition:spec,entries:[entry]}
 assert.deepEqual(parseTracker(file).entries,[entry])
 assert.throws(()=>parseTracker({...file,entries:[{...entry,Painted:'bad'}]}))
 assert.throws(()=>parseTracker({...spec,fields:[{label:'Title',type:'text'}]}))
 D.custom.push(c);D.rows.push(entry,book,hobby,topic,...ideas.entries)
 assert.throws(()=>parseTracker(spec))
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 console.log('Passed reading history, practice, learning milestones, creator deduplication, custom imports and backup round trips')
}
{
 D=structuredClone(fresh);day='2027-03-01';page='Travel';access='approved'
 const trip=Object.assign(makeRow('Travel','Forest',day),{End:'2027-03-04',Budget:'100',Packing:['Coat','Hat'].join(String.fromCharCode(10)),'Prepare by':'2027-02-28'})
 const wish=Object.assign(makeRow('Bucket list','Trails',day),{Target:'2',Completed:'1'})
 const memory=Object.assign(makeRow('Memories','Sunrise',day),{Trip:'Forest',Wish:'Trails'})
 const pin=Object.assign(makeRow('Vision board','<Lake>',day),{Board:'Adventures',Wish:'Trails'})
 const bill=Object.assign(makeRow('Shared','Bus',day),{Trip:'forest',Amount:'10','Conversion rate':'2','Paid by':'A','Participants (comma separated)':'A,B'})
 const fare=Object.assign(makeRow('Money','Bus',day),{Trip:'Forest',Amount:'10'})
 D.rows.push(trip,wish,memory,pin,bill,fare)
 assert.ok(prepareTrip({...trip,End:'2026-12-01'},trip))
 assert.ok(prepareTrip({...trip}))
 assert.ok(due(trip,'2027-03-03'));assert.ok(!due(trip,'2027-03-05'));assert.ok(deadlines('2027-02-28').includes(trip))
 assert.equal(tripNumbers(trip).left,cents(90));assert.equal(tripNumbers(trip).group.spent,cents(20))
 assert.ok(journeyPanel('Travel',[trip]).includes('Packed · 0 / 2'))
 assert.ok(journeyPanel('Vision board',[pin]).includes('&lt;Lake&gt;'))
 assert.ok(journeyPanel('Memories',[memory]).includes('Sunrise'))
 const originalSave=save;save=()=>{}
 const nextPin={...pin,Title:'Sunset'}
 D.rows.push(nextPin);shiftPin(3,1);assert.equal(nextPin.Position,'1');assert.equal(pin.Position,'2')
 D.rows.pop()
 packItem(0,1);assert.ok(journeyDetail(trip,0).includes('Packed · 1 / 2'))
 markWish(1);assert.equal(D.rows[1].Status,'Achieved');assert.ok(D.rows[1]['Achieved on'])
 markWish(1,true);assert.equal(D.rows[1].Status,'Retired')
 save=originalSave
 assert.equal(journeyRefs(trip).length,3)
 for(const {x,key} of journeyRefs(trip))x[key]='Woods'
 trip.Title='Woods';assert.equal(memory.Trip,'Woods');assert.equal(tripNumbers(trip).left,cents(90))
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 for(const r of [trip,D.rows[1],pin,memory])for(const k of types[r.type].split('|').slice(travelBase[r.type]))delete r[k.split(/[@=#]/)[0]]
 assert.deepEqual(await unpackJournal(js(D)),D)
 console.log('Passed trip dates, packing, separate group costs, wish completion, linked memories, boards and legacy exports')
}
{
 D=structuredClone(fresh);page='Look back';day='2024-02-29';access='approved'
 assert.deepEqual(reviewRange('Week',day),{a:'2024-02-26',b:'2024-03-03'})
 assert.deepEqual(reviewRange('Month',day),{a:'2024-02-01',b:'2024-02-29'})
 assert.deepEqual(reviewRange('Half year',day,-1),{a:'2023-07-01',b:'2023-12-31'})
 assert.deepEqual(reviewRange('Year',day,1),{a:'2025-01-01',b:'2025-12-31'})
 const add9=(t,title,data={},d=day)=>{const r=Object.assign(makeRow(t,title,d),data);D.rows.push(r);return r}
 add9('Rituals','Walk',{_plan:{...blankPlan(),skip:['2024-02-28'],until:'2024-03-02'},done:[day]},'2024-02-26')
 add9('Money','Salary',{Kind:'Income',Amount:'100'})
 add9('Money','Trip',{Amount:'15.25'})
 add9('Money','Transfer',{Kind:'Transfer',Amount:'42'})
 add9('Money','Deposit',{Kind:'Goal deposit',Amount:'10'})
 add9('Money','Loan',{Kind:'Loan payment',Amount:'8','Principal portion':'6'})
 add9('Movement','Run',{Progress:'Planned',Minutes:'32'})
 add9('Movement','Swim',{Minutes:'18'})
 add9('Wellness','Rest',{Record:'Check-in','Sleep hours':'7'})
 add9('Reading','Book',{Finished:day,Status:'Completed','Current page':'80','Total pages':'80',_sessions:[{date:day,amount:5,note:'Last few pages'}]},'2023-12-22')
 const account=add9('Accounts','Device',{Username:'Test',Review:'2024-03-01'})
 const summary=reviewFacts('2024-02-01','2024-03-31',day)
 assert.deepEqual([summary.done,summary.count,summary.skip,summary.missed],[1,3,1,2])
 assert.deepEqual([summary.pages,summary.read,summary.minutes,summary.sleep],[5,1,18,'7.0 h'])
 assert.deepEqual([summary.net,summary.deposits,summary.principal],[cents(84.75),cents(10),cents(6)])
 assert.ok(deadlines('2024-03-01').includes(account));account.Status='Inactive';assert.ok(!deadlines('2024-03-01').includes(account))
 assert.deepEqual(matchingRows('test device','Accounts',day,day),[account])
 assert.deepEqual(matchingRows('Book','Reading',day,day),[])
 D.hidden=['Money','Accounts']
 assert.deepEqual(matchingRows('Device','All sections','',''),[])
 assert.equal(reviewFacts('2024-02-01',day).spent,0)
 for(const mode of reviewModes){reviewMode=mode;const html=reviewPanel();assert.ok(html.includes('Search entries'));assert.ok(!html.includes('Largest expenses'))}
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 for(const k of ['Updated','Username','Status','Change required'])delete account[k]
 assert.deepEqual(await unpackJournal(js(D)),D)
 console.log('Passed leap dates, review windows, skip and future exclusions, finance totals, search privacy, account reminders and backup compatibility')
}
{
 D=structuredClone(fresh);page='Companion';access='approved'
 const today='2024-02-29',sample='I spent ₹850 on groceries today, walked for 20 minutes, read 15 pages of my book and need to water the plants tomorrow. Also, add a trip to Japan to my bucket list.'
 const bk=Object.assign(makeRow('Reading','Sea',today),{Status:'Reading','Total pages':'120','Current page':'45'})
 D.rows.push(bk)
 const before=js(D),batch=batch10(sample,today)
 assert.deepEqual(batch.map(v=>v.r?.type||v.error),['Money','Movement','Reading','Tasks','Bucket list'])
 assert.equal(batch[2].r['Current page'],'60');assert.equal(batch[3].r.Date,'2024-03-01')
 assert.equal(batch[4].r.Title,'a trip to Japan')
 assert.equal(js(D),before);assert.equal(proposed10(batch.slice(0,2)).rows.length,3)
 const next=proposed10(batch);assert.equal(js(D),before);assert.equal(next.rows.length,5)
 assert.deepEqual(await unpackJournal(js(await packJournal(next))),next)
 D=next
 assert.ok(batch10(sample,today)[0].duplicate);assert.ok(batch10(sample,today)[2].duplicate)
 assert.ok(batch10(sample,today)[4].error)
 assert.equal(action10('Remind me to call Sam next Monday at 4 pm',today).Time,'16:00')
 assert.equal(action10('Task: Buy milk next Monday',today).Date,'2024-03-04')
 assert.equal(action10('Spent INR 1,25,000 on rent',today).Amount,'125000')
 assert.throws(()=>action10('Spent USD 5 on lunch',today))
 assert.throws(()=>action10('Read 90 pages of Sea',today))
 assert.throws(()=>action10('Task: Call Sam 2024-02-30',today))
 assert.throws(()=>commands10('[{"delete":"all"}]'))
 assert.equal(batch10('["Slept 8 hours","Memory: A walk"]',today).length,2)
 assert.ok(batch10('Walked 5 minutes and walked 5 minutes',today)[1].error)
 assert.match(ask10('How much did we spend on groceries this month?',today),/850/)
 assert.match(ask10('How many pages did I read today?',today),/15 pages/)
 assert.match(ask10('How much did we save this year?',today),/850/)
 assert.match(ask10('Which tasks are overdue?','2024-03-02'),/water the plants/)
 D.rows.push({...bk,Title:'Another'})
 assert.ok(batch10('Read 5 pages',today)[0].error)
 assert.equal(batch10('Read 5 pages of Sea',today)[0].r.Title,'Sea')
 D.rows.push(Object.assign(makeRow('Garden','Fern',today),{'Water every (days)':'2'}))
 assert.match(ask10('Which plants need watering today?','2024-03-02'),/Fern/)
 D.hidden=['Money','Reading']
 assert.throws(()=>ask10('How much did we save this year?',today))
 assert.ok(batch10('Spent 25 on coffee',today)[0].error)
 assert.throws(()=>proposed10([batch[0]]))
 const proposedTracker=tracker10('Create a subscription tracker with provider, monthly cost, renewal date and status.')
 assert.deepEqual(proposedTracker.fields.map(x=>x.type),['text','number','date','status'])
 assert.equal(D.custom.length,0)
 assert.match(ask10('What groceries do I need to buy?',today),/pantry/)
 const previousUser=user
 user='voice-test'
 assert.ok(companionView().includes('Speak'))
 const field=$('words10'),out=$('answers10'),mic=$('mic10'),snapshot=js(D)
 Object.assign(field,{isConnected:true,value:'',focus(){}})
 out.replaceChildren=()=>{out.innerHTML=''}
 let instance,starts=0
 window.webkitSpeechRecognition=class{
 start(){instance=this;starts++}
 abort(){this.aborted=true}
 say(transcript){this.onresult({results:[[{transcript}]]})}
 }
 listen10();listen10()
 assert.equal(starts,1);assert.equal(instance.lang,'en-IN');assert.equal(instance.continuous,false)
 instance.say('Schedule a call tomorrow at 6 p.m. and add a task to buy milk tomorrow.')
 assert.match(out.innerHTML,/18:00/);assert.match(out.innerHTML,/buy milk/)
 assert.equal((out.innerHTML.match(/type=checkbox/g)||[]).length,2)
 assert.equal(js(D),snapshot)
 const original=field.value
 listen10();document.hidden=true;document.dispatch('visibilitychange')
 assert.ok(instance.aborted);listen10();assert.equal(starts,2)
 document.hidden=false;document.dispatch('visibilitychange');assert.equal(starts,2)
 instance.say('Walked 20 minutes');assert.equal(field.value,original)
 listen10();leaveVoice11();instance.say('Spent 30 on tea');assert.equal(field.value,original)
 listen10();instance.onerror({error:'not-allowed'});instance.onend();assert.match(mic.textContent,/denied/)
 listen10();user=null;instance.say('Slept 8 hours');instance.onend();assert.equal(field.value,original)
 assert.equal(voiceButton11(),'');listen10();assert.equal(starts,5)
 delete window.webkitSpeechRecognition;user='voice-test';listen10();assert.match(mic.textContent,/keyboard dictation/)
 user=previousUser
 console.log('Passed English Speak preview, foreground only, cancel, stale results, permission denial and fallback')
 console.log('Passed five-action previews, selected updates, reading ambiguity, duplicate checks, dates, currency, JSON, answers, hidden sections and backups')
}
{
 const source=structuredClone(fresh),when='2027-02-06'
 const first=makeRow('Home','Corner',when),second=makeRow('Home','Corner','2027-02-07')
 const photo=Object.assign(makeRow('Memories','Morning',when),{'Home project':'Corner',Trip:'Hills',_photo:photoSample,_uid:crypto.randomUUID()})
 const trip=makeRow('Travel','Hills',when),expense=Object.assign(makeRow('Money','Ticket',when),{Trip:'Hills',Amount:'100'})
 const task=Object.assign(makeRow('Tasks','Frame print',when),{_event:{undated:false,zone:'',source:photo._uid}})
 source.custom.push({name:'Art supplies',fields:'Pencils#'})
 source.rows.push(first,second,photo,trip,expense,task,{type:'Art supplies',Title:'Pencil',Date:when,Notes:'',done:[],Pencils:'2'})
 const original=js(source),originalBackup=js(await packJournal(source))
 const review=migrate11(source)
 assert.equal(review.questions.length,1);assert.equal(js(source),original)
 const {draft,questions}=migrate11(source,{[review.questions[0].name]:'1'})
 assert.equal(questions.length,0);assert.equal(draft.rows[2]._refs['Home project'],draft.rows[1]._uid)
 assert.equal(draft.rows[5]._event.source,draft.rows[2]._uid)
 assert.equal(draft.rows[2]._uid,photo._uid)
 assert.deepEqual(migrate11(draft).draft,draft)
 assert.equal(new Set(draft.rows.map(r=>r._uid)).size,draft.rows.length)
 for(const fixture of [converted,previousHome,earlyFinance,sample,draft]){
 const v=migrate11(fixture).draft
 const copy=await packJournal(v)
 assert.equal(copy.version,2)
 assert.deepEqual(await unpackJournal(js(copy)),v)
 assert.deepEqual(migrate11(await unpackJournal(js(copy))).draft,v)
 }
 const broken=structuredClone(draft);broken.rows[0]._uid=broken.rows[1]._uid
 assert.throws(()=>migrate11(broken))
 const invalid=structuredClone(draft);invalid.rows[2]._refs.Trip=invalid.rows[0]._uid
 assert.throws(()=>checkJournal(invalid))
 assert.equal(js(source),original)
 D=structuredClone(draft);access='approved';user='fictional';dirty=false;busy=false
 assert.equal(journeyRefs(D.rows[0]).length,0);assert.equal(journeyRefs(D.rows[1]).length,1)
 assert.ok(takeOut11(2));assert.ok(canUndo11());checkJournal(D)
 user='different';assert.equal(putBack11(),false);user='fictional'
 assert.ok(putBack11());assert.deepEqual(D,draft);assert.ok(!putBack11())
 assert.ok(takeOut11(3));checkJournal(D)
 const freshTrip=makeRow('Travel','Hills',when);D.rows.push(freshTrip);assignNew11(D)
 assert.equal(tripNumbers(freshTrip).spent,0)
 forget11();assert.equal(putBack11(),false)
 D=structuredClone(source)
 const previousImage=globalThis.Image
 globalThis.Image=class{async decode(){assert.equal(this.src,photoSample)}}
 client.from=()=>({update(){return this},eq(){return this},select(){return this},single(){return {error:true}}})
 await assert.rejects(guardedReplaceA3(draft,vaultStamp()));assert.deepEqual(D,source)
 client.from=()=>({update(){return this},eq(){return this},select(){return this},single(){return {data:{revision:rev+1}}}})
 await guardedReplaceA3(draft,vaultStamp());assert.deepEqual(D,draft)
 await guardedReplaceA3(await unpackJournal(originalBackup),vaultStamp());assert.deepEqual(D,source)
 if(previousImage===undefined)delete globalThis.Image;else globalThis.Image=previousImage
 console.log('Passed stable links, duplicate resolution, V2 and older exports, photo undo, isolation, failed upgrade and rollback')
}
{
 const oldUser=user,oldPage=page,oldAccess=access,oldD=D,oldDay=day,oldRev=rev,oldClient=client,oldDirty=dirty,oldBusy=busy
 const saved=new Map()
 window.localStorage={getItem:k=>saved.get(k)||null}
 window.matchMedia=()=>({matches:true})
 user='planner';page='Today';access='approved';dirty=busy=false
 startB1();assert.equal(homeB1,'year')
 window.matchMedia=()=>({matches:false})
 startB1();assert.equal(homeB1,'today')
 saved.set('journal.home.planner',js({start:'year',scene:'lake',compact:true,late:false}))
 startB1();assert.equal(homeB1,'year');assert.ok(prefsB1.compact)
 user='second';startB1();assert.equal(homeB1,'today');assert.equal(prefsB1.compact,undefined)
 D=structuredClone(fresh);day=now()
 const earlier=shift(day,-1),late=makeRow('Tasks','Carry',earlier)
 const undated=Object.assign(makeRow('Tasks','Inbox',earlier),{_event:{undated:true,zone:'',source:''}})
 const scheduledTask=makeRow('Tasks','Call',day)
 const ritual=makeRow('Rituals','Walk',earlier)
 const skip=Object.assign(makeRow('Rituals','Stretch',earlier),{_plan:{...blankPlan(),skip:[day]}})
 const later=makeRow('Tasks','Later',shift(day,1))
 const prior=Object.assign(makeRow('Tasks','Closed',earlier),{done:[earlier]})
 D.rows=[late,undated,scheduledTask,ritual,skip,later,prior]
 const plan=planB1(day)
 assert.deepEqual(plan.open.map(x=>x.r.Title),['Carry','Call','Walk'])
 assert.deepEqual(plan.tasks,{done:0,count:2})
 assert.deepEqual(plan.rituals,{done:0,count:1})
 assert.equal(plan.excluded[0].r.Title,'Stretch')
 assert.ok(!planB1(shift(day,1)).entries.some(x=>x.r===late))
 prefsB1.late=false;assert.equal(planB1(day).tasks.count,1);prefsB1.late=true
 let writes=0
 client={from(){return {update(rec){this.rec=rec;writes++;return this},eq(){return this},select(){return this},single(){return {data:{revision:this.rec.revision}}}}}}
 rev=1
 toggleB1(0,earlier);await settleSaveH2()
 assert.equal(writes,1);assert.deepEqual(late.done,[earlier])
 assert.ok(taskMatches('Carry','Completed').includes('Carry'))
 assert.equal(planB1(day).completed[0].r,late)
 toggleB1(0,earlier);await settleSaveH2()
 assert.equal(writes,2);assert.deepEqual(late.done,[])
 toggleB1(3,day);await settleSaveH2()
 assert.equal(writes,3);assert.ok(!ritual.done.includes(earlier))
 toggleB1(4,day);toggleB1(1,day);toggleB1(0,day);assert.equal(writes,3)
 D.hidden=['Tasks','Journal','Wellness','Focus']
 assert.equal(planB1(day).tasks.count,0);assert.doesNotMatch(dashboard(),/Carry|Call|Log water|Check in|Open focus/)
 day='2028-02-29';D.rows=[makeRow('Journal','Private',day)]
 const grid=yearB1()
 assert.equal((grid.match(/data-date=/g)||[]).length,366)
 assert.doesNotMatch(grid,/Private|1 record/)
 D.hidden=[];assert.match(yearB1(),/1 record/)
 access='revoked';assert.equal(dashboard(),'')
 delete window.localStorage;delete window.matchMedia
 user=oldUser;page=oldPage;access=oldAccess;D=oldD;day=oldDay;rev=oldRev;client=oldClient;dirty=oldDirty;busy=oldBusy
 startB1()
 console.log('Passed B1 planner, device choices, skipped and overdue items, undo, single writes, hidden sections and leap year')
}
{
 D=structuredClone(fresh);user='demo';access='approved';rev=1;dirty=busy=false;day=now();page='Today'
 let cloud
 client={from(){return {update(rec){this.rec=rec;cloud=structuredClone(rec.journal);return this},eq(){return this},select(){return this},single(){return {data:{revision:this.rec.revision}}}}}}
 D.profile={...profileDefaults(),zone:'America/New_York'}
 day=now()
 D.dailyB2={...defaultB2(),counters:[{name:'Practice',goal:3,days:{}}]}
 D=migrate11(D).draft
 const restore=async()=>{await settleSaveH2();D=await unpackJournal(js(await packJournal(cloud)));assert.deepEqual(D,cloud)}
 for(const [k,v,i] of [['water',0],['mood','Calm'],['food','Lunch'],['move',10],['counts',1,0]]){
 const before=structuredClone(D)
 assert.ok(tapB2(k,v,i));await restore();assert.ok(canUndoB2());undoB2();await settleSaveH2();assert.deepEqual(D,before)
 }
 assert.ok(tapB2('water',1));await restore();assert.ok(tapB2('water',1));await restore();undoB2();assert.equal(waterB2(day),1)
 assert.ok(tapB2('mood','Calm'));assert.ok(tapB2('mood','Low'));await restore();undoB2();assert.equal(moodB2(day).Mood,'Calm');assert(shortcutsB2().includes('aria-pressed="true"'))
 const start=Date.parse('2025-03-09T04:00Z'),end=Date.parse('2025-03-09T11:00Z')
 assert.equal(instantB2('2025-03-08T23:00'),start)
 assert.ok(Number.isNaN(instantB2('2025-03-09T02:30')))
 assert.equal(nightB2(Date.parse('2025-11-02T03:00Z'),Date.parse('2025-11-02T12:00Z'))['Sleep hours'],'9')
 assert.ok(tapB2('sleep','start',0,start));await restore();assert.equal(prefsB2().start,start)
 assert.equal(tapB2('sleep','start'),false)
 assert.ok(tapB2('sleep','wake',0,end));await restore()
 assert.equal(D.rows[0].Date,'2025-03-09');assert.equal(D.rows[0]['Sleep hours'],'7')
 assert.equal(tapB2('sleep','wake'),false)
 const broken=structuredClone(D);broken.rows[0]._sleepB2.end=start;assert.throws(()=>checkJournal(broken))
 undoB2();assert.equal(prefsB2().start,start)
 assert.ok(tapB2('sleep','cancel'));await restore()
 const n=D.rows.length
 for(const Time of ['08:00','20:00'])D.rows.push({...makeRow('Wellness','Example',day),Record:'Medication',Time,'Interval days':'1',_daysB2:[(dt(day).getDay()+6)%7]})
 assert.equal(recordsB2('meds',shift(day,1)).length,0)
 assert.ok(tapB2('meds',1,n));await restore();assert.equal(valueB2('meds',day),'1 / 2')
 assert.equal(tapB2('meds',1,n),false);assert.ok(tapB2('meds',1,n+1));await restore();assert.equal(valueB2('meds',day),'2 / 2')
 undoB2();assert.equal(valueB2('meds',day),'1 / 2')
 D.rows.push(makeRow('Personal care','Example',day));assert.ok(tapB2('care',1,n+2));await restore();undoB2()
 const quickCards=shortcutsB2()
 assert.equal((quickCards.match(/class="logCard /g)||[]).length,8)
 assert.equal((quickCards.match(/class="logHistory"/g)||[]).length,8)
 assert(quickCards.includes('Walk 30 min')&&quickCards.includes('aria-pressed="false"'))
 D.dailyB2.off=['water'];assert(!shortcutsB2().includes('id="daily-water"'));assert.equal(showB2('water'),false);assert.equal(allowedB2('water'),true)
 D.hidden=['Wellness'];assert.equal(tapB2('water',1),false)
 assert(!shortcutsB2().includes('id="daily-meds"'))
 day=shift(now(),1);assert.equal(tapB2('move',10),false)
 assert(!shortcutsB2().includes('tapB2('))
 console.log('Passed inline Today tracker controls, history, hidden shortcuts and future dates')
 D.dailyB2.counters[0].days[day]=-1;assert.throws(()=>checkJournal(D))
 console.log('Passed B2 daily trackers, saved undo, backup reload, DST, medicine schedules, visibility and invalid data')
}
{
 D=structuredClone(fresh);user='demo';access='approved';rev=1;dirty=busy=false;page='Focus';subB2=''
 D.profile={...profileDefaults(),zone:'America/New_York',commute:'20'}
 day=now()
 D=migrate11(D).draft
 let cloud,writes=0
 client={from(){return {update(rec){writes++;this.rec=rec;cloud=structuredClone(rec.journal);return this},eq(){return this},select(){return this},single(){return {data:{revision:this.rec.revision}}}}}}
 const reload=async()=>{await settleSaveH2();D=await unpackJournal(js(await packJournal(cloud)));assert.deepEqual(D,cloud);render()}
 const early={kind:'Office',start:'00:15',end:'08:00'}
 const night={kind:'Shift',start:'23:00',end:'07:00'}
 const home={kind:'WFH',start:'09:00',end:'17:00'}
 changeB3({weekly:{0:early,2:home,5:night},prep:15});await reload()
 assert.equal(workB3().commute,20)
 assert.deepEqual(workBlocks('2025-03-02').map(b=>b.start),['00:00','07:00','23:40','23:55'])
 assert.deepEqual(workBlocks('2025-03-03').map(b=>b.kind),['Commute','Office','Return'])
 assert.deepEqual(workBlocks('2025-03-05').map(b=>b.kind),['Prepare','WFH'])
 assert.equal(workRule('2025-03-10').kind,'Office')
 D.shifts={'2025-03-10':{kind:'Holiday',start:'',end:''}}
 assert.equal(workBlocks('2025-03-10').length,0)
 assert.equal(workBlocks('2025-03-09').at(-1).end,'07:20')
 const begin=Date.parse('2025-03-09T04:00Z'),finish=Date.parse('2025-03-09T11:00Z')
 assert.equal(finishB3(begin),finish)
 assert.equal(finishB3(begin+2*3600000),finish)
 startWorkB3(begin);startWorkB3(begin+10000);await reload()
 assert.equal(workB3().active.start,begin);assert.match($('finishB3').textContent,/Time to finish/)
 endWorkB3(finish);endWorkB3(finish);await reload()
 assert.deepEqual(workB3().history,[{start:begin,end:finish}]);assert.equal(rows('Focus').length,0)
 changeB3({quiet:true,art:'Candle'});await reload()
 assert.doesNotMatch(dashboard(),/id=scheduleNotes/);assert.match(focusPanel(),/flameB3/)
 changeB3({quiet:false});await reload();assert.match(dashboard(),/id=scheduleNotes/)
 const clock=Date.now
 let instant=clock()
 Date.now=()=>instant
 try{
 startTimer('Work',25);instant+=125000;pauseTimer();await reload()
 assert.equal(remaining(),1375);instant+=600000;assert.equal(remaining(),1375)
 pauseTimer();await reload();instant+=1375000;tick()
 assert.equal(remaining(),0);assert.equal($('timer').textContent,'Session complete')
 const before=writes;logTimer();logTimer();await reload()
 assert.equal(writes,before+1);assert.equal(rows('Focus').length,1);assert.equal(rows('Focus')[0].Minutes,'25')
 startTimer('Break',5);instant+=60000;await reload();assert.equal(remaining(),240)
 instant+=240000;await reload();assert.equal($('timer').textContent,'Break complete')
 logTimer();await reload();assert.equal(timerB3(),null);assert.equal(rows('Focus').length,1)
 startTimer('Study',50);instant+=179900;logTimer();await reload();assert.equal(rows('Focus')[0].Minutes,'2')
 access='revoked';startTimer('Break',5);startWorkB3();assert.equal(timerB3(),null);assert.equal(workB3().active,null)
 access='approved'
 }finally{Date.now=clock}
 for(const patch of [{timer:{kind:'Break',left:301,end:0,total:300,date:day}},{weekly:{7:home}},{prep:-1},{active:{start:finish,finish:begin}},{history:[{start:2,end:1}]}]){
 assert.throws(()=>checkJournal({...D,workB3:{...workB3(),...patch}}))
 }
 console.log('Passed B3 weekly and overnight blocks, travel, exceptions, actual shifts, quiet mode, saved timers, restored prompts and single logging')
}
{
 D=structuredClone(fresh);user='speak';access='approved';dirty=busy=false;page='Companion'
 D.profile={...profileDefaults(),zone:'America/New_York'}
 const today='2027-03-16',tomorrow=shift(today,1)
 const task=(title,data={})=>({...makeRow('Tasks',title,today),...data})
 D.rows=[task('Packing'),task('Call Anu',{Time:'11:30',_plan:{...blankPlan(),steps:'Notes',checked:[today+'|0'],finish:'12:15'}}),task('Call Ma'),task('Grocery shopping'),task('Water plants',{Repeat:'Daily'}),task('Already done',{done:[today]}),{...makeRow('Wellness','Morning',today),'Water glasses':'3'}]
 D=migrate11(D).draft
 const original=js(D)
 const batch=batch10('Log two glasses of water, finish packing, and move my call to tomorrow at 4 pm.',today)
 assert.equal(batch.length,3);assert.equal(batch[0].r['Water glasses'],'5');assert.deepEqual(batch[1].r.done,[today])
 assert.equal(batch[2].options.length,2);assert.throws(()=>proposed10(batch))
 assert.match(cardB4(batch[2],2),/Skip this command/)
 const move=batch[2].options.find(a=>a.r.Title==='Call Anu')
 assert.equal(move.r.Time,'16:00');assert.equal(move.r._plan.finish,'16:45')
 assert.deepEqual(move.r._plan.checked,[tomorrow+'|0']);assert.equal(move.r._uid,D.rows[1]._uid)
 const saved=proposed10([batch[0],batch[1],move])
 assert.equal(js(D),original);assert.equal(saved.rows[1].Date,tomorrow);assert.equal(saved.rows[2].Date,today)
 assert.deepEqual(await unpackJournal(js(await packJournal(saved))),saved)
 assert.throws(()=>proposed10([move,move]));assert.equal(js(D),original)
 assert.equal(batch10('Mark grocery shopping as complete',today)[0].r.Title,'Grocery shopping')
 assert.ok(batch10('Complete already done',today)[0].error)
 assert.ok(batch10('Finish water plants',today)[0].r.done.includes(today))
 assert.ok(batch10('Move water plants to tomorrow',today)[0].error)
 assert.ok(batch10('Move Call Anu to tomorrow at 23:45',today)[0].error)
 assert.ok(batch10('Move Call Anu to 2027-03-14',today)[0].error)
 assert.ok(batch10('Log 0 glasses of water',today)[0].error)
 assert.ok(batch10('Log water',today)[0].error)
 assert.equal(batch10('I drank a glass of water yesterday',today)[0].r.Date,shift(today,-1))
 assert.equal(batch10('I drank 3 glasses of water and walked 20 minutes',today).length,2)
 assert.ok(batch10('Log two glasses of water and log one glass of water',today)[1].error)
 D.shifts={[tomorrow]:{kind:'Office',start:'09:00',end:'17:00'}}
 const overlap=batch10('Move call Anu to tomorrow',today)[0]
 assert.ok(overlap.blocked);assert.ok(!cardB4(overlap,0).includes('checked'))
 D.rows.push(task('Pack bag',{_event:{zone:'',undated:true,source:''}}))
 assert.equal(batch10('Reschedule pack bag to next Friday',today)[0].r._event.undated,false)
 const foreign=task('Overseas',{Time:'01:30',_event:{zone:'Asia/Kolkata',undated:false,source:''}})
 assert.equal(startDay(moveB4(foreign,tomorrow).r),tomorrow)
 assert.throws(()=>moveB4(foreign,tomorrow,'12:00'))
 assert.throws(()=>moveB4(task('Gap',{Time:'02:30'}),'2027-03-14'))
 D.rows[4]._plan={...blankPlan(),skip:[today]}
 assert.ok(batch10('Finish water plants',today)[0].error)
 D.hidden=['Tasks','Wellness']
 assert.ok(batch10('Finish packing and log 2 glasses of water',today).every(a=>a.error))
 assert.throws(()=>proposed10([batch[0]]))
 console.log('Passed B4 mixed English commands, ambiguity, partial selection, history, private sections, blocked time, DST and saved task links')
}
{
 user='demo-c1';access='approved';page='Money';day=now();rev=1;dirty=busy=false
 D=structuredClone(fresh);day=now()
 const prior=shift(day,-1)
 D.householdC1={people:['Mira','Dev'],checks:{}}
 const row=(type,title,values)=>({...makeRow(type,title,prior),...values})
 D.rows=[
 row('Balances','Mira bank',{Owner:'Mira',Balance:'18000',Notes:'Keep the original'}),
 row('Balances','Dev bank',{Owner:'Dev',Balance:'10000'}),
 row('Balances','Cash',{Owner:'Mira',Balance:'1500'}),
 row('Card bills','Leaf card',{Owner:'Dev',Generated:'Yes',Outstanding:'4000',Statement:'3000','Already paid':'0',Due:day}),
 row('Commitments','Salary',{Owner:'Mira',Flow:'Income',Amount:'48000',Date:day}),
 row('Commitments','Fund',{Owner:'Dev',Amount:'1200',Date:day,_investC1:true})
 ]
 D=migrate11(D).draft
 const edit=(index,fields={})=>({index,fields:{...accountsC1(day)[index].fields,...fields}})
 const source=js(D)
 assert.equal(accountsC1(day).filter(x=>x.checked).length,0)
 assert.throws(()=>batchC1(day,[edit(0,{amount:'19000'}),edit(3,{amount:'2000'})]))
 assert.throws(()=>batchC1(day,[edit(0,{amount:'100.001'})]))
 assert.throws(()=>batchC1(day,[edit(0),edit(0)]))
 assert.throws(()=>batchC1(shift(day,1),[edit(0)]))
 assert.equal(js(D),source)
 const batch=batchC1(day,[edit(0,{amount:'17000'}),edit(1),edit(3,{amount:'3000',paid:'1000'})])
 assert.equal(js(D),source);assert.equal(batch.changed,2)
 D=await unpackJournal(js(await packJournal(batch.next)))
 assert.equal(rows('Balances').length,4);assert.equal(rows('Card bills').length,2)
 assert.equal(rows('Money').length,0);assert.deepEqual(ownersC1(),['Mira','Dev'])
 const findAccount=name=>accountsC1(day).find(a=>a.row.Title===name)
 assert.ok(findAccount('Dev bank').checked);assert.ok(!findAccount('Cash').checked)
 assert.equal(findAccount('Leaf card').bill,200000)
 assert.equal(findAccount('Mira bank').difference,-100000)
 assert.equal(financialReport(cycleName(day)).funds,2850000)
 assert.equal(financialReport(cycleName(day)).expected[0].n,4800000)
 assert.ok(financialReport(cycleName(day)).pending.some(x=>x.r._investC1))
 const same=accountsC1(day).findIndex(a=>a.row.Title==='Mira bank')
 const uid=findAccount('Mira bank').row._uid
 D=batchC1(day,[edit(same,{amount:'0'})]).next
 assert.equal(findAccount('Mira bank').row._uid,uid)
 assert.equal(findAccount('Mira bank').current,0)
 assert.equal(rows('Balances').length,4)
 assert.equal(rows('Balances').find(r=>r.Title==='Mira bank'&&r.Date===prior).Notes,'Keep the original')
 const snapshot=batchC1(day,accountsC1(day).map((a,i)=>edit(i)))
 assert.equal(snapshot.changed,0);assert.equal(snapshot.next.rows.length,D.rows.length)
 D=snapshot.next
 assert.equal(accountsC1(day).filter(a=>a.checked).length,4)
 assert.equal(rows('Money').length,0)
 assert.throws(()=>checkJournal({...D,householdC1:{people:['DEV','Dev'],checks:{}}}))
 assert.throws(()=>checkJournal({...D,householdC1:{people:[],checks:{bad:[]}}}))
 assert.throws(()=>checkJournal({...D,rows:[{...D.rows[0],_investC1:true}]}))
 D.hidden=['Card bills'];assert.equal(accountsC1(day).length,3)
 D.hidden=['Money'];assert.equal(dailyMoneyC1(day),'');assert.throws(()=>batchC1(day,[edit(0)]))
 D.hidden=[];access='revoked';assert.throws(()=>batchC1(day,[edit(0)]))
 access='approved'
 console.log('Passed C1 household labels, scheduled contributions, atomic bank and card updates, unchanged confirmations, dated corrections, privacy and backup reload')
}
{
 D=structuredClone(fresh);user='test-c2';page='Money';access='approved';rev=1;dirty=busy=false
 D.financePrefs={start:26,cushion:30000}
 const d='2020-12-31',prior='2020-12-30'
 const row=(t,title,info={},date=prior)=>({...makeRow(t,title,date),Owner:'Mira',...info})
 const bank=row('Balances','Main',{Balance:'48000'})
 const second=row('Balances','Cash',{Balance:'2000',Owner:'Dev'})
 const salary=row('Commitments','Salary',{Amount:'50000',Flow:'Income'},d)
 const rent=row('Commitments','Rent',{Amount:'50000',Frequency:'Once'},'2021-02-05')
 const card=row('Card bills','Leaf',{Statement:'10000',Outstanding:'15000',Generated:'Yes',Due:'2021-01-07'})
 const blue=row('Card bills','Blue',{Statement:'15000',Outstanding:'15000',Generated:'Yes',Due:'2021-01-27'})
 cardDatesC2(card,prior,'2021-02-03');cardDatesC2(blue,prior)
 const post=(Kind,Amount,Category='',Destination='',Account='Main')=>row('Money',Kind,{Kind,Amount,Category,Destination,Account},d)
 D.rows=[bank,second,card,blue,rent,salary,post('Income','50000','Salary'),post('Transfer','1000','','Cash')]
 checkJournal(D)
 assert.equal(cycleName(d),'2021-01')
 const initial=cashFlowC2(d)
 assert.equal(initial.current.income,cents(50000))
 assert.equal(initial.due.length,0)
 assert.equal(initial.current.funds,cents(100000))
 assert.equal(initial.available,cents(90000))
 assert.equal(initial.next.from,'2021-01-26')
 assert.equal(totalC2(initial.next.pending.filter(x=>x.portion)),cents(20000))
 assert.equal(initial.next.reserved,cents(70000))
 assert.equal(initial.projected,cents(70000))
 assert.equal(bandC2(cents(-1))[1],'low')
 assert.equal(bandC2(cents(29999))[1],'watch')
 assert.equal(bandC2(cents(30000))[1],'ok')
 assert.equal(bandC2(null)[1],'unknown')
 D.rows.push(post('Card repayment','4000','','Leaf'))
 const partial=cashFlowC2(d)
 assert.equal(partial.current.funds,cents(96000))
 assert.equal(partial.current.reserved,cents(6000))
 assert.equal(partial.available,initial.available);assert.equal(partial.projected,initial.projected)
 D.rows.push(post('Card repayment','6000','','Leaf'))
 assert.equal(cashFlowC2(d).available,initial.available)
 assert.equal(cashFlowC2(d).current.reserved,0)
 assert.equal(cashFlowC2(d).next.reserved,cents(70000))
 D.rows.push(post('Expense','500','Food','','Leaf'))
 assert.equal(cashFlowC2(d).available,initial.available)
 assert.equal(cashFlowC2(d).projected,initial.projected-cents(500))
 assert.equal(cashFlowC2(d).current.spent,cents(500))
 const copy=await unpackJournal(js(await packJournal(D)))
 assert.deepEqual(copy,D)
 const invalid=structuredClone(copy)
 invalid.rows[2]._cycleC2.unbilledDue='2021-01-01'
 assert.throws(()=>checkJournal(invalid))
 const c=accountsC1(d).findIndex(x=>x.row.Title==='Leaf')
 const synced=batchC1(d,[{index:c,fields:accountsC1(d)[c].fields}]).next
 D=synced
 assert.equal(cashFlowC2(d).next.reserved,cents(70500))
 assert.equal(cashFlowC2(d).current.cards.find(x=>x.row.Title==='Leaf').bill,0)
 const bonus=row('Commitments','Bonus',{Amount:'10000',Frequency:'Once',Flow:'Income'},'2021-01-04')
 D.rows=[bank,second,bonus,blue,{...card,Outstanding:'5000',Statement:'0',Generated:'No',Due:'',_cycleC2:{issued:'',unbilledDue:'2021-02-03'}},rent,{...salary,Frequency:'Once',Amount:'40000',Date:'2021-02-01'}]
 const plan=cashFlowC2(d)
 assert.equal(plan.available,cents(50000));assert.equal(plan.carry,cents(60000));assert.equal(plan.projected,cents(30000))
 assert.equal(totalC2(cashFlowC2('2021-01-05').late),cents(10000))
 D.rows.push({...post('Income','10000','Bonus'),Date:'2021-01-04'})
 assert.equal(cashFlowC2('2021-01-05').projected,cents(30000))
 assert.equal(cashFlowC2('2021-01-05').due.length,0)
 delete D.rows[4]._cycleC2
 assert.equal(totalC2(cashFlowC2(d).unscheduled),cents(5000))
 D.rows.push({...bank,Date:d,Balance:'47500'})
 assert.equal(cashFlowC2(d).differences[0].difference,cents(-500))
 assert.equal(cashFlowC2(d).current.spent,0)
 D.rows=[bank,row('Savings','Trip',{Target:'5000',Saved:'4500','Monthly contribution':'1000'})]
 assert.equal(cashFlowC2(d).current.reserved,cents(500))
 assert.equal(cashFlowC2(d).next.reserved,0)
 D.rows=[{...bank,Date:d},{...card,Date:d}]
 const payment=post('Card repayment','3500','','Leaf')
 const updates=afterCloseC2(payment)
 assert.equal(updates.length,2)
 assert.equal(updates[0][1].Balance,'44500')
 assert.equal(updates[1][1].Outstanding,'11500')
 assert.equal(updates[1][1]['Already paid'],'3500')
 assert.equal(D.rows[0].Balance,'48000')
 assert.throws(()=>afterCloseC2({...payment,Amount:'18000'}))
 const startAvailable=cashFlowC2(d).available
 D.rows=[...updates.map(x=>x[1]),payment]
 assert.equal(cashFlowC2(d).available,startAvailable)
 assert.equal(cashFlowC2(d).current.reserved,cents(6500))
 D.rows=[bank,post('Expense','100','Food'),post('Expense','100','Food')]
 assert.equal(cashFlowC2(d).duplicates.length,1)
 assert.equal(cashFlowC2(d).current.spent,cents(200))
 D.rows=[bank,post('Goal deposit','1500','Rain'),row('Savings','Rain',{Target:'25000',Saved:'0','Monthly contribution':'1500'})]
 assert.equal(cashFlowC2(d).current.reserved,0)
 assert.equal(cashFlowC2(d).available,cents(46500))
 D.rows=[bank,{...salary,Frequency:'Once',Amount:'60000'},post('Income','40000','Salary')]
 assert.equal(totalC2(cashFlowC2(d).due),cents(20000))
 assert.equal(cashFlowC2(d).carry,cents(108000))
 D.rows=[]
 assert.equal(cashFlowC2(d).projected,null)
 console.log('Passed C2 year rollover, reserve thresholds, partial and full payments, unbilled cycles, bank transfers, one-off receipts, dated copies and forecast totals')
}
{
 user='demo-c3';access='approved';page='Money';dirty=busy=false;rev=1
 D=structuredClone(fresh);day=now()
 const first='2020-01-01',later='2020-02-01',end='2020-02-29'
 const make=(type,name,fields,date=first)=>({...makeRow(type,name,date),...fields})
 const salary=make('Commitments','Studio',{Amount:'50000',Owner:'Mira',Flow:'Income'})
 const loan=make('Loans','Car',{Principal:'30000','Monthly payment':'10000','Annual rate (%)':'0',Due:'2020-01-31'})
 const stock=make('Portfolio','Fund',{Units:'10','Unit cost':'100','Current price':'110','Asset class':'Funds'})
 const goal=make('Savings','Travel',{Saved:'900',Target:'1000',Returns:'400','Monthly contribution':'100'})
 const bank=make('Balances','Bank',{Owner:'Mira',Balance:'50000'})
 D.rows=[salary,loan,stock,goal,bank]
 const baseline=worthC3(first)
 assert.equal(baseline.net,cents(21100))
 assert.equal(worthC3('2019-12-31').net,null)
 const changed=revisionC3(salary,{date:later,value:'60000'})
 const floating=revisionC3(loan,{date:later,value:'12'})
 const price=revisionC3(stock,{date:later,units:'10',cost:'100',value:'195'})
 D.rows=[changed,floating,price,goal,bank]
 assert.equal(financialReport('2020-01',first).expected[0].n,cents(50000))
 assert.equal(financialReport('2020-02',later).expected[0].n,cents(60000))
 assert.equal(worthC3(first).net,baseline.net);assert.equal(worthC3(later).classes.get('Funds'),cents(1950))
 assert.throws(()=>revisionC3(price,{date:later,value:'-1',units:'1',cost:'1'},true))
 assert.throws(()=>revisionC3(changed,{date:later,value:'61000'}))
 assert.throws(()=>revisionC3(changed,{date:'2019-01-01',value:'1'}))
 assert.equal(amortC3(loan,first).end,'2020-03-31')
 const projection=amortC3(floating,first)
 assert.equal(projection.schedule[1].date,end);assert.equal(projection.schedule[1].interest,cents(200))
 assert.equal(projection.end,'2020-04-30')
 assert.ok(amortC3({...loan,'Annual rate (%)':''},first).reason)
 assert.ok(amortC3({...loan,'Annual rate (%)':'100','Monthly payment':'1'},first).reason)
 const payment=(amt,principal,date,extra=false)=>make('Money','Car',{Kind:'Loan payment',Account:'Bank',Category:'Car',Amount:amt,'Principal portion':principal,...(extra?{_c3:{extra:true}}:{})},date)
 D.rows.push(payment('5000','5000','2020-01-02',true))
 assert.equal(amortC3(floating,'2020-01-02').extra,cents(5000))
 assert.equal(financialReport('2020-01','2020-01-02').pending.find(x=>x.r===floating).n,cents(10000))
 D.rows.push(payment('10000','10000','2020-01-31'),payment('10150','10000',end))
 assert.equal(amortC3(floating,end).actual,cents(150))
 assert.equal(amortC3(floating,end).left,cents(5000))
 assert.equal(amortC3(floating,end).schedule[0].date,'2020-03-31')
 assert.ok(financeError(payment('6000','6000',end)))
 const id=crypto.randomUUID()
 price._c3.goal=id;goal._c3={id}
 assert.equal(milestoneListC3(end).length,0)
 D.rows.push(payment('5000','5000',end,true))
 D.rows.push(make('Money','Travel',{Category:'Travel',Kind:'Goal deposit',Account:'Bank',Amount:'100'},end))
 assert.equal(amortC3(floating,end).closed,end)
 assert.equal(milestoneListC3(end).length,2)
 assert.equal(milestoneListC3(end)[0].n,cents(10000))
 assert.equal(milestoneListC3(end)[1].n,cents(100))
 D=migrate11(D).draft
 const balance=worthC3(end).cash,count=D.rows.length
 let writes=0
 client={from(){return {update(r){this.rec=r;writes++;return this},eq(){return this},select(){return this},single(){return {data:{revision:this.rec.revision}}}}}}
 for(const item of milestoneListC3(end)){acknowledgeC3(item.i,item.date);await settleSaveH2();acknowledgeC3(item.i,item.date)}
 assert.equal(writes,2)
 D=await unpackJournal(js(await packJournal(D)))
 assert.equal(milestoneListC3(end).length,0)
 assert.equal(worthC3(end).cash,balance);assert.equal(D.rows.length,count)
 assert.equal(worthC3(first).net,baseline.net)
 assert.equal(rows('Portfolio')[0]._c3.goal,rows('Savings')[0]._c3.id)
 const bad=structuredClone(D);bad.rows[1]._c3.history[0].date='2020-02-31';assert.throws(()=>checkJournal(bad))
 D.hidden=['Portfolio'];assert.equal(worthC3(end).holdings.length,0)
 console.log('Passed C3 dated pay, rates and valuations, leap schedules, prepayments, principal-only goals, milestone acknowledgements and restored history')
}
{
 D=structuredClone(fresh);day='2028-02-29';access='approved';user='demo';startB1()
 D.rows=[makeRow('Journal','SECRET',day,'PRIVATE'),Object.assign(makeRow('Wellness','Secret',day),{'Water glasses':'0'}),Object.assign(makeRow('Tasks','A',day),{done:[day]})]
 const before=JSON.stringify(D)
 const water=seriesD1().get('Water').data
 assert.deepEqual(totalsD1(water,day,day),{count:1,n:0})
 assert.deepEqual(totalsD1(water,'2028-02-01','2028-02-28'),{count:0,n:null})
 assert.equal(seriesD1().get('all').data.get(day),3)
 lensD1='Water'
 for(const mode of [true,false]){
 pixelsD1=mode
 const html=yearB1()
 assert.equal((html.match(/data-date=/g)||[]).length,366)
 assert.match(html,/0 glasses/);assert.doesNotMatch(html,/SECRET|PRIVATE/)
 day='2027-02-28';assert.equal((yearB1().match(/data-date=/g)||[]).length,365);day='2028-02-29'
 }
 assert.equal(JSON.stringify(D),before)
 for(const [mode,d,t,n] of [['Year',day,'2029-01-01',365],['Month','2028-03-31','2028-04-01',29],['Month','2027-03-31','2027-03-12',12],['Week','2027-01-01','2027-01-01',5]]){
 const [x,y]=compareD1(mode,d,t)
 assert.equal(daysBetween(x.a,x.b)+1,n);assert.equal(daysBetween(y.a,y.b)+1,n);assert.ok(y.b<x.a&&x.b<=t)
 }
 assert.equal(compareD1('Year',day,'2026-12-31'),null)
 D.hidden=['Wellness','Journal']
 assert.equal(seriesD1().get('all').data.get(day),1)
 assert.doesNotMatch(yearB1(),/glasses|Reflections|Secret/)
 previewD1({querySelectorAll:q=>{assert.equal(q,'input:checked');return [{value:'Week'},{value:'Year'}]}})
 assert.equal($('previewD1').value,'Week\\nYear')
 previewD1({querySelectorAll:()=>[]});assert.ok($('copyD1').disabled)
 console.log('Passed D1 calendar views, hidden sections, missing vs zero, equal elapsed periods, selective reports and read-only rendering')
}
{
 user='demo';access='approved';D=structuredClone(fresh);day='2028-02-29';page='Today';startB1()
 const addLog=(t,title,d,props)=>{const r=Object.assign(makeRow(t,title,d),props);D.rows.push(r);return r}
 const goal=addLog('Savings','Trip <A>',day,{Target:'100',Saved:'20',Returns:'200'})
 addLog('Savings','No target',day,{Target:'0',Saved:'0'})
 addLog('Money','Top up',day,{Kind:'Goal deposit',Category:goal.Title,Amount:'40'})
 addLog('Money','Final','2028-03-01',{Kind:'Goal deposit',Category:goal.Title,Amount:'40'})
 addLog('Bucket list','Climb',day,{Target:'8',Completed:'3'})
 addLog('Bucket list','Old wish',day,{Status:'Retired'})
 addLog('Bucket list','Done wish',day,{Target:'2',Completed:'2',Status:'Achieved','Achieved on':day})
 for(const [Activity,Progress,Minutes] of [['Walking','Completed','18'],['Walking','Completed','7'],['Walking','Rest','12'],['Walking','Planned','20'],['Running','Completed','15']])addLog('Movement','Session',day,{Activity,Progress,Minutes})
 addLog('Focus','Focus',day,{Minutes:'0'})
 addLog('Focus','Study','2028-03-01',{Minutes:'40'})
 addLog('Focus','Outside','2028-03-06',{Minutes:'100'})
 const before=JSON.stringify(D)
 const jars=progressD2('Savings',day)
 assert.match(jars,/Trip &lt;A&gt;/);assert.match(jars,/60%/);assert.doesNotMatch(jars,/No target|Achievement history/)
 assert.equal((jars.match(/<svg/g)||[]).length,1)
 const reached=progressD2('Savings','2028-03-01')
 assert.match(reached,/Achievement history · 1/);assert.match(reached,/2028-03-01/);assert.doesNotMatch(reached,/<svg/)
 assert.doesNotMatch(progressD2('Savings','2028-02-28'),/Trip/)
 const mountains=progressD2('Bucket list')
 assert.match(mountains,/3 of 8/);assert.match(mountains,/Done wish/);assert.doesNotMatch(mountains,/Old wish/)
 assert.deepEqual(weekD2('Movement',day).map(v=>v.n),[null,25,null,null,null,null,null])
 assert.deepEqual(weekD2('Focus',day).map(v=>v.n),[null,0,40,null,null,null,null])
 assert.match(progressD2('Focus'),/40 min/);assert.match(progressD2('Movement'),/25 min/)
 textD2=true
 for(const t of ['Savings','Bucket list','Focus','Movement'])assert.doesNotMatch(progressD2(t,day),/<svg/)
 assert.match(progressD2('Savings',day),/60%/)
 assert.equal(JSON.stringify(D),before)
 D.hidden=['Money','Bucket list','Focus','Movement'];assert.equal(progressD2(),'')
 D.hidden=[];access='revoked';assert.equal(progressD2(),'')
 console.log('Passed D2 dated principal, archived milestones, walking and focus weeks, still text, hidden sections and read-only projections')
}
{
 D=structuredClone(fresh);day='2028-02-29';user='demo';access='approved';startB1()
 const p=profileDefaults(),v=defaultsD3()
 p.zone='UTC';D.profile=p;checkJournal(D)
 assert.equal(lookD3().scene,'Auto')
 Object.assign(v,{tone:'Dark',font:'Custom',family:'Georgia',accent:'#395863',weather:'Use requested forecast'})
 p.mode='Creative';p.lookD3=v;p.months[1]='Rose';v.months[0]='#4a5256'
 const copy=JSON.parse(JSON.stringify(D));checkJournal(copy);D=copy;startB1()
 assert.deepEqual(lookD3(),v);assert.match(fontD3(lookD3()),/Georgia/)
 assert.deepEqual(resetDraftA3(true).profile.lookD3,v)
 for(const invalid of [{accent:'red'},{family:'bad;url()'},{font:'URL'},{months:['#fff']},{extra:true},{tone:'no'},{scene:'bad'},{strength:'bad'},{family:''}]){
 assert.throws(()=>checkJournal({...D,profile:{...p,lookD3:{...v,...invalid}}}))
 }
 const light={...v,tone:'Light'}
 assert.equal(paletteD3('Sage',p,0,light).colors[0],'#4a5256')
 assert.deepEqual(paletteD3('Sage',p,1,light).colors,themes.Rose)
 assert.equal(paletteD3('Sage',p,2,light).colors[0],v.accent)
 assert.equal(paletteD3('Sage',p,2,{...v,tone:'Device'},true).dark,true)
 for(const k of Object.keys(themes)){
 const a=paletteD3(k,null,2,defaultsD3()),b=paletteD3(k,null,2,{...defaultsD3(),tone:'Dark'})
 assert.notDeepEqual(a.colors,b.colors);assert.ok(b.colors.every(hexD3))
 }
 assert.equal(sceneryD3(v,0,12).kind,'Winter');assert.equal(sceneryD3(v,7,12).kind,'Lake');assert.equal(sceneryD3(v,4,12).kind,'Meadow')
 assert.ok(sceneryD3({...v,scene:'Night'},4,12).night)
 assert.ok(sceneryD3(v,4,19).night);assert.ok(!sceneryD3(v,4,6).night)
 const data={expires:20,hours:[{time:'2028-02-29T07:00:00Z',data:{next_1_hours:{summary:{symbol_code:'lightrain'}}}}]}
 assert.equal(effectD3(v,data,day,7,15),'Rain')
 assert.equal(effectD3(defaultsD3(),data,day,7,15),'')
 assert.equal(effectD3(v,data,day,7,20),'')
 assert.equal(effectD3(v,data,day,8,15),'')
 assert.equal(effectD3(v,null,day,7,10),'')
 assert.equal(weatherLine({hours:[null,{}]},day),'')
 D.profile.lookD3.header='Hide';assert.equal(heroB1(8,planB1(day)),'')
 document.body.dataset={};document.hidden=true;document.dispatch('visibilitychange')
 assert.equal(document.body.dataset.paused,'yes')
 document.hidden=false;document.dispatch('visibilitychange');assert.equal(document.body.dataset.paused,'no')
{
 const ink={...linenD3[0],id:'mix'+'a'.repeat(32),name:'Sunrise'}
 const profile=profileDefaults()
 profile.lookD3={...defaultsD3(),palettes:[ink]}
 profile.months[1]=ink.id
 const journal={...structuredClone(fresh),theme:ink.id,profile}
 assert.deepEqual(await unpackJournal(js(await packJournal(journal,'fiction',1))),journal)
 for(const bad of [{name:'Rose'},{id:'__proto__'},{accent:'url(test)'},{detail:''},{paper:'bad'},{extra:1}]){
 assert(!validPaintsD3([{...ink,...bad}]))
 }
 assert(!validPaintsD3([ink,ink]))
 assert.throws(()=>checkJournal({...journal,theme:'mix'+'b'.repeat(32)}))
 const hues=['#000000','#ffffff','#ffaadd','#00ff00','#0000ff','#888888']
 let total=0
 for(const p of [...linenD3,...hues.flatMap(accent=>hues.flatMap(paper=>hues.map(detail=>({accent,paper,detail}))))]){
 for(const dark of [true,false]){
 const {colors:[a,b,paper],detail}=composeD3(p,dark)
 for(const background of [b,paper,detail,dark?'#1d1922':'#ffffff']){
 const l=luminanceD3(a),r=luminanceD3(background)
 assert((Math.max(l,r)+.05)/(Math.min(l,r)+.05)>=4.5)
 total++
 }
 }
 }
 console.log('Passed named palettes, references, archive round trip and '+total+' contrast pairs')
}
 console.log('Passed D3 old profiles, backup and layout retention, safe fonts and colours, all palette variants, monthly overrides, seasons, weather fallback and visibility')
}
{
 user='e1-owner';identity={user:{id:user}};access='approved';D=structuredClone(fresh);day=now()
 const r=makeRow('Memories','Lake',day),src='data:image/jpeg;base64,AAAA'
 r._photo=src
 r._album=[true,false].map(cover=>({cover,id:crypto.randomUUID(),src,alt:'<sample>'}))
 D.rows=[r];checkJournal(D)
 assert.match(albumE1(r),/Attached photo/);assert.doesNotMatch(albumE1(r),/<sample>/)
 assert.equal(validAlbumE1([]),false);assert.equal(validAlbumE1(Array(11).fill(r._album[0])),false)
 assert.equal(validAlbumE1([{...r._album[0],src:'https://example.org/photo'}]),false)
 assert.equal(validAlbumE1(r._album.map(p=>({...p,cover:true}))),false)
 const data=new Map();let attempt=0
 client={rpc:async(name,args)=>{
 assert.equal(name,'journal_media_e1')
 assert.equal(args.expected_owner,user)
 if(++attempt===2)return {error:{message:'network'}}
 if(args.op==='put'){data.set(args.media_id,args.payload);return {data:'ok'}}
 return {data:data.get(args.media_id)}
 }}
 await assert.rejects(cloudE1(D,user));assert.equal(data.size,1)
 const saved=await cloudE1(D,user);assert.equal(attempt,3)
 assert(!saved.rows[0]._album.some(p=>'src' in p));assert.equal(saved.rows[0]._photo,src)
 assert.deepEqual(await hydrateE1(saved,user),D)
 const portable=await unpackJournal(js(await packJournal(D)))
 assert.deepEqual(portable,D)
 const excess=structuredClone(D)
 excess.rows[0]._album=range(201).map(()=>({...r._album[0],id:crypto.randomUUID()}))
 assert(!capacityE1(excess))
 assert(!capacityE1({rows:[{_album:[{id:'1',src:'a'},{id:'1',src:'b'}]}]}))
 access='revoked';await assert.rejects(cloudE1(D,user))
 console.log('Passed E1 legacy pictures, private photo references, interrupted upload retry, capacity, cover rules, backup and rehydration')
}
{
 user='demo';identity={user:{id:user}};access='approved';day='2027-03-12';D=structuredClone(fresh);page='Memories';subB2='bookE2';dirty=busy=false
 const r=makeRow('Memories','Mira',day),other=makeRow('Memories','Other','2026-05-04'),alt=makeRow('Memories','Another',day)
 const img='data:image/jpeg;base64,AAAA'
 r._album=[{id:crypto.randomUUID(),src:img,cover:true,alt:'Tulips'}]
 alt._artE2={...blankE2(),group:'Trips'}
 D.rows=[r,other,alt]
 bookE2={owner:user,source:D,type:page,group:'My memories',year:'2027',sheet:1,selected:r}
 assert.equal(cardsE2().length,1)
 const a={...blankE2(),x:84,y:26,size:29,turn:-15,zoom:150,left:33,top:71,stamp:'🌷',caption:'<Mira>',image:r._album[0].id}
 r._artE2=a
 const html=bookPageE2()
 assert.match(html,/&lt;Mira&gt;/);assert.doesNotMatch(html,/Another|Other|<Mira>/)
 assert.equal(bookPageE2(),html)
 assert.equal(nextSheetE2(Array(6).fill({a}),1,false),2)
 assert.equal(nextSheetE2([{a:{...a,whole:true}}],1,true),2)
 assert.equal(nextSheetE2([{a}],1,true),1)
 for(const bad of [{x:-1},{turn:190},{size:0},{zoom:360},{stamp:'<img>'},{image:'not-an-id'},{caption:5},{extra:0},{sheet:0}]){
 assert(!validE2({...r,_artE2:{...a,...bad}}))
 }
 const full=makeRow('Vision board','Board photograph',day)
 full._photo=img;full._artE2={...blankE2(),whole:true,caption:''}
 const project=makeRow('Creator studio','Garden',day)
 project._artE2={...blankE2(),group:'Spring'}
 D.rows.push(full,project)
 checkJournal(D)
 const saved=await unpackJournal(js(await packJournal(D)))
 assert.deepEqual(saved,D);assert.equal(saved.rows[3]._artE2.caption,'')
 assert.equal(groupE2(saved.rows[4]),'Spring')
 assert.equal(sourceE2(saved.rows[0],a).src,img)
 const edited=structuredClone(r);delete edited._album
 assert(setupE2(edited,r,{}));assert.equal(edited._artE2.image,'')
 bookE2.group='My memories';bookE2.year='2026';assert.equal(cardsE2()[0].r,other)
 D.hidden=['Memories'];assert.deepEqual(cardsE2(),[])
 D.hidden=[];user='another';assert.deepEqual(cardsE2(),[])
 console.log('Passed E2 year and collection boundaries, stable layouts, backup restore, non-destructive crops, captionless photographs and visibility')
}
{
 D=structuredClone(fresh);day='2028-02-28';user='demo';access='approved';page='Travel';subB2='tripE3';busy=dirty=false
 const add=(t,name,fields={})=>{const r=Object.assign(makeRow(t,name,day),fields);D.rows.push(r);return r}
 const parent=add('Travel','Lake',{End:'2028-03-01',Wish:'Secret wish',Travellers:'Mira, Tara, Noor',Documents:'Check ID','Booking reference':'PRIVATE-123'})
 add('Bucket list','Secret wish')
 add('Memories','Secret memory',{Trip:'Lake'})
 add('Tasks','Secret task',{Trip:'Lake'})
 add('Money','Secret receipt',{Kind:'Expense',Amount:'40',Trip:'Lake'})
 add('Shared','First bill',{Trip:'Lake',Amount:'90','Paid by':'Mira',[membersE3]:parent.Travellers})
 D=migrate11(D).draft
 const r=rows('Travel')[0]
 workspaceE3={user,root:D,r,importing:false,text:'',preview:null}
 const stop={date:'2028-02-29',time:'08:00',title:'Walk',notes:'<Tea>'}
 const raw=js([stop,{...stop,title:'  WALK  '},{date:day,title:'Arrival'}])
 const before=canonical(D),plan=itineraryE3(r,raw)
 assert.equal(plan.filter(x=>x.duplicate).length,1)
 assert.equal(plan[0].task.Title,'Arrival')
 assert.equal(before,canonical(D))
 assert.match(resultE3({preview:plan}),/&lt;Tea&gt;/)
 assert.doesNotMatch(promptE3(r),/PRIVATE|Noor|Secret|Check ID/)
 for(const data of [[],[null],[{...stop,date:'2028-02-30'}],[{...stop,date:'2028-03-02'}],[{...stop,time:'24:00'}],[{...stop,title:' '}],[{...stop,type:'Money'}],Array(101).fill(stop)])assert.throws(()=>itineraryE3(r,js(data)))
 assert.throws(()=>itineraryE3(r,'broken'))
 assert.equal(before,canonical(D))
 const original=save;let writes=0;save=()=>{writes++}
 D.shifts={[stop.date]:{kind:'Office',start:'07:00',end:'09:00'}}
 const overlap=itineraryE3(r,raw)
 assert(overlap.some(s=>s.blocked));assert.match(resultE3({preview:overlap}),/During blocked hours/)
 Object.assign(workspaceE3,{text:raw,preview:overlap,importing:true})
 commitE3();assert.equal(writes,0);assert.equal(rows('Tasks').length,1)
 delete D.shifts
 Object.assign(workspaceE3,{text:raw,preview:plan,importing:true})
 commitE3()
 assert.equal(writes,1);assert.equal(rows('Tasks').length,3)
 assert(rows('Tasks').every(t=>t._refs.Trip===r._uid))
 Object.assign(workspaceE3,{text:raw,preview:itineraryE3(r,raw),importing:true})
 commitE3();assert.equal(writes,1);save=original;workspaceE3.importing=false
 const old=tripNumbers(r).group.net.get('noor')
 const bill=add('Shared','Dinner',{Trip:r.Title,Amount:'100','Paid by':'Mira',[membersE3]:'Mira, Tara'})
 assignNew11(D)
 assert.equal(bill._refs.Trip,r._uid)
 assert.equal(tripNumbers(r).group.net.get('noor'),old)
 assert.equal(tripNumbers(r).group.net.get('tara'),-8000)
 assert.equal([...tripNumbers(r).group.net.values()].reduce((a,b)=>a+b,0),0)
 assert.equal(r.Travellers,'Mira, Tara, Noor')
 const copy=await unpackJournal(js(await packJournal(D)))
 assert.deepEqual(copy,D)
 assert.match(travelPageE3(r),/Secret task/)
 D.hidden=['Tasks','Memories','Bucket list','Money','Shared','Settlements']
 assert.doesNotMatch(travelPageE3(r),/Secret|Import itinerary|Split bill/)
 assert.doesNotMatch(item(r,true),/Secret wish|Secret task|Secret memory|Secret receipt/)
 assert.throws(()=>itineraryE3(r,raw))
 D.hidden=['Travel'];assert.equal(tripE3(),null);assert.doesNotMatch(item(bill,true),/Lake/)
 D.hidden=[];user='somebody-else';assert.equal(tripE3(),null)
 console.log('Passed E3 itinerary preview, leap dates, duplicate import, private links, portable IDs and bill exclusions')
}
{
 D=structuredClone(fresh);day='2028-01-31';page='Custom trackers';user='demo';access='approved';dirty=busy=false
 const spec=structuredClone(readingE4)
 spec.fields.push(fieldLineE4('Remaining: formula: [Total pages] - [Pages read]'),fieldLineE4('Double: formula: ([Remaining] + 1) * 2'))
 const c=trackerSpec(spec),engine=compileE4(c.fields)
 assert.deepEqual(trackerDefinition(c),spec)
 const r={type:c.name,Title:'Hills',Date:day,Notes:'',done:[],_uid:crypto.randomUUID(),'Total pages':'','Pages read':'45',Progress:'',Remaining:'',Double:'',Format:'Paperback','Check in':'Monthly','Related entry':''}
 const calc=()=>engine.values(r)
 assert.equal(calc().get('Progress'),null)
 r['Total pages']='0';assert.equal(calc().get('Progress'),null)
 r['Total pages']='180';assert.equal(calc().get('Progress'),25);assert.equal(calc().get('Double'),272)
 r['Pages read']='0';assert.equal(calc().get('Progress'),0)
 for(const expr of ['1 +','([Pages read]','1 2','[Missing]','[Format]','alert(1)','Math.random()','globalThis.user','1;document','2 ** 4','[Remaining] + [Progress]']){
 const bad=structuredClone(spec);bad.fields[2].expression=expr
 assert.throws(()=>trackerSpec(bad))
 }
 assert.throws(()=>trackerSpec({title:'Circular',fields:['A: formula: [B]','B: formula: [A]'].map(fieldLineE4)}),/Circular/)
 assert.throws(()=>trackerSpec({title:'Bad choices',fields:[fieldLineE4('Pick: choice: One, one')]}))
 const edited=structuredClone(spec);edited.fields[3].options=['Digital','Audio']
 assert.throws(()=>evolveE4(c,trackerSpec(edited),[r]),/saved entry/)
 D.custom.push(c);D.rows.push(r)
 assert(due(r,'2028-02-29'));assert(due(r,'2028-03-31'));assert(!due(r,'2028-03-30'))
 const logged={...r,_uid:crypto.randomUUID(),Date:'2028-02-29','Pages read':'100','Check in':'Once','Related entry':r._uid}
 D.rows.unshift(logged)
 assert(!due(r,logged.Date));assert(due(r,'2028-03-31'))
 assert.match(seriesE4(c.name,D.rows,'Progress','Bars','Hills'),/55.56%/)
 assert.match(customCardE4(logged,0,c),/Related entry · Hills/)
 const portable=portableE4(c)
 assert.equal(portable.relations.length,1)
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 const invalid=structuredClone(D);invalid.rows[0].Format='Unlisted'
 assert.throws(()=>checkJournal(invalid))
 D.hidden=[c.name];assert.equal(linkedE4(r._uid),undefined)
 D=structuredClone(fresh)
 const imported=parseTracker(portable)
 assert.equal(imported.entries[0]['Related entry'],imported.entries[1]._uid)
 assert.notEqual(imported.entries[1]._uid,r._uid)
 assert.equal(imported.c.description,spec.description)
 console.log('Passed E4 formula safety, editable choices, nulls, progress, recurrence, chart history, links, descriptions and tracker export')
}
{
 D=structuredClone(fresh);day='2024-01-01';page='Garden';access='approved';user=null;subB2='';dirty=busy=false
 const details={minutes:15,exercise:'Morning stretch',equipment:'Mat',time:'07:00',limitations:'Seated',alternative:'Short session',reference:'https://example.org/guide'}
 const week=movementPlan({week:[{day:'Monday',mode:'Yoga',...details}]})
 assert.deepEqual(week,movementPlan([{date:day,activity:'Yoga',...details}]))
 assert.deepEqual(week,movementPlan({Monday:{mode:'Yoga',...details}}))
 assert.deepEqual(week,movementPlan({day:'Mon',mode:'Yoga',...details}))
 assert(week[0].Notes.includes('Morning stretch')&&week[0].Notes.includes('Short session')&&refF1(week[0]).includes(details.reference))
 assert.throws(()=>movementPlan({day:'Mon',mode:'Yoga',...details,reference:'javascript:alert(1)'}))
 assert.throws(()=>movementPlan({day:'Mon',mode:'Yoga',...details,time:'25:00'}))
 const birthday=rec('Tasks','Mira','2024-02-29',{Repeat:'Yearly'})
 assert(sourceDue(birthday,'2025-02-28')&&sourceDue(birthday,'2028-02-29')&&!sourceDue(birthday,'2028-02-28'))
 D.rows.push(...week,birthday)
 checkJournal(D)
 console.log('Passed F1 weekday and date imports, exercise notes, reference validation and annual leap dates')
 const plant=()=>rec('Garden','Fern',day,{'Water every (days)':'2',_uid:crypto.randomUUID(),_f1:{sync:true}})
 const fern=plant(),second=plant()
 D.rows.push(fern,second)
 const jobs=r=>rows('Tasks').filter(t=>t._event?.source===r._uid&&!t.done.length)
 refreshJobsF1(fern);refreshJobsF1(fern);refreshJobsF1(second)
 assert.equal(jobs(fern).length,1)
 fern._f1.season={from:11,to:1,water:0,feed:0};refreshJobsF1(fern)
 assert.equal(jobs(fern)[0].Date,'2024-03-01')
 fern._f1.season.water=3;refreshJobsF1(fern)
 assert.equal(jobs(fern)[0].Date,'2024-01-04')
 assert(finishJobF1(fern,'Last watered','2024-01-04'))
 assert(!finishJobF1(fern,'Last watered','2024-01-04'))
 assert.equal(jobs(fern)[0].Date,'2024-01-07')
 assert.equal(jobs(second)[0].Date,'2024-01-03')
 second.Plant='Artificial';refreshJobsF1(second);assert.equal(jobs(second).length,0)
 const care=rec('Personal care','Lotion',day,{Restock:day,_uid:crypto.randomUUID(),_f1:{sync:true}})
 D.rows.push(care);refreshJobsF1(care);refreshJobsF1(care)
 assert.equal(jobs(care).length,1)
 assert(finishJobF1(care,'Restock',day));assert(!finishJobF1(care,'Restock',day))
 assert.deepEqual(care._f1.refills,[day]);assert.equal(jobs(care).length,0)
 user='demo';assert(takeOut11(D.rows.indexOf(fern)));assert.equal(jobs(fern).length,0)
 assert(putBack11());assert.equal(jobs(fern).length,1);user=null
 fern._album=[{src:'data:image/jpeg;base64,AAAA',id:crypto.randomUUID(),alt:'New leaf',cover:true}]
 fern._f1.growth=growthF1(fern)
 assert(validF1(fern));assert(!validF1({...fern,_f1:{growth:[{date:day,id:'missing'}]}}))
 checkJournal(D)
 console.log('Passed F1 same-name plants, winter pause, care rescheduling, deletion, undo, growth dates and replenishment')
 const meal=rec('Kitchen','Dinner',day,{Type:'Dinner',Ingredients:'Rice: 1 kg'})
 const manual=rec('Tasks','Buy Rice (kg)',day,{Project:'Groceries'})
 const dress=makeRow('Wardrobe','Linen',day),home=rec('Home','Studio',day,{Purchases:'Lamp'})
 D.rows.push(meal,manual,dress,home)
 const groceries=()=>rows('Tasks').filter(t=>t._f1?.job==='Buy'&&!t.done.length)
 groceryTasks();groceryTasks();assert.equal(groceries().length,1)
 user='demo';assert(takeOut11(D.rows.indexOf(meal)));assert.equal(groceries().length,0)
 assert(putBack11());assert.equal(groceries().length,1);user=null
 sourceF1(D.rows.indexOf(meal),'Out');assert.equal(groceries().length,0)
 sourceF1(D.rows.indexOf(meal),'Home');groceryTasks();stockUp(0)
 assert.equal(groceries().length,0);assert.equal(manual.done.length,0)
 const di=D.rows.indexOf(dress)
 assert(wearF1(di,'2024-01-05')&&wearF1(di,day)&&!wearF1(di,day))
 assert.equal(dress.Wears,'2');assert.equal(dress['Last worn'],'2024-01-05')
 assert.equal(reviewFacts(day,day).wears,1);assert.equal(reviewFacts(day,day).refills,1);assert.equal(reviewFacts("2024-01-02","2024-01-04").wears,0)
 D.hidden=["Wardrobe","Personal care"];assert.equal(reviewFacts(day,day).wears,0);assert.equal(reviewFacts(day,day).refills,0);D.hidden=[]
 checklistF1(D.rows.indexOf(home),0);assert.equal(home.Purchases,'[x] Lamp')
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 console.log('Passed F1 grocery undo, meal sources, manual-task isolation, purchase checklist, historical wear and backup round trip')
}
{
 D=structuredClone(fresh);day='2024-02-29';page='Reading';access='approved';user=null;subB2=''
 const a='2024-02-27',b='2024-02-28'
 const book=rec('Reading','Moss',a,{'Total pages':'100','Current page':'10'})
 D.rows.push(book)
 for(const [d,n] of [[a,20],[b,65],[day,100]])assert.equal(logProgress(book,d,n),'')
 assert(correctF2(book,1,b,50,'Corrected'))
 assert.deepEqual(endpointsF2(book),[20,50,100])
 assert.deepEqual(historyOf(book).map(s=>s.amount),[10,30,50])
 assert.equal(reviewFacts(b,b).pages,30);assert.equal(reviewFacts(a,day).pages,90)
 assert(correctF2(book,1,b,50,'Corrected'));assert.equal(sessionTotal(book),90)
 const frozen=js(book)
 for(const [date,p] of [[day,100],[b,19],[b,101],[b,22.5],['2024-02-01',44]])assert(!correctF2(book,1,date,p,''))
 assert.equal(js(book),frozen)
 assert(correctF2(book,2,day,90,''))
 assert.equal(book.Finished,'');assert.equal(book.Status,'Reading');assert.equal(reviewFacts(a,day).read,0)
 assert(correctF2(book,0,'',0,'',true))
 assert.deepEqual(endpointsF2(book),[50,90]);assert.equal(book.Started,b)
 assert.equal(logProgress(book,day,100),'');assert.equal(reviewFacts(a,day).read,1)
 assert(correctF2(book,2,'',0,'',true));assert.equal(book['Current page'],'90')
 assert.equal(reviewFacts(a,day).pages,80)
 console.log('Passed F2 reading corrections, unchanged later checkpoints, deletion, reopening, finish counts and dated reviews')
 const topic=rec('Learning','Shading',a,{Hours:'2',Course:'Drawing'})
 const award={kind:'Achievement',date:b,title:'First sketch',note:'Finished',url:'https://example.org/lesson'}
 topic._f2=[award]
 assert(validF2(topic))
 for(const url of ['javascript:alert(1)','https://user:password@example.org','http://example.org'])assert(!validF2({...topic,_f2:[{...award,url}]}))
 D.rows.push(topic)
 assert.equal(logProgress(topic,b,45,'A study'),'');assert.equal(logProgress(topic,a,15),'')
 assert.equal(hoursF2([topic]),3);assert.equal(reviewFacts(b,b).study,45);assert.equal(reviewFacts(day,day).study,0)
 assert.equal(prepareGrow({...topic,Title:'New title'},topic),'')
 assert.equal(award.title,'First sketch')
 D.hidden=['Learning'];assert.equal(reviewFacts(a,b).study,0);D.hidden=[]
 const hobby=rec('Hobbies','Blue',a,{_f2:[{...award,kind:'Practice plan'}]})
 logProgress(hobby,day,12)
 const film=rec('Creator studio','Blue',a,{'Record on':day,'Publish on':'2024-03-01'})
 D.rows.push(hobby,film)
 const entries=datesF2([hobby,film],'2024-02')
 assert.deepEqual(entries.map(x=>x.label),['First sketch','12 min practiced','Record'])
 assert.equal(entries[2].r,film);assert.equal(datesF2([film],'2024-03')[0].label,'Publish')
 assert.equal(film.Stage,'Idea');assert(!validF2({...film,_f2:[award]}))
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 console.log('Passed F2 study time, historical reports, resource checks, project dates, same-name links, stage isolation and backups')
}
{
 D=structuredClone(fresh);page='Companion';user=null;access='approved';subB2=''
 const d='2024-03-31',y='2024-03-30';day=d
 const book=rec('Reading','Sea',y,{'Total pages':'120','Current page':'20'})
 logProgress(book,y,50);logProgress(book,d,90)
 const topic=rec('Learning','Colour theory',y,{Course:'Drawing'})
 const hobby=rec('Hobbies','Sketching',y,{Hobby:'Art'})
 const meal=rec('Kitchen','Rice',y,{Type:'Lunch'})
 D.rows.push(topic,hobby,book,meal)
 const snapshot=js(D)
 const commands=batch10('Studied 15 minutes on Colour theory yesterday and practiced 20 minutes on Sketching and log lunch yesterday and set my mood to Calm and correct last reading of Sea to page 75',d)
 assert.equal(commands.length,5)
 assert.deepEqual(commands.map(a=>a.r?.type||a.error),['Learning','Hobbies','Kitchen','Journal','Reading'])
 assert.equal(js(D),snapshot)
 const selected=proposed10([commands[0],commands[2],commands[4]])
 assert.equal(js(D),snapshot)
 D=selected
 assert.equal(rows('Reading')[0]['Current page'],'75')
 assert.equal(reviewFacts(d,d).pages,25);assert.equal(reviewFacts(y,y).study,15)
 assert.equal(reviewFacts(d,d).practice,0);assert.equal(rows('Journal').length,0)
 assert.equal(valueB2('food',y),'1 / 1')
 assert.equal(reviewFacts(y,y).meals,1);assert.equal(reviewFacts(d,d).meals,0)
 assert(batch10('Log lunch yesterday',d)[0].error)
 day=y;undoMealF3(D.rows.indexOf(rows('Kitchen')[0]));assert.equal(reviewFacts(y,y).meals,0);assert.equal(rows('Kitchen').length,1);day=d
 assert(batch10('Studied 15 minutes on Colour theory yesterday',d)[0].duplicate)
 assert(batch10('Correct last reading of Sea to page 75',d)[0].error)
 assert(batch10('Log breakfast tomorrow',d)[0].error)
 assert(batch10('Set mood to Calm and set mood to Low',d)[1].error)
 const sources=new Set(),matches=[]
 assert.match(ask10('How long did I study yesterday?',d,sources,matches),/15 study minutes/)
 assert.equal(matches[0],rows('Learning')[0]);assert(sources.has('Learning'))
 assert(linksF3(sources,matches).includes('openF2'))
 D.rows.push({...topic,Course:'Design'})
 const ambiguous=batch10('Studied 15 minutes on Colour theory',d)[0]
 assert.equal(ambiguous.options.length,2);assert.throws(()=>proposed10([ambiguous]))
 assert.equal(proposed10([ambiguous.options[1]]).rows.at(-1)._sessions[0].amount,15)
 D.hidden=['Learning']
 assert.throws(()=>ask10('How long did I study yesterday?',d));assert(batch10('Studied 15 minutes on Colour theory',d)[0].error)
 assert(!linksF3(sources,matches).includes('Colour theory'))
 console.log('Passed F3 selected-only changes, ambiguous matches, meal and mood repeats, reading correction, historical study and hidden answer links')
 D=structuredClone(fresh);page='Today';subB2='closeF3';day=d
 D.reviewF3={...defaultsF3(),daily:true,weekly:true,monthly:true}
 const clock={date:d,time:'20:00'}
 assert.equal(promptsF3({...clock,time:'19:59'}),'')
 const reminder=promptsF3(clock)
 assert(reminder.includes('Sunday reset')&&reminder.includes('Month in review')&&reminder.includes('review your day'))
 D.reviewF3.hidden.push('Month:'+d);assert(!promptsF3(clock).includes('Month in review'))
 D.reviewF3.closed=[d];assert(!promptsF3(clock).includes('review your day'))
 D.rows.push(rec('Wellness','Water',d,{'Water glasses':'0'}),rec('Rituals','Routine',y,{Repeat:'Daily'}))
 assert.equal(valueB2('water',d),'0');assert.equal(valueB2('water',y),'–')
 const frozen=js(D);assert(eveningF3().includes('Day reviewed'));assert.equal(js(D),frozen)
 assert(!validF3({...defaultsF3(),closed:[d,d]}));assert(!validF3({...defaultsF3(),time:'26:00'}))
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 day=now();subB2=''
 const taskSource=rec('Learning','Project',day,{Deadline:shift(day,2),_uid:crypto.randomUUID()})
 D.rows.push(taskSource,rec('Kitchen','Dinner',day,{Type:'Dinner',Ingredients:'Rice: 1 kg'}))
 assert(suggestionsF3(day).includes('Plan task'));assert(suggestionsF3(day).includes('Rice'))
 const before=js(D);assert.equal(suggestionsF3(day),suggestionsF3(day));assert.equal(js(D),before)
 hideDueF3(D.rows.indexOf(taskSource),taskSource.Deadline)
 assert(!suggestionsF3(day).includes('Project'));taskSource.Deadline=shift(day,1);assert(suggestionsF3(day).includes('Project'))
 D.rows.push(rec('Tasks','Project',day,{_event:{source:taskSource._uid,zone:'',undated:false}}))
 assert(!suggestionsF3(day).includes('Plan task'));D.hidden=['Kitchen'];assert(!suggestionsF3(day).includes('Rice'))
 checkJournal(D)
 console.log('Passed F3 evening closure, reminder timing, month and week overlap, zero vs missing logs, dismissals, linked tasks and backup restore')
}
{
 D=structuredClone(fresh);user=null;identity=null;access='guest';limited()
 assert(app.innerHTML.includes('Try a fictional day'))
 const original=js(D)
 guideF4();guideF4(1,'walk');guideF4(2,'water');guideF4(2,'Calm');guideF4(3)
 assert(panelF4.innerHTML.includes('Water · 3')&&panelF4.innerHTML.includes('Calm'))
 assert.equal(js(D),original);assert.equal(view(),'');leaveF4()
 access='approved';user='demo';identity={user:{id:user}}
 D.rows.push(makeRow('Journal','Private example',now()))
 const saved=js(D);guideF4();guideF4(3)
 assert(!panelF4.innerHTML.includes('Private example')&&panelF4.innerHTML.includes('Not logged'))
 assert.equal(js(D),saved);leaveF4()
 const account1=rec('Accounts','Active name',now(),{Review:now(),'Change required':'Yes'})
 const account2=rec('Accounts','Old name',now(),{Review:now(),Status:'Inactive'})
 D.rows.push(account1,account2)
 assert(accountsF4('Inactive').includes('Old name')&&!accountsF4('Active').includes('Old name'))
 assert(accountsF4('Due').includes('Active name')&&!accountsF4('Change required').includes('Old name'))
 D.alertsF4={categories:['Accounts','Tasks'],from:'22:00',until:'06:30'}
 assert(quietF4('23:00')&&quietF4('06:29')&&!quietF4('06:30')&&!quietF4('13:00'))
 assert(!validAlertsF4({...D.alertsF4,categories:['Unknown']}))
 assert(!validAlertsF4({...D.alertsF4,from:'24:05'}))
 day=now();const task=makeRow('Tasks','Finish sample',day);D.rows.push(task)
 assert(openAlertsF4(day).includes(task.Title));task.done=[day];assert(!openAlertsF4(day).includes(task.Title))
 D.hidden=['Accounts'];assert(!openAlertsF4(day).includes(account1.Title))
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 console.log('Passed F4 isolated guest and member tours, account filters, category reminders, quiet boundaries, hidden sections and backup')
 const sample={uid:'x',email:'fictional@example.invalid',history:[{state:'pending',ref:'ABCD'}],plan:'monthly',active:true,ends:new Date(Date.now()+86400000).toISOString()}
 assert(matchesF4(sample,'abcd','Pending'));assert(matchesF4(sample,'','Paid'));assert(matchesF4(sample,'','Ending soon'))
 assert(!matchesF4(sample,'','Expired'))
 assert.equal(memberStateF4(sample,true),'Active · ending soon')
 assert.equal(memberStateF4({...sample,ends:'2000-01-01'},true),'Expired')
 assert.equal(memberStateF4({plan:'lifetime'},true),'Active')
 const checkout={upi:'fictional',qr:'data:image/png;base64,AAAA'}
 let homeData={email:sample.email,trial:false,messages:[],orders:[]},role='locked',otherSignouts=0
 client={rpc:async (op,p)=>({data:op==='journal_offer'?checkout:op==='journal_access'?role:op==='club'?homeData:null}),auth:{signOut:async x=>{assert.equal(x.scope,'others');otherSignouts++;return {}}}}
 access='locked';user=null;await membership()
 assert(panelF4.innerHTML.includes('Monthly · ₹199')&&panelF4.innerHTML.includes('Lifetime · ₹3,999')&&!panelF4.innerHTML.includes('Request free trial'))
 assert.equal(view(),'')
 checkout.qr=null;await membership();assert(panelF4.innerHTML.includes('Checkout is closed'))
 leaveF4();showF4('owner','Owner panel','Private content');assert.equal(panelF4.innerHTML,'')
 access='owner';user='demo';role='approved';directory={members:[sample]};mailToken='fake';showF4('owner','Admin','Review')
 await refreshGate();assert.equal(access,'approved');assert(!mailToken&&!directory.members&&!screenF4)
 const confirmBefore=globalThis.confirm;globalThis.confirm=()=>true
 try{await othersF4();assert.equal(otherSignouts,1)}finally{globalThis.confirm=confirmBefore}
 role='revoked';await refreshGate();assert(!user&&!admitted()&&!D.rows.length)
 await openJournal({user:{id:'next-demo'}});assert.equal(identity.user.id,'next-demo');assert(!D.rows.length&&!screenF4)
 console.log('Passed F4 optional trial, closed checkout, direct plans, expiry, owner demotion, other-session sign-out scope and account changes')
}
{
 D=structuredClone(fresh);D.rows=[makeRow('Journal','Personal note',now())]
 user=null;access='locked';identity={user:{id:'sample-free'}};page='Today';subB2=''
 const original=js(D)
 assert(services11.sharing&&services11.albums)
 services11.sharing=false
 await openG1()
 assert(panelF4.innerHTML.includes('Fictional collaboration preview'))
 samplePlacesG2();assert(panelF4.innerHTML.includes('5 of 5 places used'))
 samplePlacesG2();assert(panelF4.innerHTML.includes('4 of 5 places used'))
 const oldAccess=access
 access='approved'
 for(const [kind,[type]] of Object.entries(kindsG3)){
 const row={type,Title:'Garden <script>',Date:'2027-04-11',Amount:'15','Conversion rate':'2',Notes:'secret',_photo:'secret',_album:['secret'],Account:'secret',Trip:'secret'}
 const copy=copyG3(kind,row)
 assert.deepEqual(Object.keys(copy).sort(),(kind==='expense'?['amount','currency','date','kind','title']:['date','kind','title']))
 assert(!js(copy).includes('secret')&&!scopeG3(copy).includes('<script>'))
 if(kind==='expense')assert.equal(copy.amount,'30')
 assert.equal(copyG3(kind,{...row,type:'Journal'}),null)
 sampleItemG3(kind,'viewer')
 assert(!panelF4.innerHTML.includes('commentG1(')&&!panelF4.innerHTML.includes('writeG1('))
 const post={board:'example',task:'one',version:1,status:'Done'}
 await writeG1('progress',post);assert.equal(boardG1.tasks[0].title,'Open')
 sampleItemG3(kind,'commenter');await writeG1('comment',{...post,body:'<script>'})
 assert(panelF4.innerHTML.includes('&lt;script&gt;'))
 await writeG1('progress',post);assert.equal(boardG1.tasks[0].title,'Open')
 sampleItemG3(kind,'editor');await writeG1('progress',post)
 assert.equal(boardG1.tasks[0].title,'Done')
 assert.equal(boardG1.history[0].action,'Done')
 assert.equal(js(D),original)
 }
 access=oldAccess
 assert.equal(copyG3('event',{type:'Tasks',Title:'Private'}),null)
 previewShared11()
 console.log('Passed G3 field allowlists, converted amount, seven role previews, escaping and private state isolation')
 await writeG1('complete',{board:'example',task:'0'})
 assert(boardG1.tasks[0].done)
 previewShared11('viewer');assert(!boardG1.tasks[0].done)
 hideG1();assert(!boardG1&&!screenF4);assert.equal(js(D),original)
 services11.sharing=true
 const sample={id:'board',title:'Picnic <test>',role:'editor',name:'Guest',version:1,people:[],history:[],
 tasks:[{id:'task',title:'Pack plates',author:'Guest',version:1,comments:[{body:'<b>Test</b>',author:'Guest'}]}]}
 const home={email:'sample@example.invalid',host:false,lists:[],pending:[{id:'invite',owner:'host@example.invalid',role:'editor',name:'Guest',title:'Sample',board:'board'}]}
 const hostView=homeG1({...home,host:true,capacity:{used:6,total:10},lists:[{role:'host',title:'One',owner:home.email,id:'one'}]})
 assert(hostView.includes('6 of 10 places used')&&hostView.includes('Create shared list'))
 assert(!homeG1(home).includes('places used'))
 console.log('Passed G2 sample reservations, host capacity visibility and additional list creation control')
 let revoked=false
 client={rpc:async (name,{op,expected_user,p})=>{
 assert.equal(name,'shared_tasks_g1');assert.equal(expected_user,'sample-free')
 if(revoked)return {error:{message:'Access unavailable'}}
 return {data:structuredClone(op==='home'?home:op==='watch'?{version:sample.version,role:sample.role}:sample)}
 }}
 await openG1()
 assert(panelF4.innerHTML.includes('Accept invitation')&&!panelF4.innerHTML.includes('Create shared list'))
 assert(!panelF4.innerHTML.includes('Personal note')&&!admitted())
 await writeG1('accept',{board:'board',grant:'invite'})
 assert(panelF4.innerHTML.includes('Add task')&&!panelF4.innerHTML.includes('Invite someone'))
 assert(panelF4.innerHTML.includes('&lt;b&gt;Test&lt;/b&gt;')&&!panelF4.innerHTML.includes('<test>'))
 sample.version++;sample.role='commenter';await verifyG1()
 assert(panelF4.innerHTML.includes('Comment')&&!panelF4.innerHTML.includes('Add task'))
 sample.version++;sample.role='viewer';await verifyG1()
 assert(!panelF4.innerHTML.includes('commentG1(')&&!panelF4.innerHTML.includes('taskG1('))
 revoked=true;await verifyG1()
 assert(!boardG1&&!panelF4.innerHTML.includes('Pack plates'))
 assert.equal(js(D),original);assert(!user&&!admitted())
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 let release
 client.rpc=()=>new Promise(resolve=>release=resolve)
 const pending=openG1('board')
 leaveF4();identity={user:{id:'different'}};release({data:sample});await pending
 assert(!screenF4&&!boardG1&&!panelF4.innerHTML)
 services11.sharing=true
 console.log('Passed G1 free invitation, role changes, revocation, stale responses, escaped text and private backup isolation')
}
{
 const original={D,user,access,identity,day,page,subB2}
 user='planning-fixture';identity={user:{id:user}};access='approved'
 D={...structuredClone(fresh),linkVersion:1};day='2028-02-29'
 const plan={'2027-12':{focus:'Finish course',water:'7',study:'80',grocery:'700',food:'No peanuts',dates:'Holiday'},'2028':{income:'240000',water:'9',focus:'Explore',accent:'#895655'}}
 assert(validPlans12(plan))
 for(const bad of [{'2028-13':{}},{'2028-01':{water:'0'}},{'2028-01':{sleep:'25'}},{'2028-01':{pause:['x']}},{'2028':{limit:'-1'}},{'2028':{accent:'red'}},{'2028':{unknown:1}}])assert.throws(()=>checkJournal({...D,periods12:bad}))
 D.periods12=structuredClone(plan)
 assert.deepEqual(plan12('2028-01'),{water:'9',study:'80',grocery:'700',food:'No peanuts'})
 assert.equal(step12('2027-12',1),'2028-01')
 assert.equal(step12('2028-01',-1),'2027-12')
 assert.equal(monthDays12('2028-02').length,29)
 assert.equal(monthDays12('2027-02').length,28)
 const ritual=makeRow('Rituals','Piano','2027-11-03');ritual.done=['2028-01-01']
 const trip=makeRow('Travel','Hill country','2027-12-31');trip.End='2028-01-04'
 const course=makeRow('Learning','Music','2027-11-03')
 const room=makeRow('Home','Desk','2027-12-01')
 D.rows=[ritual,trip,course,room];assignNew11(D)
 const untouched=js(D.rows)
 D.periods12['2028-01']={pause:[ritual._uid],water:'10',accent:'#abbedd'}
 assert(sourceDue(ritual,'2028-01-01'));assert(!sourceDue(ritual,'2028-01-02'));assert(sourceDue(ritual,'2028-02-01'))
 assert(sourceDue(trip,'2028-01-03'))
 assert.equal(look12('2028-01-05').months[0],'#abbedd')
 assert.equal(look12('2028-02-05').months[1],'#895655')
 assert.equal(waterGoal12(day),10);D.periods12['2028-02']={}
 assert.equal(waterGoal12(day),prefsB2().goal);assert.equal(waterGoal12('2028-01-15'),10)
 assert.equal(js(D.rows),untouched)
 const dish=(title,d,t='Lunch')=>Object.assign(makeRow('Kitchen',title,d),{Type:t,Ingredients:'Rice: 2 kg'})
 const rice=dish('Rice','2028-01-29');rice.done=[rice.Date];rice.Cost='300'
 D.rows.push(rice,dish('Bread','2028-01-30'),dish('Pasta','2028-01-02'),dish('Noodles','2028-02-02'))
 const copies=menuDraft12('2028-02',false,day)
 assert.equal(copies.length,1);assert.equal(copies[0].Date,day);assert.equal(copies[0].Cost,'');assert.deepEqual(copies[0].done,[])
 D.rows.push(...copies);assert.equal(menuDraft12('2028-02',false,day).length,0)
 assert(!shiftDish12(rice,day,'Snack'));assert(shiftDish12(copies[0],'2028-02-28','Breakfast'))
 assert.equal(menuDraft12('2028-03',true,'2028-03-06')[0].Date,'2028-03-06')
 const j=makeRow('Journal','<Morning>','2028-02-04','<b>Hello</b>')
 D.rows.push(j,makeRow('Journal','Earlier','2028-02-01'),makeRow('Journal','March','2028-03-01'))
 assert.equal(diaryPages12('2028-02')[0].Title,'Earlier')
 assert.deepEqual(diaryPages12('2028-02','HELLO'),[j])
 assert(leaf12(j,0).includes('&lt;Morning&gt;'));assert(!leaf12(j,0).includes('<b>Hello'))
 assignNew11(D);assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 const plan13=arrange13('Meals first, then health and tasks. Hide money.',cards)
 assert.deepEqual(plan13.order.slice(0,3),['Kitchen','Wellness','Tasks'])
 assert.deepEqual(plan13.hidden,['Money'])
 assert.deepEqual(arrange13('Show spending and routines',cards).shown,['Money','Rituals'])
 assert(!arrange13('hello',cards).matched)
 for(const q of ['Do not hide money','Don’t remove meals','Never hide tasks','Hide nothing except health']){
 const draft=arrange13(q,cards)
 assert(!draft.matched&&draft.problem)
 assert.deepEqual(draft.hidden,[])
 assert.deepEqual(draft.order,cards)
 }
 const two=arrange13('Hide money. Meals first, then health.',cards)
 assert.deepEqual(two.hidden,['Money'])
 assert.deepEqual(two.order.slice(0,2),['Kitchen','Wellness'])
 assert.deepEqual(arrange13('Hide money and tasks; show diary',cards).hidden,['Money','Tasks'])
 assert.match(queue14(0,1),/0 memberships · 1 pack</)
 assert.match(queue14(1,null),/Pack queue unavailable/)
 assert.match(queue14(2,2),/2 memberships · 2 packs/)
 console.log('Passed Phase 14 command boundaries, negation and review counts')
 const pack13={ticket:crypto.randomUUID(),status:'pending',ref:'abc123',email:'<guest>',submitted:'2027-01-01'}
 assert(packPanel13([pack13],true).includes('decide13('))
 assert(!packPanel13([pack13],false).includes('decide13('))
 assert(!packPanel13([pack13],true).includes('<guest>'))
 assert(packPanel13([pack13],false).includes('Awaiting admin review'))
 const book=newBook12(),sheet=blankLeaf12()
 sheet.notes='<script>test';book.title='Letters';book.pages.push(sheet)
 sheet.items.push({text:'',ref:j._uid,pic:'original',x:50,y:50,size:32,tilt:0,trim:'Stamp'})
 sheet.ink.push({c:'#345abc',points:[[0,0],[1000,1000]]})
 D.studio12={books:[book],editions:{'2028':{title:'Year',notes:'',skip:[j._uid]}}}
 assert.deepEqual(await unpackJournal(js(await packJournal(D))),D)
 const refs=new Map([[j._uid,j]])
 j._photo=photoSample
 assert(paperStudio12(book,sheet,refs).includes(photoSample))
 assert(!paperStudio12(book,sheet,new Map()).includes(photoSample))
 assert(!paperStudio12(book,sheet,refs).includes('<script>test'))
 assert(!js(D.studio12).includes(photoSample))
 D.hidden.push('Journal');assert(!storyRows12('2028').includes(j));D.hidden.pop()
 for(const bad of [{private:1},{colour:'red'},{pages:[{...sheet,ink:[{c:'#000000',points:[[0,1001]]}]}]},{pages:[{...sheet,items:[{...sheet.items[0],x:200}]}]}])assert.throws(()=>checkJournal({...D,studio12:{books:[{...book,...bad}],editions:{}}}))
 assert(!resetDraftA3(true).studio12)
 console.log('Passed 12F–J linked photos, hidden sources, drawing bounds, backup and reset')
 assert(!resetDraftA3(true).periods12)
 ;({D,user,access,identity,day,page,subB2}=original)
 console.log('Passed 12A–E boundaries, linked project continuity, goals, pauses, repeat menus, diary safety and restore')
}
})()
`)(document,{},()=>{},assert,undefined,()=>{}).catch(e=>{console.error(e);process.exitCode=1})
