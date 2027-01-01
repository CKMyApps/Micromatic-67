(function(root){
'use strict';
const SENSITIVITY={low:{degrees:60,threshold:30,wheel:100,cooldown:150},normal:{degrees:40,threshold:18,wheel:65,cooldown:90},high:{degrees:30,threshold:10,wheel:30,cooldown:40}};
function dragSteps(sum,mode='low'){const s=SENSITIVITY[mode]||SENSITIVITY.low;return Math.abs(sum)<s.threshold?0:(-Math.sign(sum)*Math.max(1,Math.round(Math.abs(sum)/s.degrees)))}
const FREQUENCIES=[550,650,750,850,950,1050,1150,1250,1350,1450,1550,1650];
const PRESETS=[
{id:'fr-info',name:'franceinfo',country:'FR',stream:'https://icecast.radiofrance.fr/franceinfo-midfi.mp3?id=openapi',page:'https://www.radiofrance.fr/franceinfo',source:'https://developers.radiofrance.fr/doc/en/tutorial-by-example/list-brands'},
{id:'de-debate',name:'Dokumente und Debatten',country:'DE',stream:'https://st04.sslstream.dlf.de/dlf/04/128/mp3/stream.mp3?aggregator=web',page:'https://www.deutschlandradio.de/dokumente-und-debatten-102.html',source:'https://www.deutschlandradio.de/dokumente-und-debatten-102.html'},
{id:'gr-ert',name:'ERTNEWS Radio',country:'GR',stream:'https://radiostreaming.ert.gr/ert-proto',page:'https://www.ertecho.gr/radio/ertnewsradio/player/',source:'https://www.ertecho.gr/radio/ertnewsradio/player/'},
{id:'gr-skai',name:'ΣΚΑΪ 100.3',country:'GR',page:'https://www.skairadio.gr/'},
{id:'gr-athina',name:'Αθήνα 9.84',country:'GR',page:'https://athina984.gr/live/'},
{id:'gb-bbc',name:'BBC World Service',country:'GB',page:'https://www.bbc.com/audio/stations'},
{id:'cn-cgtn',name:'CGTN Radio',country:'CN',page:'https://radio.cgtn.com/CGTNRadioLive'},
{id:'au-abc',name:'ABC NewsRadio',country:'AU',page:'https://www.abc.net.au/listen/live/news'},
{id:'us-wpr',name:'WPR News',country:'US',stream:'https://wpr-ice.streamguys1.com/wpr-ideas-mp3-64',page:'https://www.wpr.org/ways-to-listen',source:'https://www.wpr.org/ways-to-listen'},
{id:'us-ipr',name:'Iowa Public Radio News',country:'US',stream:'https://news-stream.iowapublicradio.org/NewsLow.mp3',page:'https://www.iowapublicradio.org/listening-digitally',source:'https://www.iowapublicradio.org/listening-digitally'},
{id:'us-wxxi',name:'WXXI News',country:'US',stream:'https://playerservices.streamtheworld.com/api/livestream-redirect/WXXIAM.mp3',page:'https://www.wxxi.org/troubleshooting/',source:'https://www.wxxi.org/troubleshooting/'}
];
function httpsURL(s){if(typeof s!=='string'||!s.trim())return '';try{const u=new URL(s.trim());return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function cleanStation(s){if(!s||typeof s!=='object')return null;const name=String(s.name||'').trim().slice(0,85),country=String(s.country||'OTHER').toUpperCase().slice(0,10),stream=httpsURL(s.stream),page=httpsURL(s.page);if(!name||(!stream&&!page)||!/^custom-[a-z0-9-]+$/i.test(s.id||''))return null;return{id:s.id,name,country,stream,page,custom:true}}
function restore(s={}){let custom=Array.isArray(s.custom)?s.custom.map(cleanStation).filter(Boolean).slice(0,120):[];const seen=new Set();custom=custom.filter(x=>!seen.has(x.id)&&seen.add(x.id));const stations=[...PRESETS,...custom];let country=typeof s.country==='string'&&stations.some(x=>x.country===s.country)?s.country:'ALL';let allowed=stations.filter(x=>country==='ALL'||x.country===country);let current=allowed.some(x=>x.id===s.current)?s.current:allowed[0]?.id||null;const favorites=Array.isArray(s.favorites)?[...new Set(s.favorites.filter(id=>stations.some(x=>x.id===id)))]:[];return{lang:s.lang==='el'?'el':'en',sensitivity:Object.hasOwn(SENSITIVITY,s.sensitivity)?s.sensitivity:'low',country,current,custom,favorites}}
class Radio{
constructor(s){this.state=restore(s);this.power=false;this.angle=0}
get stations(){return [...PRESETS,...this.state.custom]}
get list(){return this.stations.filter(s=>this.state.country==='ALL'||s.country===this.state.country)}
get current(){return this.list.find(x=>x.id===this.state.current)||null}
get index(){return Math.max(0,this.list.findIndex(x=>x.id===this.state.current))}
get frequency(){return FREQUENCIES[this.index%FREQUENCIES.length]}
step(n){if(!this.list.length)return null;const idx=((this.index+n)%this.list.length+this.list.length)%this.list.length;this.state.current=this.list[idx].id;this.angle-=30*n;return this.current}
stepPlayable(n){const streams=this.list.filter(s=>s.stream);if(!streams.length)return this.step(n);let i=streams.findIndex(s=>s.id===this.state.current);if(i<0)i=n>0?-1:0;const s=streams[((i+n)%streams.length+streams.length)%streams.length];const prev=this.angle;this.select(s.id);this.angle=prev-30*n;return s}
select(id){let s=this.stations.find(s=>s.id===id);if(!s)return null;if(this.state.country!=='ALL'&&s.country!==this.state.country)this.state.country=s.country;this.state.current=s.id;this.angle=-30*(this.index%12);return s}
setCountry(code){this.state.country=code==='ALL'||this.stations.some(s=>s.country===code)?code:'ALL';if(!this.list.some(x=>x.id===this.state.current))this.state.current=this.list[0]?.id||null;this.angle=-30*(this.index%12);return this.current}
favorite(id){if(!this.stations.some(s=>s.id===id))return false;const idx=this.state.favorites.indexOf(id);if(idx>=0){this.state.favorites.splice(idx,1);return false}this.state.favorites.push(id);return true}
add(s){const valid=cleanStation(s);if(!valid)throw Error('Invalid station');if(this.state.custom.some(x=>x.id===valid.id))throw Error('Duplicate ID');if(this.state.custom.length>=120)throw Error('Limit');this.state.custom.push(valid);return valid}
remove(id){let before=this.state.custom.length;this.state.custom=this.state.custom.filter(s=>s.id!==id);this.state=restore(this.state);this.angle=-30*(this.index%12);return before!==this.state.custom.length}
}
const api={PRESETS,FREQUENCIES,SENSITIVITY,dragSteps,Radio,restore,httpsURL,cleanStation};
if(typeof module!=='undefined')module.exports=api;else root.RadioEngine=api;
})(globalThis)
