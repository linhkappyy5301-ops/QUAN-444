// Ngày thứ 29. Stored under the calendar's own profile and conflict guard.
// Leave the earlier tape ledger intact for users who go back to an older build.
(()=>{
 'use strict';
 const G=globalThis;
 let read=()=>null,save=()=>false,refresh=()=>{};
 const state=()=>{
  const a=read()?.n29;
  return a?.v===1&&Array.isArray(a.seen)&&Array.isArray(a.trail)&&Number.isSafeInteger(a.start)&&a.start>0?a:null;
 };
 function index(w=read()?.week||1){
  const a=state();
  if(!a||w<a.start)return 0;
  if(w>a.start+3)return (w-a.start)%4;
  return w-a.start;
 }
 function active(){
  const a=state(),w=read()?.week;
  return !!(a&&!a.end&&w>=a.start&&w<a.start+4);
 }
 function start(){
  const s=read();
  if(!s||s.run||s.n29!=null)return false;
  s.n29={v:1,start:s.week+Number(s.slot>0),seen:[],trail:[],lost:0,incident:false,boss:false,end:''};
  return save();
 }
 function pending(){
  const s=read(),a=state();
  return active()&&!s.run&&s.slot===14&&index()>=2&&(!a.incident||!a.seen.includes('truth')||index()===3);
 }
 function next(){
  const s=read(),a=state();
  if(!active()||s.run)return '';
  const i=index();
  for(let j=0;j<=i;j++){
   const k=['roll','ferry','radio','last'][j];
   if(j===3&&!a.incident)return 'siege';
   if(j===3&&!a.seen.includes('truth'))return 'truth';
   if(!a.seen.includes(k))return k;
  }
  if(i===2){
   if(!a.incident&&s.slot===14)return 'siege';
   if(a.incident&&!a.seen.includes('after'))return 'after';
   if(a.incident&&!a.seen.includes('truth')&&(a.at<s.slot||s.slot===14))return 'truth';
  }
  return i!==3?'':a.boss?'decision':s.slot===14?'stay':'';
 }
 function mark(id){
  const a=state();
  if(!active()||!['roll','ferry','radio','after','truth','last'].includes(id))return false;
  if(!a.seen.includes(id))a.seen.push(id);
  return save();
 }
 function impact(n){
  const a=state();
  if(!active()||index()<2||a.incident)return false;
  a.incident=true;a.lost=Number.isSafeInteger(n)&&n>0?Math.min(n,4444):null;
  a.at=read().slot;
  a.seen.push('siege');
  return save();
 }
 function finish(k){
  const a=state();
  if(!active()||read().run||index()!==3||!(k==='stay'?next()==='stay':(k==='pass'||k==='erase')&&next()==='decision'))return false;
  a.end=k;a.seen.push(k);
  return save();
 }
 function remember(id,v,i){
  const a=state();
  if(!active()||![id,v,i].every(Number.isInteger))return;
  a.trail.push([id,v,i]);a.trail=a.trail.slice(-64);save();
 }
 function pop(){const a=state();return a?.end==='erase'?0:a?.lost===null?null:4444-(a?.lost||0)}
 G.Q29=Object.freeze({
  bind(get,write,paint){read=get;save=write;refresh=paint},
  arrive:()=>G.Q29Screen?.arrive(),open:()=>G.Q29Screen?.open(),
  paint:()=>refresh(),read:()=>read(),state,index,start,active,pending,next,impact,mark,finish,pop,
  victory(){if(active()&&index()===3&&read().run)state().boss=true}
 });
 G.Q4S=Object.freeze({flag:k=>k==='ten'&&!!state()?.incident,pop,remember,
  get state(){return {trail:state()?.trail||[]}}});
 function tutorial(){return {id:'A5-TUT-'+Date.now(),rank:'F',ri:0,evt:'rival',zone:0,cat:'Khảo sát',npc:'bay',desc:'Bà Sáu nghe tụi mình nói trong cái loa đã rút điện. Hạ 3 dị thể, quét 1 tiêu bản, nhặt 2 tinh thể rồi về.',c:2,s:1,k:3,boss:false,title:'Đêm đầu tiên ở Hẻm 444',theme:null,rare:false,condition:'Mưa bụi',recommend:0,xp:90,coins:150,optS:2,optK:4,bonus:20,a5:'tut'}}
 function finale(){return {id:'A5-FIN-'+Date.now(),rank:'S',ri:6,zone:1,cat:'Săn boss',npc:'minh',desc:'Hạ quái canh đường truyền ở B3. Về đảo để chọn người cầm máy trước khi hết ngày 28.',c:4,s:2,k:8,boss:true,title:'BĂNG CUỐI · 04:44',theme:null,rare:false,condition:'Sóng nhiễu',recommend:0,xp:300,coins:80000,optS:3,optK:9,bonus:60,a5:'fin'}}
 const roll=ldRoll;
 ldRoll=function(filter=null){
  const offers=roll.call(this,filter)||ldOffers;
  const special=active()&&index()===3&&!state().boss?finale():!LD.completed?tutorial():null;
  if(special&&offers?.length){offers[0]=special;ldOffers=offers}
  return offers;
 };
 const hq=ldHQ;
 ldHQ=function(){
  const r=hq.apply(this,arguments),opts=document.querySelector('#dialog .ldHQOptions');
  if(opts&&!document.getElementById('a5tapes')){
   const b=document.createElement('button');b.id='a5tapes';b.className='a5hqTape';b.type='button';
   b.textContent='Ngày thứ 29 · Kho băng';b.onclick=()=>G.Q29.open();opts.append(b);
  }
  return r;
 };
})();
