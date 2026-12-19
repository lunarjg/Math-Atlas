// Four local species per region, a named guardian per field and one sovereign per area.
// Map hunts select a species by slot. Direct book battles keep their chapter resident.
'use strict';
MA.bestiary = (() => {
  const regions={
    tutorial:['slime','sprout','bat','rabbit','owl'],
    foundations:['book','eye','moth','ghost','book'],
    combinatorics:['bee','crab','spider','moth','bee'],
    algebra:['golem','mimic','bat','wolf','dragon'],
    representations:['ghost','cat','eye','mimic','cat'],
    analysis:['jelly','fish','slime','serpent','kraken'],
    geometry:['turtle','dragon','rabbit','spider','turtle'],
    numbers:['owl','wolf','bee','golem','serpent'],
    applied:['bot','crab','fish','book','bot']
  };
  const species={
    slime:['방울젤리','Dew slime'],sprout:['새싹콩','Sprig'],bat:['밤날개','Dusk bat'],rabbit:['점프토끼','Hop hare'],
    owl:['별부엉이','Star owl'],book:['금서','Grimoire'],eye:['관측자','Observer'],moth:['달나방','Moon moth'],
    ghost:['유령','Wisp'],bee:['황금벌','Amber bee'],crab:['집게병','Pincer'],spider:['그물꾼','Weaver'],
    golem:['석상','Golem'],mimic:['상자괴물','Mimic'],wolf:['은갈기','Silver fang'],dragon:['비룡','Drake'],
    cat:['밤고양이','Night cat'],jelly:['해파리','Medusa'],fish:['유리어','Glassfin'],serpent:['뱀','Viper'],
    kraken:['문어','Kraken'],turtle:['거북','Tortoise'],bot:['기계병','Automaton'],infinity:['무한의 관측자','Eye of Infinity']
  };
  const lords={
    tutorial:['새벽의 현자','Sage of Dawn'], foundations:['공리의 대서고','Vault of Axioms'],
    combinatorics:['순열의 여왕','Queen of Permutations'],algebra:['갈루아의 적룡','Galois Dragon'],
    representations:['거울 속의 왕','Mirror Monarch'],analysis:['극한의 심연','The Abyssal Limit'],
    geometry:['곡면을 짊어진 자','Worldshell'], numbers:['소수의 우로보로스','Prime Ouroboros'],
    applied:['영구기관','Perpetual Engine'],final:species.infinity
  };
  const cache=new WeakMap();
  function list(cat) {
    if(cache.has(cat))return cache.get(cat);
    const out=[];
    function add(area,kind,key,shape,seed,title) {
      const [,,light,mid,dark,accent]=MA.relics.theme(area);
      const id=kind==='final'?'final':kind+'.'+key;
      // Encounters with pixel art take its name; a field guardian keeps its field in the name.
      const named=MA.pixelArt?.enemyName(id);
      if (named) title=kind==='field' ? [cat.catByKey.get(key).ko+'의 '+named[0],cat.catByKey.get(key).en+' '+named[1]] : named;
      out.push({area,kind,id,shape,seed,title,light,mid,dark,accent});
    }
    for(const a of MA.world.areasFor(cat)) {
      const shapes=regions[a.key];
      for(let i=0;i<4;i++) add(a.key,'monster',a.key+'.'+i,shapes[i],i,species[shapes[i]]);
      for(const key of a.fields) {
        const seed=MA.relics.keys.indexOf(key);
        const shape=Object.keys(species).filter(s=>s!=='infinity')[(seed*7+10)%23];
        const field=cat.catByKey.get(key);
        add(a.key,'field',key,shape,seed,[field.ko+'의 '+species[shape][0],field.en+' '+species[shape][1]]);
      }
      add(a.key,'continent',a.key,shapes[4],4,lords[a.key]);
    }
    add('final','final','final','infinity',5,lords.final);
    cache.set(cat,out);
    return out;
  }
  function resident(cat,b,n,slot) {
    const key=MA.world.areasFor(cat).find(a=>a.fields.includes(b.primary)).key;
    // Several calculus books begin with Chapter 0. Keep the remainder nonnegative.
    const index=slot ?? (n+3+MA.relics.keys.indexOf(b.primary))%4;
    return list(cat).find(e=>e.id==='monster.'+key+'.'+index);
  }
  const name=e=>MA.lang.t(...e.title);
  // Take playable chapters in reading order before assigning the four species.
  // A replay can only fill a slot after all fresh options have been considered.
  const hunts=new WeakMap();
  function encounters(A,key) {
    const {map,cat,progress}=A;
    if(map.unexploredLand(key)) return [];
    if(!hunts.has(map)) hunts.set(map,new Map());
    const byField=hunts.get(map);
    if(byField.has(key)) return byField.get(key);
    const region=map.region(key), fresh=[], replays=[];
    const ongoing=region.settled.filter(id=>map.books.get(id).status==='in-progress');
    for(const id of new Set([...ongoing,...region.suggestions,...region.settled])) {
      const book=cat.byId.get(id);
      if(book.primary!==key || !map.canRead(id)) continue;
      const cleared=progress.cleared[id]||{};
      for(const stage of [...book.stages].sort((a,b)=>a.n-b.n)) {
        if(!MA.challenge.ready(id,stage.n)) continue;
        const replay=Object.hasOwn(cleared,stage.n);
        const pool=replay ? replays : fresh;
        if(pool.length<4) pool.push({book,stage,replay});
        if(fresh.length===4) break;
      }
      if(fresh.length===4) break;
    }
    const choices=fresh.concat(replays).slice(0,4).map((choice,slot)=>({
      ...choice,enemy:resident(cat,choice.book,choice.stage.n,slot)
    }));
    byField.set(key,choices);
    return choices;
  }
  // The encounter's pixel art once loaded (static: one frame); else the drawn sprite.
  const pixel=img=>img instanceof HTMLImageElement;
  function art(e,frame=0) {
    const png=MA.pixelArt?.enemy(e.id);
    if (png) return png;
    return drawn(e,frame);
  }
  function drawn(e,frame=0) {
    const boss=e.kind!=='monster', lord=e.kind==='continent'||e.kind==='final';
    return MA.sprites.paint(e.id+':'+frame,43,33,e,({mirror,poly,line,rect,oval,dot,jewel,star})=>{
      const x=21, f=frame, s=e.shape;
      function eyes(y,dx=4,angry=boss) {
        mirror(()=>{
          rect(x-dx-1,y-1,4,5,'k');
          rect(x-dx,y,2,3,angry?'r':'w');dot(x-dx,y,'w');
          if(angry)line('k',x-dx-2,y-2,x-dx+2,y);
        });
      }
      function shell(cx,cy,rx,ry) {
        oval(cx,cy,rx,ry,'b');oval(cx-1,cy-1,rx-1,ry-1,'m');
        line('h',cx-rx+2,cy-2,cx-rx+4,cy-ry+3,cx-1,cy-ry+1);
        dot(cx-3,cy-ry+2,'w');
      }
      function wings(feather=false) {
        mirror(()=>{
          const tip=5+f*4;
          poly('b',15,18,10,tip+2,2,tip,5,14,2,19,9,18,7,23,16,21);
          poly('m',15,17,9,tip+3,3,tip+1,8,14,4,18,11,16,9,21);
          line('h',14,16,9,tip+3,2,tip);line('b',9,tip+4,8,15);
          line(feather?'g':'a',4,tip+3,9,tip+6,12,17);
          if(feather) { line('a',5,16,10,14,10,17);line('w',4,tip+2,8,tip+4) }
        });
      }
      function paws() {
        mirror(()=>{oval(15,28,4,2,'b');rect(12,27,5,2,'m');rect(13,27,2,1,'h')});
      }
      if(lord) {
        oval(x,15,15,14,'g');oval(x,15,14,13,'');oval(x,15,12,11,'a');oval(x,15,11,10,'');
        mirror(()=>{line('s',16,25,8,29,2,26,11,23,13,14);line('g',3,26,10,25,14,19);
          star(5,8+f,2);star(9,3,1,'g')});
      }
      if(boss && !lord) {
        mirror(()=>{
          const tier=e.seed%4;
          if(tier===0) {poly('s',8,25,7,14,4,9,10,11,15,23);line('g',4,9,8,14,9,21)}
          if(tier===1) {poly('b',14,27,5,29,10,20,6,17,8,10,15,17);line('g',5,29,10,25,11,19)}
          if(tier===2) {line('g',5,12,3,21,10,28,15,28);jewel(5,12+f,3)}
          if(tier===3) {line('a',12,26,4,23,7,19,5,15,8,7);star(5,15,2,'g')}
        });
      }
      if(s==='slime'||s==='sprout'||s==='ghost') {
        if(s==='sprout') {
          poly('m',21,15,20,9,14,9,10,4,16,4,21,9,24,3,32,2+f,29,8,23,10);
          line('h',12,5,19,7,21,12,24,7,29,4+f);paws();
        }
        if(s==='slime') {
          poly('m',12,19,20,12,24,7,25,12,29,15);
          mirror(()=>{oval(12,27,5,3,'b');oval(12,26,4,2,'m')});
        }
        if(s==='ghost') {
          poly('b',11,16,31,16,33,28,28,26+f,24,30,19,27,15,30,9,27);
          mirror(()=>{oval(10,18-f*2,4,3,'m');dot(9,17-f*2,'w')});
        }
        shell(x,s==='ghost'?17:20,11,9);eyes(19);
        line('k',19,24,21,25,23,24);dot(15,23,'a');dot(27,23,'a');
      } else if(['cat','wolf','owl','rabbit','bat'].includes(s)) {
        if(s==='bat')wings();
        if(s==='cat') {line('b',26,27,34,27,37,20,34,16,31,19);line('h',26,26,33,26,36,20,34,17,32,18)}
        paws();shell(x,23,8,6);
        mirror(()=>{
          if(s==='rabbit') {
            oval(15,10,3,8,'m');oval(15,9,1,5,'a');line('h',12,9,14,3,16,3);
          } else {
            poly('b',11,17,10,6+f,19,12);poly('m',12,16,11,7+f,18,12);line('a',13,10+f,14,14);
          }
          if(s==='wolf'||s==='owl') {
            poly('m',14,14,7,17,11,19,8,24,15,23,14,27,20,24);line('h',7,17,15,15);
            line('a',9,23,12,21,13,23);
          }
        });
        shell(x,17,10,8);
        if(s==='owl') {
          mirror(()=>{oval(16,17,5,5,'w');oval(16,17,4,4,'g');oval(16,17,3,3,'k');rect(15,15,2,2,'w')});
          poly('g',19,20,23,20,21,23);
        } else {
          eyes(16,5,s==='wolf'||boss);
          oval(x,21,4,2,'h');rect(20,20,3,2,'k');
          if(s==='cat')mirror(()=>{line('w',8,20,14,21);line('w',9,23,14,22)});
          if(s==='bat'||s==='wolf')mirror(()=>rect(18,22,1,2,'w'));
          if(s==='rabbit')mirror(()=>rect(19,22,2,3,'w'));
        }
      } else if(s==='moth'||s==='bee'||s==='dragon') {
        if(s==='dragon') {
          wings(true);paws();shell(x,23,8,6);
          mirror(()=>{poly('g',12,7,14,14,18,12);line('a',13,9,16,12)});
          shell(x,16,9,7);eyes(15,4,true);rect(15,20,13,4,'h');rect(17,21,2,1,'b');rect(24,21,2,1,'b');
          mirror(()=>rect(16,24,2,2,'w'));
        } else {
          mirror(()=>{
            const y=5+f*3;
            poly(s==='bee'?'i':'m',19,17,10,y,2,y,4,15,13,20,5,23,8,29,15,26);
            line('w',3,y,9,y+1,14,y+5);line('b',4,y+3,10,15,16,18);
            if(s==='moth'){jewel(8,y+5,3);jewel(10,24,2);line('h',6,24,8,28,14,25)}
            line('g',18,13,15,8,12,8);dot(12,7,'w');
          });
          oval(x,22,6,8,'b');for(let y=20;y<29;y+=4)rect(17,y,9,2,s==='bee'?'g':'h');
          shell(x,16,8,6);eyes(15,4);
        }
      } else if(s==='crab'||s==='spider') {
        mirror(()=>{
          for(let j=0;j<3;j++) {
            line('b',15,19+j*2,7+j*2,20+j*2,4+j*3,26+j*2);
            line('h',15,18+j*2,7+j*2,19+j*2,4+j*3,25+j*2);
          }
          line('m',16,19,6,14,4,10+f);
          if(s==='crab') {
            poly('m',2,6,6,11,10,6+f,11,13,7,17,2,14);line('h',2,6,3,13,7,16);
          } else line('a',6,14,9,8,2,4+f);
        });
        shell(x,19,11,8);eyes(18,5);mirror(()=>rect(17,24,2,4,'w'));
        if(s==='spider') {jewel(x,14);mirror(()=>dot(13,17,'r'))}
      } else if(s==='golem'||s==='bot'||s==='mimic'||s==='book') {
        if(s==='book') {
          wings();poly('s',9,12,21,15,33,12,32,27,21,30,10,27);
          mirror(()=>{poly('h',10,10,20,14,20,27,10,24);line('w',10,10,19,13,20,15);
            for(let j=0;j<3;j++)line('b',12,15+j*3,18,17+j*3)});
          jewel(x,19,5);rect(22,26,2,5,'r');
        } else if(s==='mimic') {
          rect(9,12,25,17,'b');rect(9,16,25,8,'k');
          for(let i=10;i<33;i+=4){poly('w',i,16,i+2,16,i+1,19);poly('w',i,23,i+2,23,i+1,21)}
          rect(10,24,23,4,'m');rect(10,25,23,1,'g');rect(9,10-f,25,5,'m');rect(11,8-f,21,2,'h');
          mirror(()=>{rect(11,10-f,2,5,'g');rect(15,12-f,4,2,'r')});
          jewel(x,25,3);line('r',20,21,23,23,27,21,28,20);
        } else {
          paws();
          mirror(()=>{
            rect(5,15+f,7,10,'b');rect(6,14+f,6,8,'m');rect(5,14+f,6,2,'h');
            for(let i=0;i<3;i++)rect(6+i*2,21+f,1,3,'a');
            if(s==='bot') {line('g',15,12,13,6);star(13,6,1)}
          });
          rect(13,13,17,14,'b');rect(13,9,17,15,'m');rect(14,8,15,2,'h');
          rect(14,13,15,6,'k');
          if(s==='bot'){rect(16,15,11,2,'a');rect(19+f*3,15,2,2,'w')}
          else eyes(15,4,true);
          jewel(x,23,3);
        }
      } else if(s==='fish'||s==='serpent'||s==='turtle') {
        if(s==='serpent') {
          oval(24,25,13,5,'b');oval(25,24,11,4,'m');oval(25,23,6,2,'b');
          line('h',29,26,36,24,37,15,33,13+f);
          oval(16,20,5,8,'m');rect(13,19,4,7,'h');shell(17,13,9,6);
          rect(10,13,3,3,'k');rect(20,13,3,3,'k');dot(11,13,'r');dot(21,13,'r');
          line('r',11,18,9,21,5,21+f);jewel(16,10);
        } else if(s==='fish') {
          poly('a',23,18,37,8+f,34,17,37,25+f);poly('m',12,11,22,5,20,11,28,8,23,16);
          shell(17,18,12,8);oval(12,17,4,4,'w');oval(11,17,3,3,'k');dot(10,16,'w');
          poly('h',18,19,25,19,23,24+f);rect(5,21,5,1,'k');
        } else {
          paws();shell(23,19,12,9);line('g',12,19,17,17,20,11,26,17,32,14);
          line('b',17,17,22,24,26,17,32,20);line('a',14,24,29,24,34,21);
          shell(11,21-f,6,5);rect(8,19-f,2,3,'k');dot(8,19-f,'w');
        }
      } else if(s==='eye'||s==='infinity') {
        wings(lord);oval(x,17,11,11,'b');oval(x,17,10,9,'m');oval(x,17,9,6,'w');
        oval(x-1,17,6,6,'a');oval(x-1,17,2,5,'k');rect(17,14,3,2,'w');
        if(lord)mirror(()=>{jewel(6,21+f,4);line('g',4,19,1,12,6,5,13,2);star(11,28-f)});
      } else {
        mirror(()=>{
          for(let j=0;j<3;j++) {
            const x=10+j*4,y=24+j*2+f;
            line('b',x+3,17,x,y,x-4,y-1,x-5,y-5);
            line('h',x+2,17,x-1,y-1,x-4,y-2,x-5,y-5);
          }
          if(s==='kraken'){line('a',14,21,5,18,3,11,7,7+f,10,9);jewel(10,9,2)}
        });
        shell(x,14,11,9);eyes(14,5);rect(10,20,23,2,'a');
      }
      if(boss) {
        const y=lord?2:4;
        mirror(()=>{
          poly('s',12,y,17,y+3,21,y-1,21,y+6,14,y+5);
          line('g',12,y,17,y+3,21,y-1);line('g',14,y+5,21,y+6);
          if(lord) {star(12,y,1,'g');line('w',14,y+4,18,y+4)}
          else if(e.seed%2)dot(15,y+4,'a');
        });
        jewel(21,y+3,lord?3:2);
      }
    });
  }
  return {list,resident,encounters,name,art,drawn,pixel};
})();
