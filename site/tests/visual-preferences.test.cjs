'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
function load(env,name) {
 const source=fs.readFileSync(path.join(__dirname,'../js',name+'.js'),'utf8');
 if (/const MA = window\.MA/.test(source)) new Function('window',source)(env);
 else new Function('window','MA','document','localStorage','matchMedia',source)(env,env.MA,env.document,env.localStorage,env.matchMedia);
}
const storage = new Map();
const env = {MA:{},document:{documentElement:{dataset:{}}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},matchMedia:()=>({matches:false})};
load(env,'settings');
const {lang,settings} = env.MA;
assert.equal(lang.math('벡터공간'), '벡터공간');
settings.set('mathTerms','en');
assert.equal(lang.math('정규직교기저와 직교기저'), 'orthonormal basis와 orthogonal basis');
assert.equal(lang.field({ko:'대수학',en:'Algebra'}), 'Algebra');
assert.equal(env.document.documentElement.lang, 'ko');
const q={language:'ko',prompt:'부분공간은?',choices:['벡터공간','기본군','공집합'],answer:'벡터공간',why:'부분집합'};
const view=lang.question(q);
assert.equal(view.answer,'vector space');
assert.equal(q.answer,'벡터공간');
assert.deepEqual(q.choices,['벡터공간','기본군','공집합']);
assert.equal(lang.question({...q,choices:['벡터공간','벡터 공간'],answer:'벡터공간'}).answer,'벡터공간');
assert.equal(lang.question({...q,written:{type:'integer'},choices:[],answer:'2'}).answer,'2');
load(env,'settings');
assert.equal(env.MA.settings.prefs.mathTerms,'en');
load(env,'util');load(env,'world');load(env,'art');
const {art,world} = env.MA;
const W=80,H=48,N=W*H;
const prov=new Uint8Array(N),cls=new Uint8Array(N);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;prov[i]=x<40?1:2;cls[i]=world.T.GRASS;}
const provinces=[{key:'locked',x:0,y:0,w:40,h:48,books:['a']},{key:'open',x:40,y:0,w:40,h:48,books:['b']}];
const w={W,H,prov,cls,provinces,roads:[],books:new Map()};
const base=art.surface(W,H);base.px.fill(0xaabbcc);
const map={game:{state:key=>key==='locked'?'locked':'open'},books:new Map(),roads:[]};
for(const night of [false,true]){
 const fog=art.paintDynamic(base,w,map,night);
 const again=art.paintDynamic(base,w,map,night);
 assert.deepEqual(fog.px,again.px);
 assert.notEqual(fog.px[5*W+5],0xaabbcc);
 assert.equal(fog.px[5*W+50],0xaabbcc);
 assert.equal(base.px[5*W+5],0xaabbcc);
 const revealed=art.paintDynamic(base,w,{...map,game:{state:()=> 'unlocked'}},night);
 assert.deepEqual(revealed.px,base.px);
 const allLocked=art.paintDynamic(base,w,{...map,game:{state:()=> 'locked'}},night);
 assert.notEqual(allLocked.px[5*W+50],0xaabbcc);
}
console.log('PASS mathematical glossary persistence, raw answers, deterministic day/night fog and unlock');
