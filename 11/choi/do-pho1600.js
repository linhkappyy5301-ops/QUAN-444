/* 16.0 · Đồ đạc trong hẻm biết văng. Ý từ một bộ vật lý thật (Jolt), viết gọn cho tranh mực:
   ghế nhựa, thùng xốp, lon, dép, nón bảo hiểm nằm sẵn trong khu; chạy ngang thì hất, chém thì bay, bình ga nổ thì tung.
   Có trọng lượng, nảy, lăn, dội tường, nằm yên lại. Chỉ để nhìn cho đã: không cản đường, không tính sát thương. */
(()=>{'use strict';
const G=globalThis,Q=G.QHem1480;if(!Q?.ink||typeof update!=='function'||G.QDoPho1600)return;
const {ink,cut,el}=Q,{min,max,abs,sin,cos,PI,floor,round,hypot,random}=Math,INK='#150d08',K=3;
// nặng, nảy, cao (để chỉnh bóng), nằm = các góc nằm yên
const LOAI={ghe:[1,.34,13,[0,PI/2,-PI/2,PI]],thung:[1.5,.2,11,[0,PI]],lon:[.35,.46,5,[PI/2,-PI/2]],dep:[.4,.24,3,[0,PI]],non:[.9,.42,8,[0,.35,-.35]]};
const BO=['ghe','lon','thung','ghe','dep','lon','non','ghe','lon'];
let do_=[],khu=null,truoc=null,cd=0,bom=0;const stats={hat:0,ms:0};
const kho=new Map();
const ve=k=>{let c=kho.get(k);if(c)return c;c=document.createElement('canvas');c.width=c.height=60*K;c.v10Inked=true;const g=c.getContext('2d');g.scale(K,K);g.translate(30,30);
 if(k.startsWith('ghe')){const m=k==='ghe0'?'#c3402c':'#2f78a0';ink(g,'M-11 12L-8-7L-4-7L-6 12Z',m,2.4,{sw:3});ink(g,'M11 12L8-7L4-7L6 12Z',m,2.4,{sw:3});cut(g,'M-8 4L8 4',INK,4);cut(g,'M-8 4L8 4',m,1.8);ink(g,'M-12-12Q0-15 12-12L11-6Q0-8-11-6Z',m,2.8,{sw:4});ink(g,el(0,-10.500,2.6,1),INK,1,{sw:0})}
 else if(k==='thung'){ink(g,'M-14-8L14-9L13 10L-13 11Z','#a9ab98',2.8,{sw:6});ink(g,'M-16-13L16-14L16-8L-16-7Z','#c3c3ad',2.8,{sw:3});cut(g,'M-13 2L13 1',INK,4);cut(g,'M-13 2L13 1','#4f8a80',2)}
 else if(k==='lon'){ink(g,'M-4.500-8L4.500-8L5-6L5 7L-5 7L-5-6Z','#3f8a4a',2.2,{sw:3});ink(g,'M-5-2L5-2L5 3L-5 3Z','#e9d9a6',1.2,{sw:0});ink(g,el(0,-8,4.500,1.5),'#cfd4cc',1.6,{sw:1})}
 else if(k==='dep'){ink(g,'M-12 2C-12-3 8-5 12-1C14 3 8 5 1 4C-5 5-12 6-12 2Z','#b5a783',2.2,{sw:2});cut(g,'M8 0Q3-7-2-1M8 0Q4 4-1 3',INK,3.4);cut(g,'M8 0Q3-7-2-1M8 0Q4 4-1 3','#2f6fa0',1.8)}
 else{ink(g,'M-12 6C-14-9 14-10 12 6Z','#d9a13a',2.8,{sw:5});ink(g,'M6 3L16 4L15 8L5 7Z','#3a2c24',2.2,{sw:2});cut(g,'M-3-7L-4 6M3-7L3 5','#150d08',1.4)}
 kho.set(k,c);return c};
const chay=()=>mode==='play'&&player&&Q4?.R&&ldAccepted&&ldContract&&!ldContract.practice&&!ldContract.arena999&&!ldContract.gate22&&!Q4.spec?.practice&&
 !G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q18Practice?.active&&!G.Q14Train?.active;
function bay(){ // xếp đồ quanh mép, không chắn lối vào ra
 do_=[];khu=Q4.R;const o=Q4.cells||[];if(!o.length)return;const n=G.Q4J?.state?.low?5:9;
 for(let i=0;i<n;i++)for(let j=0;j<24;j++){const q=o[floor(random()*o.length)],x=q[0]+random()*12-6,y=q[1]+random()*12-6;if(!clearAt(x,y,10)||dist({x,y},START)<70||dist({x,y},EXIT)<80||Q.things.some(t=>dist(t,{x,y})<40)||do_.some(d=>dist(d,{x,y})<26))continue;
  const k=BO[i%BO.length],[m,,,goc]=LOAI[k];do_.push({k,art:k==='ghe'?'ghe'+(i%2):k,x,y,z:0,vx:0,vy:0,vz:0,r:goc[floor(random()*goc.length)],w:0,m,ngu:true});break}
}
function hat(d,ax,ay,az,l){if(d.ngu)stats.hat++;d.ngu=false;d.vx+=ax/d.m;d.vy+=ay/d.m;d.vz=max(d.vz,az/Math.sqrt(d.m));d.w+=(ax>=0?1:-1)*(5+random()*7)*l;const v=hypot(d.vx,d.vy);if(v>430){d.vx*=430/v;d.vy*=430/v}d.vz=min(d.vz,330)}
function no(x,y,r,s){for(const d of do_){const dx=d.x-x,dy=d.y-y,l=hypot(dx,dy)||1;if(l<r){const k=(1-l/r)*.7+.3;hat(d,dx/l*s*k,dy/l*s*k,s*.9*k,1.6)}}}
function tick(dt){
 if(!chay()){if(do_.length){do_=[];khu=null}truoc=null;return}
 if(khu!==Q4.R)bay();if(!do_.length)return;dt=min(dt,.05);const t0=performance.now();
 const p=player,px=truoc?(p.x-truoc[0])/dt:0,py=truoc?(p.y-truoc[1])/dt:0;truoc=[p.x,p.y];
 // Ra đòn: thời gian chờ vừa nhảy lên nghĩa là tay vừa vung.
 const danh=typeof atkCD==='number'&&atkCD>cd+.05;cd=typeof atkCD==='number'?atkCD:0;
 if(danh&&active!==1&&active!==2){const f=p.face||1,ux=IX*f,uy=IY*f;for(const d of do_){const dx=d.x-p.x,dy=d.y-p.y;if(hypot(dx,dy)<74&&dx*ux+dy*uy>-16)hat(d,ux*190+dx*1.6,uy*190+dy*1.6,170,1)}}
 const b=Q.booms||0;if(b!==bom){if(b>bom){const g=Q.things.filter(o=>o.kind==='ga'&&o.state==='het').sort((a,c)=>dist(a,p)-dist(c,p))[0]||p;no(g.x,g.y,190,330)}bom=b}
 const v=hypot(px,py);
 for(const d of do_){
  if(d.z<16&&(p.z||0)<20&&v>60&&v<1500){const dx=d.x-p.x,dy=d.y-p.y;if(dx*dx+dy*dy<324&&dx*px+dy*py>-v*6)hat(d,px*.62+dx*4,py*.62+dy*4,min(150,40+v*.35),.7)}
  if(d.ngu)continue;
  d.vz-=760*dt;d.z+=d.vz*dt;const r=d.k==='lon'||d.k==='dep'?5:8,nx=d.x+d.vx*dt,ny=d.y+d.vy*dt;
  const R=khu,trong=(a,b)=>a>R.x0+r&&a<R.x1-r&&b>R.y0+r&&b<R.y1-r&&clearAt(a,b,r);if(trong(nx,d.y))d.x=nx;else{d.vx*=-.45;d.w*=-.6}if(trong(d.x,ny))d.y=ny;else{d.vy*=-.45;d.w*=-.6}
  d.r+=d.w*dt;const [,nay,,goc]=LOAI[d.k];
  if(d.z<=0){d.z=0;if(d.vz<-46){d.vz*=-nay;d.w=d.w*.6+(random()-.5)*3}else d.vz=0;const f=Math.exp(-dt*(d.k==='lon'?2.1:5.2));d.vx*=f;d.vy*=f;
   if(d.vz===0){if(d.k==='lon')d.w=(d.vx*IX+d.vy*IY)*.16;else{let g=goc[0],e=9;for(const a of goc){const q=abs(sin((d.r-a)/2));if(q<e){e=q;g=a}}let q=(g-d.r)%(2*PI);if(q>PI)q-=2*PI;if(q<-PI)q+=2*PI;d.w=0;d.r+=q*min(1,dt*16);if(hypot(d.vx,d.vy)<7&&abs(q)<.02)d.ngu=true}
    if(d.k==='lon'&&hypot(d.vx,d.vy)<7)d.ngu=true;if(d.ngu)d.vx=d.vy=d.w=0}}
 }
 stats.ms+=(performance.now()-t0-stats.ms)*.05}
const goc=update;update=function(dt){const r=goc.apply(this,arguments);try{tick(dt)}catch(e){do_=[];khu=Q4?.R;if(!stats.loi){stats.loi=String(e);console.warn('Đồ phố tắt',e)}}return r};
function draw(add){if(!do_.length||khu!==Q4?.R)return;for(const d of do_){const [x,y]=pr(d.x,d.y,d.z);if(x<-40||y<-60||x>VW+40||y>VH+60)continue;add(d.x,d.y,()=>{const h=LOAI[d.k][2];shadow3(d.x,d.y,max(3,h*.8-d.z*.03));ctx.save();ctx.translate(x,y-h*.72);ctx.rotate(d.r);ctx.drawImage(ve(d.art),-30,-30,60,60);ctx.restore()})}}
G.QDoPho1600=Object.freeze({draw,stats,no,get do(){return do_}});
})();
