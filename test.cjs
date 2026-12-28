// Run with node test.cjs. No real users, credentials or network requests.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const elements=new Map()
const document={getElementById(id){if(!elements.has(id))elements.set(id,{close(){},showModal(){}});return elements.get(id)},body:{style:{setProperty(){}}}}
new Function('document','window','setInterval','assert','location',script+`
return (async()=>{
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
maybeSingle:async()=>({data:stored})})
D.rows=[{Title:'Offline edit',Date:day,type:'Journal',done:[]}]
dirty=true;await sync();assert(dirty);assert.equal(rev,4);assert.equal(D.rows.length,1)
net='up';await sync();assert(!dirty);assert.equal(rev,5)
net='lost';dirty=true;await sync();assert(!dirty);assert.equal(rev,6)
assert.equal(canonical({a:1,b:2}),canonical({b:2,a:1}))
gate='revoked';await refreshGate();assert(!user);assert(!D.rows.length);assert(!view());assert(app.innerHTML.includes('revoked'))
console.log('Passed guest, pending, approval, owner navigation and revocation checks')
console.log('Passed disconnect, retry and lost acknowledgment tests')
console.log('Passed view, provider visibility, reset, OAuth routing, signup, account load and stale-save checks')
})()
`)(document,{},()=>{},assert,undefined).catch(e=>{console.error(e);process.exitCode=1})
