// 14.0.3 · Xếp đội. One nine-second reel for the inspected member only.
// All timing here is presentation time. Never run combat, advance a save or
// reuse the player's joint buffers when showing a pose in the directory.
(()=>{
 'use strict';
 const G=globalThis,D=document,clock=G.Q20Clock,fit=G.Q30Khung;
 if(!clock||!fit||!G.Q73Rig)return;
 const frames=9*clock.rate,TAU=2*Math.PI,calm=matchMedia('(prefers-reduced-motion: reduce)');
 const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
 const pulse=(f,a,b,c)=>ease((f-a)/(b-a))*ease((c-f)/(c-b));
 // Staging in exposures: prepare, draw back, make contact, follow through, settle.
 // Use the same native wind / snap / after curves as the actual actor.
 const cues=[
  [43,56,61,64,76,95],   // Duy, straight punch
  [58,75,83,90,101,122], // Dũng, raise camera
  [42,66,73,78,91,116],  // Linh, loose arrow
  [51,70,76,78,88,109],  // Thiện, dagger
  [56,74,86,93,106,125], // Khang, swing lantern
  [49,69,78,85,102,128]  // Dacol, snake emerges from lapel
 ];
 const keys=[0,.17,.36,.405,.64,1];
 function progress(f,cue){
  for(let j=1;j<cue.length;j++)if(f<=cue[j]){
   const u=(f-cue[j-1])/(cue[j]-cue[j-1]);
   return keys[j-1]+u*(keys[j]-keys[j-1]);
  }
  return 1;
 }
 // Tiny reflected points move with the held cel. The two actors and the
 // dream keep their own hand-drawn atlas poses and fixed sole anchors.
 function gleam(c,x,y,size,light){
  if(size<.0005)return;
  c.save();c.translate(x,y);c.scale(size,size);
  c.fillStyle=light;c.beginPath();c.moveTo(0,-1.4);
  for(let n=0;n<4;n++){c.quadraticCurveTo(.08,-.08,1.4,0);c.rotate(Math.PI/2)}
  c.fill();c.restore();
 }
 function epic(c,i,f,h){
  const p=f/frames*TAU;
  c.save();c.scale(h,h);
  try{
   if(i===8){
    const clap=f>=48&&f<57||f>=147&&f<153;
    const card=f>=63&&f<92?2:f>=52&&f<102?1:0;
    const an=G.QEpicDraw(c,'an',+clap,-.255,0,1,1);
    const unhi=G.QEpicDraw(c,'uni',card,.255,0,1,.965);
    if(!an||!unhi)return false;
    const x=[.484,.418,.49][card],y=[-.772,-.58,-.94][card];
    gleam(c,x+.044*Math.sin(4*p),y+.03*Math.cos(4*p),.014+.008*Math.sin(7*p)+.033*pulse(f,63,70,83),'#fff2a2');
    gleam(c,-.27,-.474,.009+.008*Math.sin(5*p)+.029*(pulse(f,47,50,56)+pulse(f,146,149,156)),'#bdf4ff');
    return true;
   }
   const pose=f<45?0:f<56?1:f<60?2:f<65?3:f<79?4:f<86?3:f<93?2:f<106?5:f<161?0:f<172?1:0;
   if(!G.QEpicDraw(c,'slime',pose,0,0,1,1))return false;
   // The little lights follow the watch as the creature breathes in.
   const x=[.213,.234,.2,.224,.14,.222][pose],y=[-.588,-.4,-.682,-.62,-.65,-.36][pose];
   for(let j=0;j<3;j++){
    const a=3*p+TAU*j/3;
    gleam(c,x+.079*Math.cos(a),y+.061*Math.sin(a),.017+.012*Math.cos(a*2+p),j?'#ebffff':'#fff48a');
   }
   return true;
  }finally{c.restore()}
 }
 function paint(c,i,skin,f,h,actor20){
  if(i>=8)return epic(c,i,f,h);
  if(i>=6){
   if(!G.Q27Art?.canAnimate(i,false))return false;
   const hong=i===6,unit=hong?G.Q27Scale.hong:G.Q27Scale.body;
   const flash=hong?pulse(f,66,76,92):pulse(f,73,77,85);
   // Hồng's hood and cape come back together at this offset. Ease each
   // HEAVEN beat through the existing headphone glint and knee pulse.
   const beat=(1-Math.cos(TAU*(14*f/frames+.43)))/4.8;
   G.Q27Art.puppet(c,i,0,0,h/unit,1,false,false,1,
    {t:(f+95)/clock.rate,action:hong?'u':'j',flash,beat});
   return true;
  }
  // Only breath and cloth ease back at the seam. The active gesture runs
  // forward, with the original joints taking over just before the windup.
  const u=TAU*(f-23)/frames;
  const time=1.25+1.66*(1-Math.cos(u+.35*Math.sin(u+.44)));
  const cue=cues[i],action=f>=cue[0]&&f<=cue[5];
  // At virtually zero stride Q15Team uses the painted resting joints.
  // Keeping them live lets its native transition connect the arms and legs.
  const ready=i<3&&skin==='original'&&f>=cue[0]-6&&f<=cue[5]+10;
  return G.Q73Rig.draw(c,{i,skin,actor20,face:1,evo:false,poseOnly:true,height:h,time,
   move:action?'attack':ready?'walk':'idle',step:0,progress:action?progress(f,cue):0,
   cycle:f/frames,run:ready&&!action?.001:0});
 }
 // Measure all extremes together, once per outfit. Reframing between poses
 // would cause camera pumping or make the soles slide during the windup.
 const boxes=new Map();
 function bounds(i,skin){
  const key=i+'/'+skin;
  if(boxes.has(key))return boxes.get(key);
  // Atlas cells can load after the stills. Reserve room for both partners.
  if(i===8)return {l:-.65,r:.65,t:-1.04,b:0};
  if(i===9)return {l:-.61,r:.61,t:-1.09,b:0};
  const samples=i<6?[0,...cues[i]]:[0,54,77,108];
  // Costume props can reach further on the follow-through than at contact.
  if(i<6&&skin!=='original'){
   const [,,,a,b]=cues[i];
   for(const u of [.5,2/3,5/6])samples.push(Math.round(a+(b-a)*u));
  }
  const box=fit.measure((c,h)=>samples.every(f=>paint(c,i,skin,f,h,{})));
  if(box)boxes.set(key,box);
  return box;
 }
 const outfit=i=>G.Q16Skins?.current(i)||'original';
 function draw(c,i,frame,actor20=c.canvas){
  const w=c.canvas.width,h=c.canvas.height,skin=outfit(i),box=bounds(i,skin);
  if(!box||!w||!h)return false;
  const body=.84*QRooms1392.scale(i);
  const at=fit.place(box,w,h,{body,top:.035});
  c.clearRect(0,0,w,h);c.save();
  try{
   c.translate(at.x,at.y+h*.015);
   return paint(c,i,skin,Math.floor(frame)%frames,at.k,actor20);
  }finally{c.restore()}
 }
 let live;
 function stop(sheet){
  const a=live;if(!a||a.sheet!==sheet)return;
  live=null;cancelAnimationFrame(a.id);
  a.resize?.disconnect();
  a.cv.remove();G.Q37Nha?.(a.cv);
  a.pic.style.visibility='';
 }
 function show(sheet,i){
  if(live)stop(live.sheet);
  const spot=sheet.querySelector('.spot75'),pic=sheet.querySelector('#doi75Figure');
  if(!spot||!pic||i<0||i>9)return;
  const cv=D.createElement('canvas'),c=cv.getContext('2d');
  if(!c)return;
  cv.id='teamMotion1403';cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;visibility:hidden';
  spot.append(cv);
  const a=live={sheet,cv,pic,dirty:true,id:0},actor20={};
  let t=0,prev=null,last=-1;
  if(G.ResizeObserver){
   a.resize=new ResizeObserver(()=>{a.dirty=true});
   a.resize.observe(spot);
  }
  function tick(now){
   if(live!==a)return;
   if(!sheet.open||!sheet.isConnected){stop(sheet);return}
   a.id=requestAnimationFrame(tick);
   if(D.hidden||G.Q18Practice?.active){prev=null;return}
   if(calm.matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')){
    if(last!==-1){cv.style.visibility='hidden';pic.style.visibility='';last=-1}
    prev=null;return;
   }
   if(prev!==null)t+=(now-prev)*.001;
   prev=now;
   const f=clock.frame(t)%frames;
   if(f===last&&!a.dirty)return;
   last=f;
   if(a.dirty){
    const d=Math.min(2,G.devicePixelRatio||1),w=Math.round(spot.clientWidth*d),h=Math.round(spot.clientHeight*d);
    if(!w||!h)return;
    cv.width=w;cv.height=h;a.dirty=false;
   }
   let ok=false;
   try{ok=draw(c,i,f,actor20)}catch{stop(sheet);return}
   // Keep the game's ordinary portrait until the real costume has painted.
   if(!!ok!==(cv.style.visibility==='visible')){
    cv.style.visibility=ok?'visible':'hidden';
    pic.style.visibility=ok?'hidden':'';
   }
  }
  a.id=requestAnimationFrame(tick);
 }
 D.addEventListener('q30skins',()=>boxes.clear());
 G.Q27Art?.ready.then(()=>boxes.clear());
 G.QTeamMotion1403=Object.freeze({show,stop,draw,frames});
})();
