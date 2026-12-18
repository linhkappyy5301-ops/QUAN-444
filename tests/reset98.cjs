// CHROMIUM_PATH=/tmp/chromium node tests/reset98.cjs
// Isolated guest and named profiles. Seed the old origin before the first
// script runs. Do not clear storage between boots or when changing profiles.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../98/index.html')).href;
const named='lan@example.com',guest='khach';
const registry='qt444-tk77-v1',session='qt444-tk77-in',living='qt444-living-v1';

function legacy(n){
 const encode=JSON.stringify;
 return {
  'qt444-living-v1':encode({
   xp:3000+n,completed:n,coins:8000+n,crystals:44,research:55,training80:'done',
   cards:['mom','trang'],equipment:['armor','boots'],upgrades:[5,5,5,5,5,5],
   roster75:{v:1,joined:[0,1,2,3,4,5],main:2},
   missions82:{v:1,done:60,weeks:7,second:[true,true,true],hunts:{hoa:2,meteor:1},
    tailor85:{port:true,moon:true,sea:1,'thien-dieu-xuan-ve':1,'tiet-thanh-minh':1}}
  }),
  'qt444-life-v1':encode({v:1,week:12,slot:0,hero:3,cash:1200,art:14,rep:25,clues:9,
   journal:[],sounds:[0],items:[],tapes:[],bonds:{},run:false,favors:4}),
  'qt444-nhatlenh-v1':encode({streak:18,best:25,orders:[]}),
  'qt444-best':String(90000+n),'qt444-grade-v1':encode({g:'S',score:7000}),
  'qt444-story-v1':encode({seen:[1,2],boss:4,endings:['den']}),
  'qt444-bai-v1':encode({seen:['vndna'],clear:{vndna:{n:4,g:'S'}}}),
  'q444-skin-v1':'xuan-ve','q444-skin-linh-v1':'trang-non','q444-skin-thien-v1':'thien-dieu-xuan-ve'
 };
}
function fixture(){
 const accounts={khach:{email:'',name:'Khách',created:1,last:2},[named]:{email:named,name:'Lan',created:1,last:3}};
 const raw={...legacy(81),[registry]:JSON.stringify({cur:named,accounts})};
 for(const [j,id] of [guest,named].entries()){
  raw['qt444-tk77-snap:'+id]=JSON.stringify(legacy(82+j));
  raw['qt444-tk77-bak:'+id]=JSON.stringify({at:1000,data:legacy(84+j)});
 }
 return raw;
}
async function fresh(p,id){
 const actual=await p.evaluate(({id,session})=>{
  const h=Q72Life.read(),s=Q98Save.local;
  return {
   login:sessionStorage.getItem('q98/'+session),account:Q77Acc.account.name,
   wallet:[LD.completed,LD.xp,LD.coins,LD.crystals,LD.research],
   joined:LD.roster75.joined,upgraded:LD.upgrades.some(Boolean),cards:LD.cards,kit:LD.equipment,
   missions:[Q82.state.weeks,Q82.state.done,Q82.used,Q82.got('meteor'),LD.training80==='done'],
   daily:[Q77Acc.daily.streak,Q77Acc.daily.best],island:[h.week,h.slot,h.clues,h.favors],
   outfits:Q82.outfits().filter(o=>o.owned).map(o=>o.id),
   wearing:[Q444Skins.current,Q444Skins.currentLinh,Q444Skins.currentGuest(3)],
   story:[best,Q4S.state.seen.length,Q4S.state.endings.length,Q4B.state.seen.length,Q4B.cleared(0)],
   oldKeys:['qt444-grade-v1','qt444-tk77-bak:'+id].filter(k=>s.getItem(k)!==null)
  };
 },{id,session});
 assert.deepEqual(actual,{
  login:id,account:id===guest?'Khách':'Lan',wallet:[0,0,120,0,0],
  joined:[0],upgraded:false,cards:['duy','dung','linh'],kit:['medkit'],
  missions:[0,0,0,false,false],daily:[0,0],island:[1,0,0,0],outfits:[],
  wearing:['original','original','original'],story:[0,0,0,0,false],oldKeys:[]
 });
}
async function rejectOldCode(p){
 await p.evaluate(()=>Q77Acc.transfer());
 const ta=p.locator('#tk77text');
 const current=JSON.parse(Buffer.from((await ta.inputValue()).slice(5),'base64'));
 assert.deepEqual([current.v,current.season,current.name],[2,98,'Khách']);
 assert.equal(JSON.parse(current.data[living]).completed,0);
 for(const version of [{v:1},{v:2,season:97}]){
  const payload=JSON.stringify({...version,name:'Lan',data:legacy(99)});
  await ta.fill('Q444-'+Buffer.from(payload).toString('base64'));
  await p.locator('#tk77paste').click();
  assert.match(await p.locator('#tk77code .tk77err').textContent(),/mùa cũ/i);
  assert.equal(await p.locator('#tk77paste.tk77hold').count(),0);
 }
 assert.equal(await p.evaluate(()=>LD.completed),0);
 await p.locator('#tk77code #tk77ok').click();
}
async function run(p){
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({raw,session,named})=>{
  if(sessionStorage.getItem('seeded-reset98'))return;
  for(const [key,value] of Object.entries(raw))localStorage.setItem(key,value);
  sessionStorage.setItem(session,named);sessionStorage.setItem('seeded-reset98','1');
 },{raw:fixture(),session,named});
 const gate=p.locator('#tk77gate[open]');
 const login=id=>gate.locator(id===guest?'#tk77guest':'[data-id="'+id+'"]').click();
 const logout=async()=>{await p.evaluate(()=>Q77Acc.logout());await gate.waitFor()};
 const check=async(id,n)=>{
  await p.waitForFunction(id=>window.Q77Acc?.account?.email===id&&!!Q77Acc.daily,id===guest?'':id);
  const got=await p.evaluate(living=>{
   const value=Q98Save.local.getItem(living);
   if(!value||localStorage.getItem('q98/'+living)!==value)throw Error('save is outside the season');
   return [LD.completed,JSON.parse(value).completed,Q77Acc.daily.streak,Q444Skins.current];
  },living);
  assert.deepEqual(got,[n,n,1,id===guest?'xuan-ve':'original']);
 };
 await p.goto(url);await gate.waitFor();
 assert.equal(await gate.locator('[data-id="'+named+'"] b').innerText(),'Lan');
 assert.equal(await gate.locator('#tk77guest').count(),1);
 assert(await p.evaluate(session=>!Q77Acc.account&&Q98Save.session.getItem(session)===null,session));
 assert.match(await gate.locator('.tk77lead').innerText(),/mùa mới/i);
 for(const [id,n] of [[guest,3],[named,7]]){
  await login(id);await p.locator('#tk77claim').waitFor();await fresh(p,id);
  await p.locator('#tk77claim').click();
  if(id===guest)await rejectOldCode(p);
  await p.evaluate(n=>{
   LD.completed=n;
   if(n===3){
    LD.missions82.tailor85['xuan-ve']=5;
    if(!Q444Skins.set('xuan-ve'))throw Error('new outfit could not be equipped');
   }
   if(!ldSave())throw Error('save failed');
  },n);
  await p.reload();await check(id,n);await logout();
 }
 await login(guest);await check(guest,3);await logout();
 await login(named);await check(named,7);await logout();
 await p.goto(url+'?khach=1');await check(guest,3);
 assert.deepEqual(errors,[]);
 console.log('PASS reset 9.8 · gate, both old accounts, receipts, transfer, reload, swap and guest shortcut');
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{await run(await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}))}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
