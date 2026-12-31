/* 11.5 · Rách Dị Bản: QUÁI! lêDUY hôm nay gặp QUÁI! lêDUY bản cũ.
   Máy, bảng điều khiển, cấp, đồ và chiêu là của người chơi ở bản hiện tại. Phố và đối thủ giữ nguyên dáng bản cũ.
   Thoại diễn ngay trên phố, xong là đánh tại chỗ. Trang này dựng từ index.html bằng tools/gom.py. */
(()=>{
'use strict';
const G=globalThis,D=document,host=G.frameElement,stage=host?.q11stage;
if(!['duy','moc','copy'].includes(stage))return;
const post=m=>host.q11post?.({stage,...m});
const OLD='../di-ban-cu/choi/assets/',NPC=OLD+'saigon444/npc/',HONG='v27/hong/stand.webp';
const SCENES={
 copy:{
  cast:{l:[-1.75],d:[-.85],a:[.1],o:[1.95]},
  lines:[
   ['a','Duy. Coi cái chân nó kìa. Cùng một thế đứng với em.'],
   ['l','Cái mắt ghi lại hết những kèo mình đánh.'],
   ['x','Ta hoàn thành bản mẫu dự đoán. Tiến hành đối chứng.'],
   ['o','Tổn thất có thể chấp nhận. Tiến lên.'],
   ['d','Mày nói giống tao mà không giống tao chút nào hết.'],
   ['l','Anh Duy, nghe em. Đừng lao theo nhịp nó.'],
   ['d','Ừ. Ba đứa tính chung.']
  ],from:{},until:{},
  after:{cast:{l:[-1.5],d:[-.55],a:[1.15]},lines:[
   ['a','Nó đoán trúng hết lúc em lao vô một mình. Lúc cả ba đổi nhịp thì hụt.'],
   ['d','Nó mạnh hơn thiệt. Mà nó không biết dừng.'],
   ['l','Mắt Xanh còn ở cổng. Mình gặp nó, nhưng không ai tự quyết nữa.']]}
 },
 duy:{
  cast:{l:[-1.75],d:[-.85],a:[.1],c1:[1.05,0,NPC+'chu-bay.webp',74,-1],c2:[-2.75,.32,NPC+'ba-ve-chai.webp',68,-1],c3:[2.05,.34,OLD+'ghost/npc3.webp',62,1],o:[1.95]},
  lines:[
   ['l','Anh Duy, nhìn kìa. Tòa nhà thấp mà người đứng kế nó cao bằng cả cửa. Sao mỗi thứ lại một kiểu vậy?'],
   ['a','Tụi nó như bị nhồi vô chung một chỗ, không ai chỉnh lại hết. Để anh hỏi thử người này.'],
   ['c','Quận 444 luôn tốt lên.','c1'],
   ['a','Bến tàu ở đâu, chú?'],
   ['c','Quận 444 luôn tốt lên.','c3'],
   ['l','Có ai ở đây biết mình đang sống không?'],
   ['c','Quận 444 luôn tốt lên.','c2'],
   ['o','Mày tới ngày hai mươi chín chưa?'],
   ['d','Chưa.'],
   ['o','Vậy là còn kịp. Đừng có đếm.'],
   ['d','Đếm gì?'],
   ['o','Học cách nghe đồng đội nói đi. Tao hồi đó đâu có nghe. Còn đứa nhỏ núp sau đống áo mưa, đem nó đi giùm tao. Nó sợ tao.'],
   ['x','Bản thể lỗi. Nhân tính không còn cần thiết. Đồng bộ lại.'],
   ['l','Anh Duy! Mắt nó tắt rồi. Cẩn thận, nó đang thay hình liên tục!']],
  // Ai có mặt từ câu nào tới câu nào.
  from:{o:7},until:{c1:6,c3:6,c2:6},glitch:12,
  after:{cast:{l:[-1.5],d:[-.55],h:[.3,0,HONG,36,1],a:[1.15]},lines:[
   ['h','Đừng bỏ bé lại nha…'],
   ['a','Đi với tụi anh. Mấy bữa nữa giúp tụi anh vài kèo, rồi vô đội nghen.'],
   ['d','Cái áo Anh Hùng đó… Tao sẽ mang lời của mày về.']]}},
 moc:{
  cast:{l:[-1.75],a:[-2.55,.3],d:[-.8],m:[1.6]},
  lines:[
   ['d','Cái vết rách lại mở rồi. Bảy Móc chưa thoát được đâu!'],
   ['l','Khoan! Đừng có lao theo một mình. Ba đứa đi chung!']],
  from:{},until:{},
  after:{cast:{l:[-1.3],d:[-.3],a:[.7]},lines:[
   ['a','Cả hai lọt lại Hẻm Trên Cao. Duy, coi chừng cái lan can!']]}}
};
const scene=SCENES[stage],STEP=VH>VW?45:62,imgs={};
for(const part of [scene.cast,scene.after.cast])for(const [,,src] of Object.values(part))if(src&&!imgs[src]){const im=imgs[src]=new Image();im.v10Inked=true;im.src=src}

// ---------- QUÁI! lêDUY bản cũ: 18 hình mỗi áo (đứng 4, chạy 8, đánh 6), cắt từ chính bản cũ ----------
const SUITS=['anh-hung','original','hac-hoa','hip-hop','qua-tai','ben-cang','thien-menh-anh-hung','khong-ngay-tro-ve','bao-luc-va-nghe-thuat','xuan-ve'];
const cels={};
function load(k){if(!cels[k]){const im=cels[k]=new Image();im.v10Inked=true;im.src='../di-ban-cu/duy-cu/'+k+'.webp'}return cels[k]}
const good=im=>im.complete&&im.naturalWidth;
function copyDuy(x,y,t,face,alpha,run,atk,evo){
 ctx.save();ctx.translate(x,y);ctx.globalAlpha*=alpha;
 // Cùng tạo hình đã duyệt; chỉ làm lạnh bảng màu bản sao, không thay nhận diện.
 ctx.filter='saturate(.65) hue-rotate(24deg)';
 const attacking=atk<.41;
 const opt={i:0,evo:!!evo,height:evo?88:76,face,move:attacking?'attack':run?'run':'idle',time:t,cycle:t*1.75,progress:attacking?Math.max(0,Math.min(1,1-atk/.41)):0,step:1,run:1,skin:'original'};
 if(!G.Q73Rig?.draw(ctx,opt))G.Q15Team?.draw(ctx,opt);
 ctx.restore();
}
function oldDuy(x,y,k,t,face,alpha,run,atk,evo){
 let im=load(evo?'quai':k);if(!good(im))im=load('anh-hung');if(!good(im))return;
 const n=atk<.41?12+Math.min(5,Math.floor(atk/.068)):run?4+Math.floor(t*18)%8:Math.floor(t*1.8)%4;
 ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y);ctx.scale(face<0?-1:1,1);
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
 ctx.drawImage(im,n*255,0,255,195,-85,-113,170,130);ctx.restore();
}
let swap=0,suit='anh-hung';
const next=()=>{const all=SUITS.filter(k=>k!==suit);suit=all[Math.floor(Math.random()*all.length)]};

// ---------- Sức mạnh: tính theo cấp thật của người chơi ----------
// Bản cũ đứng ngang người chơi tới cấp 2. Từ đó người chơi mạnh lên nhanh hơn nó, nên nâng cấp là thấy dễ thở.
function gap(k){
 const L=Math.max(0,Math.min(5,LD.upgrades?.[0]||0)),R=L<=2?L:2+(L-2)*.3,f=k==='hp'?G.Q999?.atkAt:G.Q999?.hpAt;
 if(!f)return 1;const a=Math.floor(R),b=Math.min(5,a+1),at=f(0,a)*(f(0,b)/f(0,a))**(R-a);
 return at/f(0,L);
}
// Mới vào truyện (cấp 0-1) thì nương tay, để chưa nâng gì vẫn có cửa thắng.
const EASE={hp:[.42,.72,1],atk:[.42,.72,1]},soft=k=>EASE[k][Math.min(2,Math.max(0,LD.upgrades?.[0]||0))];
const MUL=stage==='duy'||stage==='copy'?{hp:.7,atk:1.2}:{hp:.62,atk:1.2};

let T=null,phase=host.q11retry?'fight':'wait',ready=false,over31=false;
// Dialogue and the arena must never own input together. In particular a
// delayed touch/menu event from the launch frame must not open Pause.
const pauseBeforeTalk=pause;
pause=function(){if(T||phase==='wait'||phase==='talk'||phase==='after')return;return pauseBeforeTalk.apply(this,arguments)};
const app=D.getElementById('app'),overlay=D.getElementById('overlay');
function lockDialogue(){
 mode='diban-talk';clearKeys();
 overlay?.classList.add('hidden');D.getElementById('titleScreen')?.classList.add('hidden');
 ui(false);if(app)app.inert=true;
 D.body.classList.add('lw-cinematic','diban-talking');
}
function releaseDialogue(was){
 D.body.classList.remove('lw-cinematic','diban-talking');
 if(app)app.inert=was.inert;
 clearKeys();mode=was.mode;
 overlay?.classList.add('hidden');ui(mode==='play');
 last=0;
}
const tell=()=>{if(!ready){ready=true;post({ready:true})}};
const screenX=(p,s,d)=>({x:p.x+s*IX-d*IY,y:p.y+s*IY+d*IX});
const blocks=(b,p)=>b.y+b.d>p.y-12&&b.y<p.y+135&&b.x<p.x+190&&b.x+b.w>p.x-190;
// Check the projected actor silhouette against the whole projected facade,
// not just world-axis proximity. A tall tower can obscure a person several
// meters away, especially when the portrait camera zooms in.
function obscures(b,p){
 if(!b.h||depth(b.x+b.w*.5,b.y+b.d)<=depth(p.x,p.y)+3)return false;
 const h=G.Q4KHOI?.visualHeight(b)||b.h;
 const corners=[];
 for(const x of [b.x,b.x+b.w])for(const y of [b.y,b.y+b.d])for(const z of [0,h])corners.push(pr(x,y,z));
 const xs=corners.map(c=>c[0]),ys=corners.map(c=>c[1]),[x,y]=pr(p.x,p.y);
 return Math.min(...xs)-18<x+18&&Math.max(...xs)+18>x-18&&Math.min(...ys)-12<y-9&&Math.max(...ys)+12>y-78;
}
function clearRow(cast){
 const R=Q4.R,need=Object.values(cast);let best=null;
 const mx=(R.x0+R.x1)/2,my=R.y0+(R.y1-R.y0)*.2; // gần dãy nhà phía trên để thấy phố sau lưng
 for(let gx=.24;gx<=.77;gx+=.053)for(let gy=.16;gy<=.8;gy+=.054){
  const p={x:R.x0+(R.x1-R.x0)*gx,y:R.y0+(R.y1-R.y0)*gy};
  let bad=0;
  for(const c of need){const q=screenX(p,c[0]*STEP,(c[1]||0)*STEP);if(!clearAt(q.x,q.y,20))bad+=3;for(const b of buildings)if(obscures(b,q))bad+=8}
  for(const b of buildings)if(blocks(b,p))bad+=b.w<150?1.2:6; // đừng đứng sau lưng căn nhà che mất người
  const v=bad*1000+Math.hypot(p.x-mx,p.y-my);
  if(!best||v<best.v)best={...p,v};
 }
 return best;
}
function begin(part,done){
 const C=clearRow(part.cast),cast=[],lots=buildings;
 // Thùng, bồn nước đứng chắn trước mặt thì cất tạm, vào trận trả lại.
 const marks=Object.values(part.cast).map(c=>screenX(C,c[0]*STEP,(c[1]||0)*STEP));
 buildings=buildings.filter(b=>!(b.w<150&&blocks(b,C))&&!marks.some(p=>obscures(b,p)));
 for(const [id,c] of Object.entries(part.cast)){
  const to=screenX(C,c[0]*STEP,(c[1]||0)*STEP);
  cast.push({id,...to,tx:to.x,ty:to.y,s:c[0],src:c[2],h:c[3]||0,art:c[4]||1,face:c[0]<.2?1:-1,vx:0,vy:0,hop:9,alpha:0,body:{}});
 }
 T={part,C,cast,i:0,who:'',t:0,last:null,boss,view:null,mode,inert:!!app?.inert};suit='anh-hung';
 boss=null;over=0;enemies=[];summons=[];projectiles=[];slash=[];
 try{G.Q4B.fx.splice(0)}catch{}
 post({talk:true});
 for(const a of cast){a.in=on(a,0);if(a.in)enter(a)}
 lockDialogue();
 G.Q31Bong.play({lines:part.lines,at:line=>T&&head(line),
  onLine(i,who){if(!T)return;T.i=i;T.who=part.lines[i][2]||who;const sp=T.cast.find(a=>a.id===T.who);if(sp)sp.hop=0;
   for(const a of T.cast){const was=a.in;a.in=on(a,i);if(a.in&&!was)enter(a)}},
  done(){const was=T;T=null;buildings=lots;releaseDialogue(was);post({talk:false});boss=was.boss;done(was)}});
}
const on=(a,i)=>{const p=T.part;return i>=(p.from?.[a.id]??0)&&i<=(p.until?.[a.id]??99)};
function enter(a){const side=a.s<.2?-1:1,q=screenX({x:a.tx,y:a.ty},side*STEP*1.5,0);a.x=q.x;a.y=q.y;a.alpha=0}
function head(line){
 const v=T.view,a=T.cast.find(o=>o.id===(line[2]||line[0]));if(!v||!a)return null;
 const r=D.getElementById('game').getBoundingClientRect();
 return {x:r.left+a.sx/VW*r.width,y:r.top+a.sy/VH*r.height};
}
function actor(a,t){
 const hop=a.hop<.34?Math.sin(a.hop/.34*Math.PI)*7:0,q=pr(a.x,a.y,hop),moving=Math.abs(a.vx)>8;
 ctx.save();ctx.globalAlpha*=Math.max(0,Math.min(1,a.alpha));
 try{
  shadow3(a.x,a.y,16);
  if(a.src){
   const im=imgs[a.src];if(good(im)){
    const w=a.h*im.naturalWidth/im.naturalHeight,sy=1+Math.sin(t*2.6+a.s)*.011;
    ctx.translate(q[0],q[1]);ctx.scale(a.face*a.art,sy);ctx.drawImage(im,-w/2,-a.h,w,a.h)}
   a.top=a.h;
  }else if(a.id==='m'){
   ctx.translate(q[0],q[1]);G.Q16Moc?.draw(ctx,{height:128,face:a.face,move:moving?'run':'idle',time:t});a.top=128;
  }else if(a.id==='o'){if(stage==='copy')copyDuy(q[0],q[1],t,a.face,1,moving,9,true);else oldDuy(q[0],q[1],suit,t,a.face,1,moving,9,false);a.top=stage==='copy'?88:76}
  else{
   // Linh và Dũng mặc đúng bộ người chơi đang chọn.
   const i=a.id==='a'?1:2,b=a.body;
   Object.assign(b,{x:a.x,y:a.y,z:hop,vx:a.vx,vy:0,face:a.face,dx:a.face,dy:0,ground:true,attack:0,inv:0,t:9,max:0,dash:0});
   b.trail||=[];b.frame||=0;
   const pose=charPose(i,moving,true,false,false),h=q444SpriteH(pose);a.top=h;
   actor57(i,b,t,q,pose,h,moving,Math.min(1,a.alpha),false,false);
  }
 }finally{ctx.restore()}
}
const queue0=G.h77queue;
G.h77queue=function(add){queue0?.apply(this,arguments);if(T){const t=T.time;for(const a of T.cast)if(a.alpha>0&&a.id!=='d')add(a.x,a.y,()=>actor(a,t))}};
function step(dt){
 T.t+=dt;
 if(T.part.glitch!=null&&T.i>=T.part.glitch){swap-=dt;if(swap<=0){next();swap=T.i===T.part.glitch?.13:.42}}
 const sp=T.cast.find(a=>a.id===T.who);
 for(const a of T.cast){
  a.hop+=dt;
  const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy),go=Math.min(d,118*dt);
  if(d>1&&a.in){a.vx=dx/d*118;a.x+=dx/d*go;a.y+=dy/d*go;a.face=dx<0?-1:1}
  else{a.vx=0;const eye=sp&&sp!==a?sp.s:T.prev??0;if(Math.abs(eye-a.s)>.1)a.face=eye<a.s?-1:1}
  a.alpha=Math.max(0,Math.min(1,a.alpha+(a.in?dt*4:-dt*2.5)));
 }
 if(sp&&sp!==T.sp){T.prev=T.sp?.s??0;T.sp=sp}
 const d=T.cast.find(a=>a.id==='d');
 if(d&&player)Object.assign(player,{x:d.x,y:d.y,z:0,vx:d.vx,vy:0,face:d.face,dx:d.face,dy:0,ground:true,attack:0,inv:0,dash:0});
}
function paint(ms){
 const t=T.time=ms/1000,dt=T.last==null?0:Math.min(.05,(ms-T.last)/1000);T.last=ms;step(dt);
 const cx=ixCam,cy=iyCam,live=T.cast.filter(a=>a.in),s=live.map(a=>a.s),mid=(Math.min(...s)+Math.max(...s))/2,span=(Math.max(...s)-Math.min(...s))*STEP*IZOOM+(VH>VW?72:105);
 const want=Math.max(1.02,Math.min(2.7,VH*.265/75,VW*.97/span)),focus=screenX(T.C,mid*STEP,0);
 const k=T.view?1-Math.exp(-dt*3.2):1;
 T.view||={x:focus.x,y:focus.y,z:want};
 T.view.x+=(focus.x-T.view.x)*k;T.view.y+=(focus.y-T.view.y)*k;T.view.z+=(want-T.view.z)*k;
 const z=T.view.z;
 ctx.save();
 try{
  ixCam=T.view.x;iyCam=T.view.y;
  const y0=pr(ixCam,iyCam)[1],oy=Math.max(VH*(1-z),Math.min(0,VH*.79-y0*z)),ox=VW*(1-z)/2;
  ctx.translate(ox,oy);ctx.scale(z,z);draw(t);
  for(const a of T.cast){const q=pr(a.x,a.y);if(a.id==='d')a.top=76;a.sx=ox+q[0]*z;a.sy=oy+(q[1]-(a.top||72)-5)*z}
 }finally{ixCam=cx;iyCam=cy;ctx.restore()}
 G.Q31Bong.place();
}
G.Q33Diban=Object.freeze({
 name:stage==='copy'?'QUÁI! lêDUY · BẢN SAO':stage==='duy'?'QUÁI! lêDUY Dị Bản':'Bảy Móc',tag:stage==='copy'?'Đối chứng · Mắt Xanh':stage==='duy'?'Bản cũ · Dị Bản':'Vết rách',
 get talking(){return !!T},power:k=>MUL[k]*gap(k)*soft(k),
 paint(b,t,alpha,evo,ar){
  const q=pr(b.x,b.y,b.z||0),run=Math.hypot(b.vx||0,b.vy||0)>18;
  if(stage==='moc'){
   ctx.save();ctx.globalAlpha*=alpha;ctx.translate(q[0],q[1]);
   G.Q16Moc.draw(ctx,{height:140,face:b.face,move:ar.atk<.41?'attack':run?'run':'idle',time:t,progress:Math.min(1,ar.atk/.41),rage:evo});ctx.restore();return 140;
  }
  if(stage==='copy'){copyDuy(q[0],q[1],t,b.face,alpha,run,ar.atk??9,true);return 88}
  oldDuy(q[0],q[1],suit,t,b.face,alpha,run,ar.atk??9,evo);return evo?88:76;
 },
 end(won){
  if(over31)return;over31=true;
  if(!won||!player)return post({won:false});
  // Đấu xong thì nói nốt câu chuyện ngay tại chỗ.
  phase='after';begin(scene.after,()=>post({won:true}));
 }});
const story=G.Q14Story;
G.Q14Story=Object.create(story,{tick:{value(ms){
 if(phase==='wait'){
  if(mode!=='play'||!boss?.ar||!Q4.R)return false;
  phase='talk';
  begin(scene,was=>{
   phase='fight';
   const b=boss,p=was.cast.find(a=>a.id===(stage==='moc'?'m':'o')),d=was.cast.find(a=>a.id==='d');
   if(b&&p){const at=freeNear(p.tx+IX*70,p.ty+IY*70);Object.assign(b,{x:at.x,y:at.y,z:0});b.ar.next=1.8}
   if(d&&player)Object.assign(player,{x:d.tx,y:d.ty,vx:0,face:1,inv:1.2});
   try{updateHUD()}catch{}
  });
 }
 if(T){if(mode!=='diban-talk'||!overlay?.classList.contains('hidden'))lockDialogue();if(!D.hidden&&!lost72)paint(ms);tell();return true}
 if(phase==='fight'&&mode==='play'){
  tell();
  // Mất nhân tính rồi thì nó đổi áo liên tục.
  if(stage==='duy'&&boss?.ar?.state==='ready'&&areaTime>swap){next();swap=areaTime+4+Math.random()*3}
 }
 return false;
}},active:{get:()=>!!T}});
// Rời trận giữa chừng: về cổng, không bao giờ rơi ra menu của khung này.
const menu0=menu;
let armed=false;
menu=function(){if(!armed)return menu0.apply(this,arguments);if(!over31){over31=true;post({won:false})}};
async function go(){
 try{
  const wait=(p,n)=>Promise.race([p,new Promise(r=>setTimeout(r,n))]);
  await wait(Promise.all([stage==='moc'?G.Q16Moc?.load():0,G.Q15Team?.ready,G.Q16Skins?.ready,G.Q18Tailor?.ready,...Object.values(imgs).map(im=>im.decode().catch(()=>0)),
   ...(stage==='copy'?[]:['anh-hung','quai'].map(k=>load(k).decode().catch(()=>0))),D.fonts?.ready]),9000);
  if(stage!=='copy')SUITS.forEach(load);
  G.QCompass991?.skip?.();story?.skipIntro?.();
  D.querySelectorAll('dialog[open]').forEach(d=>d.close());
  D.getElementById('titleScreen')?.classList.add('hidden');
  const A=G.QArena999.state,theme=stage==='duy'||stage==='copy'?'hem':'san';
  Object.assign(A,{team:[0,1,2],foes:[0],skins:['anh-hung'],foeTeam:stage==='copy'?'Bản sao Mắt Xanh':'Dị Bản',foeRank:6,zone:0,theme,mapName:Q4_THEMES[theme]?.name||''});
  G.QArena999.launch();armed=true;
  if(!G.QArena999.active)throw Error('Chưa vào được trận đối chứng');
  if(boss)boss.name=G.Q33Diban.name;
 }catch(e){console.error(e);post({fail:true})}
}
const css=D.createElement('style');
css.textContent='#wire790,.lw-cinematic #q444SongName,#hang999chip,.diban-talking #overlay,.diban-talking #u4,.diban-talking #hud,.diban-talking #gamebar,.diban-talking #touch,.diban-talking #keyboard,.diban-talking #supportDock{display:none!important}#bossbar div{text-transform:none!important}';D.head.append(css);
if(D.readyState==='complete')go();else G.addEventListener('load',go,{once:true});
})();
