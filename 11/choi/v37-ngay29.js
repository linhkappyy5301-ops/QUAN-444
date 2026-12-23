/* 11.9 · Ngày 29. Người chơi tự cầm QUÁI! lêDUY lúc Quá Tải, chừng 40 giây.
   Trong mắt hắn quái hay người đều là một viền xanh như nhau: không tên, không máu, không điểm, một tiếng va duy nhất.
   Không có cách chơi "đúng". Không ai chết trên hình; cảnh n29b cho thấy những gì còn lại. */
(()=>{
'use strict';
const G=globalThis,D=document,{sin,min,max,abs,PI,exp,random}=Math;
const kep=(v,a=0,b=1)=>max(a,min(b,v)),em=v=>{v=kep(v);return v*v*(3-2*v)};
const RONG=5.2,TOI=33,NHO=3.55,NGUOI=[0,1,5,9,12,20,27];
let nay=null;const anh={};
function tranh(k){let i=anh[k];if(!i){i=anh[k]=new Image();i.src='v10-private/'+k+'.webp'}return i}
function play(xong){
 if(nay||!G.V10Residents||!G.Q15Team)return false;
 const quiet=!!(G.V10Camera?.still?.()||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')||matchMedia('(prefers-reduced-motion:reduce)').matches);
 const root=D.createElement('dialog');root.id='hem111';root.className='canh37';root.dataset.view='intro';root.dataset.phim='dien';root.dataset.noi='im';root.setAttribute('aria-label','Ngày 29, điều khiển QUÁI! lêDUY');
 root.innerHTML='<div class="art111"><canvas aria-label="Những bóng viền xanh trong chợ"></canvas></div><div class="story111 band111"><span></span><div></div><button type="button" data-do="skip">Bỏ qua ›</button></div><div class="cam37"><div><button type="button" data-k="trai" aria-label="Chạy trái">‹</button><button type="button" data-k="phai" aria-label="Chạy phải">›</button></div><button type="button" data-k="danh">ĐÁNH</button></div>';
 const q=s=>root.querySelector(s),cv=q('canvas'),c=cv.getContext('2d');
 const M=G.Q4Music?._M,nhac=D.getElementById('music'),cu=nhac?.muted;let ac=M?.ctx;
 try{ac||=new (G.AudioContext||G.webkitAudioContext)();ac.resume?.().catch(()=>{})}catch{}
 if(nhac)nhac.muted=true;if(M?.master&&M.ctx)M.master.gain.setTargetAtTime(.0001,M.ctx.currentTime,.2);
 const tieng=ac&&G.Q35Tieng?G.Q35Tieng.mo(ac):{keu(){},nen(){},nhac(){},im(){},het(){}};
 let H=540,U=132,cam=0,het=false,raf=0,truoc=0,t=0,gan=0,sau=1.2,dem=0,ket=0,im=false,rung=0,buoc=0;
 const giu={trai:0,phai:0,danh:0},d={x:0,f:-1,cy:0,chuyen:false,k:9,trung:false,nghi:0},bong=[],manh=[];
 const dat0=()=>.72*H;
 function co(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const k=min(2,G.devicePixelRatio||1,1900/w);cv.width=Math.round(w*k);cv.height=Math.round(h*k);H=max(411,min(1200,h/w*960));U=min(.3*H,300);c.setTransform(cv.width/960,0,0,cv.height/H,0,0)}
 function dong(){if(het)return;het=true;cancelAnimationFrame(raf);nay=null;tieng.het();G.removeEventListener('resize',co);G.removeEventListener('blur',buong);for(const k of ['keydown','keyup'])G.removeEventListener(k,phim,true);
  if(nhac)nhac.muted=cu;if(M){M.lastLevel=null;G.Q4Music.refresh?.(true)}root.close();root.remove();G.clearKeys?.();xong?.()}
 const buong=()=>{giu.trai=giu.phai=giu.danh=0};
 // Viền nướng sẵn: mỗi người một ảnh đứng, bốn ảnh bước.
 const lo=new Map();
 function vien(id,pha){
  const key=id+':'+pha;let s=lo.get(key);if(s)return s;
  const S=300,h=S/1.3,lam=col=>{const e=D.createElement('canvas');e.width=e.height=S;const g=e.getContext('2d');g.translate(S/2,S*.95);G.V10Residents.draw(g,0,0,h,id,pha/4+id,pha>0,1);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=col;g.fillRect(0,0,S,S);return e};
  const a=lam('#74e690'),b=lam('#06110b');s=D.createElement('canvas');s.width=s.height=S;const g=s.getContext('2d');for(const [u,v] of [[2.2,0],[-2.2,0],[0,2.2],[0,-2.2],[1.5,1.5],[-1.5,1.5],[1.5,-1.5],[-1.5,-1.5]])g.drawImage(a,u,v);g.drawImage(b,0,0);lo.set(key,s);return s;
 }
 // Kẻ lao tới, kẻ lùi, kẻ đứng sững: người chơi chỉ hiểu khi đã muộn.
 function them(){
  const ben=random()<.5?-1:1,x=kep(d.x+ben*(2.5+random()),-RONG,RONG),kieu=['lao','lao','lui','dung','xin'][dem%5];
  bong.push({id:NGUOI[dem++%NGUOI.length],x,f:-ben,kieu,a:0,pha:random()*4,toc:kieu==='lao'?1+random()*.35:kieu==='xin'?.62:.5});
 }
 function danh(){if(d.k<.46||ket)return;d.k=0;d.trung=false;d.nghi=0;tieng.keu('buoc',.35)}
 function va(b){
  b.chet=1;tieng.keu('dut',.42);rung=quiet?0:1;
  for(let i=0;i<16;i++)manh.push({x:b.x+(random()-.5)*.34,y:random()*.95,vx:d.f*(.5+random()*1.4),vy:(random()-.2)*1.1,l:.5+random()*.45,r:random()*3});
 }
 function tinh(dt){
  t+=dt;d.k+=dt;rung=max(0,rung-dt*5);
  let huong=giu.phai-giu.trai;const vang=t>TOI;
  if(vang&&!im&&!bong.length){im=true;gan=0;tieng.im?.(.12);bong.push({id:6,nho:1,x:kep(d.x<0?d.x+3.1:d.x-3.1,-NHO,NHO),f:1,kieu:'yen',a:0,pha:0,toc:0});bong[0].f=Math.sign(d.x-bong[0].x)||1}
  if(im)gan+=dt;
  const nho=im?bong[0]:null;
  if(ket){huong=0;const cu=ket;ket+=dt;if(cu<1.55&&ket>=1.55){tieng.keu('nghien',.5);rung=quiet?0:1}if(ket>2.35)return dong()}
  // Quá Tải kéo hắn đi kể cả khi người chơi buông tay.
  if(nho&&!ket&&(gan>7||!huong&&gan>4))huong=Math.sign(nho.x-d.x)*.55;
  if(d.k<.3)huong*=.25;
  d.chuyen=abs(huong)>.1&&!ket;if(d.chuyen){d.x=kep(d.x+huong*2.15*dt,-RONG,RONG);d.f=Math.sign(huong);d.cy+=abs(huong)*dt*2.4;buoc+=dt*abs(huong);if(buoc>.32){buoc=0;tieng.keu('buoc',.18)}}
  if(giu.danh&&!nho)danh();
  if(nho&&!ket){
   nho.a=em(gan/1.2);if(gan>.8&&(gan*1.05%1)<dt*1.05)tieng.keu('tim',.55);
   if(abs(nho.x-d.x)<.86){d.f=Math.sign(nho.x-d.x)||1;ket=.001;d.k=0}
   else if(giu.danh&&d.k>.46)danh();
   return;
  }
  if(ket)return;
  if(!vang&&(sau-=dt)<=0&&bong.length<(t<9?2:t<20?4:5)){them();sau=max(.55,1.9-t*.05)*(.7+random()*.6)}
  let trongTam=false;
  for(const b of bong){
   b.a=min(1,b.a+dt*2.4);const dx=d.x-b.x,xa=abs(dx),h=Math.sign(dx)||1;let v=0;
   if(vang&&b.kieu!=='lao'&&xa>1.1)v=-h*1.7; // ai còn chạy được thì chạy
   else if(b.kieu==='lao'){b.cho=max(0,(b.cho||0)-dt);if(xa>.5&&!b.cho)v=h*b.toc;else if(!b.cho){b.cho=1.1;b.x-=h*.24;rung=quiet?0:.7;tieng.keu('buoc',.4)}}
   else if(b.kieu==='xin')v=xa>.72?h*b.toc:0;
   else if(b.kieu==='lui')v=xa<1.7?-h*b.toc:xa>2.3?h*.5:0;
   else v=xa>1.5?h*.55:0;
   b.x=kep(b.x+v*dt,-RONG-1.4,RONG+1.4);b.di=abs(v)>.05;b.pha+=abs(v)*dt*5;b.f=b.kieu==='lui'&&v?h:v?Math.sign(v):h;
   if(xa<.95)trongTam=true;
   if(d.k>.13&&d.k<.27&&!b.chet&&!d.trung&&abs(b.x-d.x)<.98&&Math.sign(b.x-d.x)===d.f){d.trung=true;va(b)}
  }
  d.nghi=trongTam?d.nghi+dt:max(0,d.nghi-dt*.5);
  if(d.nghi>3.2){const g=bong.reduce((m,b)=>!m||abs(b.x-d.x)<abs(m.x-d.x)?b:m,null);if(g)d.f=Math.sign(g.x-d.x)||d.f;danh()}
  for(let i=bong.length;i--;)if(bong[i].chet||vang&&abs(bong[i].x-d.x)>3.6)bong.splice(i,1);
  if(t>TOI+7)bong.length=0;
 }
 function ve(dt){
  const y=dat0();cam+=(d.x+d.f*.35-cam)*(1-exp(-dt*3));const nua=480/U,cx=kep(cam,-RONG-1+nua,RONG+1-nua)||0,X=x=>480+(x-(nua>RONG+1?0:cx))*U;
  c.save();if(rung>0)c.translate(sin(t*90)*3.2*rung,sin(t*71)*2*rung);
  c.fillStyle='#030805';c.fillRect(-20,-20,1000,H+40);
  // chợ còn đó, nhưng hắn chỉ thấy lờ mờ
  const im1=tranh('market'),im2=tranh('pho'),k=max(960/1600,H/900),w=1600*k,h=900*k;
  c.globalAlpha=.2;for(const [im,i] of [[im2,-1],[im1,0],[im2,1]])if(im.naturalWidth){const px=X(0)-w*.5+i*(w-2);if(px>980||px+w<-20)continue;c.save();if(i<0){c.translate(px+w,0);c.scale(-1,1)}else c.translate(px,0);c.drawImage(im,0,y-(im===im2?.73:.665)*h,w,h);c.restore()}
  c.globalAlpha=1;c.fillStyle='rgba(8,46,24,.42)';c.fillRect(-20,-20,1000,H+40);
  const g0=c.createLinearGradient(0,y-U*.2,0,H);g0.addColorStop(0,'rgba(3,8,5,0)');g0.addColorStop(1,'rgba(3,8,5,.85)');c.fillStyle=g0;c.fillRect(-20,y-U*.2,1000,H);
  c.lineJoin='round';c.lineCap='round';
  const nho=im?bong[0]:null;
  for(const b of bong){
   const hh=U*(b.nho?.6:.95),W=hh*1.3;c.save();c.translate(X(b.x),y+4);c.scale(b.f,1);c.globalAlpha=b.a;const lac=quiet?0:sin(t*17+b.pha*3)*1.4;
   c.drawImage(vien(b.id,b.di?1+Math.floor(b.pha)%4:0),-W/2+lac,-W*.95,W,W);c.restore();
  }
  c.fillStyle='#74e690';for(let i=manh.length;i--;){const m=manh[i];m.l-=dt;if(m.l<=0){manh.splice(i,1);continue}m.x+=m.vx*dt;m.y=max(0,m.y+m.vy*dt);m.vy-=2.6*dt;c.globalAlpha=min(1,m.l*2);c.save();c.translate(X(m.x),y-m.y*U);c.rotate(m.r+(quiet?0:t*2));c.fillRect(-7,-1.2,14,2.4);c.restore()}c.globalAlpha=1;
  // Mồi câu trên trán sáng lên: lần duy nhất có màu người.
  if(nho&&ket>.2){
   const a=em((ket-.2)/.45),nx=X(nho.x),R=U*1.15*a;c.save();c.beginPath();c.arc(nx,y-U*.42,max(1,R),0,PI*2);c.clip();
   c.fillStyle='#1b130e';c.fillRect(nx-R,y-U*2,R*2,U*3);if(im1.naturalWidth){c.globalAlpha=.85;c.drawImage(im1,nx-w*.55,y-.665*h,w,h);c.globalAlpha=1}
   const kk=U/132,l=(col,x,yy,ww,hh)=>{c.fillStyle=col;c.fillRect(nx+x*kk*nho.f,y+yy*kk,ww*kk*nho.f,hh*kk)};
   l('#120e0e',-52,-112,40,116);for(let j=0;j<5;j++)l(j%2?'#74867a':'#4c5a52',-49+j*7,-109,6,110);
   G.V10Residents.draw(c,nx,y+4,U*.6,6,quiet?1:t,false,nho.f,'buon');
   const g=c.createRadialGradient(nx-nho.f*U*.4,y-U*.8,4,nx,y-U*.42,max(2,R));g.addColorStop(0,'rgba(140,255,170,.3)');g.addColorStop(.6,'rgba(30,90,50,.1)');g.addColorStop(.98,'rgba(4,15,9,1)');c.fillStyle=g;c.fillRect(nx-R,y-U*2,R*2,U*3);c.restore();
  }
  const dx=X(d.x),dh=U*1.1,vung=d.k<.46||ket>0;
  c.fillStyle='#000a';c.beginPath();c.ellipse(dx,y+4,dh*.27,dh*.045,0,0,7);c.fill();
  c.save();c.translate(dx,y+4);G.Q15Team.draw(c,{i:0,evo:true,height:dh,poseOnly:true,time:quiet?1:t,face:d.f,move:vung?'attack':d.chuyen?'run':'idle',cycle:d.cy,progress:ket?min(.24,ket*.2):kep(d.k/.46),step:1,run:1,skin:'original'});c.restore();
  if(ket>1.55){const p=ket-1.55,ax=dx-d.f*U*(3.2-3.2*min(1,p/.09))+d.f*U*.2,ay=y-U*.74;const kk=U/132*d.f;for(const [col,lw] of [['#0f1a24',9],['#8fc4ec',5],['#e6f7ff',2]]){c.strokeStyle=col;c.lineWidth=lw*U/200;c.beginPath();c.moveTo(ax-d.f*U*1.1,ay-14);c.lineTo(ax,ay);c.stroke()}c.fillStyle='#cfeeff';c.strokeStyle='#0f1a24';c.lineWidth=2;c.beginPath();c.moveTo(ax+22*kk,ay+3);c.lineTo(ax-4*kk,ay-9);c.lineTo(ax+2*kk,ay);c.lineTo(ax-4*kk,ay+9);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(214,240,255,'+(quiet?.55:.9)*em(p/.7)+')';c.fillRect(-20,-20,1000,H+40)}
  c.restore();
  const v=c.createRadialGradient(480,H*.55,H*.2,480,H*.55,max(500,H*.66));v.addColorStop(0,'rgba(0,4,2,0)');v.addColorStop(1,'rgba(0,4,2,.82)');c.fillStyle=v;c.fillRect(-2,-2,964,H+4);
  if(t<.8){c.fillStyle='rgba(3,8,5,'+(1-t/.8)+')';c.fillRect(-2,-2,964,H+4)}
 }
 function khung(ms){
  if(het)return;const dt=truoc?min(.05,(ms-truoc)/1000):0;truoc=ms;
  try{tinh(dt);if(!het)ve(dt)}catch(e){console.warn('Ngày 29',e);return dong()}
  if(!het)raf=requestAnimationFrame(khung);
 }
 const PHIM={arrowleft:'trai',a:'trai',arrowright:'phai',d:'phai',j:'danh',' ':'danh',enter:'danh'};
 function phim(e){
  if(e.metaKey||e.ctrlKey||e.altKey)return;e.stopImmediatePropagation();if(e.key==='Tab')return;e.preventDefault();
  const k=e.key.toLowerCase(),len=e.type==='keydown';if(len&&(k==='escape'||D.activeElement?.dataset.do==='skip'&&(k==='enter'||k===' ')))return dong();
  const m=PHIM[k];if(m)giu[m]=+len;
 }
 for(const n of root.querySelectorAll('[data-k]')){const k=n.dataset.k;n.addEventListener('pointerdown',e=>{e.preventDefault();giu[k]=1;try{n.setPointerCapture(e.pointerId)}catch{}if(k==='danh'&&!im)danh()});for(const ev of ['pointerup','pointercancel','lostpointercapture'])n.addEventListener(ev,()=>giu[k]=0)}
 root.addEventListener('cancel',e=>{e.preventDefault();dong()});root.addEventListener('contextmenu',e=>e.preventDefault());q('[data-do=skip]').addEventListener('click',dong);
 for(const k of ['keydown','keyup'])G.addEventListener(k,phim,true);G.addEventListener('resize',co);G.addEventListener('blur',buong);
 nay={dong,get xem(){return {t,x:d.x,bong:bong.length,im,ket}}};(D.fullscreenElement||D.body).append(root);root.showModal();root.focus();co();tieng.nhac('mat-xanh',.5);
 raf=requestAnimationFrame(khung);return true;
}
G.Q37Ngay=Object.freeze({play,get active(){return !!nay},get xem(){return nay?.xem},close:()=>nay?.dong()});
})();
