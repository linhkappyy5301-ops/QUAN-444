// Actual entry, stage queue, living crowd, attack, scan, defeat and exit hooks.
const fs=require('fs'),assert=require('assert');
const {run,c,pressEnter,ctx}=Function('require',fs.readFileSync('tests/quick60.cjs','utf8').split('const original=')[0]+';return {run,c,pressEnter,ctx}')(require);
c.document.visibilityState='visible';
let pixels=0;
ctx.fillRect=(x,y,w,h)=>{if(ctx.fillStyle==='#ebff64'){pixels++;assert([x,y,w,h].every(Number.isFinite))}};
pressEnter();
run(`(()=>{
 const I=Q64Infection,L=Q444LivingWorld.state;
 assert(I&&!I.state.seeded,'first tutorial protected');
 for(const special of [{practice:true},{boss:true},{dem:true},{song:0},{z:1},{special:true}])
  assert(!I.eligible(special,{rank:'F'}));
 for(const special of [{boss:true},{dem:true},{song:0},{special:true},{a5:'fin'},{a5:'tut'}])
  assert(!I.eligible({}, {rank:'S',...special}));
 let seed=1764;
 const orig=Math.random;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 try{
  const advance=(n,paint=false)=>{for(let i=0;i<n;i++){player.inv=2;update(1/30);if(paint&&i%10===0)draw(i/30)}};
  let natural=0;
  for(const rank of LD_RANKS){
   let tries=0;
   do{
    menu();ldContract={...ldMake(rank),zone:0,boss:false,evt:'none',c:4,s:2,k:5};
    ldDeploy();
   }while(!I.state.seeded&&++tries<30);
   assert(I.state.seeded,'native roll '+rank);
   assert.equal(I.state.cap,ldContract.ri<3?2:ldContract.ri<5?3:4);
   assert.equal(Q4.spawns.filter(v=>v.type===I.type).length,1);
   assert.equal(Q4.spawns.length+Q4.waves.flat().length,Q4.spec.kill);
   if(!Q4.spec.sg)assert(Q4.spawns.some(v=>Q62Hem.byId[v.type]));
   advance(50,true);
   const source=enemies.find(e=>e.infected64);
   assert(source&&source.ai&&!source.qAI&&!source.qKind&&source.lwSpawn>0);
   if(Q4.spec.sg)assert(enemies.some(e=>e.sg));
   advance(250);
   if(I.state.converted)natural++;
   assert(I.state.converted<=I.state.cap);
  }
  assert(natural>=3,'natural pursuit and spread');
  // Retain a genuine multi-room order and use an open street to check exact
  // distances, rescue, victim identity and inherited contagion deterministically.
  menu();ldContract={...ldMake('F'),zone:0,boss:false,evt:'none',c:4,s:2,k:5};
  ldDeploy();
  Q4.spawns=[];Q4.waves=[];enemies=[];Q4.clear=false;
  Q4.R={x0:0,y0:0,x1:1000,y1:1000};
  Q4.spec.sg=null;Q444Next.state.people=[];closestSample=null;specimens=[];crystals=[];
  buildings=[];L.npcs=[];ldLocations=[];ldRival=ldEvent=null;
  Object.assign(player,{x:330,y:500,inv:3});
  const citizen=(x,y,extra={})=>{
   const b={x,y,w:10,d:5,h:60,solid:false,sgActor:{name:'Dân',role:'vendor'},kind:'lwNPC',lw:{actor:{role:'vendor'},role:'vendor',face:1,
    homeX:x,homeY:y,panic:0,contact:0,phase:0},...extra};
   buildings.push(b);L.npcs.push(b);return b;
  };
  const protectedNPC=citizen(400,500,{kind:'sgnpc',record:0});
  const explorer=citizen(399,500,{sgActor:{role:'explorer'}});
  const a=citizen(415,500,{kind:'sgnpc'}),b=citizen(640,500);
  const first=I.spawn(400,500),arm=e=>Object.assign(e,{stun:0,cool:0,lwSpawn:0,frozen:0});
  arm(first);
  const before=JSON.stringify(LD.cards),bonus=ldEventBonus;
  scanCD=0;scan();assert(first.marked>0);assert.equal(JSON.stringify(LD.cards),before);
  arm(first);q4AI(first,player,.02);
  assert.strictEqual(first.bite64,a);assert(a.lw.gripped64);
  const p={x:a.x,y:a.y,z:1,life:1,enemy:false};
  assert(!Q444LivingWorld.projectile(p),'rescue shots can hit the grabbing zombie');
  mob25(first,.1);
  hitEnemy(first,1,false);assert(!a.lw.gripped64&&!first.bite64);
  assert.equal(I.state.converted,0);assert.equal(ldEventBonus,bonus);
  arm(first);q4AI(first,player,.02);first.frozen=.5;q4AI(first,player,.03);
  assert(!first.bite64&&!a.lw.gripped64);
  arm(first);q4AI(first,player,.02);
  const x=a.x,y=a.y;
  advance(22);assert(L.npcs.includes(a)&&a.lw.gripped64,'window to save');
  advance(19);assert(!L.npcs.includes(a)&&!buildings.includes(a));
  const second=enemies.find(e=>e.generation64===1);
  assert(second&&second.x===x&&second.y===y&&second.hp>0);
  assert.equal(I.state.converted,1);assert(!q4StageClear());
  hitEnemy(first,9999,false);
  Object.assign(b,{x:x+14,y});arm(second);q4AI(second,player,.01);
  assert.strictEqual(second.bite64,b);
  advance(44);
  assert(!buildings.includes(b)&&!L.npcs.includes(b));
  assert(L.npcs.includes(explorer)&&L.npcs.includes(protectedNPC));
  assert.equal(I.state.converted,2);
  const third=enemies.find(e=>e.generation64===2);
  assert(third);arm(third);
  const extra=citizen(third.x+10,third.y);q4AI(third,player,.04);
  assert(!third.bite64&&L.npcs.includes(extra),'cap even after the original dies');
  Object.assign(player,{x:third.x+30,y:third.y,inv:0,z:0});
  const hp=party[active].hp;
  q4AI(third,player,.01);assert.equal(third.st,'warn');assert.equal(party[active].hp,hp);
  q4AI(third,player,.6);assert(party[active].hp<hp);
  found=Q4.spec.needC;archive=Array.from({length:Q4.spec.needS},()=>({name:'Mẫu'}));
  assert(!q4StageClear());
  for(const e of enemies)if(!e.dead)hitEnemy(e,9999,false);
  assert(q4StageClear());assert.equal(JSON.stringify(LD.cards),before);
  Object.assign(player,{x:EXIT.x,y:EXIT.y});collect();if(mode==='perk')Q4K.api.choose(0);
  assert.equal(Q4.idx,1);assert.equal(I.state.converted,0);assert(!I.inspect().live);
  assert(!L.npcs.includes(extra)&&!buildings.includes(extra));
  console.log('PASS infection64 • F–S, '+natural+'/7 autonomous outbreaks, rescue, freeze, scan, chain, cap, damage, clear and transition');
 }finally{Math.random=orig}
})()`);
assert(pixels>0,'zombie art rendered');
