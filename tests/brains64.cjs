// Headless deployment through the shipped script chain. No mock enemy, aim or movement functions.
const fs=require('fs');
const {run,c}=Function('require',fs.readFileSync('tests/quick60.cjs','utf8')
 .split('const original=')[0]+';return {run,c}')(require);
c.document.visibilityState='visible';
run(`(()=>{
const ai=Q64Brains,dt=1/60;
const tick=n=>{for(let f=0;f<n;f++)update(dt)};
function deploy(i){
 const c=Q4H.make(i);Object.assign(c,{mod:'thuong',boss:false,evt:'none'});
 ldAccepted=false;ldContract=c;chosen=0;ldGearChoice='medkit';ldDeploy();
 assert(ldAccepted&&mode==='play'&&!Q59Tap.active);
 assert.equal(ldContract.rank,LD_RANKS[i]);
 Q4.spawns=[];Q4.waves=[];Q4.R={x0:0,y0:0,x1:1400,y1:1100};
 boss=null;enemies=[];ldEvent=ldRival=null;ldLocations=[];
 buildings=[];Q444LivingWorld.state.npcs=[];crystals=[];heals=[];specimens=[];
 Object.assign(player,{x:600,y:500,inv:60,dx:1,dy:0});
}
function make(type,x,y,props={}){
 const e=q4Reinforce(q4Enemy(type,x,y,enemies.length),q4Challenge());
 if(!e.ai&&!e.qAI)e.qKind=null;
 enemies.push(Object.assign(e,{stun:0,lwSpawn:0,atk:5,cool:5},props));
 return e;
}
let prev=0;
for(let i=0;i<7;i++){
 deploy(i);
 const a=make('crawler',422,500),l=make('crawler',365,500),r=make('crawler',365,500);
 const h=make('hu-tieu',670,500),fly=make('fly',650,500);
 const frozen=make('crawler',610,505,{frozen:8,stun:8});
 const entering=make('crawler',640,505,{lwSpawn:2,stun:2});
 tick(60);
 assert.equal(ai.inspect(a).role,'point');
 assert(l.y>506&&r.y<494,'different flanking lanes '+ldContract.rank);
 assert(h.x>685&&fly.x>663,'ranged withdrawal');
 assert(!ai.inspect(frozen)&&!ai.inspect(entering));
 assert.equal(frozen.x,610);assert.equal(entering.x,640);
 const extra=5-a.atk-(1+q4Challenge().recovery/100);
 assert(extra>prev,'rank pressure '+ldContract.rank);prev=extra;
 assert(Math.abs(h.cool-a.atk)<1e-6,'matching Hem and regular recovery');
 // The point dies and another takes over.
 a.dead=true;tick(17);
 assert([l,r].some(e=>ai.inspect(e).role==='point'));
}
// Count actual melee attempts while the test hero is invulnerable. A hit
// must restart its normal timer and subsequent attempts arrive sooner on S.
const periods=[];
for(const i of [0,6]){
 deploy(i);
 const striker=make('crawler',575,500,{atk:0});
 tick(1);assert.equal(striker.atk,1.15);
 let frames=0;
 do{tick(1);frames++}while(striker.atk<1.15&&frames<90);
 assert(frames<Math.ceil(1.15*60/(1+q4Challenge().recovery/100)));
 periods.push(frames);
}
assert(periods[0]>periods[1]);
// A whiffed three-swing combo makes even a lone attacker leave the centre line.
deploy(0);
const duelist=make('crawler',335,500);
for(let k=0;k<3;k++){attack();tick(39)}
assert.equal(ai.inspect(duelist).swings,3);
assert(Math.abs(duelist.y-500)>3,'sidestep the repeated strike');
tick(60);assert.equal(ai.inspect(duelist).swings,0,'combo response expires');
deploy(6);
const cart=make('hu-tieu',520,500,{cool:.5}),spit=make('spit',390,500,{cool:.5});
keys.s=true;tick(31);
assert.equal(cart.st,'warn');assert.equal(spit.st,'aim');
const locked={...cart.cast.target};
assert(locked.y>player.y+5,'cart anticipates actual movement');
assert(spit.aimA>Math.atan2(player.y-spit.y,player.x-spit.x),'lead volley');
keys.s=false;keys.w=true;tick(27);
assert.deepEqual(cart.cast.target,locked);
const angle=spit.aimA;
tick(8);assert.equal(spit.aimA,angle,'no retarget in last 200ms');
keys.w=false;cart.stun=.3;tick(1);assert(!cart.cast,'stun still cancels');
deploy(5);
const watcher=make('kim',720,620,{qNext:areaTime+20});
dash();tick(53);assert(!ai.inspect(watcher).repeat);
dash();tick(3);assert(ai.inspect(watcher).repeat,'aligned dashes remembered');
assert(ai.inspect(watcher).lead.x>25);
tick(51);player.dx=-1;dash();tick(2);
assert(!ai.inspect(watcher).repeat,'reversing breaks prediction');
buildings=[{x:100,y:550,w:1000,d:28,solid:true}];tick(1);
assert(!ai.inspect(watcher),'cover wipes memory');
buildings=[];tick(1);assert.equal(ai.inspect(watcher).time,dt);
const visitor=make('crawler',610,501,{meteor64:true});
const infected=make('crawler',610,501,{infected64:true});
tick(20);assert(!ai.inspect(visitor)&&!ai.inspect(infected));
// Boss pressure is idle-only. Intro and warnings retain the original clock.
deploy(6);
boss={x:780,y:500,hp:850,max:850,awake:true,action:'idle',timer:8,stun:0,marked:0,frozen:0,flash:0};
tick(125);const t=boss.timer;tick(12);
assert(t-boss.timer>.2*(1+q4Challenge().recovery/100));
boss.action='warn';boss.timer=.85;tick(18);
assert(Math.abs(boss.timer-.55)<1e-6);
menu();mode='select';Q59Tap.start();tick(45);
assert(Q59Tap.active&&Q4.spec.practice&&enemies.length&&enemies.every(e=>!ai.inspect(e)));
console.log('PASS 6.4 tactical AI • F–S, pressure, flanks, spacing, predictive aim, dodge memory, cover, exclusions, bosses and practice');
})()`);
