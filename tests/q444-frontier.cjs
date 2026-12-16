const fs=require('fs'),vm=require('vm'),assert=require('assert');
const store=new Map(),els=new Map();let noop=()=>{};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(t,k)=>t[k]||noop,set:(t,k,v)=>(t[k]=v,true)});
function el(id){if(!els.has(id))els.set(id,{id,style:{},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getContext:()=>ctx,addEventListener:noop,getAttribute:()=>'',querySelector:()=>el('sub'),play:()=>Promise.resolve(),pause:noop,src:'',textContent:'',innerHTML:'',getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})});return els.get(id)}
const c=vm.createContext({console,document:{getElementById:el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el('temp')},window:{addEventListener:noop},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},Image:class{},requestAnimationFrame:noop,confirm:()=>true,Math,Date,setTimeout:noop,clearTimeout:noop,assert});
for(const p of ['living','game','contracts25','district25','stages444','ui444','q444-rules','q444-next','q444-frontier','hopdong444','music444','nhac444'])vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`
const F=Q444Frontier, Q=Q444Next, R=Q444Rules;
// Alpha 5: Chợ Đêm (khu 2) và Bến Hàng (khu 3) là các ẢI trong hệ Qua ải, 4 quái mới nằm trong đợt quái.
const kinds=new Set();let rooms=0;
for(let zone=2;zone<=3;zone++){
 assert(LEVELS[zone]&&LEVELS[zone].name===F.maps[zone].name,'level '+zone);
 for(let i=0;i<30;i++){
  const rank=i%2?'S':'A';let c=ldMake(rank,i);for(let t=0;t<300&&c.zone!==zone;t++)c=ldMake(rank,i);assert.equal(c.zone,zone,'no contract for zone '+zone);
  ldContract=c;ldAccepted=true;const plan=q4MakePlan(c);assert(plan.length>=1&&plan.every(s=>s.zone===zone),'plan zone');Q4.plan=plan;
  for(let k=0;k<plan.length;k++){player={x:0,y:0,z:0};q4Enter(k);assert.equal(Q4.zone,zone);const cells=q4Flood();
   const reach=(x,y,w)=>assert(cells.some(([a,b])=>Math.abs(a-x)<=21&&Math.abs(b-y)<=21),'unreachable '+w+' zone '+zone);
   reach(EXIT.x,EXIT.y,'exit');for(const o of crystals)reach(o.x,o.y,'crystal');for(const o of specimens)reach(o.x,o.y,'specimen');for(const o of Q4.spawns)reach(o.x,o.y,'spawn');for(const n of Q.state.people)reach(n.x,n.y,'resident');
   for(const s of Q4.spawns)kinds.add(s.type);for(const w of Q4.waves)for(const t of w)kinds.add(t);rooms++}
 }
}
for(const id of Object.keys(F.kinds))assert(kinds.has(id),id+' never spawns in market/port');
console.log('Chợ Đêm + Bến Hàng: '+rooms+' rooms reachable, kinds '+[...kinds].sort().join(','));
for(let i=0;i<100;i++)for(const filter of [null,'A','S']){
 const offers=ldRoll(filter);assert.equal(new Set(offers.map(o=>o.zone)).size,3,'3 different zones');
 assert(offers.every(o=>filter?o.rank===filter:LD_RANKS.includes(o.rank)&&o.ri<=Q4H.cap(ldRank())));
 assert(offers.every(o=>o.c<=6&&o.s<=4&&o.k<=14&&LEVELS[o.zone]&&ldNPC(o.npc)));
 assert.equal(new Set(offers.map(o=>o.npc)).size,3,'3 different clients');
}
console.log('300 contract boards (900 offers) validated: 3 zones, 3 clients each');
// AI: mỗi loại có báo trước, ra đòn, hồi; đặt quái trong một ải Chợ Đêm thật
chosen=0;let c=ldMake('A');for(let t=0;t<300&&c.zone!==2;t++)c=ldMake('A');ldContract=c;ldAccepted=true;reset(2);mode='play';keys={};U4.grid=false;LD.aid=false;ldEvent=null;ldRival=null;
function lane(){const R=Q4.R;for(let y=R.y0+40;y<R.y1-120;y+=8)for(let x=R.x0+40;x<R.x1-280;x+=8){let ok=true;for(let dx=0;dx<=260&&ok;dx+=10)for(let dy=0;dy<=95&&ok;dy+=8)if(!clearAt(x+dx,y+dy,18))ok=false;if(ok)return {x,y}}return null}
const Ln=lane();assert(Ln,'no open lane in market room');
function setup(id,dx,y0){
 enemies.forEach(e=>e.dead=true);Q4.spawns=[];Q4.waves=[];
 const x=Ln.x+dx,y=Ln.y;const e=q4Enemy(id,x,y,0);enemies.push(e);Object.assign(e,{x,y,baseX:x,baseY:y,dead:false,stun:0,frozen:0,marked:0,qState:'idle',qNext:0,qTime:0,hp:200,max:200,qStrike:false});
 Object.assign(player,{x:Ln.x,y:Ln.y,z:0,inv:0,dash:0,ground:true});party[active].hp=party[active].maxhp;party[active].energy=100;shield=0;F.state.snare=0;F.state.fields=[];projectiles=[];areaTime=25;
 assert(visible(e,player),id+' LOS');return e;
}
const Y=Ln.y;
let e=setup('kim',225);F.tickEnemy(e,.01);assert.equal(e.qState,'aim');const target=e.qTarget;assert.equal(projectiles.length,0);player.y=Y+37;F.tickEnemy(e,.9);assert.equal(projectiles.length,1);assert(Math.abs(projectiles[0].vy)<1,'shot remains aimed at telegraph not player');assert(target.y===Y);
e=setup('vo',125);F.tickEnemy(e,.01);assert.equal(e.qState,'crouch');F.tickEnemy(e,.7);assert.equal(e.qState,'leap');assert(e.x>Ln.x+75);const hp=party[active].hp;for(let i=0;i<10;i++)F.tickEnemy(e,.025);assert(e.x<Ln.x+95,'pouncer jumps forward');assert(party[active].hp<hp&&F.state.snare>0,'pounce applies damage and short snare');assert.equal(player.inv>0,true);
e=setup('vo',125);F.tickEnemy(e,.01);F.tickEnemy(e,.7);player.y=Y+72;for(let i=0;i<25;i++)F.tickEnemy(e,.025);assert.equal(party[active].hp,party[active].maxhp,'sidestepping fixed landing avoids pounce');
e=setup('mai',90);F.tickEnemy(e,.01);assert.equal(e.qState,'guard');hitEnemy(e,100);assert(e.hp>150&&e.hp<170,'guard reduces incoming damage');F.tickEnemy(e,1);assert.equal(e.qState,'slam');F.tickEnemy(e,.5);assert(party[active].hp<party[active].maxhp);const h=e.hp;hitEnemy(e,40);assert.equal(e.hp,h-40,'open armor receives normal damage');
e=setup('nhieu',195);F.tickEnemy(e,.01);assert.equal(e.qState,'cast');F.tickEnemy(e,1);assert.equal(F.state.fields.length,1);party[active].energy=65;update(.2);assert(party[active].energy<65,'field drains energy');player.y=Y+87;const en=party[active].energy;update(.2);assert(party[active].energy>en,'leaving zone avoids drain');
for(const id of Object.keys(F.kinds)){assert(R.byId[id]);setup(id,60);scanCD=0;scan();assert(Q.scans().includes(id),'scan '+id);assert(LD.cards.includes(id));assert(JSON.parse(localStorage.getItem('qt444-dossier-v2'))[id])}
const v=R.calculate(R.byId.kim,'attack',R.byId.vo,'guard',{history:[],mask:false},'Bến hàng 7');assert(v.notes.some(n=>n.includes('Ngắm chuẩn')));
draw(1);
console.log('PASS sniper locked aim, pounce hit and dodge, guard damage and slam, jammer energy field and dodge, four scan cards');
`,c);
