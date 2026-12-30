const fs=require('fs'),assert=require('assert')
const source=fs.readFileSync(__dirname+'/../11/choi/chuyen-do99.js','utf8')
const chunk=source.slice(source.indexOf(' const NPC444='),source.indexOf(' const label='))
const local=source.slice(source.indexOf(' function localTalk(p){'),source.indexOf(' function atShrine(){'))
const cal={week:1,slot:0},s={stage:2,found:0,npcStory444:{}},g={zone:0,day:true,town:{level:0}},h={id:0};
let nu=0,cycle=0,bike=false,finished=null,cards=null,saves=0,visits=[],serv=null,job=null;
const LD={ship99:{rice:0}},G={Q72Life:{read:()=>cal},QReview444:{snapshot:()=>({nu}),nu:()=>visits.push('nu'),follow:()=>visits.push('follow')},QBike99:{owned:()=>bike},Q444Score:{radioOnce:()=>visits.push('radio')},Q444Skins:{open:()=>visits.push('skin')}};
const say=(c,done,p)=>{cards=c;finished=done};
const panel=(tag,name,msg,opts)=>{serv={tag,name,msg,opts}};
const walk=()=>visits.push('walk'),save=()=>saves++,active=()=>true,places=['0','1','2','3','4'],back=['back','Trở lại',walk];
const ship={active:()=>job,book:()=>visits.push('book'),visit:()=>visits.push('visit'),offer:n=>visits.push('offer'+n),hand:n=>visits.push('hand'+n),bike:{shop:()=>visits.push('bike')}};
const $=()=>({querySelector:()=>null}),D={createElement:()=>({})},ldHQ=()=>visits.push('hq'),ldInventory=()=>visits.push('gear'),ldUpgrade=()=>visits.push('upgrade'),close=()=>visits.push('close');
const api=new Function('G','LD','s','g','h','save','walk','active','say','panel','places','ship','back','$','D','ldHQ','ldInventory','ldUpgrade','close',chunk+local+';return {NPC444,cleanNpc444,npcPlan444,npcChat444,npcPosition444,npcOption444,npcGreeting444,localTalk}')(
G,LD,s,g,h,save,walk,active,say,panel,places,ship,back,$,D,ldHQ,ldInventory,ldUpgrade,close);
const p={name:'Bé Tí',id:'kid'};
assert.equal(Object.keys(api.NPC444).length,10);
assert(Object.values(api.NPC444).every(x=>x.beats.length===3&&x.beats.every(t=>t.length<140)&&x.day!==x.night));
assert.equal(api.npcPlan444(p).seen,0);
api.npcChat444(p);const first=cards[0][1];assert.equal(saves,0,'not marked before talk finishes');finished();assert.equal(s.npcStory444['be-ti'].seen,1);assert.equal(saves,1);
api.npcChat444(p);assert.notEqual(cards[0][1],first);finished();assert.equal(s.npcStory444['be-ti'].seen,1,'same shift no repeated progress');assert.equal(saves,1);
cal.slot=1;g.day=false;api.npcChat444(p);const second=cards[0][1];assert.notEqual(first,second);finished();assert.equal(s.npcStory444['be-ti'].seen,2);
const persisted=JSON.parse(JSON.stringify(s.npcStory444));s.npcStory444=api.cleanNpc444(persisted);
cal.slot=2;g.day=true;api.npcChat444(p);assert.notEqual(cards[0][1],second);finished();assert.equal(s.npcStory444['be-ti'].seen,3);
cal.slot=3;g.day=false;api.npcChat444(p);finished();assert.equal(s.npcStory444['be-ti'].seen,3,'terminal story no extra count');
assert.deepEqual(api.cleanNpc444({'bad':{seen:1,last:'1:0'},'be-ti':{seen:99,last:'1:0'},'hoa':{seen:1,last:'bad'}}),{});
console.log('PASS 30 short authored beats / 10 residents, same-shift anti-repeat, commit only after completed dialogue, persistence serialization, terminal cap, malformed-save migration.');
assert.notDeepEqual(api.npcPosition444('Bé Tí',648,120,true,0),api.npcPosition444('Bé Tí',648,120,false,1));
assert.notDeepEqual(api.npcPosition444('Bà ve chai',-726,-104,false,0),api.npcPosition444('Bà ve chai',-726,-104,false,1));
assert.deepEqual(api.npcPosition444('Cô Tư',-683,-97,false,1),[-683,-97]);
assert(api.npcGreeting444(p).includes('Xe đông'));g.town.level=1;assert(api.npcGreeting444(p).includes('nhà mới'));s.stage=7;assert(api.npcGreeting444({name:'Hỏa'}).includes('Kèo dưới bến'));
console.log('PASS schedule positions (Bé Tí and midnight ferry recycler), services anchors unchanged, context response for real build and hunt state.');
let p2={name:'Cô Tư',id:'rice'};
api.localTalk(p2);assert(serv.opts.some(x=>x[0]==='shipperReview'));assert(serv.opts.some(x=>x[0]==='nu'));assert(serv.opts.some(x=>x[0]==='npcStory444'));assert(serv.opts.at(-1)[0]==='back');
nu=4;api.localTalk(p2);assert(serv.opts.some(x=>x[0]==='follow'));assert(serv.opts.some(x=>x[0]==='rest'));assert(!serv.opts.some(x=>x[0]==='nu'));
job={};api.localTalk(p2);assert(visits.includes('book'));job=null;
api.localTalk({name:'Bạc',id:'skin'});assert(serv.opts[0][0]==='openService');serv.opts[0][2]();assert(visits.includes('skin'));
api.localTalk({name:'Hỏa',id:'hq'});assert(serv.opts[0][0]==='openService');serv.opts[0][2]();assert(visits.includes('hq'));
api.localTalk({name:'Dì Hạnh',id:'gear'});serv.opts[0][2]();assert(visits.includes('gear'));
api.localTalk({name:'Tín Vá Vỏ',id:'upgrade'});serv.opts[0][2]();assert(visits.includes('upgrade'));
api.localTalk({name:'Ông Ốc',id:'mechanic'});assert(visits.includes('bike'));
api.localTalk({name:'Anh Đài',id:'radio'});assert(visits.includes('radio'));assert.equal(cards[0][0],'Anh Đài');
api.localTalk({name:'customer',id:'ship0'});assert(visits.includes('hand0'));api.localTalk({name:'customer',id:'ride0'});assert(visits.includes('offer0'));
console.log('PASS primary service actions unchanged (skin, HQ, inventory, forge, bike, radio, delivery, passenger), Cô Tư quest/follow visible, active delivery still immediate book.');
console.log('NOTE extracted functions + stubbed runtime; real browser/live mobile not run by this subagent.');
