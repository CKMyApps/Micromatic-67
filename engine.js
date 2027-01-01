(function(root){
'use strict';
const SENSITIVITY={low:{degrees:60,threshold:30,wheel:100,cooldown:150},normal:{degrees:40,threshold:18,wheel:65,cooldown:90},high:{degrees:30,threshold:10,wheel:30,cooldown:40}};
function dragSteps(sum,mode='low'){const s=SENSITIVITY[mode]||SENSITIVITY.low;return Math.abs(sum)<s.threshold?0:(-Math.sign(sum)*Math.max(1,Math.round(Math.abs(sum)/s.degrees)))}
const FREQUENCIES=[550,650,750,850,950,1050,1150,1250,1350,1450,1550,1650];
function httpsURL(s){if(typeof s!=='string'||!s.trim())return '';try{const u=new URL(s.trim());return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function cleanStation(s){if(!s||typeof s!=='object')return null;const name=String(s.name||'').trim().slice(0,85),stream=httpsURL(s.stream),page=httpsURL(s.page);if(!name||(!stream&&!page)||!/^custom-[a-z0-9-]+$/i.test(s.id||''))return null;return{id:s.id,name,stream,page,custom:true}}
function restore(s={}){if(!s||typeof s!=='object')s={};let custom=Array.isArray(s.custom)?s.custom.map(cleanStation).filter(Boolean).slice(0,120):[];const seen=new Set();custom=custom.filter(x=>!seen.has(x.id)&&seen.add(x.id));let current=custom.some(x=>x.id===s.current)?s.current:custom[0]?.id||null;return{lang:s.lang==='el'?'el':'en',theme:['system','light','dark'].includes(s.theme)?s.theme:'system',sensitivity:Object.hasOwn(SENSITIVITY,s.sensitivity)?s.sensitivity:'low',dialSound:s.dialSound!==false,current,custom}}
class Radio{
constructor(s){this.state=restore(s);this.power=false;this.angle=0}
get stations(){return [...this.state.custom]}
get list(){return this.stations}
get current(){return this.list.find(x=>x.id===this.state.current)||null}
get index(){return Math.max(0,this.list.findIndex(x=>x.id===this.state.current))}
get frequency(){return FREQUENCIES[this.index%FREQUENCIES.length]}
step(n){if(!this.list.length)return null;const idx=((this.index+n)%this.list.length+this.list.length)%this.list.length;this.state.current=this.list[idx].id;this.angle-=30*n;return this.current}
select(id){let s=this.stations.find(s=>s.id===id);if(!s)return null;this.state.current=s.id;this.angle=-30*(this.index%12);return s}
add(s){const valid=cleanStation(s);if(!valid)throw Error('Invalid station');if(this.state.custom.some(x=>x.id===valid.id))throw Error('Duplicate ID');if(this.state.custom.length>=120)throw Error('Limit');this.state.custom.push(valid);if(!this.state.current)this.select(valid.id);return valid}
edit(id,changes){const i=this.state.custom.findIndex(s=>s.id===id);if(i<0)throw Error('Unknown station');const valid=cleanStation({...this.state.custom[i],...changes,id});if(!valid)throw Error('Invalid station');this.state.custom[i]=valid;return valid}
move(id,delta){if(delta!==1&&delta!==-1)return false;const i=this.state.custom.findIndex(s=>s.id===id),j=i+delta;if(i<0||j<0||j>=this.state.custom.length)return false;[this.state.custom[i],this.state.custom[j]]=[this.state.custom[j],this.state.custom[i]];this.angle=-30*(this.index%12);return true}
remove(id){let before=this.state.custom.length;this.state.custom=this.state.custom.filter(s=>s.id!==id);this.state=restore(this.state);this.angle=-30*(this.index%12);return before!==this.state.custom.length}
}
const api={FREQUENCIES,SENSITIVITY,dragSteps,Radio,restore,httpsURL,cleanStation};
if(typeof module!=='undefined')module.exports=api;else root.RadioEngine=api;
})(globalThis)
