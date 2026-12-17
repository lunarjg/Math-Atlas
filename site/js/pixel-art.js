// Pixel art (PNG) for the player looks, the encounters of the three open math
// continents and gear icons. Each image loads on first use; until it has
// loaded, or when it fails, callers keep drawing the procedural art they had before.
// This table only chooses pictures: it never decides encounters, drops or saves.
'use strict';
MA.pixelArt = (() => {
  const PLAYERS=[["atlas-cartographer", "아틀라스 탐험가", "Atlas Cartographer", true],
    ["abacus-oracle", "주판 예언가", "Abacus Oracle", false],
    ["algebra-mechanic", "대수 공방장", "Algebra Mechanic", false],
    ["angle-geometer", "각도 기하학자", "Angle Geometer", false],
    ["axial-duelist", "좌표축 결투가", "Axial Duelist", true],
    ["copper-librarian", "구리 사서", "Copper Librarian", false],
    ["curve-diver", "곡선 잠수부", "Curve Diver", true],
    ["dune-scribe", "사막 필경사", "Dune Scribe", false],
    ["field-surveyor", "현장 측량사", "Field Surveyor", false],
    ["knot-ranger", "매듭 순찰자", "Knot Ranger", false],
    ["lantern-medic", "등불 치료사", "Lantern Medic", false],
    ["number-gambit", "수열 승부사", "Number Gambit", false],
    ["proof-archivist", "증명 기록관", "Proof Archivist", false],
    ["sequence-monk", "수열 수도사", "Sequence Monk", true],
    ["star-observer", "별 관측자", "Star Observer", false],
    ["tiling-smith", "타일 공방장", "Tiling Smith", false]];
  const ENEMIES={
    // A filename alone keeps the existing localized bestiary name.
    "monster.tutorial.0":["dew-slime"],
    "monster.tutorial.1":["sprig"],
    "monster.tutorial.2":["dusk-bat"],
    "monster.tutorial.3":["hop-hare"],
    "field.calculus":["tangent-pincer"],
    "field.proofs":["proof-medusa"],
    "field.discrete":["binary-treant", "이진나무", "Binary Treant"],
    "field.ode":["phase-wisp"],
    "field.prob-intro":["chance-drake"],
    "field.intro-linear":["basis-owl"],
    "monster.analysis.0":["analysis-medusa", "해파리", "Medusa"],
    "monster.analysis.1":["analysis-glassfin", "유리어", "Glassfin"],
    "monster.analysis.2":["limit-slime", "극한 슬라임", "Limit Slime"],
    "monster.analysis.3":["analysis-viper", "뱀", "Viper"],
    "field.basic-analysis":["limit-shell-guardian", "수렴껍질 수호자", "Limit Shell Guardian"],
    "field.complex":["contour-warden", "폐곡선 감시자", "Contour Warden"],
    "field.measure":["measure-leviathan", "측도의 리바이어던", "Measure Leviathan"],
    "continent.analysis":["cauchy", "오귀스탱 루이 코시", "Augustin-Louis Cauchy"],
    "monster.geometry.0":["hyperbolic-tortoise", "쌍곡 거북", "Hyperbolic Tortoise"],
    "monster.geometry.1":["geometry-drake", "비룡", "Drake"],
    "monster.geometry.2":["geometry-hop-hare", "점프토끼", "Hop Hare"],
    "monster.geometry.3":["trefoil-spider", "세잎매듭 거미", "Trefoil Spider"],
    "field.alg-top":["chain-link-sentinel", "사슬고리 파수꾼", "Chain-link Sentinel"],
    "field.diff-geom":["curvature-ram", "곡률의 산양", "Curvature Ram"],
    "field.point-set":["open-set-gatekeeper", "열린집합 문지기", "Open-set Gatekeeper"],
    "continent.geometry":["poincare", "앙리 푸앵카레", "Henri Poincaré"],
    "monster.algebra.0":["ideal-golem", "이데알 골렘", "Ideal Golem"],
    "monster.algebra.1":["galois-mimic", "갈루아 미믹", "Galois Mimic"],
    "monster.algebra.2":["algebra-dusk-bat", "밤날개", "Dusk Bat"],
    "monster.algebra.3":["algebra-silver-fang", "은갈기", "Silver Fang"],
    "field.commutative":["ideal-chain-colossus", "이데알 사슬 거상", "Ideal-chain Colossus"],
    "field.general-algebra":["operation-forgemaster", "연산의 대장장이", "Operation Forgemaster"],
    "continent.algebra":["noether", "에미 뇌터", "Emmy Noether"]
  };
  const GEAR=new Set(["weapon.analysis.0", "armor.analysis.0", "weapon.analysis.1", "armor.analysis.1", "weapon.analysis.2", "armor.analysis.2", "weapon.analysis.3", "armor.analysis.3", "continent.analysis", "weapon.geometry.0", "armor.geometry.0", "weapon.geometry.1", "armor.geometry.1", "weapon.geometry.2", "armor.geometry.2", "weapon.geometry.3", "armor.geometry.3", "continent.geometry", "weapon.algebra.0", "armor.algebra.0", "weapon.algebra.1", "armor.algebra.1", "weapon.algebra.2", "armor.algebra.2", "weapon.algebra.3", "armor.algebra.3", "continent.algebra"]);
  // Direction order of the 8-frame idle sheets (32×32 tiles).
  const DIRECTIONS=['south','south-east','east','north-east','north','north-west','west','south-west'];
  const DEFAULT_LOOK=PLAYERS[0][0];
  const records=new Map();
  // Tests set this to check the fallback, as if no image could be fetched.
  const off=()=>{ try { return localStorage.getItem('math-atlas-test-no-pixel')==='1' } catch { return false } };
  function load(src) {
    let r=records.get(src);
    if (!r) {
      r={img:new Image(),ok:false,failed:false,waiting:[]};
      records.set(src,r);
      r.img.decoding='async';
      r.img.onload=()=>{ r.ok=true; for (const fn of r.waiting.splice(0)) fn(r.img) };
      r.img.onerror=()=>{ r.failed=true; r.waiting.length=0 };
      if (off()) r.img.src='pixel/missing.png'; else r.img.src=src;
    }
    return r;
  }
  // The loaded image, or null (and the load starts). `then` runs once it loads.
  function image(src,then) {
    const r=load(src);
    if (r.ok) return r.img;
    if (then && !r.failed) r.waiting.push(then);
    return null;
  }
  const crop=new Map();
  // One 32×32 tile of a direction sheet, as a canvas.
  function tile(img,src,index) {
    const key=src+'#'+index;
    if (!crop.has(key)) {
      const c=document.createElement('canvas'); c.width=32; c.height=32;
      c.getContext('2d').drawImage(img,index*32,0,32,32,0,0,32,32);
      crop.set(key,c);
    }
    return crop.get(key);
  }
  const lookOf=id=>PLAYERS.find(p=>p[0]===id);
  const validLook=id=>typeof id==='string' && Boolean(lookOf(id));
  // A look's picture facing `direction`; looks without a sheet use their one standing pose.
  function player(id,direction='south',then) {
    const look=lookOf(id) || lookOf(DEFAULT_LOOK);
    if (look[3] && direction!=='south') {
      const src='pixel/players/'+look[0]+'-directions.png', img=image(src,then);
      return img ? tile(img,src,Math.max(0,DIRECTIONS.indexOf(direction))) : null;
    }
    return image('pixel/players/'+look[0]+'.png',then);
  }
  const looks=()=>PLAYERS.map(([id,ko,en,directional])=>({id,ko,en,directional}));
  const enemyName=id=>ENEMIES[id]?.length===3 ? ENEMIES[id].slice(1) : null;
  const enemy=(id,then)=>ENEMIES[id] ? image('pixel/enemies/'+ENEMIES[id][0]+'.png',then) : null;
  const gear=(id,then)=>GEAR.has(id) ? image('pixel/gear/'+id+'.png',then) : null;
  const hasGear=id=>GEAR.has(id);
  // Whether this look's picture has already failed to load.
  const failed=id=>Boolean(records.get('pixel/players/'+(lookOf(id)||lookOf(DEFAULT_LOOK))[0]+'.png')?.failed);
  return {looks,validLook,player,failed,enemy,enemyName,gear,hasGear,DEFAULT_LOOK,DIRECTIONS};
})();
