// 11.1 · Kèo tiếp. Finish a hunt and go straight into the next one, without the
// island or Chú Sáu's desk. Uses the same calendar slot, brief and deployment.
// The dispatcher also reads the last few results, so the hand fits the player.
(()=>{
 'use strict';
 const G=globalThis,D=document,KEY='q444-nhipkeo-v1';
 let log=[];
 try{const a=JSON.parse(Q98Save.local.getItem(KEY));if(Array.isArray(a))log=a.filter(x=>x&&Number.isInteger(x.ri)).slice(0,6)}catch{}
 const plain=c=>c&&c.song==null&&!c.a5&&!c.dem&&!c.do99&&!c.arena999&&!c.gate22&&!c.practice&&!c.special&&!c.boss997&&!q4StoryRoute(c);
 const clampRank=n=>Math.max(0,Math.min(Q4H.cap(ldRank()),n));
 const canLead=(c,i)=>!G.QRank992?.required(c)||G.QRank992.ready(i);
 // −1 after two defeats in three, +1 after three clean wins, else 0.
 function form(){
  const a=log.slice(0,3);
  if(a.filter(x=>!x.win).length>=2)return -1;
  return a.length===3&&a.every(x=>x.win&&'SA'.includes(x.g))?1:0;
 }
 function wants(){
  const p=ldForgePrice(G.Q75?.main??0),max=p.level>=5;
  return {gem:!max&&p.crystals>LD.crystals,cash:!max&&p.coins>LD.coins,scan:!!G.Q75&&G.Q75.unlocked(2)&&!G.Q75.unlocked(1)};
 }
 function reason(c){
  const w=wants(),r=ldRank();
  if(w.scan&&c.s)return 'Rủ Dũng';
  if(c.ri>r)return 'Thử thách';
  if(form()<0&&c.ri<r)return 'Lấy lại nhịp';
  if(w.gem&&c.c+c.s>=3)return 'Gom tiêu bản';
  if(w.cash&&c.ri===r)return 'Gom tiền rèn';
  return c.ri===r?'Vừa sức':'Dễ thở';
 }
 const roll=ldRoll;
 ldRoll=function(filter=null){
  const out=roll.apply(this,arguments);
  try{
   if(filter||!LD.completed||!Array.isArray(ldOffers))return out;
   const r=ldRank(),f=form(),w=wants(),i=ldOffers.findIndex(plain);
   const swap=(at,ri,test)=>{
    const rest=ldOffers.filter((_,j)=>j!==at);let best=null;
    for(let t=0;t<7;t++){const c=ldMake(clampRank(ri),at,null,rest);if(rest.some(o=>o.title===c.title))continue;best=c;if(!test||test(c))break}
    if(best)ldOffers[at]=best;
   };
   const slots=ldOffers.map((c,j)=>plain(c)?j:-1).filter(j=>j>=0);
   if(!slots.length)return out;
   // Slot by slot: one that fits, one that answers a need, one that leans on form.
   const lean=slots.at(-1);
   if(f)swap(lean,r+f);
   if(slots.length>1&&(w.gem||w.scan)&&!ldOffers.some(c=>w.scan?c.s>0:c.c+c.s>=3))swap(slots[0],r,c=>w.scan?c.s>0:c.c+c.s>=3);
   if(!ldOffers.some(c=>c.ri<=r))swap(slots[0],r);
   for(const c of ldOffers)if(plain(c))c.vi30=reason(c);
  }catch(e){console.warn('Q30Next.roll',e)}
  return out;
 };

 let hand=[],at=0,busy=false;
 const value=c=>-Math.abs(c.ri-Math.max(0,ldRank()+Math.min(0,form())))*3+(c.vi30&&!/Dễ thở/.test(c.vi30)?1:0);
 function deal(){
  const keep=ldOffers,lead=G.Q75.main;
  try{
   ldRoll();
   hand=ldOffers.filter(c=>c.a5!=='tut'&&canLead(c,lead)&&c.ri<=Q4H.cap(ldRank())).map(c=>({...c,quick60:true,risk68:0,loss68:0,injury68:0,vi30:c.vi30||reason(c)}));
   hand.sort((a,b)=>value(b)-value(a));
  }finally{ldOffers=keep}
  at=0;return hand.length;
 }
 const state=()=>{
  const s=G.Q72Life?.read?.();
  if(!s||s.dig85)return 'home';
  if(s.slot<14)return 'go';
  return s.clues>=4&&!s.paid23?'pay':'week';
 };
 function start(){
  if(busy||ldAccepted&&!ldRewarded)return false;
  busy=true;
  try{
   if(!hand.length&&!deal())return false;
   const c=hand[at],lead=G.Q75.main;
   if(mode!=='menu')menu();
   if(state()==='week'&&!G.Q72Life.nextWeek())return false;
   if(state()!=='go'||!G.Q72Life.contract(lead))return false;
   ldBrief(c);G.Q75.launchReady(c);hand=[];
   return ldContract===c&&(ldAccepted||mode==='entry69');
  }finally{busy=false}
 }
 const money=n=>G.QTien999?.money(n)||n+' xu';
 function paint(b,swap){
  const st=state(),c=hand[at];
  if(st==='pay'||st==='home'||!c){b.innerHTML='<b>'+(st==='pay'?'Nhận công tuần':'Về đảo')+'</b><small>'+(st==='pay'?'Đủ 4 dấu rồi':'Chọn kèo ở đảo')+'</small>';b.removeAttribute('aria-label');swap.hidden=true;return}
  b.innerHTML='<i class="hang30b rank'+c.rank+'">'+c.rank+'</i><b></b><small></small>';
  b.querySelector('b').textContent=(st==='week'?'Tuần mới · ':'')+c.title+' ›';
  b.lastChild.textContent='1 buổi · +'+money(c.coins)+' · '+c.xp+' XP';
  b.title=c.title+' · 1 buổi';
  b.setAttribute('aria-label','Kèo tiếp: '+c.title+' · '+b.lastChild.textContent);
  swap.hidden=hand.length<2;
 }
 function attach(receipt){
  const d=$('dialog');
  if(mode!=='end'||!ldContract||ldContract.arena999||ldContract.practice||ldContract.gate22||$('next30')||!G.Q75)return;
  const foot=d.querySelector('.actions75')||d;
  if(!hand.length)deal();
  const b=D.createElement('button'),s=D.createElement('button');
  b.id='next30';b.type='button';b.className='primary';s.id='swap30';s.type='button';s.className='secondary';s.textContent='Đổi kèo khác';
  paint(b,s);
  b.onclick=()=>{
   if(b.disabled)return;b.disabled=true;
   const st=state();
   if(st==='pay'||st==='home'||!hand.length){$('db0')?.click();return}
   if(!start()){if(mode!=='menu')menu();G.Q72Life?.open?.(true)}
  };
  s.onclick=()=>{at=(at+1)%hand.length;if(!at)deal();paint(b,s)};
  foot.prepend(b,s);foot.classList.add('co-tiep30');
  G.QUI143?.results(d,receipt,state(),hand[at]);
  const primary=$('a5retry')||(b.hidden?$('db0'):b);
  if(!D.querySelector('dialog[open]'))primary.focus({preventScroll:true});
 }
 const complete=ldComplete;
 ldComplete=function(){
  const c=ldContract,was=ldRewarded,n=LD.completed;
  const before={cash:LD.coins,xp:LD.xp,jar:LD.crystals,rank:ldRank()};
  const r=complete.apply(this,arguments);
  if(!was&&ldRewarded&&c&&!c.arena999&&!c.practice&&!c.gate22){
   const g=D.querySelector('#dialog .a5gradeL')?.textContent?.trim()||'D';
   log.unshift({ri:c.ri??0,win:LD.completed>n,g});log.length=Math.min(6,log.length);
   try{Q98Save.local.setItem(KEY,JSON.stringify(log))}catch{}
   hand=[];
   // Report the settled wallet, including bonuses and risk. A late timer must
   // never alter a later match, a paused screen or an already closed panel.
   const heading=D.querySelector('#dialog h2'),win=LD.completed>n;
   setTimeout(()=>{
    if(mode!=='end'||c!==ldContract||!heading?.isConnected)return;
    attach({win,grade:g,before,cash:LD.coins-before.cash,xp:LD.xp-before.xp,jar:LD.crystals-before.jar});
   },30);
  }
  return r;
 };
 G.Q30Next=Object.freeze({start,deal,form,reason,get hand(){return hand}});
})();
