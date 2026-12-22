// Mặt đường ướt · Alpha 7.8. Night street floor only (scene 0, never B3 or dawn).
// Two half-resolution plates baked once per room in projected coordinates:
// a damp/puddle shade layer and an additive reflection layer (long vertical
// streaks of every lamp, shopfront and back-wall sign). Per frame: two blits,
// a capped shimmer pass and a few rain splash rings. No game state is touched.
(()=>{
 'use strict';
 const G=globalThis,Q=G.Q73Quay,S=G.Q4Street;
 if(!Q||!S||typeof pr!=='function')return;
 const K=.5; // plate resolution
 const X=IX*IZOOM,Y=IY*IZOOM;
 const reduced=()=>!!G.Q4J?.state?.reduce;
 const touch=()=>typeof U4!=='undefined'&&U4.touch;
 const neon=['#ffb347','#ff4a3d','#3fe0e8','#ff4fd0','#7dff8a','#ffd27a','#ff7a3a','#5aa8ff'];
 let off=false,key=null,shade=null,glow=null,top=0,srcs=[];
 function sources(R){
  const out=[];
  for(const b of buildings){
   if(b.cover)continue;
   const lamp=b.kind==='lamp'||b.kind==='demLight';
   const lit=lamp||b.shop||b.kind==='house'||b.sgId==='nha-pho'||(b.kind==='sg'&&b.w>=60&&b.h>=80);
   if(!lit)continue;
   const s=(b.seed|0)+Math.round(b.x);
   out.push({x:lamp?b.x+4:b.x+b.w*.5,y:b.y+b.d,col:lamp?'#ffb050':neon[s%neon.length],
    w:lamp?15:Math.max(14,Math.min(34,b.w*.3)),len:lamp?300:190+b.h*.6,a:lamp?.95:.8,s});
  }
  // Signs and shopfronts along the back wall of the quay.
  for(let x=R.x0+70+hash(Q4.idx,7)*60,j=0;x<R.x1-40;x+=105+hash(j,Q4.idx+3)*90,j++){
   const v=hash(j,Q4.idx+11);
   if(v<.18)continue;
   // A large block standing at the back hides the wall: light its front edge instead.
   let y=R.y0+3;
   for(const o of buildings)if(!o.cover&&o.solid!==false&&o.y<R.y0+90&&x>=o.x&&x<=o.x+o.w)y=Math.max(y,o.y+o.d+2);
   out.push({x,y,col:neon[Math.floor(hash(j,Q4.idx+19)*neon.length)],
    w:9+v*20,len:170+hash(j,5)*200,a:.45+.5*v,s:j*31+7});
  }
  return out;
 }
 function bake(R){
  const W=R.x1-R.x0,H=R.y1-R.y0;
  const minY=-Y*W*ID,w=Math.ceil(X*W+Y*H),h=Math.ceil(X*H*ID-minY);
  const mk=()=>{const c=document.createElement('canvas');c.width=Math.ceil(w*K)+2;c.height=Math.ceil(h*K)+2;return c};
  const a=mk(),b=mk(),g=a.getContext('2d'),l=b.getContext('2d');
  if(!g||!l||g===ctx||typeof g.createLinearGradient!=='function'||!g.createLinearGradient(0,0,1,0)?.addColorStop)return false;
  let seed=7801+Q4.idx*97+W;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const world=c=>c.setTransform(K*X,-K*Y*ID,K*Y,K*X*ID,0,-minY*K);
  const screen=c=>c.setTransform(K,0,0,K,0,-minY*K);
  const at=(x,y)=>[X*(x-R.x0)+Y*(y-R.y0),(-Y*(x-R.x0)+X*(y-R.y0))*ID];
  const blob=(c,x,y,rx,ry,col)=>{
   const gr=c.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,col);gr.addColorStop(1,col.slice(0,7)+'00');
   c.save();c.translate(x,y);c.scale(rx,ry);c.fillStyle=gr;c.fillRect(-1,-1,2,2);c.restore();
  };
  for(const c of [g,l]){world(c);c.beginPath();c.rect(0,0,W,H);c.clip()}
  // Damp, darker asphalt: flattens the dry stone texture into a wet sheen.
  world(g);
  const wash=g.createLinearGradient(0,0,0,H);
  wash.addColorStop(0,'#0c14267a');wash.addColorStop(.5,'#0b11208a');wash.addColorStop(1,'#060a16a0');
  g.fillStyle=wash;g.fillRect(0,0,W,H);
  // Darker damp edges along walls and the quay lip.
  const edge=(x0,y0,x1,y1,col)=>{const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,col);gr.addColorStop(1,col.slice(0,7)+'00');return gr};
  g.fillStyle=edge(0,0,0,46,'#03050cb0');g.fillRect(0,0,W,46);
  g.fillStyle=edge(0,H,0,H-40,'#03050ca8');g.fillRect(0,H-40,W,40);
  g.fillStyle=edge(0,0,38,0,'#03050c90');g.fillRect(0,0,38,H);
  g.fillStyle=edge(W,0,W-38,0,'#03050c90');g.fillRect(W-38,0,38,H);
  for(const o of buildings){
   if(o.cover||o.solid===false)continue;
   blob(g,o.x-R.x0+o.w*.5,o.y-R.y0+o.d*.5,o.w*.75+14,o.d*.75+14,'#02040a66');
  }
  // Puddles: flat on the ground plane, dark glass with a sky sheen and a lit rim.
  const pud=[];
  const n=Math.round(W*H/26000)+6;
  for(let i=0;i<n;i++){
   const x=30+rnd()*(W-60),y=30+rnd()*(H-60),rx=26+rnd()*70,ry=12+rnd()*30,parts=[];
   for(let k=0;k<3;k++)parts.push([x+(rnd()-.5)*rx,y+(rnd()-.5)*ry,rx*(.45+rnd()*.5),ry*(.45+rnd()*.5)]);
   pud.push(parts);
  }
  const puddlePath=c=>{c.beginPath();for(const p of pud)for(const [x,y,rx,ry] of p){c.moveTo(x+rx,y);c.ellipse(x,y,rx,ry,0,0,2*Math.PI)}};
  puddlePath(g);g.fillStyle='#050913d0';g.fill();
  g.save();puddlePath(g);g.clip();
  screen(g);
  const sky=g.createLinearGradient(0,minY,0,minY+h);
  sky.addColorStop(0,'#2b4766');sky.addColorStop(.6,'#131f35');sky.addColorStop(1,'#0a1020');
  g.globalAlpha=.5;g.fillStyle=sky;g.fillRect(0,minY,w,h);g.globalAlpha=1;
  g.restore();
  world(g);g.lineWidth=1.4;g.strokeStyle='#a9d4ff2e';
  for(const p of pud)for(const [x,y,rx,ry] of p){g.beginPath();g.ellipse(x,y,rx,ry,0,Math.PI*1.05,Math.PI*1.95);g.stroke()}
  // Fine wet grain.
  screen(g);
  for(let i=0;i<Math.round(w*h/900);i++){
   g.fillStyle=i%3?'#02040a30':'#9fb7d018';
   g.fillRect(rnd()*w,minY+rnd()*h,2+rnd()*9,1.4);
  }
  // Additive layer: light pools and long vertical reflections toward the camera.
  srcs=sources(R).map(s=>{const p=at(s.x,s.y);return {...s,u:p[0],v:p[1]}});
  l.globalCompositeOperation='lighter';
  world(l);
  const haze=l.createLinearGradient(0,0,0,H*.55);
  haze.addColorStop(0,'#2a3d5c40');haze.addColorStop(1,'#2a3d5c00');
  l.fillStyle=haze;l.fillRect(0,0,W,H*.55);
  screen(l);
  for(const s of srcs){
   const {u,v,col,w:sw,len,a}=s;
   blob(l,u,v+14,sw*5.5,sw*2.2,col+'48');
   blob(l,u,v+5,sw*2.2,sw*.8,col+'70');
   blob(l,u,v+len*.3,sw*1.6,len*.38,col+'30');
   // Soft core column.
   const core=l.createLinearGradient(0,v,0,v+len);
   core.addColorStop(0,col+Math.round(225*a).toString(16).padStart(2,'0'));
   core.addColorStop(.35,col+Math.round(120*a).toString(16).padStart(2,'0'));
   core.addColorStop(1,col+'00');
   l.fillStyle=core;
   l.beginPath();l.moveTo(u-sw*.35,v);l.lineTo(u+sw*.35,v);l.lineTo(u+sw*.75,v+len);l.lineTo(u-sw*.75,v+len);l.fill();
   // Broken ripple dashes.
   const N=Math.round(len/1.3);
   for(let k=0;k<N;k++){
    const f=rnd(),d=(rnd()+rnd()+rnd()-1.5)*sw*(.45+.6*f),dw=sw*(.25+rnd()*.9)*(1+f*.5);
    l.globalAlpha=a*Math.pow(1-f,1.1)*(.45+rnd()*.55);
    l.fillStyle=k%9?col:'#fff4d8';
    l.fillRect(u+d-dw/2,v+f*len,dw,1+rnd()*2.2);
   }
   l.globalAlpha=1;
  }
  // Puddles mirror the reflections more sharply.
  const copy=mk(),cc=copy.getContext('2d');cc.drawImage(b,0,0);
  l.save();world(l);puddlePath(l);l.clip();l.setTransform(1,0,0,1,0,0);
  l.globalAlpha=.85;l.drawImage(copy,0,0);l.restore();
  shade=a;glow=b;top=minY;
  return true;
 }
 function overlay(t){
  const R=Q4.R;
  if(!R||stage||S.scene()!==0)return;
  const k=R.x0+','+R.y0+','+R.x1+','+R.y1+','+Q4.idx+','+buildings.length;
  if(key!==k||!shade){key=k;if(!bake(R)){shade=null;return}}
  const p=pr(R.x0,R.y0),x=p[0],y=p[1]+top,w=shade.width/K,h=shade.height/K;
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(shade,x,y,w,h);
  ctx.globalCompositeOperation='lighter';
  ctx.drawImage(glow,x,y,w,h);
  if(!reduced()){
   // Shimmer: a few bright wavelets slide down each visible reflection.
   let n=0;const cap=touch()?7:14;
   for(const s of srcs){
    const u=p[0]+s.u,v=p[1]+s.v;
    if(u<-40||u>VW+40||v>VH||v+s.len<0)continue;
    if(++n>cap)break;
    ctx.fillStyle=s.col;
    for(let i=0;i<5;i++){
     const f=((t*.22+i*.2+s.s*.013)%1),wob=Math.sin(t*3+i*2.1+s.s);
     ctx.globalAlpha=s.a*.55*(1-f);
     ctx.fillRect(u+wob*s.w*.35-s.w*.4,v+f*s.len,s.w*(.5+.4*Math.abs(wob)),1.5);
    }
   }
   // Rain hitting the street: expanding rings plus a bright speck.
   ctx.globalCompositeOperation='source-over';ctx.lineWidth=1;
   const drops=touch()?10:22,W=R.x1-R.x0,H=R.y1-R.y0;
   for(let j=0;j<drops;j++){
    const ph=t*1.3+j*.618,c=Math.floor(ph),f=ph-c;
    const [a,b]=pr(R.x0+12+hash(j,c)*(W-24),R.y0+12+hash(c,j+50)*(H-24));
    if(a<-10||a>VW+10||b<-10||b>VH+10)continue;
    ctx.globalAlpha=(1-f)*.7;ctx.strokeStyle='#d8eeff';
    ctx.beginPath();ctx.ellipse(a,b,2+f*9,(2+f*9)*.38,0,0,2*Math.PI);ctx.stroke();
    if(f<.18){ctx.globalAlpha=.9;ctx.fillStyle='#f2fbff';ctx.fillRect(a-1,b-2,2,2)}
   }
  }
  ctx.restore();
 }
 const shore=Q.shore;
 Q.shore=function(t){
  if(!off)try{overlay(t)}catch(e){off=true;console.warn('wet78',e)}
  return shore.apply(this,arguments);
 };
 G.Q78Wet={overlay,get sources(){return srcs}};
})();
