// Node 22+. Run beside index.html. Only the fictional test page is served on loopback.
// With --safari, open the printed URL in simulator Safari. Stop with Ctrl+C.
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {createServer} from 'node:http'
import assert from 'node:assert/strict'
const page=readFileSync(new URL('index.html',import.meta.url),'utf8').split("if(typeof location!=='undefined'){\n start()")
assert.equal(page.length,2)
assert(!page[0].includes('</script>'))
async function journey(){
 const send=window.fetch.bind(window)
 const results={width:innerWidth,height:innerHeight,engine:navigator.userAgent.includes('Chrome')?'Chrome':'Safari',checks:[],ms:{}}
 const check=(ok,name)=>{if(!ok)throw Error(name);results.checks.push(name)}
 const layout=name=>check(document.documentElement.scrollWidth<=innerWidth+1&&(!box.open||box.scrollWidth<=box.clientWidth+1),name+' width')
 const click=name=>{
 const b=[...(box.open?box:app).querySelectorAll('button')].find(b=>b.textContent.trim()===name)
 if(!b)throw Error('Missing '+name)
 b.click()
 }
 const settle=async()=>{for(let n=0;n<30;n++)await Promise.resolve()}
 const measure=(k,fn)=>{const t=performance.now();fn();results.ms[k]=Math.round(performance.now()-t)}
 try{
 window.fetch=()=>{throw Error('Unexpected network')}
 window.alert=x=>{throw Error(x)}
 let saved,writes=0
 client={from(){return {update(r){saved=r;writes++;return this},eq(){return this},select(){return this},single(){return {data:{revision:saved.revision}}}}}}
 user='h1-fiction';identity={user:{id:user}};access='approved';rev=7;status='Saved';D=structuredClone(fresh);D.name='Mira';day=now()
 for(let i=1;i<=365;i++)D.rows.push(makeRow('Journal','Sketch '+i,shift(day,-i)))
 D.rows.push(Object.assign(makeRow('Tasks','Collect prints',day),{Time:'16:00'}))
 D=migrate11(D).draft
 startB1()
 measure('today',()=>go('Today'));layout('Today')
 if(location.search==='?keyboard'){window.readyH1=true;return}
 const who=identity,old15=client.rpc
 identity=null;access='guest';user=null;render()
 layout('welcome')
 check(!!$('auth15')&&!!$('plans15'),'login and plans inline')
 click('Create account');check($('auth15').elements.password.autocomplete==='new-password','signup password')
 click('Already registered? Sign in')
 check($('auth15').dataset.mode==='signin','return to sign in')
 click('Show password');check($('auth15').elements.password.type==='text','password reveal');click('Hide password')
 click('Try a fictional day');check(screenF4==='guide','open public tour');leaveF4()
 click('Choose monthly');check(planned15()==='monthly'&&planned15()==='','one-shot plan selection')
 identity=who;access='approved';user=who.user.id;go('Today')
 const preGuide=structuredClone(D)
 for(const t of Object.keys(steps15)){
 welcome14();guided15(t)
 const form=$('first15')
 form.elements.Title.value='Guided '+t
 const key15=steps15[t][3]
 form.elements.namedItem(key15).value=t==='Tasks'?'12:00':['Wellness','Money'].includes(t)?'3':'Sample'
 form.requestSubmit()
 const full=$('details')
 check(full?.elements.Title.value==='Guided '+t&&full.elements.namedItem(key15).value===form.elements.namedItem(key15).value,'guided '+t)
 layout('review '+t)
 check(!D.rows.some(r=>r.Title==='Guided '+t),'review private '+t)
 full.requestSubmit();await settle()
 check(!box.open&&saved?.journal.rows.some(r=>r.Title==='Guided '+t&&r.type===t&&r[key15]===form.elements.namedItem(key15).value),'saved guided '+t)
 checkJournal(saved.journal)
 }
 check(writes===6,'guide saves once per entry')
 D=preGuide;go('Today')
 let event15='week',sent15=[]
 client.rpc=async(name,{op,p})=>{
 if(name!=='journal_feedback15')throw Error('Unexpected request')
 if(op==='check')return {data:{kind:event15,key:event15}}
 if(op==='analytics')return {data:{groups:[{moment:'week',n:1,stars:4,reason:'ease'}],comments:[{moment:'week',stars:4,day:'2027-01-01',reason:'ease',note:'<img src=x>'}]}}
 sent15.push([op,p]);return {data:{saved:true}}
 }
 await check15()
 check(app.querySelector('.pulse15'),'week prompt')
 respond15();layout('feedback')
 const survey=$('opinion15')
 survey.elements.stars.value='4';survey.elements.reason.value='ease';survey.requestSubmit();await settle()
 check(!pulse15&&sent15.length===1&&sent15[0][0]==='send','sent feedback')
 box.close()
 event15='expired';await check15();await skip15(app.querySelector('.pulse15 button:last-child'))
 check(!pulse15&&sent15[1][0]==='skip','skip feedback')
 access='owner';await analytics15()
 check($('report15').innerText.includes('4.0 / 5')&&!$('report15').querySelector('img'),'owner analytics and escaped comment')
 layout('analytics')
 leaveF4();access='approved';client.rpc=old15;go('Today')

 const loc14=q=>document.querySelector(q).getBoundingClientRect()
 if(innerWidth===390){
 const dock=loc14('.dockB1').top
 for(const q of ['.focus14 button','#daily-water .primary','#daily-mood button[aria-pressed]'])check(loc14(q).bottom<dock,'above dock '+q)
 }
 menu()
 find14('travel')
 check([...$('pages14').querySelectorAll('button')].filter(b=>!b.hidden).map(b=>b.innerText).join()==='Travel','search pages')
 box.close()
 welcome14();click('Start with Today')
 go('Travel');click('Weekend getaway')
 check($('details').elements.Title.value==='Weekend getaway'&&!rows('Travel').length,'starter is draft only')
 box.close();go('Today')
 edit('Travel');layout('short trip')
 const more=$('details').querySelector('.extras14')
 check(!more.open&&more.contains($('details').elements.Packing)&&!more.contains($('details').elements.Title),'trip essentials')
 more.open=true;$('details').elements.Packing.value='Hat'
 check(new FormData($('details')).get('Packing')==='Hat','packing preserved')
 box.close()
 click('Work hours & holidays');check(!!document.querySelector('.deskB3'),'work page');layout('work')
 go('Tasks');edit('Tasks')
 const fields=$('details').elements
 fields.namedItem('undated').click()
 check(fields.namedItem('Event time zone').disabled,'undated')
 fields.namedItem('undated').click()
 check(!fields.namedItem('Event time zone').disabled,'dated');layout('task form');box.close()
 go('Today');const mark=app.querySelector('[aria-label="Mark complete · Collect prints"]')
 mark.click();await settle()
 check(saved.journal.rows.some(x=>x.Title==='Collect prints'&&x.done.includes(day)),'task saved')
 // Work through every tracker in place. Restore the fixture before the rest of H1.
 const baseline=structuredClone(D)
 D.rows.push(makeRow('Personal care','Evening routine',day),Object.assign(makeRow('Wellness','Example reminder',day),{Record:'Medication',Time:'09:00'}))
 D.dailyB2={...defaultB2(),counters:[{name:'Sketches',goal:2,days:{}}]}
 assignNew11(D);render()
 const card=k=>$('daily-'+k)
 const quick=async(k,label)=>{
 const b=[...card(k).querySelectorAll('button')].find(x=>x.textContent.trim()===label)
 if(!b)throw Error('Missing '+k+' '+label)
 b.focus({preventScroll:true});b.click();await settle()
 check(page==='Today'&&!subB2&&!box.open&&!dirty&&card(k),k+' inline '+label)
 }
 for(const k of ['water','mood']){
 app.querySelector('.tileB1[onclick*="'+k+'"]').click()
 check(page==='Today'&&document.activeElement===card(k),'jump '+k)
 }
 for(const [k,label] of Object.entries({water:'+1 glass',mood:'Calm',food:'Lunch',sleep:'Start sleep',move:'Walk 15 min',care:'Mark done',meds:'Mark done',counts:'+1'})){
 const prior=structuredClone(D)
 if(k==='food')card(k).querySelector('details').open=true
 await quick(k,label)
 check(saved.journal.tapUndoB2?.k===k&&canUndoB2()&&!app.querySelector('.undoB2'),'saved '+k)
 check(card(k).scrollWidth<=card(k).clientWidth+1,'fit '+k)
 checkJournal(saved.journal)
 await quick(k,'Undo')
 check(canonical(D.rows)===canonical(prior.rows)&&canonical(prefsB2())===canonical(prior.dailyB2),'undo '+k)
 }
 card('water').querySelector('.logHistory').click()
 check(subB2==='water'&&!!app.querySelector('.weekB2'),'water history')
 D=baseline;go('Today')
 await quick('water','+1 glass');check(waterB2(day)===1,'water saved')

 go('Companion')
 window.SpeechRecognition=class{start(){this.onerror({error:'not-allowed'})}abort(){}}
 click('Speak');check($('mic10').textContent.includes('denied')&&!listening10,'denial')
 const before=writes
 $('words10').value='Log two glasses of water';click('Ask or preview')
 check(before===writes,'preview only');layout('typed review')
 click('Save selected updates');await settle();check(waterB2(day)===3,'typed save')
 measure('journal',()=>go('Journal'));layout('journal')
 edit('Journal');$('details').elements.namedItem('Title').value='Evening sketch'
 $('details').requestSubmit();await settle()
 check(!box.open&&saved.journal.rows.some(x=>x.Title==='Evening sketch'),'journal save')
 go('Today');measure('evening',()=>click('Evening review'));layout('evening')
 click('Finish review');await settle();check(prefsF3().closed.includes(day),'review saved')
 checkJournal(saved.journal);check(!dirty&&!busy&&writes>=5,'settled')
 D=structuredClone(saved.journal);go('Today')
 check(waterB2(day)===3&&prefsF3().closed.includes(day),'snapshot readback')
 check(!matchMedia('(prefers-reduced-motion: reduce)').matches||!document.getAnimations().some(a=>a.playState==='running'),'motion')
 settings(3)
 const setting=k=>$('studio').elements.namedItem(k)
 const change=(k,value)=>{setting(k).value=value;setting(k).dispatchEvent(new Event('input',{bubbles:true}))}
 const pane16=n=>{
 document.querySelector('[data-tab16="'+n+'"]').click()
 check(!document.querySelector('[data-pane16="'+n+'"]').hidden,'show '+n)
 }
 pane16('Scenes')
 document.querySelector('[data-value=Meadow]').click()
 change('light16','Day')
 check(setting('style_scene').value==='Meadow'&&$('look').querySelector('.Glint')&&$('sampleD3').width>0,'meadow illustration')
 change('light16','Night')
 check($('look').querySelector('.moonB1'),'night preview')
 pane16('Type')
 document.querySelector('[data-value=Book]').click()
 change('mode','Creative');change('size','Large');change('motion','Reduce')
 check($('look').dataset.creative==='true'&&$('look').style.fontSize==='18px'&&$('look').style.fontFamily.includes('Georgia'),'paper preview')
 check(!$('look').getAnimations({subtree:true}).some(a=>a.playState==='running'),'draft motion')
 pane16('Calendar')
 const periods16=D.periods12
 D.periods12={...periods16,[day.slice(0,7)]:{accent:'#235678'}}
 change('color'+dt(day).getMonth(),'#774411')
 check($('note16').innerText.includes('month setup')&&$('look').style.getPropertyValue('--a').trim()==='#235678','planned accent')
 D.periods12=periods16
 change('color'+dt(day).getMonth(),'')
 pane16('Colours')
 check($('linenGrid').children.length===6,'six palettes')
 $('linenGrid').firstElementChild.click()
 change('size','Large');change('style_tone','Dark')
 $('newMix').click();change('mixName','Moon & tea')
 change('pick0','#ab4488');change('hex1','#f3eee5');change('hex2','#eababc')
 check(setting('hex0').value==='#ab4488'&&setting('pick1').value==='#f3eee5','colour inputs')
 layout('studio')
 check($('studio').scrollWidth<=$('studio').clientWidth+1,'form fit')
 $('keepMix').click()
 const id=setting('theme').value,m=(dt(day).getMonth()+1)%12
 check(id.startsWith('mix'),'create palette')
 change('m'+m,'linen3')
 $('studio').requestSubmit();await settle()
 check(!box.open&&saved.journal.theme===id,'save palette')
 D=await unpackJournal(JSON.stringify(await packJournal(saved.journal)))
 startB1();go('Today');layout('large dark')
 check(lookD3().scene==='Meadow'&&lookD3().font==='Book'&&D.profile.mode==='Creative','restored appearance')
 check(document.body.dataset.paint==='yes'&&document.body.dataset.tone==='Dark','restored dark')
 check(paletteD3(id,D.profile,m,{...lookD3(),tone:'Light'}).colors[2]==='#f5f3f9','month precedence')
 settings(3);$('editMix').click();change('mixName','Monsoon');$('keepMix').click()
 check($('mixesGrid').innerText.includes('Monsoon'),'edit')
 change('m'+m,id)
 const oldConfirm=window.confirm
 window.confirm=()=>true
 try{$('deleteMix').click()}finally{window.confirm=oldConfirm}
 check(setting('m'+m).value==='Default'&&setting('theme').value==='Seasonal','remove references')
 check(D.theme===id,'draft isolation')
 $('studio').requestSubmit();await settle()
 check(!box.open&&!saved.journal.profile.lookD3.palettes,'delete palette')
 checkJournal(saved.journal)
 click('Arrange Today');layout('dashboard editor')
 $('wish13').value='Meals first then health and habits. Hide money.'
 click('Preview layout');check($('preview13').innerText.includes('Kitchen'),'layout preview')
 click('Use this layout');check(!D.hidden.includes('Money'),'settings draft')
 $('studio').requestSubmit();await settle()
 check(D.profile.order[0]==='Kitchen'&&D.hidden.includes('Money'),'layout saved')
 settings(4);$('wish13').value='Show money and tasks';click('Preview layout');click('Use this layout')
 $('studio').requestSubmit();await settle()
 trackerBuilder()
 $('builder').elements.spec.value='Hours: number\nRate: number\nTotal: formula: [Hours] * [Rate]'
 click('Test formulas');layout('formula preview')
 check($('result13').innerText.includes('Total = 2'),'formula result')
 box.close()
 const oldClient=client,oldRPC=client.rpc,orders=[],media=new Map()
 let interrupted14=false
 const pixel=document.createElement('canvas');pixel.width=pixel.height=20
 const jpg=pixel.toDataURL('image/jpeg')
 client.rpc=async(name,p)=>{
 if(name==='journal_offer')return {data:{upi:'sample@invalid',qr:jpg}}
 if(name==='journal_media_e1'){
 if(p.op==='put'){media.set(p.media_id,p.payload);if(!interrupted14){interrupted14=true;throw Error('Lost upload reply')}return {data:'ok'}}
 if(p.op==='read')return {data:media.get(p.media_id)}
 }
 if(name!=='shared_tasks_g1')throw Error('unexpected RPC')
 if(p.op==='home')return {data:{lists:[],pending:[],host:true,email:'test@example.invalid',capacity:{used:1,total:5}}}
 if(p.op==='packs')return {data:{orders}}
 if(p.op==='buy_pack'){
 orders.push({ticket:crypto.randomUUID(),status:'pending',submitted:new Date().toISOString(),email:'test@example.invalid',ref:p.p.ref})
 return {data:{status:'pending'}}
 }
 if(p.op==='decide_pack'){orders[0].status=p.p.decision;return {data:{status:p.p.decision}}}
 throw Error('unexpected action')
 }
 await openG1();await packs13();layout('buy pack')
 $('pack13').closest('details').open=true
 $('pack13').elements.ref.value='demo1234';$('pack13').requestSubmit();await settle()
 await packs13();check(!document.getElementById('pack13')&&orders.length===1,'pack pending')
 box.close();access='owner';await packs13();layout('pack review')
 window.confirm=()=>true
 try{click('Verified · Approve');await settle()}finally{window.confirm=oldConfirm}
 check(orders[0].status==='approved','owner pack approval')
 box.close();leaveF4();access='approved'
 edit('Memories');$('details').elements.namedItem('Title').value='Test album'
 const file=await new Promise(resolve=>pixel.toBlob(resolve,'image/png'))
 const transfer=new DataTransfer()
 for(const name of ['one.png','two.png'])transfer.items.add(new File([file],name,{type:'image/png'}))
 $('entryPhoto').files=transfer.files
 await $('entryPhoto').onchange()
 for(let n=0;n<150&&$('entryPhoto').disabled;n++)await new Promise(r=>setTimeout(r,20))
 check($('photoView').querySelectorAll('section').length===2,'multi photo')
 layout('album')
 click('Set cover');$('details').requestSubmit();await settle()
 check(interrupted14&&dirty&&media.size===1,'photo loss stays unsaved')
 await sync();await settle()
 check(media.size===2&&photosE1(saved.journal).every(p=>!p.src),'private upload')
 D=await hydrateE1(structuredClone(saved.journal),user)
 check(photosE1(D)[1].cover&&photosE1(D).every(p=>jpegE1(p.src)),'album reload')
 D.rows=D.rows.filter(r=>r.Title!=='Test album');save();await settle()
 client.rpc=oldRPC
 let scheduled=false,cancelled15=false
 client.rpc=async(name,p)=>{
 if(name==='journal_offer')return {data:{}}
 if(name==='club'&&p.op==='home')return {data:{email:'member@example.invalid',member:{plan:'monthly',cancelled:cancelled15}}}
 if(name==='club'&&p.op==='cancel'){cancelled15=true;return {data:{}}}
 if(name==='journal_access')return {data:'approved'}
 if(name==='journal_feedback15'){
 const k=scheduled?'delete':cancelled15?'cancel':null
 return {data:k?{kind:k,key:k}:{}}
 }
 if(name!=='my_data')throw Error('Unexpected request')
 if(p.action==='erase'&&p.choice==='DELETE')scheduled=true
 if(p.action==='cancel')scheduled=false
 return {data:{protected:false,erase_after:scheduled?'2027-01-08T00:00:00Z':null}}
 }
 securityF4();click('Delete my account');await settle();layout('privacy deletion')
 click('Keep my account');check(!scheduled,'kept account')
 await membership()
 window.confirm=()=>true
 try{await cancelMember();await settle()}finally{window.confirm=oldConfirm}
 check(cancelled15&&panelF4.querySelector('.pulse15')?.innerText.includes('cancel'),'optional cancellation survey')
 const removal=panelF4.querySelector('[data-account-controls]')
 const trigger=()=>[...removal.querySelectorAll('button')].at(-1).click()
 trigger();await settle();layout('delete review')
 $('dataWord').value='DELETE';$('dataWord').dispatchEvent(new Event('input'))
 click('Schedule deletion');await settle()
 check(box.querySelector('.pulse15')?.innerText.includes('deletion'),'optional deletion survey')
 check(scheduled&&box.innerText.includes('Cancel deletion'),'scheduled')
 box.close();trigger();await settle()
 click('Cancel deletion');await settle()
 check(!scheduled&&box.innerText.includes('Deletion cancelled'),'cancelled')
 box.close();leaveF4();pulse15=null;cancelled15=false
 const familyBefore=structuredClone(D)
 D.profile=profileDefaults();D.profile.months[dt(day).getMonth()]='Rose'
 D.hidden=['Kitchen','Calendar','Home'];go('Today')
 const style18=()=>[getComputedStyle($('head')).backgroundImage,getComputedStyle(document.querySelector('.dailyB2')).backgroundImage,getComputedStyle(document.querySelector('.logCard')).backgroundImage]
 const beforeStyle=style18()
 settings(1)
 const pick18=(k,v)=>{setting(k).value=v;setting(k).dispatchEvent(new Event('change',{bubbles:true}))}
 const choice18=k=>document.querySelector('[data-pick18="'+k+'"]')
 pick18('household','Shared');check(!!choice18('rent'),'shared rent')
 pick18('household','Couple');check(!!choice18('date')&&!choice18('rent'),'couple date')
 pick18('household','Individual');check(!!choice18('care')&&setting('h18_people').parentElement.hidden,'solo options')
 pick18('household','Family');pick18('life','Working');pick18('h18_people','4');pick18('h18_money','Mixed')
 document.querySelector('.family18 .pair + .chips17 button').click()
 check(!!choice18('kids')&&!!choice18('work')&&!!choice18('split'),'combined suggestions')
 for(const n of ['kids','work','reset','dates','meals'])choice18(n).click()
 check(!visible('Home')&&!D.profile.house18,'household draft');if(box.scrollWidth>box.clientWidth+1||document.documentElement.scrollWidth>innerWidth+1)throw Error('Household width '+[innerWidth,document.documentElement.scrollWidth,box.clientWidth,box.scrollWidth]+' '+[...box.querySelectorAll('*')].filter(n=>n.getBoundingClientRect().right>innerWidth).map(n=>[n.nodeName,n.name,n.className,n.offsetWidth].join('/')).slice(0,8).join(','))
 layout('household')
 studioStep(3);document.querySelector('[data-swatch=Sage]').click()
 setting('base18').click();pane16('Scenes');document.querySelector('[data-value=Lake]').click()
 const accent18=$('look').style.getPropertyValue('--a').trim()
 check(accent18===themes.Sage[0],'base colour preview')
 $('studio').requestSubmit();await settle()
 D=await unpackJournal(JSON.stringify(await packJournal(saved.journal)))
 check(D.profile.house18.people==='4'&&D.profile.house18.care.includes('Children')&&visible('Kitchen')&&visible('Calendar'),'family restore')
 check(D.rows.filter(r=>r.Title==='Check school plans'&&r.Repeat==='Weekdays').length===1&&D.rows.some(r=>r.Title==='Weekend home reset'&&dt(r.Date).getDay()===6),'family ritual schedule')
 openB1('year');layout('styled year')
 check($('lakeB1')?.clientWidth>0&&lookD3().scene==='Lake'&&getComputedStyle(document.body).getPropertyValue('--a').trim()===accent18,'year landscape and colour')
 openB1('today');check(style18().every((x,i)=>x!==beforeStyle[i]),'palette visible on rail, dashboard and log')
 go('Journal');check(getComputedStyle(document.body).getPropertyValue('--a').trim()===accent18,'journal palette')
 settings(3);setting('base18').click();$('studio').requestSubmit();await settle()
 check(D.rows.filter(r=>r.Title==='Check school plans').length===1&&D.profile.months[dt(day).getMonth()]==='Rose'&&!D.profile.base18,'no duplicate and overrides restored')
 D=familyBefore
 const before17=structuredClone(D)
 go('Today')
 D.hidden=['Movement','Reading','Money']
 D.dailyB2={...defaultB2(),off:['move','sleep']}
 D.profile={...profileDefaults(),accounts:'My existing note'}
 settings(2);layout('tag setup')
 const tag17=(k,n)=>[...$(k+'Tags').children].find(b=>b.textContent===n).click()
 tag17('income','Salaried');tag17('income','Freelance')
 tag17('wellness','Yoga');tag17('interests','Reading')
 $('accountsPlus').click();$('accountsText').value='Wallet & cash <1>';$('accountsBox').querySelector('button').click()
 $('habits17').querySelector('input').click()
 check(!visible('Movement')&&!showB2('move'),'tags draft')
 $('studio').requestSubmit();await settle()
 D=await unpackJournal(JSON.stringify(await packJournal(saved.journal)))
 check(tags17(D.profile.accounts)[0]==='Wallet & cash <1>'&&D.profile.accounts.includes('My existing note'),'preserve notes and custom tag')
 check(visible('Reading')&&showB2('move')&&!showB2('sleep'),'selective tracker activation')
 check(planB1(now()).entries.some(e=>e.r.Title==='Yoga')&&!D.rows.some(r=>r.type==='Rituals'&&r.Title==='Reading'),'optional daily ritual')
 go('Today');layout('tag shortcuts')
 document.querySelector('.links17 .chips17 button').click()
 check($('details').elements.Kind.value==='Income'&&$('details').elements.Category.value==='Salaried','income shortcut')
 box.close();settings(2);tag17('wellness','Yoga');tag17('wellness','Yoga')
 $('studio').requestSubmit();await settle()
 check(D.rows.filter(r=>r.type==='Rituals'&&r.Title==='Yoga').length===1,'no duplicate ritual')
 D=before17
 const original=now()
 go('Today');click('Year setup');layout('year setup')
 const writePlan=async values=>{
 const form=$('periodForm12')
 for(const [k,v] of Object.entries(values)){
 const e=form.elements.namedItem(k);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))
 }
 form.requestSubmit();await settle();check(!desk12.changed&&!dirty&&!busy,'plan saved')
 }
 await writePlan({focus:'Travel slowly',water:'9',pages:'240',income:'10000'})
 check(D.periods12[original.slice(0,4)].focus==='Travel slowly','annual intention')
 go('Today');click('Month setup');layout('month setup')
 check($('periodForm12').elements.water.value==='9','inherited daily goal')
 await writePlan({focus:'Try one new dish',water:'10',grocery:'900',study:'100',accent:'#376859'})
 check(waterGoal12(original)===10,'monthly water')
 click('Next ›');check($('periodForm12').elements.water.value==='10','rollover')
 click('Start blank');check(!$('periodForm12').elements.water.value,'blank draft')
 await writePlan({focus:'Quiet month'})
 check(waterGoal12(original)===10,'past unchanged')
 go('Today');click('Meal planner');layout('meal calendar')
 $('dayMenu12').open=true;click('＋ Plan')
 const mealForm=$('details')
 mealForm.elements.Dish.value='Lemon poha';mealForm.elements.Ingredients.value='Poha: 1 cup';mealForm.elements.Prep.value='Rinse'
 mealForm.requestSubmit();await settle()
 const dish=meals12().find(r=>r.Title==='Lemon poha')
 check(dish&&shoppingList().some(x=>x.name==='Poha'),'meal to shopping')
 click('Week');layout('week menu')
 $('dayMenu12').open=true;click('Move');$('details').elements.Meal.value='Dinner';$('details').requestSubmit();await settle()
 check(dish.Type==='Dinner','move meal')
 $('dayMenu12').open=true;click('Prep reminder')
 check($('details').elements.namedItem('Date').value===shift(original,-1),'prep day')
 box.close();click('Mark eaten');await settle();check(dish.done.includes(original),'eaten')
 go('Kitchen');check(live12()&&desk12.week&&document.querySelectorAll('.week12 .date12').length===7,'Kitchen opens on week')
 click('Plan a dish');layout('batch planning')
 const batch19=$('details'),days19=[...batch19.querySelectorAll('[name=cook19]')]
 days19.find(n=>!n.checked).checked=true
 batch19.elements.Dish.value='Test dal';batch19.elements.Ingredients.value='Lentils: 80 g';batch19.requestSubmit();await settle()
 check(shoppingList().some(x=>x.name==='Lentils'&&x.count===160),'multiple day quantities')
 click('+ Add item');$('details').elements.Title.value='Tea towels';$('details').requestSubmit();await settle()
 ;[...$('shopping19').querySelectorAll('.shoppingLine20')].find(n=>n.textContent.includes('Tea towels')).querySelector('button').click();await settle()
 check($('shopping19').innerText.includes('Undo'),'manual bought')
 click('Next ›');check(!$('shopping19').innerText.includes('Tea towels'),'list week boundary')
 click('‹ Previous');click('✓ Bought · Undo');await settle()
 click('Month');check(!desk12.week,'month view');click('Week')
 check(document.querySelectorAll('.line20').length===7&&document.querySelectorAll('.line20 button').length===35,'four meal columns')
 const slot=document.querySelector('.line20.selected20 button:last-child')
 slot.click()
 check($('details').elements.Meal.value==='Snack','choose snack')
 $('details').elements.Ingredients.value='Apples: 2';$('details').elements.Dish.value='Apple\nPeanuts'
 $('details').requestSubmit();await settle()
 check(cookingList20(day).includes('Peanuts')&&cookingList20(day).includes('Apple'),'daily cooking list')
 check(shoppingList().find(x=>x.name==='Apples').count===2,'single ingredient demand for meal list')
 click('Monthly');check(shopMonth20()&&$('shopping19').innerText.includes('Tea towels'),'monthly includes manual')
 click('+ Add item');$('details').elements.Title.value='Olive oil';$('details').elements.Quantity.value='1.5';$('details').elements.Unit.value='L'
 $('details').requestSubmit();await settle()
 check($('shopping19').innerText.includes('1.5 L'),'monthly amount')
 click('Weekly');check(!$('shopping19').innerText.includes('Olive oil'),'monthly-only item')
 const prior20=D.rows.slice()
 for(const [date,n] of [['2028-02-01',3],['2028-02-29',2],['2028-03-01',8]])D.rows.push({...makeRow('Kitchen','Toast',date),Type:'Breakfast',Ingredients:'Eggs: '+n+', Flour: 100 g'})
 D.rows.push({...makeRow('Kitchen','Eggs','2028-02-01'),Type:'Pantry',Quantity:'1'})
 D.rows.push({...makeRow('Kitchen','Eggs','2028-02-10'),Type:'Groceries',Quantity:'2',_f1:{shopping:'list'}})
 const sums20=totals20(true,'2028-02-29')
 check(sums20.find(x=>x.name==='Eggs').count===6&&sums20.find(x=>x.name==='Flour').count===200,'month boundaries, combined counts and pantry once')
 D.rows=prior20
 go('Today')
 const meal20=card('food').querySelector('.cook20')
 check(meal20?.innerText.includes('Apple'),'actual Today menu')
 ;[...meal20.querySelectorAll('button')].find(b=>b.textContent.includes('Apple')).click();await settle()
 check(meals12().find(r=>r.Title==='Apple'&&r.Date===day)?.done.includes(day),'check off dish')

 const oldMoney=rows('Money').length
 for(const [label,title] of [['Eating out','Cafe lunch'],['Unplanned buy','Limes']]){
 card('food').querySelectorAll('button').forEach(b=>{if(b.textContent===label)b.click()})
 const f=$('details')
 check(box.open&&f,'daily '+label)
 f.elements.Title.value=title;f.elements.Cost.value='72.50';f.requestSubmit();await settle()
 check(!box.open&&card('food').innerText.includes(title),'daily saved '+label)
 }
 check(rows('Money').length===oldMoney&&!shoppingList().some(x=>x.name==='Limes'),'no duplicate expenses or demand')
 check(!menuDraft12(month(),true,shift(day,7)).some(r=>r.Title==='Cafe lunch'),'skip dining logs on repeat')
 D=await unpackJournal(JSON.stringify(await packJournal(saved.journal)))
 check(rows('Kitchen').some(r=>r.Title==='Limes'&&r.Cost==='72.50')&&kitchenNotes19([day]).includes('Cafe lunch'),'kitchen backup')
 go('Today');day=shift(now(),1);render();check(!card('food').innerText.includes('Eating out'),'future log blocked')
 day=now()
 const baseline21=structuredClone(D)
 D.hidden=[];go('Today')
 D.rows.push({...makeRow('Home','Wishlist only',day),Type:'Wishlist'},makeRow('Bucket list','Bucket only',day))
 assignNew11(D)
 const wishes21=canonical(D.rows.filter(r=>r.type==='Bucket list'||r.Type==='Wishlist'))
 click('Shopping');check(isShop21()&&!!$('shopping19'),'open shopping');layout('shopping')
 check(!app.innerText.includes('Wishlist only')&&!app.innerText.includes('Bucket only'),'private plans outside shopping')
 const legacy21=Object.assign(makeRow('Kitchen','Dish soap',day),{Type:'Groceries',Quantity:'1',_f1:{shopping:'list'}})
 D.rows.push(legacy21);item21(D.rows.indexOf(legacy21),true)
 $('details').elements.Area.value='Household';$('details').requestSubmit();await settle()
 check(totals20(false).some(g=>g.name==='Dish soap'&&g.area==='Household'),'reassign older item')
 const add21=async area=>{
 click('+ Add item');const f=$('details').elements
 f.Title.value='Sponges';f.Area.value=area;f.Estimate.value='65';f.Quantity.value='2'
 $('details').requestSubmit();await settle()
 }
 await add21('Kitchen');await add21('Household')
 check(totals20(false).filter(g=>g.name==='Sponges').length===2,'category separation')
 click('Household');check(totals20(false).length===2&&totals20(false).every(g=>g.area==='Household'),'filter by area')
 const priorMoney21=spending21(day)
 ;[...document.querySelectorAll('.shoppingLine20')].find(n=>n.textContent.includes('Sponges')).querySelector('.primary').click()
 check($('details').elements.Category.value==='Household'&&$('details').elements.Amount.value==='65','prefilled household expense')
 box.close();check(!D.shop21.at(-1).done.length,'cancel expense')
 ;[...document.querySelectorAll('.shoppingLine20')].find(n=>n.textContent.includes('Sponges')).querySelector('.primary').click();$('details').elements.Amount.value='71';$('details').requestSubmit();await settle()
 check(D.shop21.at(-1).done.length===1&&spending21(day).house-priorMoney21.house===cents(71)&&spending21(day).spent-priorMoney21.spent===cents(71),'one actual expense')
 click('Add income');$('details').elements.Title.value='Test household income';$('details').elements.Amount.value='950'
 $('details').requestSubmit();await settle()
 check(spending21(day).income-priorMoney21.income===cents(950),'income coordination')
 click('✓ Bought · Undo');await settle()
 ;[...document.querySelectorAll('.shoppingLine20')].find(n=>n.textContent.includes('Sponges')).querySelector('button').click();await settle()
 check(spending21(day).spent-priorMoney21.spent===cents(71),'check only no double expense')
 D=await unpackJournal(JSON.stringify(await packJournal(saved.journal)))
 check(D.shop21.at(-1).area==='Household'&&canonical(D.rows.filter(r=>r.type==='Bucket list'||r.Type==='Wishlist'))===wishes21,'shopping restore and wish isolation')
 D.hidden=['Money','Kitchen'];open21()
 check(!app.innerText.includes('Buy & record expense')&&totals20(false).every(r=>r.area==='Household'),'shopping visibility')
 D=baseline21;go('Today')
 {
 const original=D,compact=prefsB1.compact
 D=structuredClone(D);D.name='A fictional name that wraps on a narrow screen'
 D.profile=profileDefaults();D.profile.size='Large';D.hidden=[]
 for(const [k,a] of Object.entries(choices17))D.profile[k]='\n'+a.slice(0,5).join('\n')
 prefsB1.compact=true;openB1('today');layout('compact greeting')
 const title=app.querySelector('.helloB1 h1'),banner=app.querySelector('.skyB1')
 check(title.scrollHeight<=title.clientHeight+1&&title.getBoundingClientRect().bottom<=banner.getBoundingClientRect().bottom,'full greeting')
 const active=()=>[...document.querySelectorAll('#head nav [aria-current=page]')].map(x=>x.textContent).join()
 check(active()==='Today'&&!app.querySelector('details.links17').open,'compact shortcuts and Today')
 app.querySelector('details.links17 summary').click();render()
 check(app.querySelector('details.links17').open,'shortcut expansion survives redraw')
 open21();check(active()==='Shopping list','single shopping highlight')
 prefsB1.compact=compact;D=original;go('Today')
 }
 go('Journal');click('Diary');layout('diary')
 click('Book view');layout('book')
 const query=app.querySelector('.finder12')
 query.elements.q.value='Evening sketch';query.requestSubmit()
 check(app.querySelector('.leaf12')?.innerText.includes('Evening sketch'),'diary search')
 D=await unpackJournal(JSON.stringify(await packJournal(saved.journal)))
 check(waterGoal12(original)===10&&meals12().some(r=>r.Title==='Lemon poha'),'plan and meal restore')
 click('Notebooks');layout('shelf')
 click('New notebook');layout('cover settings')
 const bind=()=>$('bind12').elements
 bind().kind.value='Travel diary';bind().kind.onchange({target:bind().kind})
 click('Save changes');await settle();layout('notebook')
 click('New page');bind().title.value='Quiet harbour';bind().notes.value='Blue sky';click('Save changes');await settle()
 click('Bookmark');await settle();check(leafNow12().mark,'bookmark')
 click('Add piece');layout('piece settings')
 bind().text.value='Postcard';bind().src.value='0';bind().trim.value='Washi'
 click('Save changes');await settle();check(!!leafNow12().items[0].ref,'linked piece')
 click('Edit piece');bind().tilt.value=21;click('Save changes');await settle()
 check(leafNow12().items[0].tilt===21,'position')
 click('Draw');layout('drawing');click('Finish drawing')
 click('Print preview');layout('notebook print');click('Close preview')
 for(const name of ['Photo calendar','Gallery','Timeline','Magazine']){click(name);layout(name)}
 check(!app.innerText.includes('Quiet harbour'),'private page excluded')
 click('Curate edition');bind().notes.value='Late summer';click('Save changes');await settle()
 click('Yearbook');layout('annual');check(app.innerText.includes('Late summer'),'reflection')
 click('Print preview');layout('yearbook print')
 D=await unpackJournal(JSON.stringify(await packJournal(saved.journal)))
 check(D.studio12.books[0].pages[0].items[0].text==='Postcard','studio restore')
 results.writes=writes
 }catch(e){results.error=e.message+' '+String(e.stack).slice(0,180)}
 window.resultH1=results
 await send('/result',{method:'POST',body:JSON.stringify(results)})
}
const html=page[0]+'\n;('+journey.toString()+')()</script></html>'
const server=createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store')
 if(req.method==='POST'&&req.url==='/result'){
 let body='';req.on('data',d=>{if(body.length<10000)body+=d});req.on('end',()=>{console.log(JSON.stringify(body));res.end()});return
 }
 if(!['/','/?keyboard'].includes(req.url)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/'
console.log(url)
if(!process.argv.includes('--safari')){
 try{await chrome()}finally{server.close()}
}
async function chrome(){
 const dir=mkdtempSync(join(tmpdir(),'journal-h1-'))
 const proc=spawn(process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless','--remote-debugging-pipe','--no-first-run','--disable-background-networking','--user-data-dir='+dir],{stdio:['ignore','ignore','ignore','pipe','pipe']})
 const wait=new Map()
 let n=0,buffer='',sessionId
 proc.stdio[4].setEncoding('utf8')
 proc.stdio[4].on('data',chunk=>{
 buffer+=chunk
 while(buffer.includes('\0')){
 const i=buffer.indexOf('\0'),msg=JSON.parse(buffer.slice(0,i));buffer=buffer.slice(i+1)
 if(msg.id){wait.get(msg.id)?.(msg);wait.delete(msg.id)}
 }
 })
 const send=(method,params={})=>new Promise((resolve,reject)=>{
 const id=++n,timer=setTimeout(()=>reject(Error(method+' timed out')),20000)
 wait.set(id,m=>{clearTimeout(timer);m.error?reject(Error(m.error.message)):resolve(m.result)})
 proc.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0')
 })
 const js=async expression=>{
 const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})
 if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text)
 return r.result.value
 }
 const load=async suffix=>{
 await send('Page.navigate',{url:url+suffix})
 await send('Runtime.evaluate',{expression:'void 0'})
 for(let i=0;i<200;i++){
 await new Promise(r=>setTimeout(r,60))
 if(await js('window.readyH1||window.resultH1'))return
 }
 throw Error('Test page did not finish')
 }
 const key=async(key,code)=>{for(const type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{key,type,windowsVirtualKeyCode:code})}
 try{
 const {targetId}=await send('Target.createTarget',{url:'about:blank'})
 sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId
 await send('Page.enable')
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
 for(const [width,height] of [[320,720],[390,844],[844,390],[820,1180],[1180,820],[1440,950]]){
 await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<1000})
 await load('')
 const result=await js('window.resultH1')
 assert.equal(result.width,width);assert(!result.error,result.error)
 if(width===820){
 await send('Emulation.setEmulatedMedia',{media:'print'})
 assert(await js("!!document.querySelector('.print12')&&getComputedStyle($('head')).display==='none'&&[...document.querySelectorAll('.controls12')].every(e=>getComputedStyle(e).display==='none')"),'print isolation')
 const pdf=await send('Page.printToPDF',{printBackground:true,pageRanges:'1-2'})
 assert(pdf.data.startsWith('JVBER'),'PDF')
 await send('Emulation.setEmulatedMedia',{media:'screen'})
 }
 if(width===390){
 await send('Emulation.setTouchEmulationEnabled',{enabled:true})
 await js("launch12('studio12',day,{id:D.studio12.books[0].id,pos:0})")
 const gesture=async selector=>{
 const pt=await js("(()=>{let el=document.querySelector('"+selector+"');el.scrollIntoView({block:'center',behavior:'instant'});let r=el.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()")
 await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]})
 for(let n=1;n<=4;n++)await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:pt.x+n*9,y:pt.y+n*3}]})
 await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 await new Promise(r=>setTimeout(r,240))
 }
 await gesture('.piece12')
 assert(await js("leafNow12().items[0].x>35"),'piece touch drag')
 await js("desk12.pen=true;render()")
 await gesture('.stage12 svg')
 assert(await js("leafNow12().ink[0].points.length>2"),'freehand stroke')
 await js("changeStudio12((a,b,p)=>p.ink.pop())")
 assert(await js("!leafNow12().ink.length"),'undo ink')
 console.log('Passed touch placement, drawing and undo')
 await load('?keyboard')
 await send('Emulation.setTouchEmulationEnabled',{enabled:true})
 await js("(()=>{const b=app.querySelector('[aria-label*=Collect]');b.scrollIntoView({block:'center',behavior:'instant'});return true})()")
 await new Promise(r=>setTimeout(r,300))
 const point=await js("(()=>{const b=app.querySelector('[aria-label*=Collect]'),r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()")
 assert(point.y>0&&point.y<height,JSON.stringify(point))
 await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]})
 await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 await new Promise(r=>setTimeout(r,300))
 assert(await js("rows('Tasks')[0].done.includes(day)"),'touch completion')
 for(const selector of ['#daily-water .primary','#daily-mood button[aria-pressed]:nth-child(2)','#daily-mood .undoDaily']){
 const xy=await js("(()=>{const b=document.querySelector('"+selector+"');b.scrollIntoView({block:'center',behavior:'instant'});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()")
 await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[xy]})
 await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 await new Promise(r=>setTimeout(r,250))
 assert(await js("page==='Today'&&!subB2&&waterB2(day)===1&&!dirty"),selector)
 if(selector.includes('aria-pressed'))assert(await js("moodB2(day)?.Mood==='Calm'"))
 }
 assert(await js('!moodB2(day)'))
 console.log('Passed emulated task, water, mood and undo taps')
 await send('Emulation.setTouchEmulationEnabled',{enabled:false})
 }
 }
 await load('?keyboard')
 await key('Tab',9);assert(await js("document.activeElement.classList.contains('skipH1')"),'skip link')
 await key('Enter',13);assert.equal(await js('document.activeElement.id'),'app')
 await js("edit('Tasks');void 0")
 const tree=(await send('Accessibility.getFullAXTree')).nodes
 const dialog=tree.find(x=>x.role?.value==='dialog')
 assert(dialog?.name?.value,'dialog name')
 assert(!tree.some(x=>['button','combobox','textbox'].includes(x.role?.value)&&!x.name?.value),'unnamed control')
 console.log('Passed skip link and dialog accessibility tree',dialog.name.value)
 await key('Escape',27)
 assert(!await js('box.open'))
 }finally{
 const exit=new Promise(r=>proc.once('exit',r))
 proc.kill('SIGTERM');await exit;rmSync(dir,{recursive:true,force:true,maxRetries:3})
 }
}
