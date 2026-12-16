// Mission presentation only. tests/dem444.cjs covers the complete contract and save cycle.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const hooks={},played=[],timers=[];
function classes(){
 const set=new Set();
 return {add:n=>set.add(n),remove:n=>set.delete(n),contains:n=>set.has(n)};
}
const banner={classList:classes()},buttons=[0,1,2].map(i=>({classList:classes(),dataset:{track59:String(i)}}));
const scene={classList:classes(),querySelectorAll:()=>buttons,isConnected:true};
const c=vm.createContext({
 mode:'play',active:2,player:{},enemies:[],Q4:{idx:0},Q4DEM:{maps:[]},
 document:{addEventListener:(n,f)=>hooks[n]=f,getElementById:()=>banner,querySelector:()=>scene},
 setTimeout:(fn,ms)=>timers.push({fn,ms}),Q59Sound:{play:(id,hero,o)=>played.push([id,hero,o.stage])}
});
for(const src of ['dem444-data','saigon444-data','reel59'])vm.runInContext(fs.readFileSync('dist/'+src+'.js','utf8'),c);
c.Q4DEM.maps=c.Q4DEM_MAPS;
const reel=c.Q59Reel;
for(const [i,m] of c.Q4DEM.maps.entries()){
 c.Q4.idx=i;reel.enter({dem:true},i);reel.tick(.16,.19);
 assert.ok(banner.classList.contains('r59on')&&banner.innerHTML.includes(m.name));
 assert.deepEqual(played.pop(),['entry',2,i]);
 hooks.pointerdown({type:'pointerdown'});
 assert.equal(banner.classList.contains('r59on'),false);
 const person=c.Q444_SAIGON_PACK.actors.find(n=>n.id===m.npcs[0].id);
 const sheet=reel.resident(i,person,'Lời dẫn','Nhịp. “Lời thu.”');
 assert.match(sheet,/<q>Lời thu.<\/q>/u);
 assert.ok(sheet.includes('data-track59="'+i+'"')&&sheet.includes(person.asset));
 for(const path of sheet.matchAll(/(?:src="|url\()(assets\/[^)"]+)/g))assert.ok(fs.existsSync('dist/'+path[1]),path[1]);
}
reel.enter({dem:false},0);assert.ok(!banner.classList.contains('r59entry'));
for(let mask=0;mask<8;mask++){
 const view=reel.deck(mask);
 for(const m of view.matchAll(/<button[^>]*data-track59="(\d+)"[^>]*>/g)){
  assert.equal(m[0].includes('disabled'),!(mask&(1<<m[1])));
 }
}
c.mode='demReceipt';reel.listen(true);
assert.deepEqual(timers.map(x=>x.ms),[625,1250,1875]);
timers.splice(0).forEach(t=>t.fn());
assert.deepEqual(played.splice(0),[0,1,2].map(i=>['tape',2,i]));
reel.listen(true);buttons[2].onclick();timers.splice(0).forEach(t=>t.fn());
assert.deepEqual(played.splice(0),[['tape',2,0],['tape',2,2]]);
reel.listen(true);scene.isConnected=false;timers.splice(0).forEach(t=>t.fn());
assert.deepEqual(played,[['tape',2,0]]);
console.log('PASS reel59: three skippable slates, all tape combinations, synchronized replay and cancellation.');
