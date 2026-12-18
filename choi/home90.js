// Bến Tôn Đản · lights and traffic in the coordinate systems of the two paintings.
// Both backdrops stay sharp. This transparent light pass never samples the framebuffer.
(()=>{
 'use strict';
 const D=document, life=D.getElementById('life72'), title=D.getElementById('titleScreen');
 const overlay=D.getElementById('overlay');
 if(!title||!life||!overlay||!globalThis.MutationObserver||!globalThis.matchMedia||!D.defaultView)return;
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const colors=['#ffaf51','#ffd990','#59ffce','#ff3f16','#6be9ff','#dfff89'];
 const lamps=colors.map(tint=>{
  const stamp=D.createElement('canvas');stamp.width=stamp.height=96;
  const c=stamp.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);
  for(const [p,a]of [[0,'ff'],[.09,'bf'],[.24,'6f'],[.52,'25'],[1,'00']])g.addColorStop(p,tint+a);
  c.fillStyle=g;c.fillRect(0,0,96,96);return stamp;
 });
 let surface,pen,frame=0,paintedAt=0,crossing=0,clock=0,night=false,active=null,still=false;
 const sin=Math.sin,pi=Math.PI,frac=v=>v-Math.floor(v);
 function light(color,x,y,w,h,strength){
  pen.globalAlpha=Math.min(1,Math.max(strength,0));
  pen.drawImage(lamps[color],x-w,y-h,2*w,2*h);
 }
 function glint(x,y,s,a){
  pen.globalAlpha=a;pen.fillStyle='#fffce2';
  pen.fillRect(x-s*3,y-.64,s*6,1.28);pen.fillRect(x-.64,y-s*2,1.28,s*4);
 }
 // The glints share a phase along the water, but break into uneven horizontal slivers.
 function glimmer(color,x,y,width,depth,t,intensity,n=17){
  pen.fillStyle=colors[color];
  for(let j=0;j<n;j++){
   const f=(j+.5)/n,k=t*(1.6+j%3*.17)+j*5.15;
   const r=width*(.08+.12*sin(k*1.27)+.22*f);
   pen.globalAlpha=intensity*(1-f*.82)*(.53+.46*sin(k));
   pen.fillRect(Math.round(x+width*(.14+.37*f)*sin(k*.58)-r),Math.round(y+depth*f+sin(k)*1.5),r*2,1.6+(j%2)*.6);
  }
 }
 function ripple(x,y,rx,ry,a,tone='#fff9ca'){
  pen.globalAlpha=Math.max(0,a);pen.strokeStyle=tone;pen.lineWidth=1.45;
  pen.beginPath();pen.ellipse(x,y,rx,ry,0,.28,2.7);pen.stroke();pen.beginPath();pen.ellipse(x,y,rx,ry,0,3.36,5.9);pen.stroke();
 }
 const quay=new Image();
 const windows=[
  [250,256,0],[354,257,0],[451,245,3],[510,299,0],[472,213,0],[588,233,0],
  [687,196,0],[805,270,0],[653,395,0],[699,394,0],[815,448,0],[923,426,0],
  [1068,345,0],[1108,563,3],[1175,520,3],[1088,637,0],[1266,573,0],
  [891,509,0],[912,630,1],[750,727,0],[641,540,0],[591,580,0],[484,693,0],
  [234,520,2],[445,527,2],[1203,656,0],[1252,39,3],[1351,306,0]
 ];
 // One launch follows a complete channel crossing, including the turn beyond the frame.
 // The group of wake crests and the track light use the same travel vector as its bow.
 function ferry(terrain,t){
  if(!quay.naturalWidth)return;
  const period=75,u=frac(t/period+.197),right=u<.5;
  const x=-147+1830*(right?u*2:2-u*2);
  const y=862+82*Math.exp(-((x-780)**2)/118000)+2.2*sin(3.1*t);
  const s=1.04+sin(x*.002)*.05;
  pen.save();pen.translate(x,y);pen.scale(right?s:-s,s);
  pen.globalCompositeOperation='source-over';
  pen.globalAlpha=.64;pen.fillStyle='#020d11';pen.beginPath();pen.ellipse(-6,-5,69,10,-.09,0,pi*2);pen.fill();
  pen.globalCompositeOperation='lighter';
  for(let j=0;j<7;j++){
   const f=frac(j/7+t*.38);
   ripple(-39-f*112,1+f*1.5,26+f*12,3+f*14,.45*(1-f),'#88e9cf');
  }
  light(0,39,-4,98,42,.44);glimmer(0,-45,2,24,50,t,.94,11);glimmer(1,40,-4,31,61,t,.96,15);
  pen.globalCompositeOperation='source-over';pen.globalAlpha=1;
  pen.rotate(.023*sin(1.7*t));
  pen.drawImage(quay,391,78,376,205,-69,-69,138,75);
  pen.globalCompositeOperation='lighter';
  for(const [px,py]of [[-58,-37],[-44,-31],[28,-44]]){
   light(0,px,py,29,31,.75+.12*sin(7*t+px));light(1,px,py,8,7,.95);
  }
  // A hooded bow lantern throws a narrow fan over the water.
  const cone=pen.createLinearGradient(49,-22,172,7);
  cone.addColorStop(0,'#ffe192cf');cone.addColorStop(1,'#ffd57200');
  pen.fillStyle=cone;pen.globalAlpha=.54;pen.beginPath();pen.moveTo(47,-22);pen.lineTo(176,-26);pen.lineTo(166,17);pen.closePath();pen.fill();
  light(1,48,-22,17,15,1);glint(48,-22,1.4,.8);light(1,123,1,61,11,.27);
  pen.restore();
  if(!terrain.classList.contains('underway90'))terrain.classList.add('underway90');
 }
 // Follow the upper bridge and the bends of the market road. Damp pavement catches the headlights.
 const streets=[
  [[997,336],[1022,327],[1050,324],[1081,331],[1112,348]],
  [[424,372],[451,399],[487,422],[548,465],[560,480]],
  [[625,536],[678,562],[690,590],[769,633]],
  [[1006,687],[1083,677],[1149,655],[1195,639],[1255,594]]
 ];
 function traffic(line,t,i){
  const pos=frac(t/(8+i*3)+i*.61);
  if(pos>.72)return;
  const j=pos/.72*(line.length-1),[x,y]=line[Math.floor(j)],[b,d]=line[Math.ceil(j)];
  const a=Math.min(1,pos*11,(.72-pos)*11),f=frac(j),u=x+(b-x)*f,v=y+(d-y)*f;
  light(3,u-7,v,9,8,a*.66);light(1,u,v,12,9,a);light(0,u+6,v+4,18,5,a*.67);
  glint(u,v,1.25,a);
 }
 function harbor(terrain,t){
  pen.globalCompositeOperation='lighter';
  windows.forEach(([x,y,color],i)=>{
   const size=i===7||i===10?68:29+i%5*7;
   const a=.62+.12*sin(t*2.1+i)+.12*sin(t*3.8+i*.41);
   light(color,x,y,size,size*.84,a*(night ? .96 : .64));
   if(i%3===1)light(1,x,y,7,10,a);
  });
  light(night?4:0,499,213,474,173,night ? .16 : .24);
  light(2,317,548,170,111,.18);light(0,1138,606,163,83,.19);
  for(let i=0;i<streets.length;i++)traffic(streets[i],t,i);
  // Mắt đảo, with a reflection that breathes in phase with the iris.
  const beat=.5+.5*sin(1.56*t);
  light(2,775,847,66,56,.44+.43*beat);
  light(2,775,847,122,4,.19+.32*beat);
  light(2,775,896,79,89,.33);
  for(let j=0;j<3;j++){
   const age=frac(.31*t+j/3);
   ripple(774,887+28*age,12+87*age,3+10*age,.31*(1-age),'#83ffe8');
  }
  glimmer(2,774,864,59,104,t,.95,24);glimmer(0,492,761,51,150,t,.92,23);
  glimmer(0,1142,736,60,114,t,.88,22);glimmer(2,340,689,50,97,t,.63);
  glimmer(0,1050,352,18,55,t,.89,12);glimmer(0,220,675,28,90,t,.7);
  ferry(terrain,crossing);
  // Tiny specks of moisture passing in and out of the pools of street light.
  for(let j=0;j<54;j++){
   const phase=frac(t*(.072+.017*(j%5))+.3759*j);
   const x=125+frac(j*.618)*1290+sin(t*.54+j)*24+25*phase;
   const y=180+frac(j*.2743)*760-104*phase;
   const a=sin(pi*phase)**3*(.57+.28*sin(t*3+j)),size=j%5?1.45:2.7;
   if(j%5===0)light(j%2?1:2,x,y,8,8,a);
   pen.fillStyle=j%2?'#ffe5ab':'#afffe8';pen.globalAlpha=a;pen.fillRect(x,y,size,size);
  }
 }
 function draw(){
  pen.clearRect(0,0,1536,1024);
  harbor(active,clock);
 }
 function tick(now){
  if(!active||still)return;
  frame=requestAnimationFrame(tick);
  if(now-paintedAt<48)return;
  const dt=Math.min(.115,(now-paintedAt)/1000);
  clock+=dt;crossing+=dt;
  paintedAt=now;draw();
 }
 function sync(){
  const land=life.open&&life.querySelector('.home86 .terrain72');
  const target=!D.hidden&&land||null;
  const pause=reduced.matches||D.body.classList.contains('ui57-still')||!!window.Q4J?.state?.reduce;
  if(active===target&&still===pause)return;
  cancelAnimationFrame(frame);
  if(active){active.classList.remove('underway90');surface.remove();surface=pen=null}
  still=pause;active=target;
  if(!active)return;
  night=!!active.closest('.dark72');
  if(!quay.src)quay.src='assets/ben73.webp';
  surface=D.createElement('canvas');surface.className='light90';surface.setAttribute('aria-hidden','true');
  surface.width=1152;surface.height=768;
  pen=surface.getContext('2d');if(!pen){active=null;return}
  pen.scale(surface.width/1536,surface.height/1024);
  active.append(surface);draw();
  paintedAt=performance.now();
  if(!still)frame=requestAnimationFrame(tick);
 }
 quay.onload=()=>{if(active&&still)draw()};
 let lookAt=null;
 function shiftView(e){
  if(!active||still||e.pointerType!=='mouse'||lookAt)return;
  lookAt=requestAnimationFrame(()=>{
   lookAt=null;
   if(!active||still)return;
   const area=active.parentElement,off=e.type==='pointerleave';
   area.style.setProperty('--az90',off?'0':(2*e.clientX/innerWidth-1).toFixed(2));
   area.style.setProperty('--el90',off?'0':(2*e.clientY/innerHeight-1).toFixed(2));
  });
 }
 for(const event of ['pointermove','pointerleave'])life.addEventListener(event,shiftView,{passive:true});
 const watch=new MutationObserver(sync);
 for(const el of [D.body,title,overlay])watch.observe(el,{attributes:true,attributeFilter:['class']});
 for(const el of D.querySelectorAll('dialog'))watch.observe(el,{attributes:true,attributeFilter:['open'],childList:el===life});
 D.addEventListener('visibilitychange',sync);
 reduced.addEventListener?.('change',sync);
 sync();
})();
