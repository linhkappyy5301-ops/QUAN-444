// Four districts, one projection. Material, distant scenery and lighting
// live on the room plate. Moving details use the expedition clock only.
(()=>{
 'use strict';
 const G=globalThis,pi=Math.PI,tau=pi*2;
 const strips=['phao81','mai81','cho81','lo81'];
 const modes=new Set(strips);
 const reduced=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const quiet=()=>G.Q4J?.state?.reduce||reduced?.matches;
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const wash=(g,x,y,w,h,a,b)=>{
  const v=g.createLinearGradient(0,y,0,y+h);
  v.addColorStop(0,a);v.addColorStop(1,b);
  rect(g,x,y,w,h,v);
 };
 function glow(g,x,y,w,h,ink){
  g.save();g.translate(x,y);g.scale(w,h);
  const v=g.createRadialGradient(0,0,0,0,0,1);
  v.addColorStop(0,ink);v.addColorStop(1,ink.slice(0,7)+'00');
  rect(g,-1,-1,2,2,v);g.restore();
 }
 // Only replace canal water. The retaining wall and the original skyline
 // remain in front of the neighbouring buildings or below-deck pipework.
 function outside(g,at,w,h,theme){
  const forge=theme==='lo81',wet=theme==='phao81'||theme==='cho81';
  const density=g.getTransform?.().a||1;
  const bw=g.canvas.width/density,bh=g.canvas.height/density,base=at(0,0);
  const point=(x,y,dy)=>{const [u,v]=at(x,y);g.lineTo(u,v+dy)};
  g.save();
  g.beginPath();g.moveTo(0,0);g.lineTo(bw,0);g.lineTo(bw,bh);g.lineTo(0,bh);g.closePath();
  g.moveTo(...base);point(w,0,0);point(w,h,0);point(w,h,53);point(0,h,53);
  point(0,h,0);g.closePath();
  g.clip('evenodd');g.globalCompositeOperation='source-atop';
  const view=vista(theme);
  if(!wet){
   const pic=forge?'sewer':'city';
   rect(g,0,0,bw,bh,forge?'#2e110f':'#613241');
   if(loaded(pic)){
    const im=assets[pic];
    // Interleaved rows of familiar roofs viewed from above.
    const step=forge?403:246,iw=step*3.45;
    g.globalAlpha=forge?.64:.78;
    for(let y=base[1]-step*.91;y<bh;y+=step){
     const offset=(y*1.35)%iw;
     for(let x=-offset;x<bw;x+=iw)g.drawImage(im,x,y,iw+1,step+1);
    }
    g.globalAlpha=1;
   }
   wash(g,0,0,bw,bh,forge?'#5b1d0aa8':'#ffb05dbb',forge?'#190a0aaf':'#26183189');
  }
  if(view){
   // The view across each side is lower than the skyline above the back rail.
   // Feather it into the water and leave the ferry in the foreground.
   const edge=document.createElement('canvas');
   edge.width=view.width;edge.height=view.height;
   const c=edge.getContext('2d');
   c.drawImage(view,0,0);
   const mask=c.createLinearGradient(0,0,0,edge.height);
   mask.addColorStop(0,'#0000');mask.addColorStop(.19,'#000');
   mask.addColorStop(.73,'#000');mask.addColorStop(1,'#0000');
   c.globalCompositeOperation='destination-in';c.fillStyle=mask;c.fillRect(0,0,edge.width,edge.height);
   g.imageSmoothingEnabled=true;
   const height=bw*edge.height/edge.width;
   g.drawImage(edge,0,base[1]+h*(wet?.13:.23)-height*.59,bw,height);
  }
  if(!wet){
   g.globalCompositeOperation='lighter';
   for(let j=0;j<7;j++){
    const [x,y]=at(j*w/6,h);
    glow(g,x,y+96,158,105,forge?'#ff531495':'#ff986f31');
   }
   for(let y=50;y<h;y+=208){
    const [u,v]=at(0,y);glow(g,u-76,v,211,145,forge?'#ff67234e':'#fd926b29');
   }
  }
  g.restore();
 }
 function pier(g,w,h){
  // Riveted iron gangway and faded passenger lane markings.
  rect(g,0,0,w,h,'#087a893c');
  for(let x=0;x<w;x+=33){
   rect(g,x,0,31,h,x%2?'#08334627':'#b1ebe00a');
   rect(g,x,0,2,h,'#020f2785');rect(g,x+2,0,1,h,'#abede15c');
   for(let y=13;y<h;y+=103){
    rect(g,x+5,y,4,4,'#102332cd');rect(g,x+5,y,3,1,'#cbe2ce91');
   }
  }
  for(const s of [-1,1]){
   const y=h/2+s*89;
   rect(g,0,y,w,4,'#e5e5bb8a');
   rect(g,0,y+6*s,w,1,'#fff2c766');
   for(let x=18;x<w;x+=138){
    for(let j=0;j<4;j++){
     g.save();g.translate(x+j*15,y+s*15);g.transform(1,0,-.5*s,1,0,0);
     rect(g,0,0,9,s*18,'#ffc675a1');g.restore();
    }
   }
  }
  for(const end of [0,h-50])wash(g,0,end,w,50,end?'#4ef3e600':'#29dfd358',end?'#29dfd358':'#4ef3e600');
  g.globalCompositeOperation='lighter';
  for(let x=0;x<w;x+=280)glow(g,x,h,241,146,'#25c7d863');
 }
 function roofs(g,w,h){
  rect(g,0,0,w,h,'#c869352e');
  for(let x=0;x<w;x+=240){
   rect(g,x,0,3,h,'#35223870');rect(g,x+4,0,1,h,'#ffc5a75c');
   for(let y=0;y<h;y+=112){
    rect(g,x,y,240,3,'#2916325f');rect(g,x,y+4,240,1,'#ffce9963');
   }
  }
  // Cast the guard rail diagonally across sun-bleached roof panels.
  g.save();g.transform(1,0,.62,1,0,0);
  for(let j=0;j<9;j++){
   const x=j*152-290;
   rect(g,x,0,28,h,'#23143333');rect(g,x+35,0,4,h,'#23143333');
  }
  g.restore();
  for(const y of [72,h-76]){
   for(let x=y===72?132:283;x<w;x+=348){
    g.save();g.translate(x,y);
    rect(g,-49,-48,98,96,'#212031a6');
    rect(g,-47,-46,94,92,'#8c6652ad');
    rect(g,-46,-45,91,2,'#f7c292a0');
    g.beginPath();g.arc(0,0,41,0,tau);g.fillStyle='#291329db';g.fill();
    g.strokeStyle='#be8961';g.lineWidth=3;g.stroke();
    for(let j=0;j<6;j++){
     g.rotate(tau/6);g.beginPath();g.ellipse(21,-4,16,8,.29,0,tau);g.fillStyle='#bc815766';g.fill();
    }
    g.beginPath();g.arc(0,0,9,0,tau);g.fillStyle='#77433a';g.fill();
    for(let k=-36;k<=36;k+=6)rect(g,-39,k,78,2,'#140f2190');
    g.restore();
   }
  }
  g.globalCompositeOperation='lighter';
  glow(g,0,h*.45,543,505,'#ffa14d6b');glow(g,w*.8,15,428,335,'#ff7d4f53');
 }
 function market(g,w,h){
  rect(g,0,0,w,h,'#2b104742');
  for(let y=0;y<h;y+=97){
   const n=y%2?90:20;
   for(let x=n;x<w;x+=185){
    const tint=hash(x,y)>.5?'#e270c9':'#6fbdd8';
    glow(g,x,y,108,82,tint+'27');
    for(let j=0;j<38;j++){
     const v=hash(x,j*5+y);
     rect(g,x+v*93-48,y+hash(y,j)*88-54,4+v*17,1.2,tint+'49');
    }
   }
  }
  // Warm light from a row of lamps falls off at the edge of the stalls.
  g.globalCompositeOperation='lighter';
  for(let x=43;x<w;x+=134){
   glow(g,x,32,108,113,'#ff486e70');
   glow(g,x+59,h-42,86,95,'#e5559d57');
   glow(g,x,51,19,155,'#ff934f55');
  }
 }
 function foundry(g,w,h){
  rect(g,0,0,w,h,'#300f096b');
  for(let x=0;x<w;x+=124){
   for(let y=0;y<h;y+=122){
    rect(g,x+1,y+1,122,119,(x/124+y/122)%2?'#25171755':'#67535937');
    rect(g,x,y,121,2,'#f6975b66');rect(g,x+121,y,3,122,'#0b070eda');
    for(const k of [7,110]){
     rect(g,x+k,y+7,6,6,'#09070d9e');rect(g,x+k,y+7,5,1,'#efd4a080');
    }
   }
  }
  for(const y of [24,h-63]){
   rect(g,0,y-3,w,45,'#130b15');
   rect(g,0,y,w,39,'#5c311a');rect(g,0,y+15,w,9,'#c47b3a');
   for(let x=0;x<w;x+=14){
    rect(g,x,y,8,39,'#291219');rect(g,x,y,2,39,'#723830');
   }
   for(let x=0;x<w;x+=126){
    rect(g,x,y-4,23,47,'#100c13');rect(g,x+2,y-3,18,45,'#472629');
    glow(g,x+45,y+15,181,111,'#ffaa413a');
    glow(g,x+60,y+20,102,39,'#ffa51639');
   }
  }
  for(const y of [h/2+105,h/2-119]){
   rect(g,0,y,w,17,'#160d12aa');
   g.save();g.transform(1,0,-.55,1,.55*y,0);
   for(let x=0;x<w;x+=32)rect(g,x,y,14,17,'#e790317d');
   g.restore();
  }
 }
 const paint={phao81:pier,mai81:roofs,cho81:market,lo81:foundry};
 function bake(g,r,theme,at){
  if(!modes.has(theme)||!g.canvas||typeof g.clip!=='function')return;
  const w=r.x1-r.x0,h=r.y1-r.y0;
  outside(g,at,w,h,theme);
  g.save();
  g.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,...at(0,0));
  g.beginPath();g.rect(0,0,w,h);g.clip();
  const floor=G.Q81Materials?.tile(theme,2);
  if(floor){
   // Ground in world coordinates, not screen space. Mirror alternate edges to
   // avoid seams and keep the grain fixed under the moving camera.
   const size={phao81:242,mai81:276,cho81:227,lo81:250}[theme];
   g.save();g.globalAlpha*=.92;g.imageSmoothingEnabled=true;
   for(let y=0,j=0;y<h;y+=size,j++)for(let x=0,i=0;x<w;x+=size,i++){
    g.save();g.translate(x+(i%2)*size,y+(j%2)*size);
    g.scale(i%2?-1:1,j%2?-1:1);
    g.drawImage(floor,0,0,size+.5,size+.5);g.restore();
   }
   g.restore();
  }
  paint[theme](g,w,h);
  g.restore();
 }
 // Keep one active strip for the far bank. Load the sheet only on a new
 // district. A slow connection can keep the ordinary skyline until ready.
 let panel,shown;
 function vista(theme){
  if(!modes.has(theme))return null;
  if(panel&&shown===theme)return panel;
  const pic=G.Q4SG?.img('assets/canh81.webp');
  if(!pic)return null;
  // Strip boundaries are measured on the 1254 px sheet. Inset a few
  // source pixels to prevent neighbouring strips bleeding into the sky.
  const scale=pic.naturalHeight/1254,i=strips.indexOf(theme);
  const bounds=[0,311,626,939,1254],start=Math.ceil((bounds[i]+3)*scale);
  const end=Math.floor((bounds[i+1]-3)*scale);
  const node=document.createElement('canvas');
  node.width=pic.naturalWidth;node.height=end-start;
  node.getContext('2d').drawImage(pic,0,start,node.width,node.height,0,0,node.width,node.height);
  shown=theme;panel=node;return panel;
 }
 // Local stamps. Never rebuild gradients on a moving camera.
 const stamps=new Map();
 function light(x,y,rx,ry,c,alpha){
  if(x+rx<0||x-rx>VW||y+ry<0||y-ry>VH)return;
  if(!stamps.has(c)){
   const stamp=document.createElement('canvas');
   stamp.width=stamp.height=100;
   glow(stamp.getContext('2d'),50,50,50,50,c);stamps.set(c,stamp);
  }
  ctx.globalAlpha=alpha;ctx.drawImage(stamps.get(c),x-rx,y-ry,rx*2,ry*2);
 }
 const drops=Array.from({length:52},(_,n)=>[hash(n,262),hash(n*21,77),hash(n*13,812)]);
 const wrap=n=>n-Math.floor(n);
 function backdrop(t){
  const s=G.Q81Weather?.current();
  if(!s||!modes.has(s.theme))return;
  const r=Q4.R,stop=quiet(),p=s.power||0;
  t=stop?0:s.clock??t;
  ctx.save();
  const busy=enemies.length>6;
  if(s.theme==='phao81'){
   // A comb of foam piles up against the sea wall. Higher water
   // climbs the wall, always below the rings used by combat.
   for(let j=0;j<(busy?2:4);j++){
    const [x,y]=pr(r.x0+((j+.5)/(busy?2:4))*(r.x1-r.x0),r.y1+85);
    light(x,y,339,183,'#42ecda',.16+.17*p);
   }
   ctx.globalAlpha=.52+.33*p;
   ctx.strokeStyle='#adfff9a9';ctx.lineWidth=2.2;ctx.beginPath();
   const wave=r.y1+91-57*p;
   for(let x=r.x0;x<r.x1;x+=34){
    const [u,v]=pr(x,wave+8*Math.sin(t*1.75+x*.04));
    if(u< -44||u>VW+12||v>VH+25)continue;
    ctx.moveTo(u,v);ctx.lineTo(u+27,v-4);
    ctx.moveTo(u-5,v+5);ctx.lineTo(u+6,v+3);
   }
   ctx.stroke();
   light(26,VH*.53,232,251,'#b1f7eb',.16+.19*p);
  }
  if(s.theme==='mai81'){
   light(22,VH*.14,VW*.57,VH*.62,'#ff9c56',.32);
   light(VW*.78,0,VW*.46,VH*.54,'#ffb456',.22);
  }
  if(s.theme==='cho81'){
   // Lantern cord along the back of the market, clear of the play lane.
   const [ax,ay]=pr(r.x0,r.y0,98),[bx,by]=pr(r.x1,r.y0,98);
   if(ay> -76&&by<VH){
    ctx.lineWidth=2;ctx.strokeStyle='#130a1e';ctx.beginPath();ctx.moveTo(ax,ay);
    ctx.quadraticCurveTo((ax+bx)/2,(ay+by)/2+76,bx,by);ctx.stroke();
    for(let i=1;i<16;i++){
     const k=i/16,x=ax+(bx-ax)*k,y=ay+(by-ay)*k+152*k*(1-k);
     if(x< -56||x>VW+56||y< -50)continue;
     const wobble=2*Math.sin(t*2.3+i*.4);
     ctx.globalAlpha=1;rect(ctx,x-2,y,4,14,'#281b29');
     rect(ctx,x-7+wobble,y+10,14,20,'#310e1c');
     rect(ctx,x-10+wobble,y+13,20,14,'#d33746');
     rect(ctx,x-7+wobble,y+15,14,10,'#ff8c47');
     rect(ctx,x-3+wobble,y+15,6,10,'#ffe996');
     rect(ctx,x-1+wobble,y+30,2,8,'#e9752f');
     light(x,y+18,51,55,'#ff4734',.44);
    }
   }
   if(!busy&&!stop){
    ctx.lineWidth=1;ctx.globalAlpha=.29;ctx.strokeStyle='#d3e1ff';ctx.beginPath();
    for(let j=0;j<20;j++){
     const [a,b,c]=drops[j],f=wrap(1.4*t+a);
     const [x,y]=pr(r.x0+(r.x1-r.x0)*b,r.y0+(r.y1-r.y0)*c);
     if(x< -10||x>VW+10||y< -10||y>VH+10)continue;
     ctx.moveTo(x+f*9,y);ctx.ellipse(x,y,9*f,3*f,0,0,pi*.76);
    }
    ctx.stroke();
   }
  }
  if(s.theme==='lo81'){
   ctx.globalCompositeOperation='lighter';
   for(const y of [r.y0+50,r.y1-41]){
    const [x,v]=pr(ixCam,y);
    const pulse=stop?0:.044*Math.sin(t*2);
    light(x,v,561,101,'#ff4117',.10+.25*p+pulse);
   }
  }
  ctx.restore();
 }
 function weather(t){
  const s=G.Q81Weather?.current();
  if(!s||!modes.has(s.theme)||quiet())return;
  const busy=enemies.length>6,k=busy?8:VW<700?14:22,p=s.power||0;
  t=s.clock??t;
  ctx.save();
  if(s.theme==='cho81'){
   ctx.lineWidth=1;ctx.strokeStyle='#c8e3ff';ctx.globalAlpha=.22+.10*p;ctx.beginPath();
   for(let j=0;j<k*2;j++){
    const [a,b,f]=drops[j],speed=t*(.7+.33*f);
    const x=wrap(a-speed*.21)*VW,y=wrap(b+speed)*VH;
    ctx.moveTo(x,y);ctx.lineTo(x-4,y+12+11*f);
   }
   ctx.stroke();
  }else if(s.theme==='mai81'){
   // Small rooftop streamers show the wind direction even on short screens.
   const dir=s.dir===-1?-1:1;
   ctx.globalAlpha=.71;
   for(let j=0;j<k;j++){
    const [a,b,f]=drops[j],x=wrap(a+dir*t*(.11+.14*f))*VW,y=b*VH+12*Math.sin(j+2*t);
    rect(ctx,x,y,f*5+2,2+(j%2),j%3?'#f79b62':'#ffd380');
    if(p>.1&&j%2)rect(ctx,x-dir*(11+24*p),y+1,dir*(8+20*p),1,'#ffeab870');
   }
  }else if(s.theme==='lo81'){
   ctx.globalCompositeOperation='lighter';
   for(let j=0;j<k;j++){
    const [a,b,f]=drops[j],rise=wrap(b+t*(.11+.18*f));
    const x=VW*a+9*Math.sin(j+t*1.7),y=VH*(1-rise);
    ctx.globalAlpha=(1-rise)*(.75+.24*p);
    rect(ctx,x,y,2,3+f*4,'#ff8331');
    if(!busy&&j%3===0)light(x,y,14,17,'#ff4219',.22+.18*p);
   }
  }else if(!busy){
   light(VW*.73+48*Math.sin(t*.3),VH*.82,332,130,'#9cf6d9',.13+.09*p);
  }
  ctx.restore();
 }
 G.Q81Scenery=Object.freeze({bake,backdrop,weather,vista,has:s=>modes.has(s)});
})();
