const fs=require('fs'),vm=require('vm'),assert=require('assert');
const store=new Map(),els=new Map();let noop=()=>{};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(t,k)=>t[k]||noop,set:(t,k,v)=>(t[k]=v,true)});
function el(id){if(!els.has(id))els.set(id,{id,style:{},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getContext:()=>ctx,addEventListener:noop,getAttribute:()=>'',querySelector:()=>el('sub'),play:()=>Promise.resolve(),pause:noop,src:'',textContent:'',innerHTML:'',getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})});return els.get(id)}
const c=vm.createContext({console,document:{getElementById:el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el('temp')},window:{addEventListener:noop},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},Image:class{},requestAnimationFrame:noop,confirm:()=>true,Math,Date,setTimeout:noop,clearTimeout:noop,assert});
for(const p of ['living','game','contracts25','district25','ui444','q444-rules','q444-next','q444-frontier'])vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`
const F=Q444Frontier, Q=Q444Next, R=Q444Rules;
for(let zone=2;zone<=3;zone++){
 const data=F.maps[zone];ldContract=ldMake('A');ldContract.zone=zone;ldAccepted=true;chosen=0;reset(zone);ldPlaceLocations();mode='play';
 assert.equal(level.name,data.name);assert.equal(specimens.length,4);assert.equal(crystals.length,6);assert.equal(enemies.length,14);
 const pts=[...crystals,...specimens,...heals,...enemies,...ldLocations,...Q.state.people,EXIT,player];
 for(const p of pts){assert(clearAt(p.x,p.y,15),'blocked '+data.name+' '+p.x+','+p.y);assert(u4FindPath(player,p)!==null,'unreachable '+p.x+','+p.y)}
 for(const kind of Object.keys(F.kinds))assert(enemies.some(e=>e.qKind===kind),kind+' missing');
 draw(1);console.log(data.name+': '+pts.length+' reachable positions, 4 new types, render pass');
}
for(let i=0;i<100;i++)for(const filter of [null,'A','S']){
 const offers=ldRoll(filter);assert(offers.some(o=>o.zone===2)&&offers.some(o=>o.zone===3)&&offers.some(o=>o.zone<2));
 assert(offers.every(o=>filter?o.rank===filter:o.rank==='A'||o.rank==='S'));
 assert(offers.every(o=>o.c<=6&&o.s<=4&&o.k<=14&&LEVELS[o.zone]&&ldNPC(o.npc)));
}
console.log('300 contract boards (900 offers) validated');
chosen=0;ldContract=null;ldAccepted=false;reset(2);mode='play';keys={};U4.grid=false;LD.aid=false;ldEvent=null;ldRival=null;
function setup(id,x,y){
 enemies.forEach(e=>e.dead=true);
 const e=enemies.find(e=>e.qKind===id);assert(e,id);Object.assign(e,{x,y,baseX:x,baseY:y,dead:false,stun:0,frozen:0,marked:0,qState:'idle',qNext:0,qTime:0,hp:200,max:200,qStrike:false});
 Object.assign(player,{x:425,y:373,z:0,inv:0,dash:0,ground:true});party[active].hp=party[active].maxhp;party[active].energy=100;shield=0;F.state.snare=0;F.state.fields=[];projectiles=[];areaTime=25;
 assert(visible(e,player),id+' LOS');return e;
}
let e=setup('kim',650,373);F.tickEnemy(e,.01);assert.equal(e.qState,'aim');const target=e.qTarget;assert.equal(projectiles.length,0);player.y=410;F.tickEnemy(e,.9);assert.equal(projectiles.length,1);assert(Math.abs(projectiles[0].vy)<1,'shot remains aimed at telegraph not player');assert(target.y===373);
e=setup('vo',550,373);F.tickEnemy(e,.01);assert.equal(e.qState,'crouch');F.tickEnemy(e,.7);assert.equal(e.qState,'leap');assert(e.x>500);const hp=party[active].hp;for(let i=0;i<10;i++)F.tickEnemy(e,.025);assert(e.x<520,'pouncer jumps forward');assert(party[active].hp<hp&&F.state.snare>0,'pounce applies damage and short snare');assert.equal(player.inv>0,true);
e=setup('vo',550,373);F.tickEnemy(e,.01);F.tickEnemy(e,.7);player.y=445;for(let i=0;i<25;i++)F.tickEnemy(e,.025);assert.equal(party[active].hp,party[active].maxhp,'sidestepping fixed landing avoids pounce');
e=setup('mai',515,373);F.tickEnemy(e,.01);assert.equal(e.qState,'guard');hitEnemy(e,100);assert(e.hp>150&&e.hp<170,'guard reduces incoming damage');F.tickEnemy(e,1);assert.equal(e.qState,'slam');F.tickEnemy(e,.5);assert(party[active].hp<party[active].maxhp);const h=e.hp;hitEnemy(e,40);assert.equal(e.hp,h-40,'open armor receives normal damage');
e=setup('nhieu',620,373);F.tickEnemy(e,.01);assert.equal(e.qState,'cast');F.tickEnemy(e,1);assert.equal(F.state.fields.length,1);party[active].energy=65;update(.2);assert(party[active].energy<65,'field drains energy');player.y=460;const en=party[active].energy;update(.2);assert(party[active].energy>en,'leaving zone avoids drain');
for(const id of Object.keys(F.kinds)){assert(R.byId[id]);let target=setup(id,485,373);scanCD=0;scan();assert(Q.scans().includes(id),'scan '+id);assert(LD.cards.includes(id));assert(JSON.parse(localStorage.getItem('qt444-dossier-v2'))[id])}
const v=R.calculate(R.byId.kim,'attack',R.byId.vo,'guard',{history:[],mask:false},'Bến hàng 7');assert(v.notes.some(n=>n.includes('Ngắm chuẩn')));
console.log('PASS sniper locked aim, pounce hit and dodge, guard damage and slam, jammer energy field and dodge, four scan cards');
`,c);
