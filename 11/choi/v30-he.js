// 11.3.2 · Hệ của Linh. Ice belongs to the moonstone and Băng outfits only.
// Hỏa, Lôi, Hoàng and Trăng Non hold a target just as long, but it burns, arcs,
// is pinned by gold or bound by moonlight. Timers, damage and combos that read
// `frozen` are untouched: only what the player sees changes.
(()=>{
 'use strict';
 const G=globalThis,TAU=Math.PI*2,{sin,cos,floor,max,min}=Math;
 const cl=x=>max(0,min(1,x)),out=x=>1-(1-cl(x))**3,fall=(t,a,b)=>1-cl((t-a)/(b-a));
 const he={
  'linh-hoa':{k:'hoa',pal:['#ff743d','#a32b25','#fff4a7'],word:'BỐC CHÁY'},
  'linh-loi':{k:'loi',pal:['#a77bff','#5a35b8','#f1eaff'],word:'GIẬT ĐIỆN'},
  'linh-hoang':{k:'hoang',pal:['#ffd36d','#8b4627','#fff7ca'],word:'GHIM CHÂN'},
  'trang-non':{k:'trang',pal:['#c3a3ee','#604481','#ffe8ad'],word:'TRÓI TRĂNG'}
 };
 const worn=()=>he[G.Q444Skins?.currentLinh]||null;
 const color=(fallback,n=0)=>worn()?.pal[n]||fallback;
 // Called right after one of Linh's own techniques holds a target.
 const tag=e=>{if(e){const h=worn();e.he30=h?{h,end:elapsed+(e.frozen||0)+.02}:null}return e};
 const of=e=>e?.he30&&e.he30.end>elapsed?e.he30.h:null;
 const poly=(c,col,...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=col;c.fill()};
 const glow=(c,x,y,w,h,col,a)=>{
  if(a<.01)return;c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=a;
  const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(.45,col+'70');g.addColorStop(1,col+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 };
 const tongue=(c,x,y,w,h,lean,cols)=>cols.forEach((col,n)=>{
  const s=1-n*.29,W=w*s,H=h*s,L=lean*s;
  c.beginPath();c.moveTo(x-W*.55,y);c.quadraticCurveTo(x-W*1.15,y-H*.38,x-W*.2+L*.4,y-H*.62);c.quadraticCurveTo(x+W*.05+L*.7,y-H*.78,x+L,y-H);
  c.quadraticCurveTo(x+W*.55+L*.6,y-H*.66,x+W*.72,y-H*.4);c.quadraticCurveTo(x+W*1.05,y-H*.16,x+W*.5,y);c.closePath();c.fillStyle=col;c.fill();
 });
 const bolt=(c,x,y,u,v,seed,w,p)=>{
  const pts=[[x,y]],n=5,dx=u-x,dy=v-y,l=Math.hypot(dx,dy)||1;
  for(let i=1;i<n;i++){const k=i/n,j=(((seed*37+i*53)%19)/9.5-1)*l*.13;pts.push([x+dx*k-dy/l*j,y+dy*k+dx/l*j])}
  pts.push([u,v]);c.lineJoin='miter';
  for(const [col,m] of [[p[1],w*2.6],[p[0],w*1.5],[p[2],w*.7]]){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=col;c.lineWidth=m;c.stroke()}
 };
 // ---------- What holds a target. Origin: its feet; h: its height. ----------
 function hold(c,h,H,t,a,still){
  const w=max(13,min(46,H*.34)),p=h.pal,b=still?0:floor(t*12);
  c.save();c.globalAlpha=a;
  if(h.k==='hoa'){
   glow(c,0,-H*.3,w*1.5,H*.55,'#ff6a26',.5);
   for(let j=0;j<5;j++){const f=still?0:sin(t*9+j*2.1);tongue(c,(j-2)*w*.42,5-(j%2)*3,w*.24,H*(.34+(j*7%5)*.055)*(1+.16*f),f*4,['#c92d1ce6','#ff7a22e6','#ffe08c'])}
   if(!still)for(let j=0;j<5;j++){const k=(t*.9+j*.21)%1;c.globalAlpha=a*(1-k);c.fillStyle=j%2?'#ffd27a':'#ff8a3a';c.fillRect((j-2)*w*.4+sin(t*5+j)*3,-H*(.25+.8*k),2.4,2.4)}
  }else if(h.k==='loi'){
   glow(c,0,-H*.45,w*1.35,H*.6,'#8a5cff',.42);
   for(let j=0;j<3;j++){const s=b*3+j*7,x=((s*29)%19/9.5-1)*w*.75,X=((s*41+5)%19/9.5-1)*w*.8;bolt(c,x,-H*(.98-j*.1),X,2-(j*5),s,1.3,p)}
  }else if(h.k==='hoang'){
   glow(c,0,0,w*1.45,w*.5,'#ffc24a',.55);
   for(const [r,l,q] of [[1.15,3,p[1]],[1.15,1.6,p[0]],[.86,1,p[2]]]){c.beginPath();c.ellipse(0,0,w*r,w*r*.4,0,0,TAU);c.strokeStyle=q;c.lineWidth=l;c.stroke()}
   for(let j=-1;j<=1;j++){const x=j*w*.82,y=j?2:9,z=j?H*.52:H*.34;poly(c,p[1],x-2.6,y,x+2.6,y,x+1.6-j*5,y-z,x-1.6-j*5,y-z);poly(c,p[0],x-1.2,y,x+1.4,y,x+.8-j*5,y-z,x-.8-j*5,y-z);poly(c,p[2],x-j*5-4,y-z+5,x-j*5,y-z-8,x-j*5+4,y-z+5,x-j*5,y-z+1)}
  }else{
   glow(c,0,-H*.35,w*1.3,H*.5,'#b48cf0',.36);
   for(let j=0;j<3;j++){const r=w*(1.12-j*.1),y=-H*(.1+j*.26),s=(still?0:t*(j%2?-1.7:1.7))+j*2;for(const [q,l] of [[p[1],4],[p[0],2.4],[p[2],1]]){c.beginPath();c.ellipse(0,y,r,r*.34,-.12+j*.12,s,s+3.7);c.strokeStyle=q;c.lineWidth=l;c.stroke()}}
  }
  c.restore();
 }
 // ---------- The burst behind Linh when she overloads. Origin: her soles. ----------
 const burst={
  hoa(c,t){
   glow(c,0,-46,92,84,'#ff5a1f',.72*fall(t,.38,.84));
   const row=[[-6,0,118,.02,0],[-24,.06,96,-22,1],[20,.06,92,20,1],[-42,.14,66,-34,0],[38,.14,62,32,0]];
   for(const [x,d,h,lean,o] of row){const u=t-d;if(u<=0)continue;const g=out(u/.22)*fall(u,.5,.94);if(g<=0)continue;const f=sin(u*26+x);
    c.save();c.globalAlpha*=cl(g*1.6);tongue(c,x,4,17-o*2,h*g*(1+.07*f),lean+f*5,['#8f1c1c','#ea421c','#ff9a2c','#fff0a8']);c.restore()}
   for(let i=0;i<14;i++){const u=cl((t-.02*i)*1.3);if(!u||u>=1)continue;const x=(i%2?1:-1)*(10+i*29%44+u*22);c.fillStyle=i%3?'#ff8a32':'#ffe29a';c.fillRect(x,-10-(60+i*17%80)*u,3.4*(1-u)+.8,3.4*(1-u)+.8)}
  },
  loi(c,t){
   const p=he['linh-loi'].pal,b=floor(t*18);glow(c,0,-48,90,86,'#7a4dff',.66*fall(t,.38,.82));
   for(let j=0;j<6;j++){const u=t-(j%3)*.07;if(u<=0)continue;const a=fall(u,.45,.86);if(a<=0||(b+j)%5===4)continue;const x=(j-2.5)*31,l=(118-Math.abs(j-2.5)*20)*out(u/.12);
    c.save();c.globalAlpha*=a;bolt(c,(j-2.5)*7,-4,x,-l,b+j*11,2.1,p);if(j%2)bolt(c,x*.6,-l*.55,x*.6+(x<0?-22:22),-l*.78,b+j*5,1.1,p);c.restore()}
   const r=20+58*out(t/.3),a=fall(t,.2,.6);if(a>0){c.save();c.globalAlpha*=a;c.beginPath();c.ellipse(0,0,r,r*.34,0,0,TAU);c.strokeStyle=p[0];c.lineWidth=3*a;c.stroke();c.restore()}
  },
  hoang(c,t){
   const p=he['linh-hoang'].pal;glow(c,0,-52,94,88,'#ffbe3c',.7*fall(t,.4,.86));
   const g=out(t/.24),a=fall(t,.5,.95);if(a<=0)return;
   c.save();c.globalAlpha*=a;c.translate(0,-46);
   for(let j=0;j<13;j++){const s=(j-6)*.235,L=(j%2?64:92)*g,w=j%2?3.4:5.2;c.save();c.rotate(s+.05*sin(t*5));poly(c,p[1],-w-1.4,-26,0,-L-5,w+1.4,-26);poly(c,p[0],-w,-26,0,-L,w,-26);poly(c,p[2],-w*.35,-28,0,-L+8,w*.3,-28);c.restore()}
   for(const [q,l] of [[p[1],7],[p[0],4.2],[p[2],1.4]]){c.beginPath();c.arc(0,0,31,-2.75,-.39);c.strokeStyle=q;c.lineWidth=l;c.stroke()}
   c.restore();
   for(let i=0;i<9;i++){const u=cl((t-.035*i)*1.25);if(!u||u>=1)continue;const x=(i%2?1:-1)*(16+i*23%50),y=-120+118*u;poly(c,i%3?p[0]:p[2],x,y-5,x+2.4,y,x,y+5,x-2.4,y)}
  }
 };
 // Every module that paints a held target used the same blue box. Keep them all
 // out of it at one place: while the frame is drawn, a tagged target is not iced.
 const list=()=>{const a=[];for(const e of [...enemies,boss,G.Q64Meteor?.state?.entity])if(e&&e.frozen>0&&of(e)&&!a.includes(e))a.push(e);return a};
 const melt=fn=>function(){
  let held=[];try{if(mode==='play')held=list()}catch{}
  if(!held.length)return fn.apply(this,arguments);
  const old=held.map(e=>e.frozen);held.forEach(e=>{e.he30.left=e.frozen;e.frozen=0});
  try{return fn.apply(this,arguments)}finally{held.forEach((e,i)=>{e.frozen=old[i]})}
 };
 G.Q30He=Object.freeze({worn,palette:id=>he[id]?.pal,color,tag,of,hold,melt,burst:()=>burst[worn()?.k]||null,words:()=>worn()?.word||'KẾT TINH'});
})();
