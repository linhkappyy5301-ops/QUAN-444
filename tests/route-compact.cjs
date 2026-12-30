const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(process.argv[2]||__dirname+'/../11/choi/route786.js','utf8');
const ids=['satnung','aomua','deplao','dasat','radio','comsuon','giosong','timdap','denpin','kimthu'];
function run({low=false,fixed=false,blocked=false,seed=0.45,opts={},prior=[],atlas=false,completed=0}={}){
 const box={open:false,html:'',setAttribute(){},close(){this.open=false},showModal(){this.open=true},querySelector(){return {focus(){}}},set innerHTML(s){this.html=s}};
 let writes=[], advances=0,effects=[],rolls=0,persist=JSON.stringify(prior);
 const m=Object.create(Math);m.random=()=>{rolls++;return seed};
 const room={i:0,n:2,theme:'hem',kill:3},next={i:1,n:2,theme:'kenh',kill:5,kinds:[],boss:fixed,...opts};
 const LD={coins:211,crystals:4,completed};const contract={rank:'F',ri:0,k:4,coins:100,...opts};
 const g={Math:m,document:{createElement:k=>k==='dialog'?box:{setAttribute(){},hidden:false},body:{append(){}},querySelector:()=>null},Q98Save:{local:{getItem:()=>persist,setItem:(k,v)=>{persist=v;writes.push([k,v])}}},mode:'play',LD,ldContract:contract,ldAccepted:true,ldRewarded:false,ldEventBonus:0,
  Q4:{idx:0,zone:0,plan:[room,next],spec:room,clear:true,onEnter:[]},q4Final:()=>false,q4Advance(){advances++;g.Q4.idx=1;g.Q4.spec=next},q4StageClear:()=>true,update(){},draw(){},ldObjective(){return [{label:'Hạ dị thể',need:contract.k}]},q4Enemy(){return {}},party:[{hp:low?20:90,maxhp:100}],active:0,LD_RANKS:['F','E','D','C','B','A','S'],Q4K:{api:{PERKS:ids.map(id=>({id,on(){effects.push(id)}})),reset(){}},picks:{}},Q80Director:{allowRoute(s,id){return !blocked||!['rescue','radio','shadow','hunters','meteor','drain'].includes(id)}},Q81Atlas:atlas?{ordinary:()=>true,maps:Object.fromEntries(['phao81','mai81','cho81','lo81','rap88','lan88','da88','bong88'].map(id=>[id,{zone:0,kinds:[]}]))}:undefined,Q98Turn:{plate:()=>''},addEventListener(){},clearKeys(){},u4Cancel(){},last:0};
 vm.runInNewContext(source,g);g.q4Advance();assert(box.open);
 function cards(){return [...box.html.matchAll(/data-route="(\d+)" data-action="([^"]+)" class="([^"]+)"/g)].map(m=>({i:+m[1],id:m[2],type:m[3]}))}
 function pick(i){box.onclick({target:{closest(k){return k==='.stay98'?null:k==='[data-route]'?{dataset:{route:String(i)}}:null}}})}
 return {box,g,next,contract,cards,pick,effects,writes,get advances(){return advances},get rolls(){return rolls}}
}
let count=0;
for(const low of [false,true])for(const blocked of [false,true])for(let i=1;i<=99;i++){
 const x=run({low,blocked,seed:i/100});
 const [a,b]=x.cards();assert.equal(x.cards().length,2);
 assert.ok((low?['rice','bandage','market']:['repair','market']).includes(a.id),JSON.stringify(a));
 assert.ok(!['repair','market','rice','bandage','plate','film'].includes(b.id),JSON.stringify(b));
 assert.match(x.box.html,low?/HỒI SỨC/:/LỐI NGẮN/);assert.match(x.box.html,/MẠO HIỂM/);
 assert.equal(x.g.LD.coins,211);assert.equal(x.g.ldEventBonus,0);
 if(blocked)assert.ok(!['rescue','radio','shadow','hunters','meteor','drain'].includes(b.id));
 x.pick(0);assert.equal(x.advances,1);assert.equal(x.effects.length,1);assert.equal(x.g.LD.coins,211);assert.equal(x.g.ldEventBonus,x.next.route786.pay);
 assert.ok(x.next.kill>=1);x.pick(0);assert.equal(x.advances,1);assert.equal(x.g.ldEventBonus,x.next.route786.pay);
 count++;
}
const healthy=run(),safe=healthy.cards()[0];healthy.pick(0);assert.ok(healthy.next.kill<5);assert.equal(healthy.next.route786.id,safe.id);
const risk=run();risk.pick(1);assert.equal(risk.advances,1);assert.equal(risk.effects.length,1);assert.equal(risk.g.LD.coins,211);
// Full rank range, map-specific routes, recent-history suppression and native
// boss/story filters. This is not a balance simulation of combat outcomes.
const variants=new Set();
for(const [ri,rank] of ['F','E','D','C','B','A','S'].entries())for(let i=1;i<=99;i++){
 const x=run({seed:i/100,atlas:true,prior:i%2?['radio','drain','rush','shadow']:[],opts:{rank,ri}});
 const [a,b]=x.cards();assert.ok(['repair','market'].includes(a.id));assert.ok(!['repair','market','rice','bandage','plate','film'].includes(b.id));variants.add(b.id);
 x.pick(1);assert.equal(x.advances,1);assert.equal(x.g.LD.coins,211);assert.equal(x.g.ldEventBonus,x.next.route786.pay);count++;
}
assert.ok(variants.size>=10,JSON.stringify([...variants]));
const authored=run({fixed:true});assert.doesNotMatch(authored.box.html,/LỐI NGẮN|MẠO HIỂM/);authored.pick(0);assert.equal(authored.next.kill,5);
const story=run({opts:{a5:'tut'}});assert.doesNotMatch(story.box.html,/LỐI NGẮN|MẠO HIỂM/);
const arena=run({opts:{arena999:true}});assert.doesNotMatch(arena.box.html,/LỐI NGẮN|MẠO HIỂM/);
const back=run();const firstDraw=back.cards();back.box.oncancel({preventDefault(){}});back.g.q4Advance();assert.deepEqual(back.cards(),firstDraw);assert.equal(back.writes.length,1);
console.log('PASS',count,'ordinary route draws across HP, RNG and event constraints; true shortcut; native perk/pay once; no wallet change until win, cancel/reopen no reroll, authored/boss/arena unchanged');

function rec(x){return +x.box.html.match(/data-route="(\d+)" data-action="[^"]+" class="[^"]+" data-recommended="true"/)?.[1]}
const novice=run({completed:0});assert.equal(rec(novice),0);
const low=run({completed:100,low:true});assert.equal(rec(low),0);assert.match(low.box.html,/HỒI SỨC/);
let experienced=false;
for(let i=1;i<=99;i++){
 const x=run({completed:10,seed:i/100,atlas:true});
 assert.equal((x.box.html.match(/Khuyên chọn/g)||[]).length,1);
 assert.equal((x.box.html.match(/<small>/g)||[]).length,2);
 assert.equal((x.box.html.match(/<em>/g)||[]).length,2);
 assert.ok(!x.box.html.includes('Lối ngắn hoặc hồi sức'));
 const offered=x.cards(),choice=rec(x);
 assert.ok(choice===0||choice===1);
 if(choice===1)experienced=true;
 x.pick(choice);
 assert.equal(x.advances,1);assert.equal(x.g.ldEventBonus,x.next.route786.pay);
 const currency=x.next.route786.bonus?'Xong việc +'+x.next.route786.bonus+' xu':x.next.route786.pay?(x.next.route786.pay>0?'+':'−')+Math.abs(x.next.route786.pay)+' xu khi thắng':null;
 if(currency)assert.ok(x.box.html.includes(currency),currency);
}
assert(experienced,'experienced healthy player has useful risk recommendation');
console.log('PASS compact visible card structure, exactly one recommendation, novice/recovery/experienced selection and true settlement amount');
