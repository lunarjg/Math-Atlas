// Original pixel stage, rendered at 240×80. The battle rules own HP and timing.
// One canvas follows the encounter between prompts and explanations.
'use strict';
MA.dungeon = (() => {
  const ink = '#151224', gold = '#ffc864', ice = '#75eeff';
  const book = ['gg......gg','kwwg..gwwk','kwbwggwbwk','kwwwggwwwk','krrrkkrrrk','..kkggkk..'];
  // A destination marker after camera arrival, or the closing rune on return.
  // Pointer and keyboard focus remain with the game during the entire effect.
  function shimmer(mode, x = innerWidth / 2, y = innerHeight / 2) {
    document.getElementById('travel-glint')?.remove();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const leaving = mode === 'return';
    const layer = MA.ui.h('div', {id:'travel-glint', 'aria-hidden':'true', 'data-travel':mode,
      style:'left:' + Math.round(x) + 'px;top:' + Math.round(y) + 'px'});
    document.body.append(layer);
    const ring = MA.ui.h('span');
    layer.append(ring);
    const duration = leaving ? 460 : 600;
    const run = ring.animate([
      {transform:'rotate(45deg) scale(' + (leaving ? 2 : 0.3) + ')', opacity:0},
      {opacity:1, offset:0.25},
      {transform:'rotate(45deg) scale(' + (leaving ? 0.1 : 1.7) + ')', opacity:0}
    ], {duration, easing:'ease-out', fill:'forwards'});
    for (let i=0; i<12; i++) {
      const spark = MA.ui.h('i');
      layer.append(spark);
      const angle = Math.PI*i/6;
      const position = r => 'translate(' + Math.round(r*Math.cos(angle)) + 'px,' + Math.round(r*Math.sin(angle)) + 'px)';
      spark.animate([
        {transform:position(leaving ? 95 : 10), opacity:0},
        {opacity:1, offset:0.22},
        {transform:position(leaving ? 0 : i%2 ? 75 : 55), opacity:0}
      ], {duration, easing:'steps(14)', fill:'forwards'});
    }
    run.onfinish = () => layer.remove();
  }

  function create(enemy) {
    const boss=enemy.kind!=='monster';
    const sovereign=enemy.kind==='continent'||enemy.kind==='final';
    document.getElementById('travel-glint')?.remove();
    const canvas = MA.ui.h('canvas', {width:240, height:80, class:'dungeon', 'aria-hidden':'true'});
    canvas.dataset.enemy=enemy.id;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const weapon=MA.loot.equipped(MA.app.cat,MA.app.progress);
    const armor=MA.bosses.account(MA.app.cat,MA.app.progress).armor;
    const cloak=MA.hub.cloakColor(MA.app.progress);
    const avatar=MA.friends.profileOf(MA.app.progress).avatar;
    canvas.dataset.avatar=String(avatar);
    const custom=MA.character.custom(avatar);
    const hero=custom ? MA.character.sprite(avatar,cloak) : new Image();
    if(!custom) hero.src=MA.friends.avatarURL(avatar,1);
    // The chosen pixel character faces the enemy (east) where it has a direction sheet.
    const look=MA.character.look(MA.app.progress);
    canvas.dataset.look=look;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = (x,y,w,h,c) => { ctx.fillStyle=c; ctx.fillRect(Math.round(x),Math.round(y),w,h) };
    function sprite(rows,x,y,scale,colors) {
      rows.forEach((row,j) => [...row].forEach((p,i) => {
        if (p!=='.') rect(x+i*scale,y+j*scale,scale,scale,colors[p]);
      }));
    }
    function glow(x,y,r,color) {
      const light = ctx.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,color); light.addColorStop(1,'transparent');
      ctx.fillStyle=light; ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    const colors = {k:ink, w:'#fff9cd', g:gold, r:'#fd573c', d:'#492c5b',
      b:boss ? '#9c4468' : '#24bfae', c:boss ? '#742849' : '#24658a', h:'#88ffdc'};
    const magic = enemy.light;
    function hall() {
      rect(0,0,240,80,ink);
      for (let y=0;y<56;y+=8) for (let x=-(y%16);x<240;x+=16) {
        rect(x,y,15,7,['#262640','#292943','#22243d'][(x+16+y*2)%3]);
        rect(x+1,y,13,1,'#353452');
      }
      // Recessed arch, stairs and the rune beyond the gate.
      for (let j=0;j<4;j++) {
        const w=34-j*4, top=j*3-4;
        for (let y=0;y<56;y++) {
          const inset=Math.max(0,20+top-y);
          const edge=2*Math.floor(Math.sqrt(Math.max(0,w*w-inset*inset))/2);
          rect(120-edge,y,edge*2,1,['#474465','#26243f','#495074','#101329'][j]);
        }
      }
      glow(120,40,38,enemy.mid+'bf');
      for (let i=0;i<4;i++) {
        rect(97-3*i,45+3*i,46+6*i,3,'#20213c');
        rect(97-3*i,45+3*i,46+6*i,1,'#656a8a');
      }
      for (const x of [10,76,150,216]) {
        rect(x,0,14,56,'#17192e');
        for (let y=0;y<51;y+=10) {
          rect(x+1,y,12,9,'#3a3959'); rect(x+3,y,2,9,'#55597a'); rect(x+11,y,2,9,'#28273d');
        }
        for (const y of [1,49,53]) {
          rect(x-3,y,20,4,ink);rect(x-2,y,18,3,'#444460');rect(x-2,y,18,1,'#787394');
        }
      }
      for (let y=57;y<80;y+=6) for (let x=-(y%12);x<240;x+=24) {
        rect(x,y,23,5,y<70?'#44405e':'#2a2844');
        rect(x+2,y,20,1,y<70?'#626080':'#44435f');
      }
      glow(119,58,30,'#5298d238');
      for (const x of [17,83,157,223]) {
        rect(x-3,3,7,11,enemy.dark);
        rect(x-3,3,7,1,enemy.light);
        rect(x,6,1,6,enemy.accent);rect(x-2,8,5,1,enemy.accent);
        rect(x-1,25,3,11,ink);rect(x-4,25,9,3,'#a75139');rect(x-3,28,7,1,gold);
        glow(x,21,23,'#fb713698');
      }
    }
    hall();
    const wall=ctx.getImageData(0,0,240,80);
    function star(x,y,r,c) {
      rect(x-r,y,r*2+1,1,c); rect(x,y-r,1,r*2+1,c); rect(x-1,y-1,3,3,'#fffcd6');
    }
    const entry = performance.now();
    let impact = null, lastFrame = -100;
    function render(time) {
      ctx.putImageData(wall,0,0);
      const t = still ? 0 : time/240;
      for (const x of [17,83,157,223]) {
        const rise = Math.round(2*Math.sin(t*2+x));
        rect(x-3,20,7,5,'#ff662e');rect(x-1,16+rise,3,7-rise,'#ffa12e');
        rect(x-1,21,3,4,'#fff7ae');rect(x+2,12+rise,1,2,gold);
      }
      const bob = Math.round(2*Math.sin(t));
      glow(120,28+bob,17,magic+'77');
      for (let j=-9;j<=9;j++) for (const side of [-1,1]) rect(120+side*(9-Math.abs(j)),28+bob+j,1,1,magic);
      star(120,28+bob,4,magic);
      for (let i=0;i<17;i++) rect(94+i*13%53,44-((i*23+t*2)%39),1,1,magic);
      for (const x of [49,191]) {
        rect(x-20,65,40,3,'#17152c');rect(x-14,64,28,5,'#17152c');
      }
      const a=impact, elapsed=a ? Math.max(0,time-a.start) : Infinity;
      const wind=Math.min(1,elapsed/390), recoil=Math.max(0,1-Math.abs(elapsed-455)/135);
      const hit=a?.hit, cast=Math.sin(Math.PI*wind);
      const opening=still || a ? 0 : Math.max(0,1-Math.max(0,time-entry)/520);
      const px=49+Math.round(hit ? 9*cast : -8*recoil + 62*opening*opening);
      const ex=191+Math.round(hit ? 8*recoil : -30*cast);
      const heroY=66-Math.round((hit?5*cast:6*recoil)+Math.abs(bob));
      const enemyY=65+bob-Math.round(hit?5*recoil:13*cast);
      const figure=MA.pixelArt.player(look,'east');
      if (!a?.dead || elapsed<750) {
        // The pixel character is drawn as it is: worn gear and the spellbook belong to the older art.
        if(figure) MA.sprites.blit(ctx,figure,px-figure.width/2,heroY-figure.height,figure.width,figure.height);
        else if(custom) {
          ctx.drawImage(hero,px-20,heroY-50,40,50);
          if(armor) MA.sprites.blit(ctx,MA.sprites.armor(armor),px-11,heroY-21,22,18);
        } else {
          // Use the player's actual hat and face, with boots, cloak and a spellbook.
          if (cloak) {
            for (let i=0;i<14;i++) rect(px-10-Math.floor(i/2),heroY-17+i,14,1,i===12?gold:cloak);
          }
          rect(px-9,heroY-7,8,7,ink);rect(px+3,heroY-7,8,7,ink);
          rect(px-12,heroY-16,22,12,ink);rect(px-10,heroY-14,18,9,cloak||'#48528d');
          rect(px-9,heroY-10,17,2,gold);
          if (hero.naturalWidth) ctx.drawImage(hero,0,0,12,13,px-12,heroY-36,24,26);
          MA.loot.drawArmor(ctx,armor,px-8,heroY-13,1);
        }
        const lift=hit?Math.round(cast*6):0;
        if (!figure) {
          if (weapon) MA.loot.draw(ctx,weapon,px+6,heroY-21-lift,1);
          else sprite(book,px+4,heroY-17-lift,1,colors);
        }
      }
      if (!a?.won || elapsed<750) {
        const phase=still?0:Math.floor(t*1.8)%2;
        const img=MA.bestiary.art(enemy,phase), pixel=MA.bestiary.pixel(img);
        // Pixel art keeps its own size (32, 48 or 64 pixels), bottom-centred; the drawn art scales to fit.
        const h=pixel?img.height:sovereign?60:boss?53:42, w=pixel?img.width:Math.round(h*img.width/img.height);
        const y=Math.max(0,enemyY-h+3);
        glow(ex,y+h/2,boss?36:23,enemy.mid+'66');
        if (sovereign) for(let i=0;i<6;i++) {
          const angle=t/4+i*Math.PI/3;
          star(Math.round(ex+38*Math.cos(angle)),Math.round(35+28*Math.sin(angle)),1,enemy.accent);
        }
        MA.sprites.blit(ctx,img,ex-Math.floor(w/2),y,w,h);
      }
      if (opening) {
        // Arch lights up as the hero steps out. The curtain opens in pixel-wide strips.
        const spread = Math.round(126*(1-opening*opening));
        for (let y=0; y<80; y+=4) {
          const edge = Math.max(0,120-spread+(y%12)-5);
          rect(0,y,edge,4,ink); rect(240-edge,y,edge,4,ink);
          if (edge) { rect(edge,y,1,4,magic); rect(239-edge,y,1,4,magic) }
        }
        glow(120,35,Math.round(44*opening)+1,magic+'99');
        star(120,35,Math.ceil(13*opening),magic);
      }
      if (!a || elapsed>1050) return;
      const target=hit?191:49, color=hit?(weapon?.light||ice):enemy.accent;
      if (wind<1) {
        for (let j=6;j>=0;j--) {
          const d=Math.max(0,wind-j*0.035), x=hit ? 63+128*d : 171-122*d, y=48-19*Math.sin(Math.PI*d);
          if (j) rect(x,y,3,2,color);
          else { glow(x,y,15,color); star(x,y,6,color) }
        }
      } else {
        const u=(elapsed-390)/660;
        for (let j=0;j<12;j++) {
          const angle=j*Math.PI/6, dist=9+u*29;
          rect(target+Math.cos(angle)*dist,45+Math.sin(angle)*dist+17*u*u,2,2,j%2?color:gold);
        }
        if (u<0.32) star(target,45,11,color);
        ctx.font='bold 12px monospace';ctx.textAlign='center';
        ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.fillStyle='#fff7b0';
        const y=Math.round(24-u*12);
        const label = a.amount ? '-'+a.amount : '+1 ◆';
        ctx.strokeText(label,target,y);ctx.fillText(label,target,y);
      }
    }
    function frame(time) {
      if (!canvas.isConnected) return;
      if (time-lastFrame>=32) { render(time); lastFrame=time }
      if (!still) requestAnimationFrame(frame);
    }
    hero.onload=()=>render(performance.now());
    // Redraw once the pixel art arrives, even when reduced motion stops the animation loop.
    const arrive=()=>{ if (canvas.isConnected) render(performance.now()) };
    MA.pixelArt.player(look,'east',arrive); MA.pixelArt.enemy(enemy.id,arrive);
    requestAnimationFrame(frame);
    function strike(hit,amount,status) {
      impact={hit,amount,won:status==='victory',dead:status==='dead',start:performance.now()-(still?1100:0)};
      canvas.dataset.attack=hit?'player':'enemy';
      render(performance.now());
    }
    return {canvas, strike};
  }
  return {create, shimmer};
})();
