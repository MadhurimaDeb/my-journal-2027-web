"""Run with Python 3, then open the generated HTML in Chrome. Each width should print pass."""
from pathlib import Path
import html
s=Path(__file__).with_name('Garden.html').read_text()
test="""
try{
function assert(c,t){if(!c)throw Error(t)}
function tap(k){const b=(box.open?box:document).querySelector('[data-act="'+k+'"]');assert(b,'missing '+k);b.click()}
function width(){
 assert(document.documentElement.scrollWidth<=innerWidth+1,'document overflow')
 for(const x of all('header,.panel,.tile,.grid,#week,#yearMap,#dock,dialog[open]'))if(x.offsetWidth)assert(x.scrollWidth<=x.clientWidth+1,x.tagName+' '+x.id+' overflow')
}
assert(all('.dot').length===365,'year');assert(dateLabel(232)==='21 Aug','date')
assert(today===(innerWidth<700),'default')
width()
for(let k of ['art','light','scene','today','year','today','every','light','year']){tap(k);width()}
tap('water');tap('pour');width();assert(water===5,'pour');tap('close')
tap('ritual');tap('job-1');assert(complete(rituals())===2,'ritual');tap('close')
tap('mood');tap('feel-0');assert(mood===0,'mood');tap('garden');tap('focus');tap('close')
tap('trip');tap('pack-2');tap('close');tap('books');tap('read');tap('close');tap('savings');tap('contribute');tap('close')
assert(minutes===50&&pages===65&&packed[2]&&deposit===13000,'collections')
tap('add');q('#newTask input').value='Test <b> title';q('#newTask').requestSubmit()
assert(jobs.length===7&&el('taskRows').textContent.includes('<b>'),'add')
tap('journal');q('#journal textarea').value='Sample'
tap('year');tap('art');tap('light');tap('motion')
assert(q('#journal textarea').value==='Sample'&&el('reading').textContent.includes('Joyful'),'persist')
el('activity').selectedIndex=1;map();assert(el('reading').textContent.includes('5 glasses'),'water map')
el('d232').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}));assert(selected===231,'day')
assert(still&&getComputedStyle(q('.twinkle')).animationName==='none','reduced motion')
parent.postMessage(innerWidth+' pass','*')
}catch(err){parent.postMessage(innerWidth+' FAIL '+err.message,'*')}
"""
data=html.escape(s.replace('</script>',test+'</script>'),quote=True)
Path('garden-check-results.html').write_text('<body><div id="output"></div><script>onmessage=e=>document.getElementById("output").append(e.data+" | ")</script>'+''.join('<iframe width="'+str(w)+'" height="870" srcdoc="'+data+'"></iframe>' for w in [320,375,390,680,700,820,1024,1080,1280,1440]))
