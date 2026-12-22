// Quận 444 • Nền đá in tay. One plate per room, before reflections and signals.
// All strokes are in world coordinates. This layer never touches gameplay RNG.
(()=>{
 'use strict';
 const G=globalThis, TAU=2*Math.PI, ink='#0e0c0b';
 function floor(g,W,H,theme,drain,dawn){
  let seed=741;for(const ch of theme||'')seed=(seed*31+ch.charCodeAt(0))|0;
  function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const cold=theme==='da88'||theme==='lanh',fire=theme==='lo'||theme==='lo81';
  const stone=cold?['#354349','#35444a','#26353b','#34414b']:
    fire?['#563321','#573722','#412d22','#59372a']:
    drain?['#21302c','#333d31','#2d3734','#2c3430']:
    dawn?['#50402d','#624a36','#453d30','#5b463b']:['#38352c','#333635','#332e29','#322c27'];
  const lip=cold?'#a4cbc6':drain?'#9da973':fire?'#ec9155':'#c8a873';
  function line(x,y,u,v,w,s){
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=s;g.lineWidth=w;g.stroke()
  }
  function circle(x,y,r,f,w=0,c=ink){
   g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=f;g.fill();
   if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  }
  // Stepped edges, broken highlights, patches of dry nib. Clear strip down the centre.
  g.save();g.lineCap='round';g.lineJoin='round';
  g.fillStyle='#171713';g.fillRect(0,0,W,H);
  let row=0;
  for(let y=-6;y<H;row++){
   const h=31+r()*15;
   for(let x=-99*r();x<W;){
    const w=57+r()*62,a=x+2,b=x+w-1,l=y+1+r(),d=y+h-r()*2;
    const worn=Math.abs(y-H/2)<H*.225;
    g.beginPath();g.moveTo(a,l+5);g.lineTo(a+r()*9,l);g.lineTo(b-6,l+r()*2);
    g.lineTo(b,l+2+r()*3);g.lineTo(b-1,d-5);g.lineTo(b-4-r()*7,d);
    g.lineTo(a+2,d-r()*2);g.lineTo(a,d-6);g.closePath();
    g.fillStyle=stone[~~(4*r())];g.fill();g.lineWidth=1.4;g.strokeStyle='#100e0b';g.stroke();
    line(a+6,l+1,a+7+w*r()*.76,l+2,1.2,lip+(worn?'30':'72'));
    line(b-1,l+7,b-2,d-7,1,lip+'48');line(a+4,d-3,b-8,d-2,1.7,'#0f0c0b99');
    const n=2+Math.floor(8*r());
    for(let i=0;i<n;i++){
     const u=a+3+i*3.7,v=d-4;
     line(u,v,u+5+r()*5,v-r()*10-3,.6+r(),i%6?'#0c0c0c7f':lip+'34')
    }
    if(r()<.21){
     const e=a+w*.48;
     line(e,l,e-9,l+7,1.5,ink);line(e-9,l+7,e-3,l+10,1.1,ink);line(e-3,l+10,e-17,l+h*.64,.96,ink);
     line(e-4,l+11,e-19,l+17,1.1,'#0b0d0ace');
    }
    x+=w
   }
   y+=h
  }
  // Worn stone under running feet is quieter than the two curbs.
  const v=g.createLinearGradient(0,0,0,H);
  for(const [f,a] of [[0,'30'],[.26,'00'],[.42,'ac'],[.57,'ad'],[.75,'00'],[1,'47']])v.addColorStop(f,stone[3]+a);
  g.fillStyle=v;g.fillRect(0,0,W,H);
  for(let i=0;i<175;i++){
   const x=r()*W,y=r()*H;
   const tint=r()>.61?lip+'46':'#100c0c6a';
   for(let j=0;j<4;j++)line(x+j*3,y,x+j*3+3+r()*12,y-3-r()*7,.6+r()*.95,tint)
  }
  for(const dir of [-1,1]){
   const base=H*.5+dir*H*.297;
   line(0,base,W,base,7,'#0a0a09bd');
   line(0,base-2,W,base-2,1.5,lip+'a4');
   for(let x=0;x<W;x+=34){
    line(x+3,base-1,x+17+r()*11,base-1,2,r()<.27?'#9b411d':'#584736');
    circle(x+3,base,1.1,lip)
   }
   for(let i=0,x=90+138*r();x<W-55;i++,x+=322+110*r()){
    const y=base+dir*(28+r()*18);g.save();g.translate(x,y);g.rotate(-.24+r()*.44);
    circle(0,0,23,'#342f28',2.2,ink);circle(0,0,20,'#69583f',1.2,lip+'9a');circle(0,0,17,ink,1);
    for(let a=0;a<8;a++){
     g.rotate(TAU/8);circle(0,19,1.6,ink);circle(-.6,18.5,.6,lip);
     const u=~~(r()*22);line(0,24,0,24+u,1,'#1a161299')
    }
    for(let j=-2;j<=2;j++){
     const n=16-j*j;line(j*6,-n,j*6+1,n,3.3,'#63543d');
     line(j*6-1,-n,j*6,n*.5,1,lip+'a6')
    }
    g.restore()
   }
  }
  g.restore()
 }
 // Docks and combat yards share a block print. Etch this into the existing
 // view-independent atlas, before projecting its scan lines or drawing actors.
 function wet(c,W,H,zone,day,combat=false,theme=""){
  let seed=33071+377*zone;
  const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const {sin,cos,PI}=Math;
  const wood=zone===1,port=zone===2,market=zone===3,forge=zone===4;
  const brass=port?'#b9b578':forge?'#fdad57':'#e3b366';
  const dark=port?'#101b19':'#130e0a';
  const palette=port?['#23302d','#354237','#42442e','#3b3e33']:
   forge?['#483026','#643922','#52392e','#422c25']:
   market?['#513625','#493630','#614327','#453a26']:
   ['#493a29','#3b3529','#59432c','#493e2b'];
  const k=combat?1.35:1;
  const mid=combat?H*.5:164,spread=combat?H*.29:117;
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function line(x,y,a,b,w,col){
   c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  function wash(x,y,w,h,tint){
   c.save();c.translate(x,y);c.scale(w,h);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');box(-1,-1,2,2,g);c.restore()
  }
  function lip(x,y,r){
   c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=dark;c.fill();
   box(x-r*.52,y-r*.53,r*.98,r*.63,brass+'bf')
  }
  c.save();c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.rect(0,0,W,H);c.clip();
  if(combat){
   // Preserve bespoke sports markings, ice and theatre carpets. Inset
   // the working floor only where walkable stone or dock boards belong.
   const quiet=zone===2||theme==='bong88'||theme==='rap88'||theme==='da88';
   c.save();
   c.globalAlpha=quiet?.28:.94;
   const span=wood?43:54;
   for(let y=0,n=0;y<H;y+=span,n++){
    if(n%4===0&&(n<3||y>H*.61)){
     box(0,y-6,W,12,'#0d0b08c2');
     box(0,y-4,W,6,'#59402ed4');
     for(let i=0;i<W;i+=55){
      line(i,y-3,i+41,y-3,1.8,brass+'bb');
      lip(i+5,y,2.7);lip(i+40,y,2.7);
      box(i+46,y-5,7,9,'#15110e')
     }
    }
    for(let x=-rnd()*107;x<W;){
     const w=wood?162+rnd()*171:76+rnd()*63,v=y+span-1;
     const tone=rnd()>.5?'#de9b4b17':'#16110c34';
     box(x,y,w,span,tone);
     line(x+2,y,x+w-2,y,2.4,'#090a09bc');
     line(x,y+2,x,v-2,2,'#0c0b0abe');
     line(x+5,y+2,x+8+w*rnd()*.85,y+2.7,2.1,brass+'b6');
     line(x+2,y+3,x+2,y+9+rnd()*15,1.4,brass+'7f');
     line(x+5,v-2,x+w-5,v-2,1.7,'#100d0b99');
     if(wood){
      for(const a of [x+8,x+w-9])for(const b of [y+8,v-7])lip(a,b,2.4);
      for(let j=0;j<27;j++){
       let a=x+14+rnd()*(w-65),b=y+6+rnd()*(span-10);
       line(a,b,a+7+rnd()*39,b+1,.65+rnd()*.84,j%4?'#0c07085f':'#e7914547')
      }
      if((n+Math.floor(x/200))%3===0){
       const a=x+w*.39,b=y+13;
       c.beginPath();c.ellipse(a,b,18,4,0,0,TAU);c.strokeStyle=ink;c.lineWidth=1.2;c.stroke();
       line(a-8,b,a+42,b+1,1.4,'#0d0907c1')
      }
     }else for(let j=0;j<9;j++){
      const a=x+3+j*4;
      line(a,v-3,a+4+rnd()*10,v-10-rnd()*11,.94+rnd()*.55,j%3?ink+'ae':brass+'58')
     }
     x+=w
    }
   }
   c.restore()
  }
  if(!wood&&!combat){
   // The foreground reads like masonry, not the repeated rectangle of
   // a screenshot. Damage clusters around corners and drainage slots.
   box(0,0,W,H,dark+'b3');
   for(let y=-8;y<H;){
    const h=28+rnd()*14;
    for(let x=0;x<W;){
     let w=44+rnd()*43;
     if(W-x-w<30)w=W-x;
     const t=y+rnd()*1.6,l=x+1,r=x+w-1,b=y+h-1;
     const scuff=2+6*rnd();
     c.beginPath();c.moveTo(l,t+scuff);c.lineTo(l+scuff,t);
     c.lineTo(r-7,t+.6);c.lineTo(r,t+5);c.lineTo(r-1,b-5);
     c.lineTo(r-4,b);c.lineTo(l+5,b-1);c.lineTo(l,b-4);c.closePath();
     c.fillStyle=palette[~~(rnd()*4)]+(day?'eb':'a2');c.fill();
     c.strokeStyle=ink;c.lineWidth=1.3;c.stroke();
     line(l+6,t+1.3,l+9+(w-15)*rnd(),t+1.4,.92,brass+'99');
     line(l+1,t+6,l+1,t+10+rnd()*(h*.46),.92,brass+'6e');
     line(l+7,b-2,r-5,b-2,2,'#0b0a087f');
     if(rnd()<.23){
      const a=l+21+rnd()*(w-37);
      line(a,t,a-8,t+8,1.55,ink);line(a-8,t+8,a-3,t+10,1.24,ink);
      line(a-3,t+10,a-14,t+18,1.19,ink);line(a-8,t+8,a-18,t+10,.78,ink)
     }
     for(let j=0;j<13;j++){
      const a=l+6+rnd()*(w-16),v=t+5+rnd()*(h-8);
      line(a,v,a+2+rnd()*5,v-1-rnd()*3,.47+rnd()*.67,rnd()<.37?brass+'3d':'#100e0a78')
     }
     if(forge&&rnd()>.4){lip(l+6,t+6,1.8);lip(r-7,b-6,1.8)}
     if(port)line(l+3,b-3,l+12+rnd()*14,b-4,2,'#6e803680');
     x+=w
    }
    y+=h
   }
   const wear=c.createLinearGradient(0,mid-spread,0,mid+spread);
   for(const [u,a] of [[0,'00'],[.37,'6b'],[.67,'72'],[1,'00']])wear.addColorStop(u,palette[1]+a);
   box(0,mid-spread,W,spread*2,wear);
  }
  // Spine of a cast-iron storm drain. On the quay it becomes a bolted strap.
  if(!combat)for(const side of [-1,1]){
   const y=mid+side*spread;
   box(0,y-7,W,17,'#100d09e3');
   box(0,y-9,W,2,brass+'7a');box(0,y+7,W,1.2,brass+'89');
   for(let x=0;x<W;x+=64){
    box(x+1,y-5,62,10,wood?'#583821':'#69482c');
    line(x+2,y-4,x+23+rnd()*26,y-4,1,brass+'c5');
    for(const i of [5,57])lip(x+i,y,2.4);
    if(wood)continue;
    for(let j=0;j<8;j++){
     const a=x+11+j*5.6;
     line(a,y+4,a+3,y-3,3.6,dark);
     line(a+2,y+3,a+4,y-1,.74,brass)
    }
   }
   for(let x=94;x<W;x+=312){
    c.save();c.translate(x,y);c.rotate(side>0?0:PI);
    for(const d of [-1,1]){
     c.save();c.scale(d,1);
     c.beginPath();c.moveTo(2,-7);c.lineTo(19,-8);c.lineTo(37,-21);
     c.quadraticCurveTo(23,-2,8,3);c.closePath();c.fillStyle='#72502d';c.fill();
     c.strokeStyle=ink;c.lineWidth=2;c.stroke();
     line(8,-5,21,-6,.9,brass);line(21,-6,30,-14,.9,brass);c.restore()
    }
    c.beginPath();c.arc(0,0,12,0,TAU);c.fillStyle='#916238';c.fill();c.strokeStyle=ink;c.lineWidth=2.5;c.stroke();
    lip(0,0,8);
    for(let j=0;j<5;j++){c.rotate(TAU/5);line(0,1,0,8,1.8,'#87613f')}
    lip(0,0,2.8);c.restore()
   }
  }
  // Broken silhouettes in still water. Jagged scan bands are paper cuts,
  // never a moving video overlay. World X repeats after exactly W units.
  for(let j=0,x=75;j<(combat?5:9);j++,x+=W/(combat?5:9)){
   const tint=j%4===0&&port?'#c7db84':forge&&j%2?'#ff6831':market&&j%3===1?'#fa7e34':'#ffb443';
   const y=mid+spread*((j%2?-.59:.39)+rnd()*.46);
   const a=k*(36+36*rnd()),b=k*(40+49*rnd());
   const power=combat?.77:1;
   c.save();c.globalAlpha=power;
   wash(x,y,a*1.65,b*1.65,tint+(day?'6e':'7a'));
   for(let i=-b;i<b;i+=1.2){
    const v=i/b,u=1-v*v,dx=sin(i*.32+j)*5+sin(i*.13)*4+rnd()*4;
    const w=(.48+.33*rnd())*u*a;
    if(w<1.5)continue;
    box(x+dx-w,y+i,w*2,1.6,port?'#0e2926ac':'#150f0b9b');
    if(rnd()>.12)box(x+dx-w+.5,y+i,1+rnd()*4,1,brass+'6e');
    if(rnd()>.17)box(x+dx-w*.67,y+i,w*1.32*rnd(),1.2,tint+'8a');
    if(rnd()>.43)box(x+dx-w*.17,y+i,1+w*.4*rnd(),1.35,rnd()<.54?'#ffe391cd':tint+'f8')
   }
   wash(x,y-b*.12,a*.72,b*1.1,tint+'45');c.restore()
  }
  if(!combat){
   for(let i=0;i<4400;i++){
    box(rnd()*W,rnd()*H,1+rnd()*5,.63+rnd(),i%3?'#08070461':'#ffd48942')
   }
   // The low sun throws loose cables and lantern cages into long
   // broken shadows, skewed with the camera by the atlas projector.
   for(let i=0;i<6;i++){
    const x=i*256+118;
    for(let j=0;j<2;j++){
     c.beginPath();c.moveTo(x-157,10+j*9);
     c.quadraticCurveTo(x-109,175+j*13,x+99,10+j*9);
     c.strokeStyle='#110a0673';c.lineWidth=j?1.1:2.1;c.stroke()
    }
    line(x+12,7,x-69,145,7,'#0e080549');
    for(let j=0;j<3;j++)line(x-57+j*5,124,x-74+j*6,155,3,'#0806045e');
    line(x-78,151,x-59,160,2.6,'#0d08076b');
    for(let j=0;j<4;j++){
     const a=x+16+j*36;
     wash(a,290+rnd()*24,55+rnd()*13,34+rnd()*16,'#0d080790')
    }
   }
   for(let j=0;j<149;j++){
    const x=rnd()*W,y=rnd()*H;
    for(let i=0;i<4;i++)line(x+2*i,y,x+2*i+3+rnd()*6,y-6+rnd()*3,.55+rnd()*.4,i===3?brass+'61':'#07070399')
   }
   // Rubbed-in silhouette of the raised curb, fixed to the stone.
   for(let x=0;x<W;x+=93){
    wash(x,7,122,36+rnd()*24,'#0c0a07df');
    line(x,2,x+15,26+rnd()*23,7,'#0c0b0976')
   }
  }
  c.restore()
 }
 G.Q14Paving={floor,wet}
})();
