// 14.3 · One recommendation per screen. All destinations retain their own
// calendar, roster, rewards, shortcut and save handlers.
(()=>{
 'use strict';
 const G=globalThis,D=document,by=id=>D.getElementById(id);
 const text=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const money=x=>G.QTien999?.money(x)??(x+' xu');
 const fmt=n=>n>0?'+'+n:String(n);
 function rank(){
  const p=G.QHang143?.progress();
  if(!p)return '';
  return '<div class="level143"><b>Hạng đội '+p.rank+'</b><span>'+(p.next?'Còn '+p.left+' XP lên '+p.next:text(p.hint))+'</span>'+
    '<i aria-hidden="true"><i style="width:'+p.pct+'%"></i></i></div>';
 }
 // Give the task its own action. The book icon always opens the full plan.
 function card(el,task,s,pinned,inspect,go){
  const due=s.clues>=4&&!s.paid23,linh=!G.Q75.unlocked(2)&&!pinned&&task.action==='mission';
  const act=due?'Nhận công tuần':task.cta;
  let goal=due?'Chọn tiền hoặc tiêu bản':linh?'Mở Linh · '+Math.min(2,LD.completed)+'/2 kèo thắng':task.title;
  if(!due&&!linh&&task.action==='mission'&&!pinned&&task.progress)goal=task.title+' · '+task.progress;
  const extra=s.paid23?'Đã nhận':Math.min(s.clues,4)+'/4 dấu';
  el.classList.add('now991','guide143');
  el.innerHTML='<button type="button" class="act143" '+(due?'data-due143':'')+'><span>'+text(goal)+'</span><b>'+text(act)+' ›</b></button>'+
   '<button type="button" class="stamps143" aria-label="Xem mục tiêu và công tuần · '+extra+'">'+extra+'<i aria-hidden="true">'+
    [1,2,3,4].map(n=>'<i class="'+(n<=s.clues?'lit':'')+'"></i>').join('')+'</i></button>';
  const action=el.firstElementChild;
  if(linh&&!due){
   const face=D.createElement('img');
   face.alt='';face.src='portraits1421/linh.webp';
   face.className='linh1436';action.append(face);
  }
  action.onclick=()=>{
   if(!el.isConnected||by('tour788'))return;
   if(due)G.Q72Life.showJobs143();
   else go();
  };
  el.lastElementChild.onclick=()=>{if(!by('tour788'))inspect()};
  el.dataset.step143=due?'due':task.action;
  return true;
 }
 function home(){
  if(mode!=='end')return;
  menu();G.Q72Life.open(true);
 }
 // Session only. A retry reuses the accepted offer, not the next offer in results().
 const bestLeft1435=new Map();
 function remaining1435(c){
  if(mode!=='end'||!ldAccepted||!ldRewarded||!(party[active]?.hp<=0)||!c.boss||!c.id||
     c.arena999||c.practice||c.gate22||c.a5||c.dem||c.song!=null)return '';
  const b=boss,s=Q4.spec,plan=Q4.plan;
  if(!s?.boss||s.practice||s!==plan?.[plan.length-1]||plan.filter(x=>x.boss).length!==1||
     !b||b.dead||b.ar||b.dem!=null||b.meteor64||b.song!=null||!q4Scaled68.has(b)||
     !Number.isFinite(b.max)||!Number.isFinite(b.hp)||b.hp<=0||b.hp>=b.max)return '';
  // These encounters change attacks but keep one HP pool throughout the fight.
  const kind=c.boss997||'mom';
  if(kind==='mom'?b.qKind!=='mom'||b.boss997||b.kind:
     !G.QBoss997?.defs[kind]||b.boss997!==kind||b.kind!==kind)return '';
  const key=JSON.stringify([c.id,kind,c.rank,c.ri,c.risk68,c.mod,b.max]);
  const left=100*b.hp/b.max,best=Math.min(left,bestLeft1435.get(key)??left);
  bestLeft1435.set(key,best);
  const pct=n=>n<1?'&lt;1%':n>99?'&gt;99%':Math.round(n)+'%';
  return '<div class="gan1435" style="--left:'+left+'%;--best:'+best+'%"><span>Trùm còn '+pct(left)+
   ' máu</span><span>Tốt nhất phiên '+pct(best)+'</span><i aria-hidden="true"></i></div>';
 }
 // The hunt's settled wallet is the only source of truth. This suggestion
 // never reserves a shift, consumes a specimen, grants a pet or forges gear.
 // Prioritize a real new affordability threshold; then a worthwhile use.
 function choosePayoff444({win,earned,state,petReward,before,wallet,forge,hatch}){
  if(!win||!(earned>0)||state!=='go'||petReward||!before||!wallet)return null;
  if(![before.cash,before.jar,wallet.cash,wallet.jar].every(Number.isFinite))return null;
  const afford=!!forge&&Number.isInteger(forge.level)&&forge.level>=0&&forge.level<5&&
   Number.isFinite(forge.coins)&&Number.isFinite(forge.crystals)&&forge.coins>0&&forge.crystals>0&&
   wallet.cash>=forge.coins&&wallet.jar>=forge.crystals;
  const newForge=afford&&(before.cash<forge.coins||before.jar<forge.crystals);
  const canHatch=!!hatch&&wallet.jar>=1;
  if(newForge)return {kind:'forge',fresh:true,...forge};
  if(canHatch&&before.jar<1)return {kind:'hatch',fresh:true};
  if(afford)return {kind:'forge',fresh:false,...forge};
  if(canHatch)return {kind:'hatch',fresh:false};
  return null;
 }
 function readPayoff444(r,state,petReward){
  const hero=G.Q75?.main;
  let forge=null,hatch=false;
  try{
   if(Number.isInteger(hero)&&G.Q75.unlocked(hero)&&G.Q16Forge?.open&&G.Q999?.hpAt&&G.Q999?.atkAt){
    const p=ldForgePrice(hero);
    if(p.level<5){
     const hp=G.Q999.hpAt(hero,p.level+1)-G.Q999.hpAt(hero,p.level);
     const atk=G.Q999.atkAt(hero,p.level+1)-G.Q999.atkAt(hero,p.level);
     if(Number.isFinite(hp)&&Number.isFinite(atk)&&hp>0&&atk>0)forge={hero,name:chars[hero].name,level:p.level,coins:p.coins,crystals:p.crystals,hp,atk};
    }
   }
  }catch{}
  try{
   if(G.QBen444?.open&&G.QBen444?.snapshot){
    const b=G.QBen444.snapshot();
    hatch=b.album?.developed===true&&b.pet?.stage===0&&!b.pet?.receipt;
   }
  }catch{}
  return choosePayoff444({win:r.win,earned:r.jar,state,petReward,before:r.before,wallet:{cash:LD.coins,jar:LD.crystals},forge,hatch});
 }
 function rewardUse444(receipt,payout,r,state,petReward,contract){
  const offer=readPayoff444(r,state,petReward);if(!offer||!payout)return;
  const forge=offer.kind==='forge',b=D.createElement('button');
  b.type='button';b.className='rewardUse444';b.dataset.rewardUse=offer.kind;b.dataset.fresh=String(offer.fresh);
  const title=forge?'Xem rèn '+offer.name:'Xem ươm Cá bóng kính';
  const details=forge?'+'+offer.hp+' Máu · +'+offer.atk+' Công':'Nuôi thú đồng hành · 1 Tiêu bản';
  const fee=forge?money(offer.coins)+' · '+offer.crystals+' Tiêu bản':'Phòng Rửa Ảnh · Bến Hàm Cá';
  const short=forge?'Máu +'+offer.hp+' · Công +'+offer.atk+' · '+money(offer.coins)+' / '+offer.crystals+' TB':'1 Tiêu bản · Phòng Rửa Ảnh';
  b.innerHTML='<i class="rewardUseIcon444" aria-hidden="true">'+(forge?'✦':'◈')+'</i><span class="rewardUseCopy444"><b>'+text(title)+'</b><span>'+text(short)+'</span></span><em aria-hidden="true">›</em>';
  b.setAttribute('aria-label',(offer.fresh?'Kèo này vừa đủ. ':'Dùng phần thưởng. ')+title+'. '+details+'. '+fee+'. Xem trước, chưa trả phí.');

  b.onclick=()=>{
   if(mode!=='end'||!ldRewarded||ldContract!==contract||!receipt.isConnected||b.disabled)return;
   const now=readPayoff444(r,state,petReward);
   // Recheck the same actual quote on click, no stale transfer/currency debit.
   if(!now||now.kind!==offer.kind||forge&&(now.hero!==offer.hero||now.level!==offer.level||now.coins!==offer.coins||now.crystals!==offer.crystals)){
    b.disabled=true;b.querySelector('b').textContent='Kho đã thay đổi';b.querySelector('.rewardUseCopy444>span').textContent='Về đảo để xem lại.';return;
   }
   b.disabled=true;home();
   const island=by('life72');
   if(mode!=='menu'||!island?.open||!island.querySelector('.home86:not(.landing93)')||D.querySelector('dialog[open]:not(#life72)'))return;
   if(forge){G.Q16Forge.open(offer.hero,'stats');return}
   G.QBen444?.open();
   const lab=by('ben444');
   if(lab?.open)lab.querySelector('[data-ben=photo]')?.click();
   // Native forge / hatch confirmation still owns the fee and save.
  };
  payout.after(b);
 }
 function results(panel,r,state,c){
  const summary=panel.querySelector('.summary75'),foot=panel.querySelector('.actions75');
  if(!summary||!foot||!by('db0')||!r||!ldContract||ldContract.do99||(ldContract.special&&!ldContract.longMach444)||panel.querySelector('.receipt143'))return;
  const dragon=ldContract.longMach444==='long-mach';
  const next=by('next30'),swap=by('swap30'),retry=by('a5retry'),back=by('db0');
  const s=G.Q72Life.read(),due=state==='pay',win=r.win;
  const lin=win&&!G.Q75.unlocked(2),dung=win&&!lin&&!G.Q75.unlocked(1);
  const miss=summary.querySelector('.a5grade.fail .a5gradeR>span')?.textContent||'Né ngang khi quái đánh.';
  const scoreHint=summary.querySelector('.mark444 summary b')?.textContent||'';
  const rewardPet=panel.querySelector('[data-longmach-new]')||[...panel.querySelectorAll('.ldRewardBanner')].find(x=>x.textContent.includes('Nhận Long Mạch Con'));
  const joined=summary.querySelector('.join75'),trail=summary.querySelector('.trail75');
  const receipt=D.createElement('section');
  receipt.className='receipt143 receipt444V8 '+(win?'win444':'loss444');receipt.setAttribute('aria-label',win?'Thưởng và tiến độ':'Thử lại');
  const gain=(value,unit,mark)=>'<div><span class="lootIcon444" aria-hidden="true">'+mark+'</span><strong>'+text(value)+'</strong><span>'+unit+'</span></div>';
  // A player with an empty wallet still starts the next hunt injured.
  const cash=money(r.cash),injury=Number(LD.wound68)||0;
  const penalty=[r.cash<0?cash:'',injury>0?'Lượt sau −'+injury+'% máu':''].filter(Boolean).join(' · ');
  const payout=win?
   '<div class="loot143">'+gain((r.cash>0?'+':'')+cash,'Tiền','◈')+gain(fmt(r.jar),'Tiêu bản','✦')+gain(fmt(r.xp),'Kinh nghiệm','↑')+'</div>':
   '<div class="lesson143"><b>'+text(miss)+'</b>'+(penalty?'<span>'+text(penalty)+'</span>':'')+'</div>';
  // Chuyện hay nhất trong kèo; người trong phố sẽ kể lại.
  const chuyenHem=()=>{const h=G.QHem1480,t=h?.receipt();if(!t)return '';h.settle();return '<p class="scoreHint444 hem1480">Chuyện hẻm · '+text(t)+'</p>'};
  const label=win?(dragon?'HẠ LONG MẠCH!':ldRank()>r.before.rank?'LÊN HẠNG '+LD_RANKS[ldRank()]+'!':'XONG KÈO!'):'BỂ KÈO!';
  const mission=dragon?'Truy săn Long Mạch':ldContract.title||'Săn dị thể';
  const pet=rewardPet&&win?'<div class="petLoot444"><img src="long-mach444/result-card.webp" alt="Long Mạch Con"><div><small>THÚ NUÔI MỚI</small><b>LONG MẠCH CON</b><span>Cưỡi được trong phố</span></div></div>':'';
  receipt.innerHTML='<header class="outcome444"><div><span class="eyebrow444">KÈO '+text(ldContract.rank)+' · '+(win?'HOÀN THÀNH':'CHƯA HOÀN THÀNH')+'</span><h3 id="resultTitle143">'+label+'</h3><span class="mission444">'+text(mission)+'</span></div>'+
   (win?'<div class="grade444" data-grade="'+text(r.grade)+'"><span>ĐIỂM TRẬN</span><b>'+text(r.grade)+'</b></div>':'')+'</header>'+pet+payout+
   (win&&scoreHint?'<p class="scoreHint444">'+text(scoreHint)+'</p>':'')+(!win&&retry?remaining1435(ldContract):'')+chuyenHem()+rank();
  // Đồ nghề chế từ quái vừa hạ: mở sạp ngay từ đây, đóng lại vẫn còn bảng kết quả.
  const nau=G.QQuan1500?.receipt();
  if(nau){
   const b=D.createElement('button');b.type='button';b.className='quan1500nut';b.innerHTML='<b>+'+nau.n+' đồ nghề</b><span>'+(G.QQuan1500.ready?'Bán lấy xu · mở sạp ›':'Cần '+G.QQuan1500.N.least+' món để mở sạp')+'</span>';
   b.disabled=!G.QQuan1500.ready;b.onclick=()=>G.QQuan1500.enter(()=>{b.disabled=!G.QQuan1500.ready;b.querySelector('span').textContent=G.QQuan1500.ready?'Bán lấy xu · mở sạp ›':'Đã dọn sạp'});
   receipt.append(b);
  }
  rewardUse444(receipt,receipt.querySelector('.loot143'),r,state,!!rewardPet||dragon,ldContract);
  if(rewardPet)rewardPet.remove();
  let goal=lin?'Mở Linh · '+Math.min(2,LD.completed)+'/2 kèo thắng':dung?'Mở Dũng · '+(LD.roster75?.scans?1:0)+'/2 kèo có vật chứng':'';
  if(due)goal='Đủ 4 dấu · Nhận công tuần';
  const achievement=joined;
  if(achievement){const name=(achievement.querySelector('b,strong')?.textContent||'Đồng đội mới').trim();const line=D.createElement('div');line.className='goal143';line.textContent=name;receipt.append(line);}
  else if(goal&&win){
   const line=D.createElement('div');line.className='goal143';
   if(!due)line.innerHTML='<img src="portraits1421/'+(lin?'linh':'dung')+'.webp" alt="">';
   line.append(goal);receipt.append(line);
  }
  const details=D.createElement('details');details.className='report143';
  details.innerHTML='<summary>Chi tiết trận & chức năng khác</summary><nav class="extra143"></nav>';
  const extra=details.querySelector('nav');
  for(const x of [by('db1'),by('db2')])if(x)extra.append(x);
  if(swap){
   swap.textContent='Đổi kèo';
   const selected=D.createElement('span');selected.className='pick143';
   const sync=()=>{selected.textContent=next.title||''};sync();
   swap.addEventListener('click',sync);
   extra.prepend(swap);
   if(!swap.hidden)details.insertBefore(selected,extra);
  }
  if(retry&&next)extra.prepend(next);
  if(!win&&by('alt992'))extra.append(by('alt992'));
  const echo=panel.querySelector('.e15receiver');
  if(echo)details.append(echo);
  panel.prepend(receipt);panel.setAttribute('aria-labelledby','resultTitle143');
  details.append(summary);foot.before(details);
  details.addEventListener('toggle',()=>{if(details.open)details.scrollTop=0});
  back.textContent=s.slot===14?'Tổng kết tuần':'‹ Về đảo';
  back.className='secondary';back.onclick=home;
  if(retry){
   retry.textContent='Thử lại →';retry.className='primary a5retry';
   retry.title=ldContract.loss68?'Thua mất tối đa '+money(ldContract.loss68):'Đánh lại';
  }
  if(due&&next)next.onclick=()=>{
   if(mode!=='end'||next.disabled)return;
   next.disabled=true;home();G.Q72Life.showJobs143();
  };
  if(dragon&&win){if(next)next.hidden=true;if(swap)swap.hidden=true;back.textContent='Về đảo →';back.className='primary'}
  else if((state==='home'||!c)&&!due){if(next)next.hidden=true;back.className='primary'}
  if(retry||next)foot.replaceChildren(back,retry||next);
  panel.scrollTop=0;
 }
 G.QUI143=Object.freeze({card,results});
})();
