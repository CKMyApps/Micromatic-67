const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const E=require('./engine.js');const r=new E.Radio({});
assert.equal(r.stations.length,0);assert.equal(r.current,null);assert.equal(r.step(1),null);
const a=r.add({id:'custom-a',name:'Speech station A',stream:'https://example.invalid/a.mp3'}),b=r.add({id:'custom-b',name:'Station B',page:'https://example.invalid/player'}),c=r.add({id:'custom-c',name:'Speech station C',stream:'https://example.invalid/c.mp3'});
assert.equal(r.current.id,a.id);r.step(1);assert.equal(r.current.id,b.id);r.step(1);assert.equal(r.current.id,c.id);r.step(1);assert.equal(r.current.id,a.id);r.step(-1);assert.equal(r.current.id,c.id);
r.favorite(c.id);const restored=new E.Radio({...r.state,lang:'el',country:'GR',current:'gr-ert',favorites:['gr-ert',c.id],sensitivity:'high'});
assert.equal(restored.current.id,a.id);assert.deepEqual(restored.state.favorites,[c.id]);assert.equal(restored.state.lang,'el');assert.equal(restored.state.sensitivity,'high');assert(!('country' in restored.state));assert.equal(restored.stations.length,3);restored.remove(a.id);assert.equal(restored.current.id,b.id);restored.remove(b.id);restored.remove(c.id);assert.equal(restored.current,null);assert.equal(restored.state.favorites.length,0);
assert.equal(E.httpsURL('javascript:alert(1)'),'');assert.equal(E.httpsURL('http://example.com/'),'');assert.equal(E.httpsURL('https://u:p@example.com/'),'');assert.throws(()=>r.add({id:'custom-invalid',name:'Invalid',stream:'javascript:alert(1)'}));assert.equal(E.dragSteps(20,'low'),0);assert.equal(E.dragSteps(20,'high'),-1);
console.log('PASS: no built-ins, migration, rotary order, favorites, sensitivity, safe URL validation');
class El{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.attributes={};this.style={setProperty:(k,v)=>this.attributes[k]=v};this.classList={toggle:(k,v)=>this.attributes[k]=v,add:k=>this.attributes[k]=true,remove:k=>delete this.attributes[k]};this.handlers={};this.value='';this.open=false;this.hidden=false;this.paused=true}
 setAttribute(k,v){this.attributes[k]=v}removeAttribute(k){delete this.attributes[k];if(k==='src')this.src=''}append(...children){this.children.push(...children)}replaceChildren(...children){this.children=children}addEventListener(k,f){(this.handlers[k]??=[]).push(f)}emit(k,event={}){for(let f of this.handlers[k]||[])f(event)}showModal(){this.open=true}close(){this.open=false}pause(){this.paused=true}load(){}play(){this.paused=false;return Promise.resolve()}remove(){this.removed=true}setPointerCapture(){}getBoundingClientRect(){return{left:0,top:0,width:100,height:100}}
}
const allEls=[];const create=tag=>{const e=new El(tag);allEls.push(e);return e};let ids={};for(const match of fs.readFileSync('index.html','utf8').matchAll(/id="([^"]+)"/g))ids[match[1]]=create('div');
const sub=ids.subContent;
const find=(node,id)=>node.id===id?node:node.children.map(c=>find(c,id)).find(Boolean);
const flatten=node=>[node,...node.children.flatMap(flatten)];
const doc={getElementById:id=>ids[id]||find(sub,id),querySelectorAll:()=>[],querySelector:()=>new El(),documentElement:new El(),createElement:create,body:new El(),head:new El()};
const db={};const context={window:{RadioEngine:E,addEventListener(){}},document:doc,navigator:{language:'en-US',onLine:true},localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v},location:{protocol:'file:',hostname:''},Intl,URL,console,setTimeout:()=>0,clearTimeout:()=>{},Math,Date};
vm.createContext(context);vm.runInContext(fs.readFileSync('app.js','utf8'),context);
const run=code=>vm.runInContext(code,context);
assert(!ids.stationName&&!ids.stationStatus&&!ids.officialLink&&!ids.countryValue);
assert.equal(run('radio.current'),null);assert.equal(ids.powerLight.attributes['aria-label'],'OFF');
ids.power.onclick();assert(ids.settings.open);assert.equal(run('radio.power'),false);assert.equal(run('currentPanel'),'links');assert.equal(doc.body.children.length,0);
function add(name,stream,page,approved=true){const form=flatten(sub).find(x=>x.tagName==='FORM');const inputs=flatten(form).filter(x=>x.tagName==='INPUT');assert.equal(inputs.length,4);inputs[0].value=name;inputs[1].value=stream;inputs[2].value=page;inputs[3].checked=approved;form.onsubmit({preventDefault(){}})}
add('Invalid','https://example.invalid/no-permission.mp3','',false);assert.equal(run('radio.stations.length'),0);
add('Station A','https://example.invalid/a.mp3','');add('Station B','','https://example.invalid/player');add('Station C','https://example.invalid/c.mp3','');
assert.equal(run('radio.stations.length'),3);assert.equal(run('radio.current.name'),'Station A');
ids.closeSettings.onclick();ids.power.onclick();assert.equal(run('radio.power'),true);const audio=doc.body.children.at(-1);assert.match(audio.src,/a.mp3/);audio.emit('playing');
ids.dial.emit('keydown',{key:'ArrowRight',preventDefault(){}});assert.equal(run('radio.current.name'),'Station B');assert(audio.removed);assert(ids.settings.open);assert(flatten(sub).some(x=>x.href==='https://example.invalid/player'));ids.closeSettings.onclick();
ids.dial.emit('keydown',{key:'ArrowRight',preventDefault(){}});assert.equal(run('radio.current.name'),'Station C');assert.match(doc.body.children.at(-1).src,/c.mp3/);
ids.settingsOpen.onclick();run("panel('links')");const remove=flatten(sub).find(x=>x.attributes['aria-label']==='Remove: Station C');remove.onclick();assert.equal(run('radio.stations.length'),2);assert.equal(run('radio.current.name'),'Station A');
run("panel('sensitivity')");flatten(sub).find(x=>x.tagName==='BUTTON'&&x.textContent==='High').onclick();assert.equal(JSON.parse(Object.values(db)[0]).sensitivity,'high');ids.closeSettings.onclick();ids.power.onclick();assert.equal(ids.powerLight.attributes['aria-label'],'OFF');
console.log('PASS: empty state, setup, user URL form, direct and page links, rotary order, deletion, saved sensitivity. No audio fetched.');
