// Recruitment belongs to the existing local profile. The engine still uses
// the permanent character indices, independent of the map's sort order.
(()=>{
 'use strict';
 const G=globalThis;
 const regions=[
  {name:'Xuân Về',district:'Quận 444',heroes:[0,1,2,8]},
  {name:'Bến tàu',district:'Quận 444',heroes:[9]},
  {name:'Chợ Mù',district:'Quận 444',heroes:[6,3]},
  {name:'Phỉ Thúy',district:'Quận 444',heroes:[7]},
  {name:'Cống Ngầm',district:'Quận 444',heroes:[4]},
  {name:'Quận 222',district:'Quận 222',heroes:[5]}
 ];
 const valid=i=>Number.isInteger(i)&&i>=0&&i<chars.length;
 const ids=list=>Array.isArray(list)?[...new Set(list.filter(valid))]:[];
 const old=LD.roster75;
 // Permanent membership survives upgrades. LD.completed includes past contract victories.
 const NEED={linh:2,scans:2,clean:3,rites:3,voices:3};
 const number=(a,max)=>Number.isInteger(a)&&a>=0?Math.min(max,a):0;
 const state=LD.roster75={
  v:1,joined:ids([0,...ids(old?.joined)]),clean:number(old?.clean,NEED.clean),
  rites:number(old?.rites,NEED.rites),scans:number(old?.scans,NEED.scans),voices:ids(old?.voices).slice(0,NEED.voices),
  main:old?.main,bench:ids(old?.bench).slice(0,2),hong11:number(old?.hong11,3),khoi11:number(old?.khoi11,5),
  takes139:number(old?.takes139,3),stars139:number(old?.stars139,3)
 };
 const unlocked=i=>state.joined.includes(i);
 // Pinning never chooses a leader or grants a recruitment mark. Keep it in
 // the same v1 save and clear it atomically with the actual join below.
 const pin=()=>LD.goal80==='hunt'&&valid(state.pin1393)&&!unlocked(state.pin1393)?state.pin1393:null;
 if(LD.goal80==='hunt'&&valid(old?.pin1393)){
  if(!unlocked(old.pin1393))state.pin1393=old.pin1393;
  else delete LD.goal80;
 }
 function clearPin(){
  delete state.pin1393;
  if(LD.goal80==='hunt')delete LD.goal80;
 }
 function setPin(i){
  if(i!==null&&(!valid(i)||unlocked(i)))return false;
  const prev=state.pin1393,goal=LD.goal80;
  if(i===null)clearPin();
  else{state.pin1393=i;LD.goal80='hunt'}
  if(ldSave()!==false)return true;
  if(prev==null)delete state.pin1393;else state.pin1393=prev;
  if(goal==null)delete LD.goal80;else LD.goal80=goal;
  return false;
 }
 const unpin=()=>setPin(null);
 function join(i){
  if(!valid(i)||unlocked(i))return;
  if(i===pin())clearPin();
  state.joined.push(i);
 }
 // Old upgrades and actual island contracts are valid roster evidence.
 // An outfit preference from a free wardrobe is not a recruitment receipt.
 if(!old){
  LD.upgrades.forEach((lv,i)=>{if(lv>0)join(i)});
  const island=G.Q72Life?.read?.();
  if(island?.journal?.some(x=>x.kind==='mission'))join(island.hero);
 }
 const wins=()=>number(LD.completed,NEED.linh);
 function recruitLinh(){
  if(unlocked(2)||wins()<NEED.linh)return false;
  join(2);return true;
 }
 const joined27=state.joined.length;
 // 11.0: preserve already recruited characters; fresh BRINGHEAVENTOYOU requires five A/S hunts.
 recruitLinh();
 // scans counts won contracts. Repair a missing roster entry without replaying rewards.
 // Older builds dropped valid scans (evidence, blocked line of sight, a second tab).
 // Four wins plus any recorded scan prove the old requirement was already met.
 const scanned11=()=>(Array.isArray(LD.discovered)?LD.discovered.length:0)+(G.Q444Next?.scans?.().length||0);
 const restoredDung=unlocked(2)&&!unlocked(1)&&
  (state.scans>=NEED.scans||number(LD.completed,99)>=NEED.linh+NEED.scans&&scanned11()>0);
 if(restoredDung)join(1);
 const order=Object.freeze([2,1,8,9,7,3,6,4,5]);
 if(joined27!==state.joined.length)ldSave();
 state.voices=state.voices.filter(unlocked);
 state.main=unlocked(state.main)?state.main:0;
 chosen=state.main;
 // HUD and AI share a read-only roster until the next unlock or confirmation.
 let cachedBench,cachedCount,teams=[];
 function supports(i){
  if(!unlocked(i))return [];
  if(cachedBench!==state.bench||cachedCount!==state.joined.length){
   cachedBench=state.bench;cachedCount=state.joined.length;teams=[];
  }
  return teams[i]??=Object.freeze([...new Set([...state.bench,...state.joined])].filter(j=>j!==i&&unlocked(j)).slice(0,2));
 }
 state.bench=supports(chosen);
 const trio=()=>unlocked(1)&&unlocked(2);
 const conditions=[
  'Người đầu tiên của Xuân Về.',
  'Có Linh rồi thắng 2 kèo, kèo nào cũng quét trúng ít nhất 1 lần.',
  'Thắng 2 kèo săn để Linh gia nhập đội.',
  'Đủ Xuân Về, thắng 3 kèo liền không trúng đòn.',
  'Đủ Xuân Về, Dũng dẫn đội và dùng Triệu hồi trong 3 kèo thắng.',
  'Đủ Xuân Về, thắng kèo có tiến hóa với 3 đội trưởng khác nhau.',
  'Cứu Bé Hồng trong Rách Dị Bản, rồi thắng 3 kèo C, B, A hoặc S.',
  'Có đủ Xuân Về, thắng 5 kèo hạng A/S có tiến hóa.',
  'Thắng 3 kèo hạng D trở lên. Mỗi kèo quét trúng và dùng ít nhất một chiêu.',
  'Sử thi · Thắng 3 kèo hạng D trở lên. Mỗi kèo tiến hóa ít nhất một lần.'
 ];
 function progress(i){
  if(unlocked(i))return 'Đã mở';
  if(i===8)return state.takes139+'/3 cảnh đã quay';
  if(i===9)return state.stars139+'/3 lần thức tỉnh';
  if(i===6)return G.Q11?.rescued()?state.hong11+'/3 kèo C trở lên':'Cần cứu Bé Hồng ở dị bản';
  if(i===7)return state.khoi11+'/5 kèo A/S có tiến hóa'+(!trio()?' · Cần đủ Xuân Về':'');
  if(i===2)return wins()+'/'+NEED.linh+' kèo thắng';
  if(i===1)return unlocked(2)?state.scans+'/'+NEED.scans+' kèo quét':'Cần mở Linh';
  if(!trio())return 'Cần đủ Xuân Về';
  if(i===3)return state.clean+'/'+NEED.clean+' kèo liền';
  if(i===4)return state.rites+'/'+NEED.rites+' kèo';
  const used=state.voices[0];
  return state.voices.length+'/'+NEED.voices+(valid(used)?' · Đã có '+['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][used]:' đội trưởng');
 }
 const names=['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'];
 const quota=[0,NEED.scans,NEED.linh,NEED.clean,NEED.rites,NEED.voices,3,5,3,3];
 const tally=i=>[0,state.scans,wins(),state.clean,state.rites,state.voices.length,
  state.hong11,state.khoi11,state.takes139,state.stars139][i];
 function reportPin(r,won){
  const i=r.pin;
  if(i==null)return '';
  const n=tally(i),value=n===r.count?n:r.count+' → '+n;
  const label=names[i]+' · '+value+'/'+quota[i];
  let why='';
  if(!won)why=n<r.count?'Chuỗi đã ngắt':'Cần thắng kèo';
  else if(n===r.count){
   if(i===1)why=unlocked(2)?'Quét trúng rồi thắng':'Cần mở Linh';
   else if(i===6)why=G.Q11?.rescued()?'Cần hạng C trở lên':'Cần cứu Bé Hồng';
   else if(i>=8)why=!['D','C','B','A','S','S+'].includes(r.contract.rank)?'Cần hạng D trở lên':
    i===9?'Cần tiến hóa':!r.scan&&!r.cast?'Cần quét trúng và dùng chiêu':!r.scan?'Cần quét trúng':'Cần dùng chiêu';
   else if(!trio())why='Cần đủ Xuân Về';
   else if(i===3)why='Cần né mọi đòn';
   else if(i===4)why='Dũng dẫn đội và triệu hồi';
   else if(i===5)why=state.voices.includes(r.lead)?'Đổi đội trưởng để tiến hóa':'Cần tiến hóa';
   else if(i===7)why='Tiến hóa ở hạng A trở lên';
  }else if(n<r.count)why='Chuỗi đã ngắt';
  return '<div class="trail75" role="status">Đã ghim · '+label+(why?' · '+why:'')+'</div>';
 }
 let run=null;
 function begin(room,i){
  if(i!==0||!ldAccepted||!ldContract||room?.practice||G.Q59Tap?.active)return;
  const target=ldContract.practice||ldContract.arena999||ldContract.gate22||G.Q80Training?.active||
   G.Q18Practice?.active||G.Q76Beat?.training||G.Q444StreetHub?.active?null:pin();
  run={pin:target,count:target==null?0:tally(target),contract:ldContract,lead:chosen,clean:state.clean,hit:false,scan:false,cast:false,summon:false,evolved:false};
  // Reserve the prior streak in memory only. Retreat or closing the tab
  // breaks it. Browsing a board, cancelling or practising never does.
  if(!unlocked(3)&&state.clean){state.clean=0;ldSave()}
 }
 Q4.onEnter.push(begin);
 const playing=()=>run&&run.contract===ldContract&&ldAccepted&&!ldRewarded&&!G.Q59Tap?.active;
 function enemyDamage(n){if(playing()&&n>0)run.hit=true}
 function scanned(){
  if(!playing()||mode!=='play'||run.scan)return;
  if(ldContract.arena999||ldContract.gate22||ldContract.practice||Q4.spec?.practice||
     G.Q80Training?.active||G.Q76Beat?.training||G.Q444StreetHub?.active)return;
  const hunt=run;
  hunt.scan=true;
  if(!unlocked(2)||unlocked(1))return;
  // The album and the scan both post feedback. Wait until both have finished.
  // Support calls reuse the same notice, so repeat it once if it was covered.
  const say=()=>{if(run===hunt&&playing()&&mode==='play')toast('Dũng · Đã quét. Thắng kèo này để tính '+(state.scans+1)+'/'+NEED.scans+'.')};
  queueMicrotask(say);
  G.setTimeout?.(()=>{if(!/^Dũng · Đã quét/.test($('notice')?.textContent||''))say()},2400);
 }
 function action(kind,i){
  if(!playing()||i!==run.lead)return;
  if(kind==='evolve')run.evolved=true;
  if(kind==='skill')run.cast=true;
  if(kind==='skill'&&i===1&&G.Q444Next.state.ally)run.summon=true;
 }
 // Called only at the canonical settlement, after the win counter advances
 // and before the first reward save. A claim cannot advance two chapters.
 function settle(won){
  if(!run||run.contract!==ldContract||!ldAccepted||G.Q59Tap?.active)return '';
  const r=run;run=null;
  const had=state.joined.length;
  if(won){
   if(!ldContract.arena999&&!ldContract.gate22&&!ldContract.practice){
    const rank=ldContract.rank;
    // Only a won hunt commits the two independent, non-consecutive challenges.
    if(['D','C','B','A','S','S+'].includes(rank)&&!Q4.spec?.practice&&!G.Q18Practice?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q444StreetHub?.active){
     if(!unlocked(8)&&r.scan&&r.cast&&++state.takes139>=3)join(8);
     if(!unlocked(9)&&r.evolved&&++state.stars139>=3)join(9);
    }
    if(!unlocked(6)&&G.Q11?.rescued()&&['C','B','A','S','S+'].includes(rank)&&++state.hong11>=3)join(6);
    if(!unlocked(7)&&trio()&&r.evolved&&['A','S','S+'].includes(rank)&&++state.khoi11>=5)join(7);
   }
  }
  if(won&&!recruitLinh()){
   if(trio()){
    if(!unlocked(3)){
     state.clean=r.hit?0:Math.min(NEED.clean,r.clean+1);
     if(state.clean===NEED.clean)join(3);
    }
    if(r.summon&&r.lead===1&&!unlocked(4)){
     if(++state.rites>=NEED.rites)join(4);
    }
    if(r.evolved&&!unlocked(5)&&!state.voices.includes(r.lead)){
     state.voices.push(r.lead);
     if(state.voices.length>=NEED.voices)join(5);
    }
   }else if(unlocked(2)&&r.scan&&++state.scans>=NEED.scans)join(1);
  }
  const recruits=state.joined.slice(had);
  const note=reportPin(r,won);
  if(recruits.length)return '<div class="join75" role="status"><strong>GIA NHẬP ĐỘI</strong>'+
   recruits.map(i=>'<span><img src="'+portraitURL72(i)+'" alt="">'+chars[i].name+
    (i===r.pin?' · '+r.count+' → '+tally(i)+'/'+quota[i]:'')+'</span>').join('')+'</div>'+
    (recruits.includes(r.pin)?'':note);
  if(note)return note;
  if(!won)return r.clean&&!unlocked(3)?'<div class="trail75">Thiện Tori · Chuỗi né đòn đã ngắt.</div>':'';
  const goals=order.filter(i=>!unlocked(i)&& (i<3||trio()));
  if(!goals.length)return '';
  const labels=names;
  const goal=goals[0]===2?'Linh · '+progress(2):goals[0]===1?'Dũng · '+progress(1)+' (quét trúng quái hoặc vật chứng rồi thắng)':
   goals.map(i=>labels[i]+' '+progress(i)).join('　');
  return '<div class="trail75" role="status">Chiêu mộ　'+goal+'</div>';
 }
 function choose(i,bench){
  if(!unlocked(i))return false;
  state.main=chosen=i;
  state.bench=ids(bench).filter(j=>j!==i&&unlocked(j)).slice(0,2);
  state.bench=supports(i);ldSave();return true;
 }
 // The entry movie snapshots the leader. Select the full crew before
 // starting it. Discard a draft without spending a shift or changing the roster.
 function openTeam(done,deploying=false,onBack){
  if(!G.Q75Team||G.Q75Team.active||mode==='play'||mode==='entry69'||G.Q59Tap?.active)return false;
  const i=unlocked(chosen)?chosen:state.main;
  const focus=document.activeElement;
  return G.Q75Team.open({main:i,supports:supports(i),mission:deploying?ldContract:null,confirmLabel:deploying?'Vào trận':'Lưu đội',
   rankS:deploying&&G.QRank992?.required(ldContract),
   onConfirm:(lead,bench)=>{
    if(deploying&&G.QRank992&&!G.QRank992.show(ldContract,lead))return;
    if(!choose(lead,bench))return;
    if(typeof done==='function')done(lead);
    else if(mode==='select')$('pick'+lead)?.click();
   },onCancel:()=>{if(onBack)onBack();else if(focus?.isConnected)focus.focus()}});
 }
 const deploy=ldDeploy;
 let ready=null;
 function launchReady(c){
  if(!c||c!==ldContract||mode!=='brief'||ldAccepted||!unlocked(chosen)||G.Q75Team?.active)return;
  ready=c;
  try{return ldDeploy()}finally{ready=null}
 }
 ldDeploy=function(...args){
  if(ldAccepted||!ldContract||mode==='entry69'||G.Q59Tap?.active||G.Q75Team?.active)return;
  if(!unlocked(chosen))chosen=state.main;
  const contract=ldContract,phase=mode;
  const rank=G.QRank992;
  if(rank?.required(contract)&&!rank.eligible().length){rank.show(contract,chosen);return}
  const go=lead=>{
   if(mode!==phase||ldAccepted||contract!==ldContract||!unlocked(lead))return;
   if(rank&&!rank.show(contract,lead))return;
   G.Q72Life?.setLead?.(contract,lead);
   return deploy.apply(this,args);
  };
  if(ready===contract&&phase==='brief'){
   if(rank&&!rank.show(contract,chosen))return;
   if(choose(chosen,supports(chosen)))return go(chosen);
   return;
  }
  const back=args[0]?.backToBoard&&phase==='brief'?()=>{
   if(mode===phase&&contract===ldContract&&!ldAccepted)ldBoard(false);
  }:null;
  openTeam(go,true,back);
 };
 G.Q75=Object.freeze({regions,order,pin,setPin,unpin,restoredDung,launchReady,unlocked,recruitLinh,condition:i=>conditions[i]||'',progress,supports,openTeam,
  region:i=>{const z=regions.find(a=>a.heroes.includes(i));return !z?'':z.name===z.district?z.name:z.district+' · '+z.name},enemyDamage,scanned,action,settle,
  get trial(){return run&&run.contract===ldContract?{lead:run.lead,hit:run.hit,evolved:run.evolved}:null},
  get main(){return state.main},get count(){return state.joined.length}});
})();
