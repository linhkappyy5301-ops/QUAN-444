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
 function results(panel,r,state,c){
  const summary=panel.querySelector('.summary75'),foot=panel.querySelector('.actions75');
  if(!summary||!foot||!by('db0')||!r||ldContract.do99||ldContract.special)return;
  const next=by('next30'),swap=by('swap30'),retry=by('a5retry'),back=by('db0');
  const s=G.Q72Life.read(),due=state==='pay',win=r.win;
  const lin=win&&!G.Q75.unlocked(2),dung=win&&!lin&&!G.Q75.unlocked(1);
  const miss=summary.querySelector('.a5grade.fail .a5gradeR>span')?.textContent||'Né ngang khi quái đánh.';
  const joined=summary.querySelector('.join75'),trail=summary.querySelector('.trail75');
  const receipt=D.createElement('section');
  receipt.className='receipt143';receipt.setAttribute('aria-label',win?'Thưởng và tiến độ':'Thử lại');
  const gain=(value,unit)=>'<div><strong>'+value+'</strong><span>'+unit+'</span></div>';
  // A player with an empty wallet still starts the next hunt injured.
  const cash=money(r.cash),injury=Number(LD.wound68)||0;
  const penalty=[r.cash<0?cash:'',injury>0?'Lượt sau −'+injury+'% máu':''].filter(Boolean).join(' · ');
  const payout=win?
   '<div class="loot143">'+gain((r.cash>0?'+':'')+cash,'Tiền')+gain(fmt(r.jar),'Tiêu bản')+gain(fmt(r.xp),'XP')+'</div>':
   '<div class="lesson143"><b>'+text(miss)+'</b>'+(penalty?'<span>'+text(penalty)+'</span>':'')+'</div>';
  const label=win?(ldRank()>r.before.rank?'Lên hạng '+LD_RANKS[ldRank()]:'Xong kèo'):'Bể kèo';
  receipt.innerHTML='<header><h3 id="resultTitle143">'+label+'</h3><span>Kèo '+text(ldContract.rank)+'</span>'+
   (win?'<span>Điểm <b>'+text(r.grade)+'</b></span>':'')+'</header>'+payout+
   (!win&&retry?remaining1435(ldContract):'')+rank();
  let goal=lin?'Thắng thêm '+(2-LD.completed)+' kèo mở Linh':dung?'Mở Dũng · Thắng 2 kèo có đánh trúng quái hoặc nhặt vật chứng':'';
  if(dung&&LD.roster75?.scans)goal='Mở Dũng · Thắng 1 kèo nữa có đánh trúng quái hoặc nhặt vật chứng';
  if(due)goal='Đủ 4 dấu · Chọn tiền hoặc tiêu bản';
  const achievement=joined||(!goal&&trail);
  if(achievement)receipt.append(achievement);
  else if(goal&&win){
   const line=D.createElement('div');line.className='goal143';
   if(!due)line.innerHTML='<img src="portraits1421/'+(lin?'linh':'dung')+'.webp" alt="">';
   line.append(goal);receipt.append(line);
  }
  const details=D.createElement('details');details.className='report143';
  details.innerHTML='<summary>Chi tiết trận</summary><nav class="extra143"></nav>';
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
  if((state==='home'||!c)&&!due){next.hidden=true;back.className='primary'}
  if(retry||next)foot.replaceChildren(back,retry||next);
  panel.scrollTop=0;
 }
 G.QUI143=Object.freeze({card,results});
})();
