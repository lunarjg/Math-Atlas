// Node 24 codec tests; no browser, network, or user data.
'use strict';
const assert = require('node:assert/strict');
const { deflateRawSync, inflateRawSync } = require('node:zlib');
const catalog = require('../../catalog.json');
global.MA = { lang: { t: (ko,en) => en }, util: {} };
require('../js/friends.js');
const api = MA.friends;
const cat = { byId: new Map(catalog.books.map(b=>[b.id,b])), catByKey: new Map(catalog.categories.map(c=>[c.key,c])), quests: catalog.quests };
const base = { v:1,id:'0123456789abcdef',nick:'수학하는 고양이',avatar:3,title:'정착민',level:5,totalXP:900,
  fieldXP:{'linear-algebra':420,'basic-analysis':300,'general-algebra':180},cleared:['leon','abbott','anton'],
  reading:[['pugh',2,6],['wade',4,14]],quests:['first-steps'],updatedAt:'2026-12-01T10:00:00.123Z',books:435 };
const empty = {...base,avatar:0,title:'',level:1,totalXP:0,fieldXP:{},cleared:[],reading:[],quests:[]};
const advanced = {...base,cleared:catalog.books.slice(0,80).map(b=>b.id),
  reading:catalog.books.slice(80,120).map(b=>[b.id,Math.min(3,b.stages.length),b.stages.length]),
  fieldXP:Object.fromEntries(catalog.categories.slice(0,25).map((c,i)=>[c.key,100+i*25])),
  quests:catalog.quests.slice(0,60).map(q=>q.id)};
const full = {...base,cleared:catalog.books.map(b=>b.id),reading:[],
  fieldXP:Object.fromEntries(catalog.categories.map(c=>[c.key,500])),
  quests:catalog.quests.map(q=>q.id)};
const legacy=(c,z)=>'MA1.'+(z?'z.':'j.')+Buffer.from(z?deflateRawSync(Buffer.from(JSON.stringify(c))):JSON.stringify(c)).toString('base64url');
(async()=>{
  const stats=[];
  for(const [name,c] of Object.entries({empty,typical:base,advanced,full})){
    const before=legacy(c,true), code=await api.encode(c);
    const expected=api.sanitize(c,cat);
    assert.deepEqual((await api.decode(code,cat)).card,expected);
    assert.deepEqual((await api.decode(legacy(c,false),cat)).card,expected);
    assert.deepEqual((await api.decode(before,cat)).card,expected);
    assert.deepEqual((await api.decode('#friend='+before,cat)).card,expected);
    const link=api.linkFor(code,'https://example.test/Math-Atlas/?private=1');
    assert.ok(link.startsWith('https://example.test/Math-Atlas/#f='));
    assert.deepEqual((await api.decode(link,cat)).card,expected);
    assert.ok(code.length < api.MAX_CODE);
    const mid=Math.floor(code.length/2);
    assert.ok((await api.decode(code.slice(0,mid)+(code[mid]==='A'?'B':'A')+code.slice(mid+1),cat)).error);
    assert.ok((await api.decode(code.slice(0,-3),cat)).error);
    stats.push({name,old:before.length,new:code.length,reductionPct:Math.round((1-code.length/before.length)*100)});
  }
  assert.ok((await api.decode('MA2.j.'+'A'.repeat(20000),cat)).error);
  assert.ok((await api.decode('MA9.j.AAAA',cat)).error);
  assert.ok((await api.decode(legacy({...base,id:'invalid'},false),cat)).error);
  const c=await api.encode({...base,nick:'<img src=x>'});
  assert.equal((await api.decode(c,cat)).card.nick,'<img src=x>');
  // Change catalog iteration order; stable textual IDs must not shift.
  const reordered={...cat,byId:new Map([...cat.byId].reverse()),catByKey:new Map([...cat.catByKey].reverse())};
  assert.deepEqual((await api.decode(await api.encode(advanced),reordered)).card,api.sanitize(advanced,cat));
  // Actual decompression bomb, including a valid checksum, using the old format.
  const bomb='MA1.z.'+deflateRawSync(Buffer.alloc(100000,65)).toString('base64url');
  assert.ok((await api.decode(bomb,cat)).error);
  console.table(stats);
  console.log('PASS compact/legacy codes, checksums, links, catalog reordering and bounded decompression');
})().catch(e=>{console.error(e);process.exitCode=1});
