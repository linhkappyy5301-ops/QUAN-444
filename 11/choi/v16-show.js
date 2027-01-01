// Phòng thử • play the actual costume and combat effects against a private clock.
// Previewing a borrowed outfit never equips it or touches the combat simulation.
(()=>{
 'use strict';
 const G=window,D=document,lab=D.getElementById('q14rush'),fx=G.Q16FX,costumes=G.Q16Skins;
 if(!lab||!costumes||!fx)return;
 const dlg=D.createElement('dialog'),b=D.createElement('button'),pref=matchMedia('(prefers-reduced-motion:reduce)');
 dlg.id='show16';dlg.setAttribute('aria-label','Thử trang phục và chiêu thức');
 b.type='button';b.id='test16';b.textContent='Thử trang phục & chiêu';
 lab.querySelector('nav').append(b);
 const names=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol'];
 const labels={idle:'Đứng',run:'Chạy',jump:'Nhảy',dash:'Lướt',hit:'Trúng đòn',attack:'Đánh ×3',skill:'Kỹ năng',support:'Hỗ trợ',ult:'Tuyệt kỹ',evolve:'Biến hình'};
 const keys={idle:'z',run:'x',jump:'c',dash:'k',hit:'h',attack:'j',skill:'u',support:'l',ult:'i',evolve:'q'};
 const chain=['idle','run','jump','dash','attack','hit','skill','support','ult','evolve'];
 const effects=new Set(['attack','skill','support','ult','dash','evolve']);
 dlg.innerHTML='<header><h2>Phòng thử</h2><button data-book>Kho chiêu</button><button data-practice hidden>Đấu thử</button><button type="button" data-compare aria-pressed="false">So dáng</button><button data-exit>Trở về</button></header>'+
  '<nav aria-label="Nhà thám hiểm">'+names.map((name,n)=>'<button data-hero="'+n+'">'+name+'</button>').join('')+'</nav>'+
  '<main><div class="plate18"><div class="stage16"><canvas width="1120" height="630" role="img"></canvas><span></span><i></i></div>'+
  '<div class="notes18" hidden><div class="passive18"><strong></strong> <span></span></div>'+
  '<div class="move18" aria-live="polite" aria-atomic="true"><strong></strong> <span></span></div></div></div>'+
  '<aside><div class="rail16"><button data-prev aria-label="Trang phục trước">‹</button><div aria-live="polite" aria-atomic="true"><div class="stock16"></div><h3></h3><output></output></div><button data-next aria-label="Trang phục sau">›</button></div>'+
  '<div class="trigger16" role="group" aria-label="Động tác">'+Object.entries(labels).map(([key,label])=>'<button data-move="'+key+'" aria-keyshortcuts="'+keys[key]+'" '+(key==='ult'?'data-ult':key==='evolve'?'data-evo':'')+'>'+label+'</button>').join('')+
  '<button data-chain>Xem chuỗi</button><button data-pause>Tạm dừng</button></div></aside></main>';
 D.body.append(dlg);
 const q=s=>dlg.querySelector(s),cv=q('canvas'),c=cv.getContext('2d');
 const actionButtons=[...dlg.querySelectorAll('[data-move]')],heroButtons=[...dlg.querySelectorAll('[data-hero]')];
 const caption=q('.stage16 span'),meter=q('.stage16 i'),pauseButton=q('[data-pause]'),chainButton=q('[data-chain]');
 const practice=q('[data-practice]'),notes=q('.notes18'),passive=q('.passive18'),moveTip=q('.move18');
 const quiet=()=>G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')||pref.matches;
 const stop=()=>{cancelAnimationFrame(frame);frame=last=0};
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
 const picks=[0,0,0,0,0,0];
 let groups=[],hero=0,a,profile,compare=false,evo=true,kind='ult',paused=false,queue=-1;
 let frame=0,last=0,clock=0,phase=0,x=330,fromX=330;
 const ratio=i=>G.QTiLe999?.RATIO[i]??1;
 function actor(o){
  if(o.skin!=='original')return costumes.draw(c,o);
  return G.Q73Rig.draw(c,o)
 }
 // Static cast strip. Same scale through all three slots, even with a wide lantern.
 let comparisonTicket=0;
 function lineup(){
  const start=hero<3?0:3,ids=[start,start+1,start+2],selectedHero=hero,selectedSkin=a.id;
  // Compare the selected preview with the actual equipped teammates, not
  // three generic defaults. Keep this as a still, never equip an outfit.
  const looks=ids.map(i=>i===selectedHero?selectedSkin:(costumes.current(i)||'original'));
  const ticket=++comparisonTicket;
  delete cv.dataset.lineupReady;delete cv.dataset.lineup;
  function drawLineup(images){
   const scale=G.QTiLe999;
   const ratios=ids.map((i,j)=>scale?.standRatio(i,looks[j])??ratio(i));
   // One unit for the whole cast strip; wide gear may reduce the common
   // unit, but never shrink its wearer independently of the others.
   const unit=Math.min(397,...images.map((im,j)=>im?.naturalHeight?
    328/(ratios[j]*im.naturalWidth/im.naturalHeight):397));
   c.clearRect(0,0,1120,630);
   c.save();
   const shade=c.createLinearGradient(0,0,0,630);
   shade.addColorStop(0,'#110b0650');shade.addColorStop(.5,'#170d0540');shade.addColorStop(1,'#0b0503f2');
   c.fillStyle=shade;c.fillRect(0,0,1120,630);
   c.fillStyle='#e8b8728a';c.fillRect(32,506,1056,2);
   c.textAlign='center';c.font='39px BangDo444,sans-serif';
   for(const [j,i] of ids.entries()){
    const h=unit*ratios[j],x=190+j*370,y=506,lead=i===selectedHero;
    c.save();c.translate(x,y);
    c.fillStyle='#0e0604ba';c.beginPath();c.ellipse(0,1,116,14,0,0,Math.PI*2);c.fill();
    const im=images[j];
    if(im?.naturalHeight){
     const w=h*im.naturalWidth/im.naturalHeight;
     c.drawImage(im,-w/2,-h,w,h);
    }else actor({i,move:'idle',evo:false,height:h,skin:looks[j],still:true,face:1});
    c.fillStyle=lead?'#ffce85':'#ffefcf';
    c.fillText(names[i],0,64,333);
    if(lead){c.fillStyle='#df502f';c.fillRect(-64,80,128,4)}
    c.restore();
   }
   c.restore();
  }
  drawLineup([]);
  const api=G.QTiLe999;
  if(api?.standee)Promise.all(ids.map((i,j)=>api.standee(i,looks[j]))).then(images=>{
   if(ticket!==comparisonTicket||!dlg.open||!compare||hero!==selectedHero||a.id!==selectedSkin)return;
   // Expose the comparison's resolved input for regression checks, with
   // no save or combat state changes.
   cv.dataset.lineup=looks.join(',');
   cv.dataset.lineupReady=images.every(Boolean)?'true':'fallback';
   drawLineup(images);
  });
 }
 function duration(){
  if(kind==='attack')return 1.53;
  return ({idle:1.22,run:1.47,jump:.93,hit:.64,dash:.69,evolve:1.22})[kind]||Math.max(.87,fx.duration(a.id,kind)*1.34)
 }
 function showNotes(fxTitle){
  notes.hidden=!profile;
  dlg.classList.toggle('duy18',!!profile);
  practice.hidden=!G.Q18Practice?.open;
  practice.title='Đấu thử với '+a.name+' · Không cần mở khóa, không mất lượt';
  if(!profile)return;
  const action=!compare&&effects.has(kind)&&profile[kind];
  notes.classList.toggle('using18',!!action);
  passive.querySelector('strong').textContent=profile.label;
  passive.querySelector('span').textContent=profile.passive;
  moveTip.hidden=!action;
  moveTip.setAttribute('aria-live',queue<0?'polite':'off');
  if(action){
   const key=kind==='support'?'':keys[kind].toUpperCase()+' · ';
   moveTip.querySelector('strong').textContent=key+fxTitle;
   moveTip.querySelector('span').textContent=action
  }
 }
 function sync(){
  const signature=effects.has(kind)&&(a.id!=='original'||kind==='ult');
  const fxTitle=signature?fx.name(a.id,hero,kind):labels[kind];
  const form=compare||!evo?'Dạng thường':'Biến hình';
  q('.stock16').textContent=a.rarity+' · '+form;
  cv.setAttribute('aria-label',compare?'So dáng thường của '+names.slice(hero<3?0:3,hero<3?3:6).join(', ')+'. '+names[hero]+' đang mặc '+a.name:
   [names[hero],a.name,form,fxTitle].join(' · '));
  caption.textContent=fxTitle;
  showNotes(fxTitle);
  caption.hidden=compare||!!profile&&effects.has(kind);
  meter.hidden=compare;
  dlg.dataset.form=compare?'compare':evo?'evolved':'base';
  dlg.dataset.move=kind;
  actionButtons.forEach(el=>{
   const move=el.dataset.move;
   el.setAttribute('aria-pressed',String(!compare&&kind===move));
   const label=move==='evolve'&&!compare&&evo?'Về thường':labels[move];
   const action=effects.has(move)&&(a.id!=='original'||move==='ult')?fx.name(a.id,hero,move):'';
   el.textContent=label;
   el.setAttribute('aria-label',label+(action?' · '+action:''));
   el.title=el.getAttribute('aria-label')+'  ['+keys[move].toUpperCase()+']';
  });
  const slim=quiet();
  pauseButton.disabled=compare||slim;
  pauseButton.textContent=slim?'Giảm động':paused?'Tiếp tục':'Tạm dừng';
  pauseButton.title=slim?'Đang bật giảm chuyển động':'Phím P';
  chainButton.textContent=slim?'Thế kế':queue>=0?'Dừng chuỗi':'Xem chuỗi';
  chainButton.setAttribute('aria-pressed',String(queue>=0));
  const toggle=q('[data-compare]');
  toggle.setAttribute('aria-pressed',String(compare));toggle.textContent=compare?'Xem riêng':'So dáng';
 }
 function shadow(y,depth){
  c.save();c.translate(x,y);c.scale(1,.18);c.globalAlpha=1-.5*depth;
  const shadow=c.createRadialGradient(0,0,0,0,0,185);
  shadow.addColorStop(0,'#090504ea');shadow.addColorStop(1,'#09040200');
  c.fillStyle=shadow;c.fillRect(-190,-190,380,380);c.restore()
 }
 function framing(){
  if(!effects.has(kind))return 545;
  // The mirror figures and wake extend behind Duy. Let both silhouettes fit.
  if((kind==='support'||kind==='evolve')&&['hac-hoa','ben-cang'].includes(a.id))return 520;
  if(hero===3&&(kind==='support'||kind==='evolve'))return 510;
  if(a.id==='en-sieu-thanh'&&evo&&kind!=='dash')return 445;
  return 342
 }
 function stage(){
  if(compare)return lineup();
  // Phase and all secondary motion share the same shutter even if an
  // action is triggered halfway through an exposure.
  const exposure=G.Q20Clock.seconds(clock);
  const still=quiet(),d=duration(),sample=exposure-G.Q20Clock.seconds(clock-phase);
  const u=still?.385:clamp(sample/d),rest=u===1&&kind!=='run';
  const move=rest?'idle':kind,step=kind==='attack'?Math.min(2,Math.floor(3*u)):0;
  let progress=kind==='attack'?u*3-step:u;
  const arc=kind==='jump'?Math.sin(Math.PI*clamp(u/.8)):0;
  if(move==='jump')progress=u<.8?u/.8:(u-.8)*5;
  const liveForm=kind==='evolve'&&u<.32?!evo:evo;
  const powered=effects.has(move),bird=hero===3&&liveForm;
  const height=(344-37*arc)*(bird?.8:liveForm?(hero===0?175/172:1):ratio(hero));
  const target=framing();
  x=fromX+(target-fromX)*(still?1:ease(phase/.24));
  // Return the camera between dashes, preserving the attack's travel.
  if(kind==='dash')x+=342*ease((u-.12)/.64)*(1-ease((phase-d)/.65));
  const y=510-height*.39*arc;
  const o={actor20:cv,i:hero,id:a.id,skin:a.id,evo:liveForm,height,x,y,face:1,cycle:exposure*1.63%1,kind,
   progress,move:move==='jump'&&u>=.8?'land':move,poseOnly:true,still,time:exposure,step,span:height*.84};
  c.clearRect(0,0,1120,630);shadow(510,arc);
  // Leave room above the lantern and the falling knives without shrinking the actor.
  const fxHeight=a.id==='tiet-thanh-minh'&&kind==='ult'||a.id==='thien-dieu-xuan-ve'&&kind==='support'?height*.9:height;
  if(powered)fx.draw(c,{...o,height:fxHeight,layer:'back'});
  c.save();c.translate(x,y);actor({...o,x:0,y:0});c.restore();
  if(powered)fx.draw(c,{...o,height:fxHeight,layer:'front'});
  meter.style.transform='scaleX('+(still||queue<0&&(kind==='run'||kind==='idle')?1:u)+')';
 }
 function begin(move,sequence=-1){
  compare=false;paused=false;kind=move;queue=sequence;
  if(kind==='evolve')evo=!evo;
  phase=0;fromX=x;sync()
 }
 function tick(t){
  frame=0;
  if(!dlg.open||D.hidden||D.getElementById('book18')?.open)return;
  const dt=last?clamp((t-last)/1000):0;
  last=t;
  // One exposure for actor and weapon. Never throttle the controls.
  clock+=dt;phase+=dt;
  const d=duration();
  if(phase>d+(queue>=0?.13:.75)){
   if(queue>=0){
    const next=(queue+1)%chain.length;
    begin(chain[next],next);
   }else if(kind==='evolve'){
    // Keep the explanation visible after the change of form.
    if(profile)phase=d;else begin('idle')
   }
   else{phase=0;fromX=x}
  }
  stage();
  if(!paused&&!compare&&!quiet())frame=requestAnimationFrame(tick)
 }
 function refresh(){
  stop();
  if(dlg.open&&!D.hidden)tick(performance.now());
 }
 function select(n=hero,j=picks[n]){
  hero=n;
  const row=groups[n];
  picks[n]=(j+row.length)%row.length;
  a=row[picks[n]];
  profile=a.id==='original'?null:(n===0?G.Q18Duy:G.Q18Crew)?.info?.(a.id);
  dlg.dataset.skin=a.id;
  q('h3').textContent=a.name;
  q('output').textContent=(picks[n]+1)+' / '+row.length;
  heroButtons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n)));
  if(kind==='evolve'&&queue<0)kind='idle';
  if(queue>=0){queue=0;kind='idle'}
  phase=clock=0;fromX=x=framing();
  sync();refresh()
 }
 let origin=null,practicing=false;
 function spar(){
  if(practicing||!G.Q18Practice?.open)return;
  practicing=true;
  stop();dlg.close();
  const resume=()=>{
   if(!practicing)return;
   practicing=false;dlg.showModal();refresh();practice.focus({preventScroll:true})
  };
  try{if(G.Q18Practice.open(a.id,resume,hero)===false)resume()}
  catch(error){resume();throw error}
 }
 function openSkin(person,id){
  const items=G.Q82.outfits().slice().sort((a,b)=>b.tier-a.tier);
  groups=names.map((name,i)=>[...items.filter(a=>a.hero===i&&a.id!=='original'),{hero:i,id:'original',name,rarity:'Bản gốc'}]);
  const i=groups[person]?person:0;
  picks.fill(0);picks[i]=Math.max(0,groups[i].findIndex(o=>o.id===id));
  origin=lab.open?null:D.activeElement;
  compare=paused=false;evo=true;queue=-1;kind='ult';
  if(lab.open)lab.close();
  dlg.showModal();select(i);q('[data-ult]').focus();
  Promise.all([costumes.ready,D.fonts.ready]).then(()=>{if(dlg.open)refresh()})
 }
 function open(){openSkin(0,'bao-luc-va-nghe-thuat')}
 function preview(move){
  if(compare)evo=false;
  begin(move);
  if(typeof sound==='function')sound(176+hero*24,.075,'triangle',.021);
  refresh()
 }
 b.onclick=e=>{e.stopPropagation();open()};
 dlg.onclick=e=>{
  const hit=e.target.closest('button');
  if(!hit){
   if(e.target.closest('.stage16')){
    if(compare){compare=false;sync();refresh()}
    else preview(kind==='evolve'?'idle':kind)
   }
   return
  }
  const d=hit.dataset;
  if('exit'in d)dlg.close();
  else if('practice'in d)spar();
  else if('book'in d){
   if(G.Q18Book.open(hero,undefined,a.id,refresh))stop();
  }
  else if('hero'in d)select(+d.hero);
  else if('prev'in d||'next'in d)select(hero,picks[hero]+('next'in d?1:-1));
  else if('compare'in d){compare=!compare;sync();refresh()}
  else if('move'in d)preview(d.move);
  else if('chain'in d){
   if(quiet())preview(chain[(chain.indexOf(kind)+1)%chain.length]);
   else if(queue>=0)preview('idle');
   else{if(compare)evo=false;begin(chain[0],0);refresh()}
  }else if('pause'in d){
   paused=!paused;
   if(!paused&&phase>duration()&&queue<0)phase=0;
   sync();refresh()
  }
 };
 dlg.onclose=()=>{
  if(practicing||dlg.open)return;
  stop();
  if(origin){origin.focus?.({preventScroll:true});origin=null;return}
  if(!lab.open)lab.showModal();
  b.focus()
 };
 D.addEventListener('visibilitychange',()=>{if(dlg.open)refresh()});
 pref.addEventListener?.('change',()=>{if(dlg.open){sync();refresh()}});
 function key(e){
  if(!dlg.open||D.getElementById('book18')?.open)return false;
  e.stopImmediatePropagation();if(e.key==='Tab'||e.ctrlKey||e.metaKey||e.altKey)return true;
  e.preventDefault();if(e.repeat)return true;
  const k=e.key.toLowerCase();
  if(k==='escape')dlg.close();
  else if(k==='arrowleft'||k==='arrowright')select(hero,picks[hero]+(k==='arrowright'?1:-1));
  else if(k==='arrowup'||k==='arrowdown')select((hero+(k==='arrowdown'?1:5))%6);
  else if(/^[1-6]$/.test(k))select(+k-1);
  else if(k==='p')pauseButton.click();
  else if(k==='o')preview('evolve');
  else if(k==='enter'||k===' '){const f=D.activeElement;if(dlg.contains(f)&&f.tagName==='BUTTON')f.click();else preview(kind)}
  else{const move=Object.keys(keys).find(m=>keys[m]===k);if(move)preview(move)}
  return true
 }
 G.Q16Show=Object.freeze({open,key,openSkin})
})();
