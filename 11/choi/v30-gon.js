// 11.2 · Hạng màu và Màn hình gọn.
// One colour per rank everywhere, a show when an A or S contract is dealt,
// and a quiet mode with fewer words. Combat effects and damage numbers are
// never touched here: the owner wants the fights exactly as they are.
(()=>{
 'use strict';
 const G=globalThis,D=document,KEY='q444-gon-v30',R=['F','E','D','C','B','A','S'];
 const by=id=>D.getElementById(id);
 let on=true;try{on=Q98Save.local.getItem(KEY)!=='0'}catch{}
 const still=()=>!!G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still');
 const paint=()=>D.body.classList.toggle('gon30',on);paint();

 // ---------- Deal: the better the rank, the bigger the entrance ----------
 let show=null;
 function reveal(grid){
  show?.();
  const cards=[...grid.querySelectorAll('.mission60')],top=Math.max(...cards.map(c=>R.findIndex(r=>c.classList.contains('rank'+r))));
  for(const c of cards){
   c.querySelector('.anh30')?.remove();
   if(!c.matches('.rankA,.rankS'))continue;
   const s=D.createElement('i');s.className='anh30';s.setAttribute('aria-hidden','true');c.append(s);
  }
  if(top<5||still())return;
  const cls=top===6?'boc30S':'boc30A',dlg=grid.closest('#dialog');
  grid.classList.add(cls);
  const t0=setTimeout(()=>{try{G.Q59Sound?.play('bell')}catch{}},430);
  const t1=setTimeout(()=>show?.(),top===6?2100:1300);
  show=()=>{clearTimeout(t0);clearTimeout(t1);grid.classList.remove(cls);show=null};
  dlg?.addEventListener('pointerdown',()=>show?.(),{once:true,passive:true});
 }

 // ---------- Toasts: say it once, say it short ----------
 const useless=/^(QUÉT · (ĐÁNH DẤU|CHƯA)|KỸ NĂNG ĐANG HỒI|[−-]\d+ HP|FLASH ×|Kéo để đi|ĐÃ CHỌN|TỰ ĐI TỚI|LỆNH [A-Z] ·)|• BẮT ĐẦU$|ĐỘT KÍCH$/i;
 const once=/đang khóa/i,told=new Map();
 const say=toast;
 toast=function(msg){
  if(on&&mode==='play'&&typeof msg==='string'){
   const now=performance.now(),old=told.get(msg);
   if(LD.completed>0&&useless.test(msg))return;
   if(old&&now-old<(once.test(msg)?9e5:9e3))return;
   if(LD.completed>0&&chars.some((c,i)=>msg===c.support||G.Q444Next?.skillSpec&&i===active&&[0,1].some(k=>{try{return G.Q444Next.skillSpec(k)?.name===msg}catch{return false}})))return;
   if(told.size>60)told.clear();told.set(msg,now);
  }
  return say.apply(this,arguments);
 };

 // ---------- World labels: only what stands next to you, or is attacking ----------
 const tag=label;
 label=function(x,y,z,s,col,n){
  if(on&&mode==='play'&&typeof s==='string'&&s[0]!=='!'&&/\p{L}/u.test(s)&&LD.completed>0){
   const far=Math.hypot(x-player.x,y-player.y);
   if(far>150&&!(boss&&!boss.dead&&Math.hypot(x-boss.x,y-boss.y)<8))return;
   if(enemies.some(e=>e!==boss&&Math.abs(e.x-x)<4&&Math.abs(e.y-y)<4))return;
  }
  return tag.apply(this,arguments);
 };

 // The rhythm goal shows up when it moves, then gets out of the way.
 const beat=by('beat792');
 if(beat){let t=0;new MutationObserver(()=>{
  if(!on)return;beat.classList.add('hien30');clearTimeout(t);t=setTimeout(()=>beat.classList.remove('hien30'),2600);
 }).observe(beat.querySelector('span')||beat,{childList:true,characterData:true,subtree:true})}

 // ---------- Setting ----------
 const sheet=by('settings57');
 if(sheet){
  const b=D.createElement('button');b.type='button';b.id='gon30nut';b.className='secondary';
  const name=()=>{b.textContent='Thông báo: '+(on?'Gọn':'Đầy đủ');b.setAttribute('aria-pressed',String(on))};name();
  b.onclick=()=>{on=!on;try{Q98Save.local.setItem(KEY,on?'1':'0')}catch{}paint();name()};
  const near=by('xemlai30');near?near.before(b):sheet.append(b);
 }
 // ---------- Wardrobe strips: bring the chosen district and outfit into view ----------
 const rack=by('skin444');
 if(rack){
  let t=0;const centre=()=>{t=0;if(!rack.open)return;for(const row of rack.querySelectorAll('.skinChoices444,.stations75')){
   const pick=row.querySelector('[aria-pressed=true]');if(!pick||row.scrollWidth<=row.clientWidth+2)continue;
   const a=row.getBoundingClientRect(),b=pick.getBoundingClientRect();if(b.left<a.left+4||b.right>a.right-4)row.scrollLeft+=b.left-a.left-(a.width-b.width)/2;
  }};
  new MutationObserver(()=>{if(!t)t=requestAnimationFrame(centre)}).observe(rack,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','open']});
 }
 G.Q30Gon=Object.freeze({reveal,get on(){return on}});
})();
