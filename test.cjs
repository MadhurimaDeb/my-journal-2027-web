// Run with node test.cjs. No real users, credentials or network requests.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const elements=new Map()
const document={getElementById(id){if(!elements.has(id))elements.set(id,{close(){},showModal(){}});return elements.get(id)},body:{style:{setProperty(){}}}}
new Function('document','window','setInterval','assert','location',script+`
return (async()=>{
for(let t of all()){page=t;view();if(schema(t))edit(t)}
assert(!dashboard().includes('undefined'))
account()
assert(box.innerHTML.includes('Forgot password?'))
assert(box.innerHTML.includes('class=on hidden'))
google=true;account();assert(!box.innerHTML.includes('class=on hidden'))
const f={email:{value:'test@example.invalid',reportValidity:()=>true},reportValidity:()=>true,password:{value:'placeholder'}}
let calls=[]
client={auth:{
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
await login(f,'signin');assert.equal(rev,4)
dirty=true;await sync();assert(dirty);assert.equal(rev,4)
assert.deepEqual(calls,[home,'google',['owner','test'],['owner','test'],['revision',4]])
assert.match(status,/Save failed/)
console.log('Passed view, provider visibility, reset, OAuth routing, signup, account load and stale-save checks')
})()
`)(document,{},()=>{},assert,undefined).catch(e=>{console.error(e);process.exitCode=1})
