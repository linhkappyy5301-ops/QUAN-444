const fs=require('fs'),vm=require('vm'),assert=require('assert');
const store=new Map(),els=new Map();let noop=()=>{};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(t,k)=>t[k]||noop,set:(t,k,v)=>(t[k]=v,true)});
function el(id){if(!els.has(id))els.set(id,{id,style:{},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getContext:()=>ctx,addEventListener:noop,getAttribute:()=>'',querySelector:()=>el('sub'),play:()=>Promise.resolve(),pause:noop,src:'',textContent:'',innerHTML:'',getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})});return els.get(id)}
const c=vm.createContext({console,document:{getElementById:el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el('temp')},window:{addEventListener:noop},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},Image:class{},requestAnimationFrame:noop,confirm:()=>true,Math,Date,setTimeout:noop,clearTimeout:noop,assert});
for(const p of ['living','game','contracts25','district25','ui444','music444'])vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`
for(let zone=0;zone<2;zone++){
 initBuildings(zone);
 let visited=new Set(),queue=[[420,380]];visited.add('420,380');
 for(let i=0;i<queue.length;i++){let [x,y]=queue[i];for(let [dx,dy] of [[20,0],[-20,0],[0,20],[0,-20]]){let a=x+dx,b=y+dy,key=a+','+b;if(clearAt(a,b,16)&&!visited.has(key)){visited.add(key);queue.push([a,b])}}}
 let pts=[...C_POS,...S_POS,...E_POS,...SHOP_POS,[EXIT.x,EXIT.y]];
 for(let [x,y] of pts){assert(clearAt(x,y,15),'blocked '+x+','+y);assert(queue.some(([a,b])=>Math.hypot(a-x,b-y)<29),'unreachable '+x+','+y)}
 console.log('Map '+zone+': '+visited.size+' connected cells; '+pts.length+' objectives and shops reachable');
}
for(let i=0;i<200;i++){for(let rank of ['A','S']){let c=ldMake(rank,i);assert(c.rank===rank&&c.c<=6&&c.s<=4&&c.k<=14);assert(ldNPC(c.npc));assert(c.zone===0||c.zone===1)}}
ldContract=ldMake('A');ldAccepted=true;reset(ldContract.zone);ldPlaceLocations();mode='play';let ox=player.x,oy=player.y;keys={d:true};update(.035);assert(player.x>ox&&player.y>oy);keys={};let target=enemies[0];target.x=player.x+40;target.y=player.y;let hp=target.hp;attack();assert(target.hp<hp);support(1);assert(buffs.length===1);support(2);assert(shield>0&&target.frozen>0);ldFireEvent();draw(1);
let xu=LD.coins,done=LD.completed,npc=ldContract.npc,trust=ldTrust(npc);found=ldContract.c;archive=Array.from({length:ldContract.s},(_,k)=>({name:'TEST'+k,type:'TEST',desc:'test'}));kills=ldContract.k;if(boss)boss.dead=true;assert(ldReady());ldComplete(true);assert(LD.coins>xu&&LD.completed===done+1&&ldTrust(npc)===trust+1);let saved=ldRead(JSON.parse(localStorage.getItem('qt444-living-v1')));assert(saved.trust[npc]===trust+1&&saved.completed===done+1);let cash=LD.coins;ldComplete(true);assert(LD.coins===cash);
// ui444: path finding, tap-to-move and grid stepping
reset(0);ldPlaceLocations();mode='play';let path=u4FindPath(player,EXIT);assert(path&&path.length>1,'no path to exit');for(let w of path)assert(clearAt(w.x,w.y,14));assert(u4Go({x:900,y:855}));for(let i=0;i<600&&U4.path;i++)update(.03);assert(!U4.path&&dist(player,{x:900,y:855})<30,'tap-to-move did not arrive');
U4.grid=true;U4.step=null;keys={d:true};let gx=player.x;for(let i=0;i<40;i++)update(.03);keys={};for(let i=0;i<30;i++)update(.03);assert(player.x!==gx,'grid did not move');assert(Math.abs((player.x-22)%44)<1&&Math.abs((player.y-22)%44)<1,'grid not snapped '+player.x+','+player.y);U4.grid=false;
assert(u4SkillInfo('attack').rows.length===3&&u4SkillInfo('sup2').rows.length>=2&&u4SkillInfo('over'));draw(2);
console.log('ui444: path, tap-to-move, grid snap, skill info checked');
assert(window.Q4Music&&Object.keys(window.Q4Music.PLAYLIST).every(k=>window.Q4Music.PLAYLIST[k].every(id=>window.Q4Music.TRACKS[id]&&(window.Q4Music.TRACKS[id].file||window.Q4Music.SONG[id]))));mode='play';stage=1;if(boss)boss.dead=true;enemies.forEach(e=>e.dead=true);assert(window.Q4Music.sceneOf()==='b3');stage=0;assert(window.Q4Music.sceneOf()==='street');enemies[0].dead=false;enemies[0].hp=50;enemies[0].x=player.x+50;enemies[0].y=player.y;assert(window.Q4Music.sceneOf()==='street');enemies[0].hp=40;assert(window.Q4Music.sceneOf()==='combat');mode='menu';assert(window.Q4Music.sceneOf()==='menu');console.log('music: '+Object.keys(window.Q4Music.TRACKS).length+' tracks, scene selection checked');
console.log('400 generated contracts checked, movement, hits, support, drawing, rewards, duplicate reward protection and save checked');
`,c);
