'use strict';
// Living District — data, mission generation, persistence and district interactions.
const LD_RANKS=['F','E','D','C','B','A','S'],LD_THRESH=[0,75,230,690,1580,3100,10400];
const LD_NPCS=[
 {id:'bay',name:'Chú Bảy Xe Ôm',job:'Xe ôm đầu hẻm',likes:['Khảo sát','Thu hồi']},
 {id:'ba',name:'Cô Ba Sườn',job:'Chủ quán cơm sườn',likes:['Khảo sát','Tiêu bản']},
 {id:'tin',name:'Tín Radio',job:'Trực trạm phát thanh',likes:['Tiêu bản','Truy vết']},
 {id:'vy',name:'Vy Sửa Xe',job:'Thợ cơ khí',likes:['Thu hồi','Săn dị thể']},
 {id:'mai',name:'Mai Kính Gỉ',job:'Đội Kính Gỉ – thám hiểm độc lập',likes:['Săn dị thể','Truy vết']},
 {id:'nam',name:'Ông Năm Ve Chai',job:'Thu gom vật liệu',likes:['Thu hồi','Tiêu bản']}
].map(ldContact);
function ldContact(n){
 const type=n.likes.join(' · ');
 return {...n,line:type,trustLine:type,tone:type,motive:'Hợp đồng'}
}
const LD_TRACKS=['VNDNA','tại vì sao?','SAO BĂNG XÉ TRỜI!','RẮN ĐEN FREESTYLE!','SAVE MY SOUL!','CÚI XUỐNG! (tận thế rồi)','XÁC THIÊN THẦN!','THẦN CHẾT KHÔNG CÓ MIỆNG!','TẾT ĐẾN RỒI!'];
const LD_CARDS=[
 {id:'duy',name:'QUÁI! lêDUY',kind:'Máu',power:5,art:'duy-face',rarity:'B'},
 {id:'dung',name:'Khứa Dũng',kind:'Điện',power:4,art:'dung-face',rarity:'B'},
 {id:'linh',name:'Phương Linh',kind:'Sắt',power:5,art:'linh-face',rarity:'B'},
 {id:'hoa',name:'Hoa Huyết',kind:'Máu',power:6,art:'human-face',rarity:'A'},
 {id:'sat',name:'Sắt Sống',kind:'Sắt',power:6,art:'duy-idle',rarity:'A'},
 {id:'bao',name:'Bào Tử B3',kind:'Điện',power:6,art:'dung-evo-face',rarity:'A'},
 {id:'mom',name:'Mồm Cống',kind:'Máu',power:7,art:'boss',rarity:'S'},
 {id:'trang',name:'Thạch Anh Trắng',kind:'Sắt',power:7,art:'linh-evo-face',rarity:'S'},
 {id:'kinh',name:'Kính Gỉ',kind:'Điện',power:6,art:'npc-mai',rarity:'A'}
];
const LD_DEFAULT=()=>({ladder143:1,xp:0,coins:120,wound68:0,crystals:0,specimenSpent:{},research:0,completed:0,trust:{},rival:0,discovered:[],cards:['duy','dung','linh'],equipment:['medkit'],upgrades:Array(10).fill(0),history:[],duels:0,aid:true,voice:false});
// Actual A-rank completed hunts for Tiêu Bản Chiến. The main save owns
// receipts; one participating captain per resolved hunt, no card wallet writes.
const TBC_A_CAP144=20;
const tbcLead144=i=>({0:'duy',1:'dung',2:'linh'})[i]||null;
function tbcRead144(raw){
 const matches={duy:[],dung:[],linh:[]},seen=new Set();
 if(raw?.v===1)for(const k of Object.keys(matches)){
  for(const id of Array.isArray(raw.matches?.[k])?raw.matches[k]:[]){
   if(typeof id!=='string'||!/^tbcA144:[^:]{1,160}:\d+$/.test(id)||seen.has(id))continue;
   if(matches[k].length>=TBC_A_CAP144)break;
   seen.add(id);matches[k].push(id);
  }
 }
 return {v:1,matches};
}
let tbcRun144=null;
function tbcEligible144(c,room){
 return !!(c?.rank==='A'&&ldAccepted&&!ldRewarded&&!c.practice&&!c.arena999&&!c.gate22&&!room?.practice&&
  !globalThis.Q59Tap?.active&&!globalThis.Q80Training?.active&&!globalThis.Q18Practice?.active&&!globalThis.Q76Beat?.training&&!globalThis.Q444StreetHub?.active);
}
function tbcBegin144(i,room){
 if(i!==0)return;
 const c=ldContract,k=tbcLead144(chosen);
 tbcRun144=tbcEligible144(c,room)&&k?{contract:c,lead:chosen,key:k,time:0,leadTime:0,activity:0,hits:0}:null;
}
function tbcImpact144(own){
 const r=tbcRun144;
 if(r&&r.contract===ldContract&&mode==='play'&&active===r.lead&&own&&tbcEligible144(ldContract,Q4.spec)){r.hits++;r.activity=3}
}
function tbcTick144(dt){
 const r=tbcRun144;if(!r||r.contract!==ldContract||mode!=='play'||!tbcEligible144(ldContract,Q4.spec)||!(dt>0&&Number.isFinite(dt)))return;
 dt=Math.min(.25,dt);r.time+=dt;r.activity=Math.max(0,r.activity-dt);
 if(active!==r.lead){r.activity=0;return}
 if(player&&(Math.hypot(player.vx||0,player.vy||0)>3||player.attack>0||player.dash>0||player.z>6))r.activity=3;
 if(r.activity>0)r.leadTime+=dt;
}
function tbcResolve144(c,won,ready){
 const r=tbcRun144;tbcRun144=null;
 if(!r||r.contract!==c||r.lead!==chosen)return false;
 // Native victory at the final gate or actual combat defeat. Abandon, retry
 // before resolution, reload, preview and inactive/AFK runs earn no proof.
 const resolved=won?ready&&Q4.plan&&Q4.idx===Q4.plan.length-1:party[active]?.hp<=0;
 if(!resolved||!tbcEligible144(c,Q4.spec)||
  r.time<=0||r.leadTime/r.time<.30||!r.hits||typeof c.id!=='string'||!c.id||c.id.length>160||c.id.includes(':'))return false;
 const next=tbcRead144(LD.tbcA144),seq=1+Object.values(next.matches).reduce((n,a)=>n+a.length,0),id='tbcA144:'+c.id+':'+seq;
 if(next.matches[r.key].length>=TBC_A_CAP144||Object.values(next.matches).some(a=>a.includes(id)))return false;
 next.matches[r.key].push(id);LD.tbcA144=next;return true;
}
let LD=LD_DEFAULT();
function ldRead(raw){let d=LD_DEFAULT();if(!raw||typeof raw!=='object')return d;for(let k of ['xp','coins','crystals','research','completed','duels','lastSignal25','genLevel26','met27'])if(Number.isFinite(raw[k]))d[k]=Math.max(0,Math.floor(raw[k]));d.wound68=[10,20].includes(raw.wound68)?raw.wound68:0;d.rival=Number.isFinite(raw.rival)?Math.max(-5,Math.min(5,Math.floor(raw.rival))):0;for(let n of LD_NPCS)d.trust[n.id]=Math.max(0,Math.min(10,Math.floor(+raw.trust?.[n.id]||0)));for(let k of ['discovered','history'])if(Array.isArray(raw[k]))d[k]=raw[k].filter(x=>typeof x==='string').slice(-100);if(Array.isArray(raw.cards))d.cards=[...new Set([...d.cards,...raw.cards.filter(id=>LD_CARDS.some(c=>c.id===id))])];if(Array.isArray(raw.equipment))d.equipment=[...new Set([...d.equipment,...raw.equipment.filter(id=>['medkit','armor','lens','boots'].includes(id))])];if(Array.isArray(raw.upgrades))d.upgrades=d.upgrades.map((_,i)=>Math.max(0,Math.min(5,Math.floor(+raw.upgrades[i]||0))));d.aid=raw.aid!==false;if(raw.roster75?.v===1)d.roster75=raw.roster75;if(raw.hem78?.v===1)d.hem78=raw.hem78;
 if(raw.missions82?.v===1)d.missions82=raw.missions82;
 if(Object.hasOwn(raw,'tbc1500'))d.tbc1500=raw.tbc1500;
 if(Array.isArray(raw.tbcSkins1500))d.tbcSkins1500=raw.tbcSkins1500;
 if(raw.tbcA144?.v===1)d.tbcA144=tbcRead144(raw.tbcA144);
 if(raw.specimenSpent&&typeof raw.specimenSpent==='object'&&!Array.isArray(raw.specimenSpent))d.specimenSpent=Object.fromEntries(Object.entries(raw.specimenSpent).filter(([id,n])=>/^[a-z0-9_-]{1,80}$/i.test(id)&&!['constructor','prototype','__proto__'].includes(id)&&Number.isSafeInteger(n)&&n>0));
 if(raw.ben444?.v===1)d.ben444=raw.ben444;
 if(Array.isArray(raw.stowed1506))d.stowed1506=['nam-mang','la-gi','tuy-den'].filter(id=>raw.stowed1506.includes(id));
 if(raw.sapNghe1500?.v===1&&Array.isArray(raw.sapNghe1500.co))d.sapNghe1500=raw.sapNghe1500;
 if(raw.review444?.v===1)d.review444=raw.review444;
 if(globalThis.QBike99?.valid(raw.bike99))d.bike99=raw.bike99;
 if(globalThis.QShip99?.valid(raw.ship99))d.ship99=raw.ship99;
 if(raw.pho143?.v===1)d.pho143=raw.pho143;
 if(['move','attack','skill','reward','skipped','done'].includes(raw.training80))d.training80=raw.training80;
 if(typeof raw.receipt80==='string'&&raw.receipt80.length<=60)d.receipt80=raw.receipt80;
 if(['case','jobs86','skin','crew23','practice','hunt','album','rank'].includes(raw.goal80))d.goal80=raw.goal80;
 // Keep a previously earned S without changing XP or issuing a second promotion.
 // A new save passing 5,580 XP must not be promoted by reloading the page.
 if(d.xp>=5580&&(!raw.ladder143||raw.legacyS143===true))d.legacyS143=true;
 if(Number.isSafeInteger(raw.rankPaid23)&&raw.rankPaid23>=0&&raw.rankPaid23<=6)d.rankPaid23=raw.rankPaid23;
 // Migrate unspent lab points once. The old key stays readable for old receipts.
 d.crystals+=d.research||0;d.research=0;
 // Bộ bài cũ chỉ được cộng khi ví gốc chưa có dấu nhập.
 try{globalThis.QVi1500?.importCards(d,Q98Save.local)}catch{}
 return d}
const ldKey11='qt444-living-v1';
let ldLast11=null,ldConflict11=false;
try{ldLast11=Q98Save.local.getItem(ldKey11);LD=ldRead(JSON.parse(ldLast11||'null'))}catch{}
function ldOwner1500(){return JSON.parse(Q98Save.local.getItem('qt444-tk77-v1')||'null')?.cur||null}
let ldOwnerAtLoad1500=null;
try{ldOwnerAtLoad1500=ldOwner1500()}catch{}
function ldMoney1500(n){return globalThis.QTien999?.balance(n)??(n+' xu')}
function ldGoCards1500(){
 const g=globalThis;
 if(g.Q82?.skin)LD.tbcSkins1500=[['qua-tai','duy:qua-tai'],['linh-hoa','linh:hoa'],['dung-long','dung:long']].filter(([id])=>g.Q82.skin(id)).map(([,form])=>form);
 if(!ldSave()){if(typeof toast==='function')toast(ldSaveNotice11());return false}
 const url=new URL('../tieu-ban-chien/index.html?v=1510',document.baseURI);
 if(g.Q25Volatile)url.searchParams.set('fresh','1');else if(g.Q444Trial)url.searchParams.set('trial',g.Q444Trial);
 location.assign(url.href);return true;
}
if(typeof window!=='undefined')window.addEventListener?.('pageshow',e=>{
 if(!e.persisted)return;
 try{if(ldOwner1500()!==ldOwnerAtLoad1500||Q98Save.local.getItem(ldKey11)!==ldLast11)location.reload()}catch{}
});
// Every tab owns an in-memory party. Never write its older wallet over a newer save.
function ldSave(){
 try{
  const owner=ldOwner1500();
  if(ldOwnerAtLoad1500&&owner!==ldOwnerAtLoad1500){ldConflict11=true;return false}
  if(owner)ldOwnerAtLoad1500=owner;
  const store=Q98Save.local,now=store.getItem(ldKey11),next=JSON.stringify(LD);
  ldConflict11=now!==ldLast11&&now!==next;
  if(ldConflict11){ldKeepRoster11(store,now);return false}
  if(now!==next)store.setItem(ldKey11,next);
  if(store.getItem(ldKey11)!==next){ldConflict11=true;return false}
  ldLast11=next;
 }catch{return false}
 globalThis.Q11Gifts?.check();
 return true
}
// Another tab owns the newer wallet. Never overwrite it, but membership and
// recruit progress only ever grow, so merge those instead of dropping them.
let ldWarned11=false;
function ldKeepRoster11(store,now){
 try{
  const disk=JSON.parse(now),mine=LD.roster75;
  if(disk&&mine){
   const r=disk.roster75&&typeof disk.roster75==='object'?disk.roster75:(disk.roster75={v:1});
   const join=k=>r[k]=[...new Set([...(Array.isArray(r[k])?r[k]:[]),...(mine[k]||[])])];
   join('joined');join('voices');
   for(const k of ['scans','rites','hong11','khoi11','takes139','stars139'])r[k]=Math.max(+r[k]||0,+mine[k]||0);
   const merged=JSON.stringify(disk);
   if(merged!==now)store.setItem(ldKey11,merged);
  }
 }catch{}
 if(!ldWarned11&&typeof toast==='function'){ldWarned11=true;try{toast(ldSaveNotice11())}catch{}}
}
// Returning to an idle menu tab picks up the newer save before play resumes.
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',()=>{
 try{
  if(document.hidden||window.top!==window||mode!=='menu'||document.querySelector('dialog[open]'))return;
  const now=Q98Save.local.getItem(ldKey11);
  if(now&&now!==ldLast11)location.reload();
 }catch{}
});
function ldSaveNotice11(){
 return ldConflict11?'Tab khác đã lưu tiến trình mới. Tải lại trang để dùng bản đó.':'Chưa lưu được. Kiểm tra dung lượng trình duyệt. Tiền và tiêu bản vẫn còn.'
}
let ldContract=null,ldOffers=[],ldAccepted=false,ldRewarded=false,ldGear='medkit',ldKitUsed=false,ldLocations=[],ldUsed=new Set(),ldTemp={},ldEvent=null,ldRival=null,ldEventBonus=0,ldResearch=0,ldSecret=0,ldRace=null,ldAIAt=0,ldTalkAt=-99,ldRivalAt=0,ldAudioUnlocked=false,ldDuel=null;
const LD_GEARS={medkit:{name:'Túi cứu thương',desc:'Tự hồi 35 HP một lần khi HP dưới 40%.'},armor:{name:'Áo giáp phế liệu',desc:'Giảm sát thương 30% trong 70 giây đầu.'},lens:{name:'Ống kính phân tích',desc:'Hút vật chứng xa hơn trong nhiệm vụ.'},boots:{name:'Boot cơ động',desc:'Tốc độ +16% và hồi năng lượng nhanh trong 80 giây đầu.'}};
const LD_EFFECTS={armor:'GIÁP',speed:'CƠ ĐỘNG',haste:'HỒI CHIÊU',photo:'PHÂN TÍCH',energy:'THỂ LỰC',extract:'TIÊU BẢN',summon:'HỖ TRỢ',hazard:'KHÁNG NHIỄU',lens:'ỐNG KÍNH'};
function ldRank(){if(LD.legacyS143&&LD.xp>=5580)return 6;let r=0;for(let i=0;i<LD_THRESH.length;i++)if(LD.xp>=LD_THRESH[i])r=i;return r}
function ldTrust(id){return LD.trust[id]||0}
function ldBump(id,n){LD.trust[id]=Math.max(0,Math.min(10,ldTrust(id)+n));ldSave()}
function ldRand(a){return a[Math.floor(Math.random()*a.length)]}
function ldShuffle(a){return [...a].map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1])}
function ldProfile(){let r=ldRank(),next=LD_THRESH[r+1],pct=next?100*(LD.xp-LD_THRESH[r])/(next-LD_THRESH[r]):100;return '<div class="ldProfile"><div class="ldRank rank'+LD_RANKS[r]+'">'+LD_RANKS[r]+'</div><div class="ldStats"><b title="Nhà thám hiểm hạng '+LD_RANKS[r]+'">HẠNG '+LD_RANKS[r]+' · CẤP '+(Math.floor(LD.xp/100)+1)+'</b><div class="ldXP"><i style="width:'+pct+'%"></i></div><span>'+LD.xp+(next?'/'+next+' XP':' XP · Tối đa')+'</span></div><div class="ldWallet"><b>◈ '+ldMoney1500(LD.coins)+'</b><span>✦ '+LD.crystals+' TB</span></div></div>'}
function ldNPC(id){return LD_NPCS.find(n=>n.id===id)||LD_NPCS[0]}
function ldPortrait(n){return '<img src="assets/npc-'+n.id+'.webp" alt="'+n.name+'" class="ldPortrait">'}
function ldMake(rank,variant=0){
 const ri=LD_RANKS.indexOf(rank),zone=rank==='F'?(variant%2):Math.random()<.52?0:1;
 let cat=ldRand(ri<2?['Khảo sát','Thu hồi','Tiêu bản']:['Khảo sát','Thu hồi','Tiêu bản','Săn dị thể','Truy vết']);
 if(ri>=5&&zone===1&&Math.random()<.58)cat='Săn boss';
 const maxC=zone===0?5:3,maxS=zone===0?2:1,maxK=zone===0?9:7;
 let c=cat==='Thu hồi'?Math.min(maxC,2+Math.floor(ri/2)):Math.min(maxC,1+Math.floor(ri/2)),s=cat==='Tiêu bản'?Math.min(maxS,1+Math.floor(ri/4)):cat==='Truy vết'?1:0,k=cat==='Săn dị thể'?Math.min(maxK,2+ri):cat==='Săn boss'?1:cat==='Truy vết'?Math.min(maxK,1+Math.floor(ri/2)):0;
 const boss=cat==='Săn boss';if(boss)c=Math.min(maxC,3);
 let possible=LD_NPCS.filter(n=>n.id!=='mai'&&(n.likes.includes(cat)||cat==='Săn boss'&&n.id==='tin'));if(!possible.length)possible=LD_NPCS.filter(n=>n.id!=='mai');
 const npc=ldRand(possible),theme=LD_TRACKS[(ri+variant+Math.floor(Math.random()*LD_TRACKS.length))%LD_TRACKS.length];
 const subtitle=cat==='Thu hồi'?'Tiêu bản lạc':cat==='Tiêu bản'?'Hồ sơ vật chứng':cat==='Truy vết'?'Tín hiệu méo':cat==='Săn dị thể'?'Ổ dị thể':cat==='Săn boss'?'Mồm Cống':'Khảo sát hẻm';
 const recommend=cat==='Tiêu bản'||cat==='Truy vết'?1:cat==='Thu hồi'?2:0;
 const condition=ldRand(['Mưa về đêm','Sóng nhiễu','Đèn chập chờn','Tín hiệu lạ']);
 return {id:rank+'-'+Date.now()+'-'+variant+'-'+Math.floor(Math.random()*100000),rank,ri,zone,cat,c,s,k,boss,title:theme+' — '+subtitle,theme,subtitle,npc:npc.id,recommend,condition,xp:45+ri*30,coins:45+ri*25+Math.min(20,ldTrust(npc.id)*3),optS:s<maxS?s+1:0,optK:k<maxK?Math.min(maxK,k+2):0,bonus:15+ri*3};
}
function ldRoll(){const ri=globalThis.Q4H?.drawRank?.()??0,ranks=Array(3).fill(LD_RANKS[ri]);let offered=[];for(let i=0;i<ranks.length;i++){let c=ldMake(ranks[i],i);for(let n=0;n<10&&offered.some(a=>a.npc===c.npc);n++)c=ldMake(ranks[i],i);offered.push(c)}ldOffers=ldShuffle(offered);return ldOffers}
function ldObjective(c=ldContract,progress=false){if(!c)return [];return [{label:'Thu tiêu bản',have:progress?found:0,need:c.c},{label:'Thu dấu vết',have:progress?archive.length:0,need:c.s},{label:'Hạ dị thể',have:progress?kills:0,need:c.k},{label:'Hạ Mồm Cống',have:progress&&boss?.dead?1:0,need:c.boss?1:0}].filter(o=>o.need>0)}
function ldReady(){return !!ldContract&&ldObjective(ldContract,true).every(o=>o.have>=o.need)}
function ldGoal(){let o=ldObjective(ldContract,true).find(o=>o.have<o.need);return o?o.label+' '+Math.min(o.have,o.need)+'/'+o.need:'Tới cổng thoát'}
function ldObjectivesHTML(c,progress=false){return '<ul class="ldObjectives">'+ldObjective(c,progress).map(o=>'<li class="'+(progress&&o.have>=o.need?'done':'')+'"><span>'+o.label+'</span><b>'+(progress?Math.min(o.have,o.need)+' / ':'')+o.need+'</b></li>').join('')+'<li><span>Ra cổng thoát</span><b>◈</b></li></ul>'}
function ldOptional(c,progress=false){
 // Scans use the archive, not the pickup count. Print each quota just once.
 const count=(need,have)=>progress?Math.min(need,have)+'/'+need:need;
 return [c.optS?'Thu '+count(c.optS,progress?archive.length:0)+' dấu vết':'',c.optK?'Hạ '+count(c.optK,progress?kills:0)+' dị thể':''].filter(Boolean).join(' · ')||'Không có'
}
function ldModal(title,tag,body,buttons,kind='ld'){dialog(title,tag,body,buttons,kind);$('dialog').classList.add('ldModal')}
function ldBoard(reroll=true){ldAccepted=false;ldRewarded=false;ldContract=null;ldStopVoice();if(reroll||!ldOffers.length)ldRoll();stage=0;audioStart();let cards=ldOffers.map((c,i)=>{let n=ldNPC(c.npc);return '<button class="ldContract rank'+c.rank+'" id="ldOffer'+i+'"><div class="ldContractBanner '+(c.zone?'sewer':'city')+'"><span class="ldRank">'+c.rank+'</span><b>'+c.cat+'</b></div><div class="ldContractBody"><strong>'+c.title+'</strong><div class="ldClientSmall">'+ldPortrait(n)+'<span>'+n.name+'<small>'+n.job+'</small></span></div><p>“'+n.line+'”</p><div class="ldContractMeta">'+LEVELS[c.zone].name+' · '+c.condition+'</div><div class="ldContractMeta">Mục tiêu: '+ldObjective(c).map(o=>o.label+' ×'+o.need).join(' · ')+'</div><div class="ldContractMeta">Phụ: '+ldOptional(c)+'</div><div class="ldContractMeta">Gợi ý MAIN: '+chars[c.recommend].name+' · Nguy hiểm '+(c.ri<2?'thấp':c.ri<4?'vừa':c.ri<6?'cao':'cực cao')+'</div><div class="ldRewards">+'+c.xp+' XP · ◈ '+ldMoney1500(c.coins)+' <span>NHẬN HỒ SƠ</span></div></div></button>'}).join('');
 ldModal('BẢNG HỢP ĐỒNG','QUẬN 444 · LIVING DISTRICT',ldProfile()+'<div class="ldSquad"><b>MAIN: '+chars[chosen].name+'</b><span>AI SUPPORT: '+supportsForChosen().map(i=>chars[i].name).join(' + ')+'</span></div><div class="ldContractGrid">'+cards+'</div><div class="ldActions"><button id="ldRandom" class="primary">BỐC NHIỆM VỤ</button><button id="ldReroll" class="secondary">LÀM MỚI</button><button id="ldHQ" class="secondary">TRỤ SỞ</button><button id="ldSwap" class="secondary">ĐỔI MAIN</button></div>',[],'board');$('dialog').classList.add('ldBoard');ldOffers.forEach((c,i)=>$('ldOffer'+i).onclick=()=>ldBrief(c));$('ldReroll').onclick=()=>ldBoard(true);$('ldRandom').onclick=()=>ldBrief(ldRand(ldOffers));$('ldHQ').onclick=ldHQ;$('ldSwap').onclick=selectHero}
function ldBrief(c){ldAccepted=false;ldContract=c;ldStopVoice();let n=ldNPC(c.npc),tr=ldTrust(n.id);const line=tr>=3?n.trustLine:n.line,partyLines=['Kiểm tra mục tiêu trước khi ra cổng.','Để tao ghi lại cho rõ, có hình mới tính.','Khoan, kiểm tra đồ nghề rồi đi.','Điểm danh đủ chưa? Mình đi nghen.','Cứ đi theo ánh đèn.'];const body='<div class="ldClient">'+ldPortrait(n)+'<div><b>'+n.name+'</b><small>'+n.job+' · Tin cậy '+tr+'/10</small><span>“'+line+'”</span></div></div><div class="ldBriefMeta"><b>'+LEVELS[c.zone].name+'</b><span>'+c.cat+' · '+c.condition+' · Gợi ý '+chars[c.recommend].name+'</span></div><h3>MỤC TIÊU</h3>'+ldObjectivesHTML(c)+'<h3>TÙY CHỌN · +'+c.bonus+' XP</h3><p>'+ldOptional(c)+'</p><div class="ldRewardBanner">◈ '+ldMoney1500(c.coins)+' · '+c.xp+' XP · tiêu bản và vật chứng đã thu</div><div class="ldDialogue">'+[chosen,...supportsForChosen()].map(i=>'<div><img src="'+portraitURL72(i)+'" alt=""><span><b style="color:'+chars[i].color+'">'+chars[i].name+'</b>'+partyLines[i]+'</span></div>').join('')+'</div><button id="ldHear" class="secondary">NGHE LỜI KHÁCH</button>';ldModal(c.title,'HỢP ĐỒNG HẠNG '+c.rank,body,[['XẾP ĐỘI',ldPrepare],['QUAY LẠI HỢP ĐỒNG',()=>ldBoard(false)]],'brief');$('ldHear').onclick=()=>ldSpeak(n.name,line,0)}
function ldPrepare(){return ldDeploy()}
function ldDeploy(){if(!ldContract||ldAccepted||ldContract.ri>ldRank())return;let c=ldContract;ldGear='medkit';ldAccepted=true;ldRewarded=false;ldKitUsed=false;ldTemp={};ldUsed=new Set();ldResearch=0;ldSecret=0;ldEventBonus=0;ldRace=null;ldRival=null;ldAIAt=0;ldTalkAt=-99;ldRivalAt=0;reset(c.zone);ldAccepted=true;ldContract=c;let n=LD.upgrades[active]??0;if(globalThis.Q999)Q999.grow();else{party[active].maxhp+=n*7;party[active].hp=party[active].maxhp;party[active].atk+=n*2;}ldPlaceLocations();ldChooseEvent();if(ldGear==='armor')ldBuff('armor',70);if(ldGear==='lens')ldBuff('lens',3600);if(ldGear==='boots'){ldBuff('speed',80);ldBuff('energy',80)}play();toast('HẠNG '+c.rank+' • ĐÃ NHẬN HỢP ĐỒNG');ldSpeak('QUẬN 444','Giữa đêm trên đảo, một tín hiệu bất thường xuất hiện. Hợp đồng hạng '+c.rank+'. '+ldNPC(c.npc).name+' đang chờ kết quả.',-1,true)}
function ldResetMenu(){ldContract=null;ldAccepted=false;ldRewarded=false;ldLocations=[];ldEvent=null;ldRival=null;ldTemp={};ldRace=null;ldStopVoice()}
function ldDifficulty(){return ldContract?.ri==null?1:.67+ldContract.ri*.115}
function ldHomeLine(c){
 return (c?.title||'Hợp đồng')+' · Đã hoàn thành';
}
// Boss commissions pay for the specimen intact, not for a repeatable last hit.
function ldBossPay23(c){return c?.boss&&!c.gate22&&!c.arena999&&!c.practice?2+Math.floor((c.ri||0)/2):0}
function ldComplete(win){if(mode==='end'||ldRewarded)return;ldStopVoice();let c=ldContract,ok=win&&ldReady(),boost=0,coins=0,earned23=0,xp=0,newCard=null,oldRank=ldRank(),loss='',recruit='',gardenAdvance=false;if(ok&&ldAccepted){
 // Long Mạch draft hook: only the final native win branch may stage a grant.
 // Adapter must be installed with an approved arena and art; inactive by default.
 const grant444=globalThis.Q444LongMachDraft?.stageWin?.(LD.review444,{contract:c,boss,room:Q4.spec,hero:chosen,
  mode,win:!!win,ready:!!ok,accepted:ldAccepted,rewarded:ldRewarded,final:Q4.idx===Q4.plan.length-1});
 if(grant444)LD.review444=grant444;
 tbcResolve144(c,true,ok);
 ldRewarded=true;let opts=(c.optS&&archive.length>=c.optS?1:0)+(c.optK&&kills>=c.optK?1:0);xp=c.xp+opts*c.bonus;coins=Math.max(1,Math.round(c.coins*(ldRival?.split ? .9 : 1)))+ldEventBonus;LD.xp+=xp;LD.coins+=coins;earned23=found+ldSecret+ldResearch+archive.length+ldBossPay23(c);
 LD.crystals+=earned23;LD.completed++;globalThis.Q82?.event('win');recruit=globalThis.Q75?.settle(true)||'';LD.history.push(c.title);LD.history=LD.history.slice(-25);for(let a of archive)if(!LD.discovered.includes(a.name))LD.discovered.push(a.name);ldBump(c.npc,1);let possible=[...(archive.some(a=>a.name.includes('HOA'))?['hoa']:[]),...(archive.some(a=>a.name.includes('SẮT'))?['sat']:[]),...(archive.some(a=>a.name.includes('BÀO'))?['bao']:[]),...(boss?.dead?['mom']:[]),...(ldTrust(c.npc)>=4?['trang']:[]),...(LD.rival>=2?['kinh']:[])].filter(x=>!LD.cards.includes(x));if(possible.length){newCard=ldRand(possible);LD.cards.push(newCard)}
 const saved=ldSave();
 if(saved===true&&c?.id&&Q4.plan&&Q4.idx===Q4.plan.length-1&&!Q4.spec?.practice&&!c.practice&&!c.arena999&&!c.gate22&&
   !globalThis.QArena999?.active&&!globalThis.Q59Tap?.active&&!globalThis.Q80Training?.active&&!globalThis.Q18Practice?.active&&!globalThis.Q76Beat?.training)
  gardenAdvance=globalThis.QBen444?.growFromHunt?.(c.id)===true
 }else if(!ok){
  const tbcPlayed=tbcResolve144(c,false,false);
  ldRewarded=true;recruit=globalThis.Q75?.settle(false)||'';
  // Settle once, on a real defeat only. No debt and no hero lockout.
  if(ldAccepted&&c?.loss68&&c.risk68>0){
   const paid=Math.min(LD.coins,c.loss68);
   LD.coins-=paid;
   LD.wound68=c.injury68;
   ldSave();
   loss='Mất '+ldMoney1500(paid)+' · Còn '+ldMoney1500(LD.coins)+'. Lượt sau còn '+(100-LD.wound68)+'% HP.';
  }else if(tbcPlayed)ldSave()
 }
 let score=Math.max(0,Math.round(totalCrystals*250+kills*110+archive.length*350+(ok?1500:0)+party[active].hp-elapsed));if(score>best){best=score;try{Q98Save.local.setItem('qt444-best',String(best))}catch{}}
 sound(ok?600:70,.36,ok?'sine':'sawtooth');const body=recruit+'<p class="report80">'+(ok?ldHomeLine(c):[loss,globalThis.Q80?.counter()].filter(Boolean).join(' ')||'Vẫn giữ đồ. Thử đổi đội hoặc trang bị.')+'</p>'+ldProfile()+(ok?'<div class="ldRewardBanner">◈ +'+ldMoney1500(coins)+' · +'+xp+' XP · +'+earned23+' tiêu bản</div>'+(gardenAdvance?'<p>Vườn ươm · Lớn thêm 1 nhịp sau kèo.</p>':'')+'<p>Tin cậy '+ldNPC(c.npc).name+': '+ldTrust(c.npc)+'/10'+(newCard?' · Thẻ mới: '+LD_CARDS.find(a=>a.id===newCard).name:'')+'</p>':'')+(ldRank()>oldRank?'<div class="ldRewardBanner">THĂNG HẠNG '+LD_RANKS[oldRank]+' → '+LD_RANKS[ldRank()]+'!</div>':'')+'<div class="results"><div>LỌ ĐÃ NHẶT<strong>'+found+'</strong></div><div>DẤU ĐÃ THU<strong>'+archive.length+'</strong></div><div>DỊ THỂ<strong>'+kills+'</strong></div><div>ĐIỂM / KỶ LỤC<strong>'+score+' / '+best+'</strong></div></div>';
 ldModal(ok?'XONG KÈO!':'BỂ KÈO RỒI!',(c?'HẠNG '+c.rank:'QUẬN 444'),body,[['VỀ TRỤ SỞ',ldHQ],['HỢP ĐỒNG MỚI',()=>ldBoard(true)],['ĐỔI ĐỘI TRƯỞNG',selectHero]],'end')}
function ldHQ(){ldStopVoice();stage=0;audioStart();ldModal('TRỤ SỞ QUẬN 444','HỒ SƠ NHÀ THÁM HIỂM',ldProfile()+'<div class="ldHQOptions"><button id="hqMissions"><b>Hợp đồng mới</b><span>Chọn MAIN, chọn nhiệm vụ</span></button><button id="hqBag"><b>Kho đồ</b><span>Túi cứu thương · '+LD.crystals+' tiêu bản</span></button><button id="hqCards"><b>Tiêu Bản Chiến</b><span>Nuôi quái · Ghép thẻ</span></button><button id="hqFriends"><b>Quan hệ khu phố</b><span>'+LD_NPCS.length+' hồ sơ · đội Kính Gỉ</span></button><button id="hqHome"><b>Về menu</b><span>QUẬN 444</span></button></div>',[],'hq');$('hqMissions').onclick=selectHero;$('hqBag').onclick=ldInventory;$('hqCards').onclick=()=>ldGoCards1500();$('hqFriends').onclick=ldRelationships;$('hqHome').onclick=menu}
// Equipment bought in an earlier version remains on the profile. No shop or
// spend is needed for the one kit issued at the start of every hunt.
function ldInventory(){
 const old=LD.equipment.filter(k=>k!=='medkit'&&Object.hasOwn(LD_GEARS,k)).map(k=>LD_GEARS[k].name);
 globalThis.QFood444.inventory(old);
}
// Permanent upgrades only. The second skill slot uses the entry multiplier.
// The five tree choices, equipment and consumables have separate economies.
const LD_UPGRADE_RATES=Object.freeze([10,12,15,18,20]);
function ldUpgradeCoins(base,level=0){
 return base*LD_UPGRADE_RATES[Math.min(level,LD_UPGRADE_RATES.length-1)]
}
// 9.9.9 · Nâng chỉ số 5 mốc: 6m · 40m · 180m · 600m · 2b (xu nội bộ × 10k).
const LD_FORGE_COINS=Object.freeze([600,4000,18000,60000,200000,200000]),LD_FORGE_GEMS=Object.freeze([2,3,4,6,8,8]);
function ldForgeQuote(level){
 return {level,coins:LD_FORGE_COINS[Math.min(level,5)],crystals:LD_FORGE_GEMS[Math.min(level,5)]}
}
function ldForgePrice(i){return ldForgeQuote(LD.upgrades[i]??0)}
function ldForge(i,expected=ldForgePrice(i).level){
 if(!Number.isInteger(i)||!chars[i]||(globalThis.Q75&&!Q75.unlocked(i)))return false;
 const p=ldForgePrice(i),money=LD.coins,jars=LD.crystals;
 if(p.level!==expected||p.level>=5||money<p.coins||jars<p.crystals)return false;
 LD.coins=money-p.coins;LD.crystals=jars-p.crystals;LD.upgrades[i]=p.level+1;
 if(ldSave())return true;
 LD.coins=money;LD.crystals=jars;LD.upgrades[i]=p.level;
 return false
}
// The island and the street workshop share one destination. Opening a quote spends nothing.
function ldUpgrade(){
 if(globalThis.Q16Forge)return Q16Forge.open();
 ldHQ();
 queueMicrotask(()=>{
  const button=$('hqUpgrade');
  if(!button||mode!=='hq')return;
  const lead=globalThis.Q75?.main??0;
  globalThis.Q78Phong?.select(lead);
  if(!button.disabled)button.focus({preventScroll:true})
 })
}
function ldRelationships(){
 const rows=LD_NPCS.map(n=>{
  const trust=ldTrust(n.id);
  return '<div class="ldClient bond1506'+(trust>=3?' known1506':'')+'">'+ldPortrait(n)+
   '<div><b>'+n.name+' · '+trust+'/10</b><small>'+n.job+' · '+n.tone+'</small>'+
   '<i aria-hidden="true" style="--trust1506:'+trust*10+'%"></i>'+
   (trust>=3?'<span>Đã mở tin mật và chiết khấu</span>':'')+'</div></div>';
 }).join('');
 ldModal('QUAN HỆ KHU PHỐ','TRỤ SỞ',ldProfile()+
  '<p class="trust1506">Làm hợp đồng để tăng tin cậy. Đạt 3/10 mở tin mật và chiết khấu.</p>'+
  rows+'<p>ĐỘI KÍNH GỈ · Quan hệ '+LD.rival+' / 5</p>',[['VỀ TRỤ SỞ',ldHQ]],'relations');
}
function ldCardHTML(c,click=false,idx=0){return '<'+(click?'button id="duelCard'+idx+'"':'div')+' class="ldTCG rank'+c.rarity+'"><img src="assets/'+(c.art.startsWith('npc-')?c.art+'.webp':c.art+'.png')+'" alt=""><b>'+c.name+'</b><span>'+c.kind+' · Sức '+c.power+' · '+c.rarity+'</span></'+(click?'button':'div')+'>'}
function ldCards(){ldModal('KHO THẺ BÀI','TRỤ SỞ',ldProfile()+'<div class="ldCardGrid">'+LD.cards.map(id=>ldCardHTML(LD_CARDS.find(c=>c.id===id))).join('')+'</div><p>Card Duel: 3 lượt. Máu thắng Điện, Điện thắng Sắt, Sắt thắng Máu (+3 sức). Chọn một thẻ mỗi lượt, không dùng lại.</p>',[['ĐẤU VỚI KÍNH GỈ',ldBeginDuel],['VỀ TRỤ SỞ',ldHQ]],'cards')}
function ldBeginDuel(){ldDuel={hand:ldShuffle(LD.cards).slice(0,Math.min(5,LD.cards.length)),enemy:ldShuffle(LD_CARDS).slice(0,3),turn:0,you:0,them:0,log:[]};ldDuelScreen()}
function ldDuelScreen(){let d=ldDuel;if(!d)return ldCards();let body='<p>Điểm: '+d.you+' – '+d.them+' · Lượt '+Math.min(3,d.turn+1)+'/3</p><div class="ldDuelLog">'+d.log.map(x=>'<div>'+x+'</div>').join('')+'</div>';if(d.turn>=3){let won=d.you>d.them;LD.duels++;if(won){LD.coins+=20;ldSave()}else ldSave();ldDuel=null;ldModal(won?'THẮNG DUEL':d.you===d.them?'HÒA':'THUA DUEL','KÍNH GỈ',body+'<p>'+(won?'+20 xu':'Không mất thẻ hoặc xu.')+'</p>',[['ĐẤU LẠI',ldBeginDuel],['KHO THẺ',ldCards]],'duelEnd');return}ldModal('CARD DUEL','ĐẤU TẬP TẠI TRỤ SỞ',body+'<div class="ldCardGrid">'+d.hand.map((id,i)=>ldCardHTML(LD_CARDS.find(c=>c.id===id),true,i)).join('')+'</div>',[['DỪNG DUEL',ldCards]],'duel');d.hand.forEach((_,i)=>$('duelCard'+i).onclick=()=>ldDuelTurn(i))}
function ldDuelTurn(i){let d=ldDuel;if(!d||i<0||i>=d.hand.length||d.turn>=3)return;let id=d.hand.splice(i,1)[0],a=LD_CARDS.find(c=>c.id===id),b=d.enemy[d.turn];let beat={'Máu':'Điện','Điện':'Sắt','Sắt':'Máu'},x=a.power+(beat[a.kind]===b.kind?3:0),y=b.power+(beat[b.kind]===a.kind?3:0);if(x>y)d.you++;if(y>x)d.them++;d.log.push(a.name+' '+x+' / '+b.name+' '+y+' → '+(x>y?'THẮNG':x<y?'THUA':'HÒA'));d.turn++;ldDuelScreen()}

// Radio captions only. Legacy saves may contain a voice flag.
let ldCaptionUntil=0;
function ldStopVoice(){let e=$('ldRadio');if(e)e.classList.add('hidden')}
function ldSpeak(name,line,i=-1,force=false){if(mode==='play'&&!force&&areaTime-ldTalkAt<4)return;ldTalkAt=areaTime;let el=$('ldRadio');if(mode==='play'&&el){el.textContent=name+' — '+line;V10Talk.radio(el,name,i);el.classList.remove('hidden');ldCaptionUntil=areaTime+6}}
function ldStartMusic(i){if(mute)return;try{const m=$('music'),src=i===0?'assets/hem-444-midnight.mp3':'assets/cong-b3-low-frequency.mp3';if(m.getAttribute('src')!==src)m.src=src;m.loop=true;m.volume=.36;m.play()?.then(()=>{ldAudioUnlocked=true;ldMusicLabel()}).catch(()=>ldMusicLabel())}catch{}}
function ldMusicLabel(){const m=$('mute');if(m)m.setAttribute('aria-label',mute?'Bật âm thanh':'Tắt âm thanh')}
function ldBuildMenu(){ldMusicLabel();$('headquarters').onclick=ldHQ;$('menuProfile').textContent='HẠNG '+LD_RANKS[ldRank()]+' · '+LD.completed+' HỢP ĐỒNG · ◈ '+LD.coins+' XU'}
function ldBuff(id,secs){ldTemp[id]=Math.max(ldTemp[id]||0,secs)}
function ldHas(id){return (ldTemp[id]||0)>0}
function ldOnCrystal(){if(ldHas('extract'))ldSecret++}
function ldHUD(){let e=$('ldEffects'),parts=Object.entries(ldTemp).filter(([k,v])=>v>0).map(([k,v])=>LD_EFFECTS[k]+' '+(v>900?'∞':Math.ceil(v)+'s'));if(ldGear==='medkit'&&!ldKitUsed)parts.push(document.body?.classList.contains('ui57-compact')?(typeof U4!=='undefined'&&U4.touch?'✚ 1':'✚ 1 · H'):'TÚI CỨU THƯƠNG ×1');if(ldRace&&!ldRace.done)parts.push('ĐUA '+Math.min(2,kills-ldRace.start)+'/2');let s=parts.join(' · ');if(e.textContent!==s)e.textContent=s;e.classList.toggle('hidden',!s);const o38=$('ldContractStatus'),t38=ldContract?'HỢP ĐỒNG '+ldContract.rank+' · ◈ '+LD.coins+' XU':'';if(o38&&o38.dataset?.t38!==t38){o38.textContent=t38;if(o38.dataset)o38.dataset.t38=t38}}
const LD_LOCATIONS=[
 {id:'com',name:'QUÁN CƠM SƯỜN',npc:'ba',color:'#f2aa6b',cost:5,desc:'Một dĩa cơm sườn nóng. +45 HP, giảm sát thương 30% trong 30 giây.',line:'Ngồi xuống ăn cái đã, có sức mới đi săn được.'},
 {id:'radio',name:'TRẠM RADIO',npc:'tin',color:'#a6fa9b',cost:0,desc:'Nghe phát sóng, +1 tiêu bản và kháng nhiễu 35 giây.',line:'Tần số 444 đang phát một thông điệp lạ.'},
 {id:'repair',name:'TIỆM SỬA XE',npc:'vy',color:'#fcb465',cost:15,desc:'Gia cố đồ nghề, hồi 25 HP và giảm sát thương 30% trong 60 giây.',line:'Để đây, tôi siết lại mấy cái ốc.'},
 {id:'cafe',name:'CÀ PHÊ CÓC',npc:'bay',color:'#cf9f7f',cost:3,desc:'Đầy năng lượng, giảm hồi chiêu đánh và lướt 30 giây.',line:'Cà phê đậm, đỡ buồn ngủ. Nghe nói có đội khác đang săn.'},
 {id:'photo',name:'TIỆM RỬA ẢNH',npc:'tin',color:'#8cf0e9',cost:8,desc:'Hút mẫu xa hơn 45 giây và +1 tiêu bản.',line:'Đưa phim đây, coi thử có vết nhiễu gì không.'},
 {id:'pawn',name:'TIỆM CẦM ĐỒ',npc:'nam',color:'#ffc9a2',cost:38,desc:'Mua ngẫu nhiên một thẻ chưa sở hữu hoặc đổi 1 tiêu bản lấy 15 xu.',line:'Đồ lạ mới về. Đổi hay mua, nói ông nghe.'},
 {id:'juice',name:'XE NƯỚC MÍA',npc:'ba',color:'#bdfb8c',cost:2,desc:'Đầy năng lượng, tốc độ di chuyển +16% trong 35 giây.',line:'Nước mía thêm tắc nè, uống đi rồi chạy.'}
];
function ldPlaceLocations(){let xs=stage===0?[175,335,730,915,1335,1815,2780]:[175,340,680,850,1160,1650,1920];ldLocations=LD_LOCATIONS.map((l,i)=>({...l,x:xs[i],y:floorAt(xs[i])?.y||294}));}
function ldCost(l){let cost=l.cost;if(ldTrust(l.npc)>=3)cost=Math.round(cost*.85);if(active===0&&l.id==='repair')cost=Math.round(cost*.85);return cost}
function ldLocInfo(l){return l.desc+(l.id==='repair'&&active===0?' QUÁI! lêDUY được giảm giá.':l.id==='photo'&&active===1?' Dũng nhận thêm 1 tiêu bản.':l.id==='juice'&&active===2?' Linh thu thêm tiêu bản trong 35 giây.':'')}
function ldShop(l){let n=ldNPC(l.npc),price=ldCost(l),used=ldUsed.has(l.id),unowned=LD_CARDS.filter(c=>!LD.cards.includes(c.id));let body='<div class="ldClient">'+ldPortrait(n)+'<div><b>'+n.name+'</b><small>'+n.job+'</small></div></div><p>'+ldLocInfo(l)+'</p><p class="ldGold">◈ '+LD.coins+' xu · ✦ '+LD.crystals+' tiêu bản</p>'+ (used?'<p>Đã sử dụng dịch vụ này trong chuyến đi.</p>':'<button id="ldBuy" class="primary" '+(LD.coins<price||(l.id==='pawn'&&!unowned.length)?'disabled':'')+'>'+(l.id==='radio'?'NGHE RADIO':l.id==='pawn'?'MUA THẺ':'SỬ DỤNG')+(price?' · '+price+' XU':' · MIỄN PHÍ')+'</button>'+(l.id==='pawn'?'<button class="secondary" id="ldSell" '+(LD.crystals<1?'disabled':'')+'>ĐỔI 1 TIÊU BẢN · +15 XU</button>':''));
 ldModal(l.name,'KHU PHỐ · DỊCH VỤ',body,[['TIẾP TỤC NHIỆM VỤ',play]],'shop');if(!used){$('ldBuy').onclick=()=>ldBuyLocation(l);if(l.id==='pawn')$('ldSell').onclick=()=>{if(ldUsed.has(l.id)||LD.crystals<1)return;LD.crystals--;LD.coins+=15;ldUsed.add(l.id);ldSave();ldShop(l)}}}
function ldBuyLocation(l){let price=ldCost(l);if(ldUsed.has(l.id)||LD.coins<price)return false;let p=party[active];let notice=l.name;
 if(l.id==='pawn'){let pool=LD_CARDS.filter(c=>!LD.cards.includes(c.id));if(!pool.length)return false;let c=ldRand(pool);LD.cards.push(c.id);notice='ĐÃ MUA THẺ '+c.name}
 if(l.id==='com'){p.hp=Math.min(p.maxhp,p.hp+45);ldBuff('armor',30);notice='Cơm nóng · +45 HP, giáp 30s'}
 if(l.id==='repair'){p.hp=Math.min(p.maxhp,p.hp+25);ldBuff('armor',60);notice='Đã gia cố · giáp 60s'}
 if(l.id==='radio'){ldResearch++;ldBuff('hazard',35);notice='“'+(ldContract.theme||ldContract.title)+'” — có tín hiệu tại '+level.name+'. Hãy tìm vật chứng phát sáng.'}
 if(l.id==='cafe'){p.energy=100;ldBuff('haste',30);notice='Cà phê · hồi chiêu nhanh 30s'}
 if(l.id==='photo'){ldBuff('photo',45);ldResearch+=active===1?2:1;notice='Ảnh đã phân tích · hút xa 45s'}
 if(l.id==='juice'){p.energy=100;ldBuff('speed',35);ldBuff('energy',35);if(active===2)ldBuff('extract',35);notice='Nước mía · cơ động 35s'}
 LD.coins-=price;ldUsed.add(l.id);ldSave();play();toast(notice);
 ldSpeak(l.id==='radio'?'RADIO 444':chars[active].name,notice,active,true);return true}
function ldNearby(){if(ldRival?.state==='pending'&&Math.abs(player.x-ldRival.x)<52&&Math.abs(player.y-ldRival.y)<75)return ldRival;return ldLocations.find(l=>Math.abs(player.x-l.x)<45&&Math.abs(player.y-l.y)<64)}
function ldTryInteract(force=false){if(mode!=='play')return false;if(!force&&specimens.some(s=>!s.got&&Math.hypot(s.x-player.x,s.y-player.y+20)<90))return false;let near=ldNearby();if(!near)return false;if(near===ldRival)ldRivalDialog();else ldShop(near);return true}
function ldPrompt(){let near=ldNearby();if(near&&!closestSample){$('prompt').textContent='E / TƯƠNG TÁC · '+(near===ldRival?'ĐỘI KÍNH GỈ':near.name);$('prompt').classList.remove('hidden')}let b=$('tscan');if(b)b.querySelector('small').textContent=near?'NÓI':'VÀO CỔNG'}
function ldChooseEvent(){let r=Math.random(),type=LD.completed===0?'rival':r<.32?'rival':r<.49?'cache':r<.63&&ldContract.ri>=2?'mutation':r<.72?'radio':r<.82?'hazard':'none';let x=stage===0?680:590;ldEvent={type,x,done:false};}
function ldFireEvent(){let e=ldEvent;if(!e||e.done)return;e.done=true;
 if(e.type==='rival'){let x=e.x+100;ldRival={x,y:floorAt(x)?.y||294,state:'pending',face:-1,time:0,split:false};toast('ĐỘI KÍNH GỈ VỪA XUẤT HIỆN • E ĐỂ NÓI CHUYỆN');ldSpeak('MAI KÍNH GỈ','Ê, bên kia cũng nhận hợp đồng này hả?',-1,true)}
 if(e.type==='cache'){ldSecret+=1+Math.floor(Math.random()*2);toast('PHÁT HIỆN TIÊU BẢN ẨN • ĐÃ THU HỒI');ldSpeak(chars[active].name,'Coi kìa, một ổ tiêu bản bị giấu sau vách.',active,true)}
 if(e.type==='mutation'){let m=enemies.find(m=>!m.dead&&m.x>player.x);if(m){m.max=Math.round(m.max*1.45);m.hp=m.max;m.mutated=true;toast('CẢNH BÁO • DỊ THỂ ĐỘT BIẾN')}}
 if(e.type==='radio'){ldResearch++;toast('RADIO 444 • TÍN HIỆU LẠ +1 TIÊU BẢN');ldSpeak('RADIO 444','Dị thể gần khu vực đang phản ứng với âm thanh. Giữ khoảng cách.',-1,true)}
 if(e.type==='hazard'){if(!ldHas('hazard')){party[active].energy=Math.max(0,party[active].energy-25);toast('NHIỄU ĐIỆN • −25 NĂNG LƯỢNG')}else toast('NHIỄU ĐIỆN • ĐÃ KHÁNG')}
}
function ldRivalDialog(){if(!ldRival||ldRival.state!=='pending')return;let n=ldNPC('mai');ldModal('ĐỘI KÍNH GỈ','THÁM HIỂM ĐỘC LẬP', '<div class="ldClient">'+ldPortrait(n)+'<div><b>'+n.name+'</b><small>Trinh sát · Máy dò tiêu bản · Quan hệ '+LD.rival+'/5</small><span>“'+(LD.rival>=2?n.trustLine:n.line)+'”</span></div></div><p>Đội Kính Gỉ đang dò cùng một điểm dị thường. Chọn cách xử lý, không ảnh hưởng mục tiêu bắt buộc.</p><div class="ldEquip"><button id="rvAlly"><b>Hợp tác</b><small>Mai theo đội 22s, hỗ trợ đánh. Chia 10% tiền thưởng.</small></button><button id="rvRace"><b>Thi đua</b><small>Hạ 2 dị thể trong 30s để nhận +25 xu.</small></button><button id="rvDeal" '+(LD.coins<10?'disabled':'')+'><b>Thương lượng · 10 xu</b><small>+2 tiêu bản, quan hệ tốt hơn.</small></button><button id="rvAvoid"><b>Đi đường mình</b><small>Không đổi quan hệ, không giao tranh.</small></button></div>',[],'rival');$('rvAlly').onclick=()=>ldRivalChoice('ally');$('rvRace').onclick=()=>ldRivalChoice('race');$('rvDeal').onclick=()=>ldRivalChoice('deal');$('rvAvoid').onclick=()=>ldRivalChoice('avoid')}
function ldRivalChoice(v){let r=ldRival;if(!r||r.state!=='pending')return;let msg='';if(v==='ally'){r.state='ally';r.time=22;r.split=true;LD.rival=Math.min(5,LD.rival+1);ldBuff('summon',25);msg='KÍNH GỈ • LIÊN MINH TẠM THỜI'}else if(v==='race'){r.state='race';r.time=30;ldRace={start:kills,end:areaTime+30,done:false};msg='THI ĐUA • HẠ 2 DỊ THỂ TRONG 30 GIÂY'}else if(v==='deal'){if(LD.coins<20)return;LD.coins-=20;LD.rival=Math.min(5,LD.rival+1);ldResearch+=2;r.state='departed';msg='ĐÃ ĐỔI THÔNG TIN • +2 TIÊU BẢN'}else{r.state='departed';msg='KÍNH GỈ • TẠM BIỆT'}ldSave();play();toast(msg);ldSpeak('MAI KÍNH GỈ',v==='ally'?'Rồi, tụi mình chia phần, đi!':v==='race'?'Ok, thử coi ai nhanh hơn!':'Hẹn gặp lại ở khu phố.',-1,true)}
function ldTick(dt){for(let k of Object.keys(ldTemp)){ldTemp[k]=Math.max(0,ldTemp[k]-dt);if(ldTemp[k]<=0)delete ldTemp[k]}if($('ldRadio')&&areaTime>=ldCaptionUntil)$('ldRadio').classList.add('hidden');if(ldEvent&&!ldEvent.done&&player.x>=ldEvent.x)ldFireEvent();
 let r=ldRival;if(r&&(r.state==='ally'||r.state==='race')){r.time-=dt;if(r.time<=0)r.state='departed';else{let dest=player.x+(r.state==='race'?player.face*60:-player.face*60),dx=dest-r.x;r.face=dx<0?-1:1;r.x+=clamp(dx,-1,1)*Math.min(Math.abs(dx),122*dt);r.y=floorAt(r.x)?.y||player.y;if(r.state==='ally'&&areaTime>=ldRivalAt){let mob=enemies.find(e=>!e.dead&&Math.abs(e.x-r.x)<115&&Math.abs(e.y-r.y)<100);if(mob){hitEnemy(mob,16,false);ldRivalAt=areaTime+1.6;burst(mob.x,mob.y-18,'#62e5d5',6)}}}}
 if(ldRace&&!ldRace.done){if(kills-ldRace.start>=2){ldRace.done=true;ldEventBonus+=25;LD.rival=Math.min(5,LD.rival+1);ldSave();toast('THẮNG KÍNH GỈ • +25 XU KHI HOÀN THÀNH')}else if(areaTime>=ldRace.end){ldRace.done=true;toast('KÍNH GỈ • ĐUA ĐÃ KẾT THÚC')}}
 if(LD.aid&&areaTime>=ldAIAt){let threat=enemies.some(e=>!e.dead&&Math.abs(e.x-player.x)<120&&Math.abs(e.y-player.y)<100)||boss?.awake&&!boss.dead&&Math.abs(boss.x-player.x)<210;if(threat){let opts=supports().filter(i=>supportCD[i]<=0);if(opts.length){let i=opts.includes(2)&&party[active].hp<party[active].maxhp*.65?2:ldRand(opts);support(i);ldAIAt=areaTime+6.5+Math.random()*2}}}
}
function ldDraw(t,xcam){if(!ldContract||!ldAccepted)return;for(let l of ldLocations){if(l.x<xcam-100||l.x>xcam+VW+100)continue;let x=l.x,y=l.y,col=l.color,used=ldUsed.has(l.id);ctx.save();ctx.fillStyle='#171a22e8';ctx.fillRect(x-42,y-55,84,38);ctx.fillStyle='#342721';ctx.fillRect(x-38,y-18,76,18);ctx.fillStyle='#855043';for(let j=0;j<7;j++)ctx.fillRect(x-42+j*12,y-55,8,5);ctx.fillStyle=used?'#847d76':col;ctx.fillRect(x-42,y-51,84,2);ctx.strokeStyle=used?'#5c5852':col;ctx.strokeRect(x-42,y-55,84,38);glow(x,y-39,24,col+'35');ctx.font='bold 8px BuiSat,sans-serif';ctx.textAlign='center';ctx.fillStyle=used?'#b1aca5':col;ctx.fillText(l.name,x,y-39);ctx.fillStyle='#d7cbb6';ctx.font='7px BuiSat,sans-serif';ctx.fillText(used?'ĐÃ GHÉ':'E · TƯƠNG TÁC',x,y-26);ctx.fillStyle='#342a35';ctx.fillRect(x-24,y-17,48,4);ctx.restore()}
 let r=ldRival;if(r&&r.state!=='departed'&&r.x>xcam-100&&r.x<xcam+VW+100){sprite('rival',r.x,r.y+(r.state==='pending'?0:Math.sin(t*11)*2),64,r.face);ctx.font='bold 8px BuiSat,sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe2a0';ctx.fillText(r.state==='ally'?'ĐỒNG MINH':r.state==='race'?'ĐỐI THỦ':'KÍNH GỈ · E',r.x,r.y-69)}
}
