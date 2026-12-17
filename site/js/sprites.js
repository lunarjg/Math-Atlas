// Original pixel art. Rasterize on an integer grid once, including a one-pixel contour.
// The same transparent sprite is used for the index, inventory, lodge and battlefield.
'use strict';
MA.sprites = (() => {
  const cache=new Map();
  function paint(id,w,h,item,draw) {
    if (cache.has(id)) return cache.get(id);
    const ink='#141225';
    const palette={k:ink,b:item.dark,m:item.mid,h:item.light,a:item.accent,w:'#fffce5',
      g:'#fdb649',s:'#9b472c',r:'#ff4754',e:'#573659',i:'#bac7eb',n:'#536083'};
    const pixels=Array(w*h).fill('');
    let mirrored=false;
    function dot(x,y,c) {
      x=Math.round(x); y=Math.round(y);
      if(x<0 || x>=w || y<0 || y>=h) return;
      pixels[y*w+x]=c;
      if(mirrored) pixels[y*w+w-1-x]=c;
    }
    function rect(x,y,width,height,c) {
      for(let j=0;j<height;j++) for(let i=0;i<width;i++) dot(x+i,y+j,c);
    }
    function oval(x,y,rx,ry,c) {
      for(let i=-rx;i<=rx;i++) for(let j=-ry;j<=ry;j++)
        if ((i/rx)**2+(j/ry)**2<=1.02) dot(x+i,y+j,c);
    }
    function line(c,...points) {
      for(let i=2;i<points.length;i+=2) {
        const [x,y,u,v]=points.slice(i-2,i+2), steps=Math.max(Math.abs(u-x),Math.abs(v-y),1);
        for(let j=0;j<=steps;j++) dot(x+(u-x)*j/steps,y+(v-y)*j/steps,c);
      }
    }
    function poly(c,...points) {
      for(let y=0;y<h;y++) {
        const crosses=[];
        for(let i=0;i<points.length;i+=2) {
          const j=(i+2)%points.length, a=points[i+1], b=points[j+1];
          if ((a>y)!==(b>y)) crosses.push(points[i]+(y-a)*(points[j]-points[i])/(b-a));
        }
        crosses.sort((a,b)=>a-b);
        for(let i=0;i<crosses.length;i+=2)
          for(let x=Math.ceil(crosses[i]);x<=crosses[i+1];x++) dot(x,y,c);
      }
      line(c,...points,...points.slice(0,2));
    }
    function mirror(fn) { mirrored=true; fn(); mirrored=false }
    function jewel(x,y,r=2) {
      oval(x,y,r,r,'k'); oval(x,y,r-1,r-1,'a'); dot(x,y-1,'w');
    }
    function star(x,y,r=2,c='a') {
      rect(x-r,y,2*r+1,1,c);rect(x,y-r,1,2*r+1,c);dot(x,y,'w');
    }
    draw({dot,line,poly,oval,rect,mirror,jewel,star});
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d');
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
      const i=y*w+x;
      const color=pixels[i] || (pixels[i-w]||pixels[i+w]||(x&&pixels[i-1])||(x<w-1&&pixels[i+1])?'k':'');
      if(color) { ctx.fillStyle=palette[color];ctx.fillRect(x,y,1,1) }
    }
    cache.set(id,canvas);
    return canvas;
  }

  function weapon(item) {
    return paint('weapon:'+item.id,24,24,item,({poly,line,oval,rect,dot,star,jewel,mirror})=>{
      const {shape,seed,rank}=item;
      const shaft=()=>{line('s',4,20,17,7);line('g',3,20,17,6);line('b',4,21,18,7);jewel(3,20)};
      function edge(x,y,width) {
        poly('m',x,y,x+width,y+1,x-10+width,y+11,x-11,y+10-width);
        line('h',x-10,y+9-width,x-1,y,x,y);
        line('w',x-6,y+5-width,x-3,y+2-width);
        line('b',x-9+width,y+10,x+width,y+1);
      }
      if (['blade','greatsword','twin','saber'].includes(shape)) {
        shaft();
        if (shape==='saber') {
          poly('m',6,14,15,10,20,3,20,10,16,15,9,17);
          line('w',7,14,15,11,20,3);line('b',11,16,17,13,20,9);
        } else if (shape==='twin') {
          edge(16,2,1);edge(20,6,1);line('a',3,14,11,21);
        } else {
          const broad=shape==='greatsword';
          poly('m',6,14,16,broad?3:6,22,1,broad?20:18,8,10,17);
          if(broad) poly('b',9,15,21,3,19,9,11,17);
          line('w',7,14,16,broad?3:6,22,1);
          line('h',8,15,20,3);line('a',10,13,13,10);
        }
        line('s',3,12,12,21);line('g',3,11,12,20);line('h',3,11,6,14);
        if(rank) {line('g',3,11,3,8,6,11);line('g',12,20,15,20,12,17)}
        // A triangular guard, set with a single bright stone.
        poly('b',5,10,13,10,13,18);
        line('g',5,10,13,10,13,18,5,10);
        line('w',7,10,10,10);line('h',10,12,11,13);
        jewel(8,15);
      } else if(shape==='axe'||shape==='hammer') {
        shaft();
        if(shape==='axe') {
          poly('b',4,2,12,3,20,10,21,19,15,16,14,10,9,9,6,6);
          poly('m',4,2,12,3,13,7,9,9);poly('m',16,10,20,10,21,18,15,15);
          line('w',4,2,6,6,9,9);line('h',14,11,15,15,21,19);
          line('g',7,3,13,5,18,10,20,16);
        } else {
          poly('b',5,6,10,1,22,13,17,18);
          poly('m',5,6,9,2,21,14,18,17);line('h',6,6,10,2,21,13);
          line('w',5,6,10,1);line('h',17,18,22,13);
          for(const x of [9,15])line('g',x,x, x+4,x-4);
        }
        jewel(14,8,3);
      } else if(shape==='spear'||shape==='trident') {
        shaft();
        if(shape==='spear') {
          poly('b',9,12,14,4,22,1,19,9,11,14,12,10);
          poly('h',10,11,14,4,22,1);line('w',11,10,21,2);
          line('a',18,8,12,12);line('r',11,11,6,11,2,9,5,13);
        } else {
          for(const off of [-5,0,5]) {
            const x=19+off*.7,y=4+off*.7;
            line('m',x-7,y+7,x,y);line('h',x-8,y+7,x-1,y);
            line('w',x-2,y,x,y,x,y+2);
          }
          line('g',8,7,9,12,12,15,16,15);jewel(11,12);
        }
      } else if(shape==='bow'||shape==='harp') {
        line('i',2,4,19,21);
        if(shape==='bow') {
          line('b',2,4,10,5,18,13,19,21);line('m',2,3,10,3,20,13,20,21);
          line('h',3,2,10,2,21,13,21,20);line('g',4,19,20,3);line('w',16,3,20,3,20,7);
          line('m',3,17,2,21,6,20);jewel(14,9);
        } else {
          for(let x=6;x<19;x+=3)line('g',x,5,x,x+2);
          poly('m',3,2,10,5,19,3,21,5,19,21,15,19,18,6,8,7);
          line('h',4,2,11,5,19,3,21,5);line('w',3,4,19,20);jewel(18,6);
        }
      } else if(shape==='quill'||shape==='scythe') {
        shaft();
        if(shape==='quill') {
          poly('m',7,14,8,9,15,3,22,2,20,9,15,11,17,12,11,16,7,16);
          line('w',7,14,9,9,15,3,21,2);line('h',11,12,14,7,19,4);
          line('b',8,15,20,4);line('a',10,14,15,13);jewel(6,17);
        } else {
          poly('m',4,1,15,3,21,8,22,15,19,20,19,13,15,8,10,6);
          line('w',5,2,15,3,21,8,22,15);line('b',10,6,16,8,19,13,19,20);
          line('g',10,4,16,5,19,9);jewel(15,6);
        }
      } else if(shape==='tome') {
        poly('s',3,4,17,2,21,17,6,21);
        poly('w',6,17,21,14,21,17,6,20);
        poly('m',3,4,17,2,20,14,6,17);
        line('h',6,17,3,4,17,2);line('b',6,4,9,16);line('g',8,5,16,4,18,13,10,15);
        // An ivory integral on the leather cover, gilt clasps and ribbon.
        poly('b',9,6,15,5,17,12,11,14);
        line('k',15,7,14,7,13,9,13,12,12,13,11,13);
        line('w',15,6,14,6,13,7,13,9,12,10,12,11,11,12,10,12);
        line('a',4,6,6,6);line('a',6,14,8,14);line('g',9,18,19,16);
        rect(13,17,2,5,'r');dot(14,21,'k');dot(13,17,'w');
      } else if(shape==='fan') {
        poly('m',11,21,1,9,4,5,11,2,19,4,22,9);
        for(let i=0;i<5;i++)line(i%2?'b':'h',11,20,2+5*i,3+(i-2)**2);
        line('g',2,8,6,5,12,4,18,5,21,8);jewel(11,18);
      } else if(shape==='compass') {
        mirror(()=>{poly('m',10,6,5,21,6,13,9,4);line('w',10,4,5,21);line('g',6,11,11,14)});
        jewel(11,5,4);star(11,16);
      } else {
        if(!['mirror','orb'].includes(shape)) shaft();
        const x=shape==='orb'?11:14, y=shape==='orb'?11:8;
        if(shape==='star') {
          poly('h',14,1,16,6,22,8,16,10,14,16,12,10,6,8,12,6);star(14,8,5,'w');
        } else if(shape==='crescent') {
          poly('m',17,1,12,4,12,8,16,12,22,9,19,15,12,15,7,10,8,4);
          line('w',17,1,9,4,8,9,11,13);star(18,6,3);
        } else {
          oval(x,y,7,7,'g');oval(x,y,6,6,'b');oval(x-1,y-1,5,5,'m');oval(x-2,y-2,3,3,'h');
          if(shape==='orb') {
            line('a',2,13,4,9,18,5,22,7,19,11,7,16,2,15,2,13);
            star(18,6);star(5,16);
          } else if(shape==='mirror') {
            line('g',x-4,y+5,3,20,4,21,x-3,y+6);line('w',x-4,y+1,x+1,y-4);star(16,9);
          } else {line('g',6,6,6,11,11,16,16,16);jewel(10,13)}
        }
      }
      if(rank>=1) star(4,5,rank>=2?2:1);
      if(rank>=2) star(19,18);
      // Different local inlays for neighboring fields that share a form.
      if(seed%3===1) dot(5,18,'w');
      if(seed%3===2) star(7,6,1,'h');
    });
  }

  function armor(item) {
    const {rank,shape}=item;
    return paint('armor:'+item.id,22,18,item,({mirror,line,poly,rect,jewel,dot,star})=>{
      mirror(()=>{
        // Full robe, scale skirt, or cropped cuirass below the belt.
        if(['tide','scribe','royal','phantom'].includes(shape)) {
          poly('b',7,9,11,10,11,15,4,16);
          line('m',8,11,6,15,10,14);line('a',9,12,8,16);
        } else if(rank>=1) {
          poly('b',6,10,11,11,11,14,6,15);
          line('m',7,11,7,14,9,13);dot(6,14,'g');
        }
        poly('b',5,4,8,3,10,6,11,12,7,12,6,8);
        poly('m',5,4,9,4,10,6,10,10,6,8);
        line('h',6,5,7,7,10,8);
        line('k',8,3,10,5);line('a',7,3,10,6);
        rect(7,11,4,1,'s');line('g',7,10,10,11);
        if(rank>=2) {line('g',6,8,10,10);line('w',8,9,9,9)}
        if(rank===3) {line('a',4,10,2,14,5,13,6,10);dot(3,12,'w')}
        switch(shape) {
          case 'sprout':
            poly('m',2,3,6,4,6,7,3,9,1,9,3,6);line('h',2,3,5,5,2,8);
            line('a',7,5,9,10);break;
          case 'scribe':
            poly('b',2,12,3,4,7,2,6,10);line('h',2,9,3,4,7,2);line('g',2,10,5,8);
            line('m',7,1,9,4,10,5);break;
          case 'hive':
            poly('s',2,5,4,2,6,3,7,7,4,10,2,9);line('h',2,5,4,2,6,3);
            for(let y=5;y<=9;y+=2)line('b',2,y,5,y-1);
            line('g',8,5,9,8);break;
          case 'knight':
            poly('b',1,8,2,4,5,2,7,4,6,9);poly('m',1,6,3,3,5,3,6,5);
            line('h',2,5,4,3,5,3);line('g',1,7,6,6);line('i',2,9,5,9);break;
          case 'phantom':
            poly('m',1,1,7,5,6,8,2,11,4,6);line('h',1,1,3,6,6,7);
            line('a',7,4,8,8,10,9);dot(3,10,'w');break;
          case 'tide':
            poly('b',1,6,5,2,7,4,4,11,4,7);line('h',1,6,4,3,6,4);
            line('m',2,8,6,5);line('a',4,9,6,7);line('w',7,7,10,9);break;
          case 'dragon':
            poly('m',1,3,4,5,5,1,7,6,5,9,1,10,3,7);
            line('h',1,3,4,6,5,2);line('b',2,8,6,6);line('g',3,9,5,8);
            line('a',7,6,9,8);break;
          case 'sun':
            poly('s',1,4,4,4,3,1,7,4,6,8,2,9,4,7);
            line('w',3,1,6,4,5,6,1,4);line('a',3,7,6,6);dot(5,4,'h');break;
          case 'mech':
            rect(2,3,5,7,'b');rect(2,3,4,4,'m');rect(2,3,4,1,'w');rect(3,5,2,1,'a');
            rect(3,8,3,1,'i');rect(7,6,2,1,'k');break;
          case 'royal':
            poly('m',1,1,4,4,7,3,6,7,1,10,3,6);line('w',1,1,4,4,6,3);
            line('g',1,6,5,6,6,5);line('h',1,10,5,7);break;
        }
        if(rank>0) line('g',6,4,7,2,8,2);
        if(rank>1) line('h',2,2,4,4,6,4);
      });
      // Enamel chest seals follow the four ranks: delta, pi, sigma and infinity.
      const seal=[
        ['..#..','.#.#.','.#.#.','#...#','#####'],
        ['#####','.#.#.','.#.#.','.#.#.','.#..#'],
        ['#####','.#...','..#..','.#...','#####'],
        ['.##.##.','#..#..#','.##.##.']
      ][rank];
      if (seal) {
        const x=11-Math.ceil(seal[0].length/2), y=rank===3?6:5;
        rect(x-1,y-1,seal[0].length+2,seal.length+2,'k');
        seal.forEach((row,j)=>[...row].forEach((c,i)=>{if(c==='#')dot(x+i,y+j,j?'a':'w')}));
        line('g',8,10,10,11,12,10);
      } else jewel(10,7,2);
      rect(10,11,2,1,'w');
      if(rank===3) {star(2,3,1);star(19,3,1)}
    });
  }
  function blit(ctx,img,x,y,w,h) {
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(img,x,y,w,h);
  }
  // Inventory icon: the item's 24×24 pixel art when it has one and it has loaded, else the
  // drawn icon. Worn gear and battle overlays keep using weapon() and armor() above.
  function icon(item,hidden=false) {
    const el=MA.ui.h('canvas',{width:24,height:24,class:'armor-icon','aria-hidden':'true','data-item':item.id});
    const g=el.getContext('2d');
    g.imageSmoothingEnabled=false;
    const draw=(img,pixel)=>{
      g.clearRect(0,0,24,24);
      g.drawImage(img,Math.floor((24-img.width)/2),Math.floor((24-img.height)/2));
      // Mask both the procedural fallback and the asynchronously loaded sprite.
      if(hidden) {
        g.globalCompositeOperation='source-in';
        g.fillStyle='#100f1e';
        g.fillRect(0,0,24,24);
        g.globalCompositeOperation='source-over';
      }
      el.dataset.pixel=String(pixel);
    };
    const png=MA.pixelArt.gear(item.id,img=>draw(img,true));
    if (png) draw(png,true);
    else draw(item.kind==='armor'?armor(item):weapon(item),false);
    return el;
  }
  return {paint,armor,weapon,icon,blit};
})();
