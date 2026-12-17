// Run from the project root. Exercise the same entry point and script chain as Enter.
const fs=require('fs'),assert=require('assert');
const {run,c,pressEnter,ctx}=Function('require',fs.readFileSync('tests/quick60.cjs','utf8').split('const original=')[0]+';return {run,c,pressEnter,ctx}')(require);
if(!c.Q62Hem)run(fs.readFileSync('dist/hem62.js','utf8'));
c.document.visibilityState='visible';
const images=new Set();
ctx.drawImage=(im,...a)=>{if(im.src?.includes('hem62')){images.add(im.src);assert(a.every(Number.isFinite))}};
pressEnter();
run(`
assert.equal(mode,'play');
assert.equal(Q62Hem.list.length,10);
assert.equal(new Set(Q62Hem.list.map(m=>m.call)).size,10);
assert(Q4.spawns.some(s=>Q62Hem.byId[s.type]),'first contract');
assert.equal(Q4.spawns.length+Q4.waves.flat().length,Q4.spec.kill);
for(let f=0;f<85;f++)update(1/30);
assert(enemies.some(e=>e.hem62));
draw(3);
for(const rank of LD_RANKS){
 menu();ldContract={...ldMake(rank),zone:2,boss:false};ldDeploy();
 if(Q4.spec.sg){Q4.spec.sg=null;Q4.spec.theme='cho';q4Enter(0)}
 assert.equal(mode,'play');
 assert(Q4.spawns.some(s=>Q62Hem.byId[s.type]),rank);
 assert.equal(Q4.spawns.length+Q4.waves.flat().length,Q4.spec.kill);
}
for(const spec of [{practice:true},{sg:'hem-khoi-444'},{dem:true},{boss:true},{song:0}])assert(!Q62Hem.eligible(spec,ldContract));
for(const contract of [{song:0},{a5:'fin'},{dem:true}])assert(!Q62Hem.eligible({}, {...ldContract,...contract}));
Q4.spawns=[];Q4.waves=[];boss=null;ldLocations=[];ldRival=null;buildings=[];specimens=[];crystals=[];
Q4.R={x0:0,y0:0,x1:1000,y1:1000};ixCam=500;iyCam=500;
const beforeCards=JSON.stringify(LD.cards),oldHurt62=hurt;
let hits62=0;
hurt=n=>{hits62++;assert(n>0)};
for(const m of Q62Hem.list){
 assert(fs.existsSync('dist/'+m.src));
 const make=()=>{
  projectiles=[];hits62=0;
  Object.assign(player,{x:570,y:500,z:0,inv:0});
  const e=q4Enemy(m.id,500,500,0);
  enemies=[e];assert.equal(e.type,m.id);assert.equal(Q59Size.height(e),m.height);
  assert(e.lwSpawn>0);mob25(e,0);Object.assign(e,{lwSpawn:0,cool:0,stun:0});
  q4AI(e,player,.01);assert.equal(e.st,'warn');mob25(e,0);
  q4AI(e,player,m.wind-.04);assert.equal(e.st,'warn');mob25(e,.2);
  assert(!hits62&&!projectiles.length,'no early hit');return e;
 };
 let e=make();e.stun=.3;q4AI(e,player,.01);assert(!e.cast);
 e=make();player.y+=205;
 for(let j=0;j<38;j++){q4AI(e,player,1/30);mob25(e,j/30)}
 assert.equal(hits62,0,'can dodge '+m.id);
 e=make();
 for(let j=0;j<38;j++){q4AI(e,player,1/30);mob25(e,j/30)}
 assert.equal(e.st,'move',m.id);
 if(m.id==='kem-dao'||m.id==='lu-ga')assert.equal(projectiles.length,m.id==='kem-dao'?3:8);
 else assert(hits62>=1,m.id+' contact');
 e=make();scanCD=0;scan();assert(Q62Hem.seen.has(e.hem62),m.id);
 assert(Q62Hem.dossier().includes(m.tip));
 const k=kills;hitEnemy(e,9999,false);assert.equal(kills,k+1);
}
hurt=oldHurt62;
assert.equal(JSON.parse(localStorage.getItem('qt444-hem62-v1')).length,10);
assert.equal(JSON.stringify(LD.cards),beforeCards);
showArchive(true);
`);
assert.equal(images.size,10);
console.log('PASS • Hẻm 6.2 • 10 spawns, drawings, warning locks, strikes, interruptions, kills and scans • F–S');
