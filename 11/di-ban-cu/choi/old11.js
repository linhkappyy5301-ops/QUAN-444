/* 11.4 · Dị bản cũ vào thẳng cốt truyện: không menu, không tập đánh.
   Hội thoại diễn ngay trên đường phố của bản cũ, xong là đánh luôn tại chỗ đó. */
(()=>{
'use strict';
const G=globalThis,D=document,host=G.frameElement,stage=host?.q11stage;
if(!stage)return;
const post=m=>G.parent.postMessage({channel:'q11',stage,...m},location.origin);
if(stage==='old'){
 // Dạo bản cũ: xuống thẳng phố, menu cũ chỉ hiện khi người chơi rời phố.
 const go=()=>{try{G.Q444StreetHub?.enter()}catch(e){console.warn(e)}post({ready:true})};
 setTimeout(go,60);return;
}
const NPC='assets/saigon444/npc/',HONG='../../choi/v27/hong/stand.webp';
const SCENES={
 duy:{
  cast:{l:[-1.75],d:[-.85],a:[.1],c1:[1.05,0,NPC+'chu-bay.webp',74,-1],c2:[-2.75,.32,NPC+'ba-ve-chai.webp',68,-1],c3:[2.05,.34,'assets/ghost/npc3.webp',62,1],o:[1.95]},
  lines:[
   ['l','Anh Duy, nhìn kìa. Tòa nhà thấp mà người đứng kế nó cao bằng cả cửa. Sao mỗi thứ lại một kiểu vậy?'],
   ['a','Tụi nó như bị nhồi vô chung một chỗ, không ai chỉnh lại hết. Để tao hỏi thử người này.'],
   ['c','Quận 444 luôn tốt lên.','c1'],
   ['a','Bến tàu ở đâu, chú?'],
   ['c','Quận 444 luôn tốt lên.','c3'],
   ['l','Có ai ở đây biết mình đang sống không?'],
   ['c','Quận 444 luôn tốt lên.','c2'],
   ['o','Mấy đứa còn tưởng mình cứu được cả quận hả? Tao từng tin y chang mày. Hồi đó tao cũng được gọi là Anh Hùng. Rồi nó bỏ cái thế giới này, bỏ luôn tụi tao.'],
   ['o','Mày muốn học hả? Học cách nghe đồng đội nói. Đừng có tưởng mình tao gánh nổi hết. Còn đứa nhỏ núp sau đống áo mưa, đem nó đi giùm tao.'],
   ['x','Bản thể lỗi. Nhân tính không còn cần thiết. Đồng bộ lại.'],
   ['l','Anh Duy! Mắt nó tắt rồi. Cẩn thận, nó đang thay hình liên tục!']],
  // Ai có mặt từ câu nào tới câu nào.
  from:{o:7},until:{c1:6,c3:6,c2:6},glitch:9,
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
for(const part of [scene.cast,scene.after.cast])for(const [,,src] of Object.values(part))if(src&&!imgs[src]){const im=imgs[src]=new Image();im.src=src}
// Đi cùng cả đội thì cả đội phải có mặt trong trận.
try{if(!LD.roster75)LD.roster75={};LD.roster75.joined=[...new Set([...(LD.roster75.joined||[]),0,1,2])]}catch{}
const css=D.createElement('style');
css.textContent='#bossIntro97 .name97,#bossbar div{text-transform:none!important}#wire790,.lw-cinematic #q444SongName{display:none!important}';D.head.append(css);

let T=null,phase=host.q11retry?'fight':'wait',ready=false;
const tell=()=>{if(!ready){ready=true;post({ready:true})}};
const screenX=(p,s,d)=>({x:p.x+s*IX-d*IY,y:p.y+s*IY+d*IX});
const blocks=(b,p)=>b.y+b.d>p.y-12&&b.y<p.y+135&&b.x<p.x+190&&b.x+b.w>p.x-190;
function clearRow(cast){
 const R=Q4.R,need=Object.values(cast);let best=null;
 const mx=(R.x0+R.x1)/2,my=R.y0+(R.y1-R.y0)*.2; // gần dãy nhà phía trên để thấy phố sau lưng
 for(let gx=.24;gx<=.77;gx+=.053)for(let gy=.16;gy<=.8;gy+=.054){
  const p={x:R.x0+(R.x1-R.x0)*gx,y:R.y0+(R.y1-R.y0)*gy};
  let bad=0;
  for(const c of need){const q=screenX(p,c[0]*STEP,(c[1]||0)*STEP);if(!clearAt(q.x,q.y,20))bad+=3}
  // Đừng đứng ngay sau lưng một căn nhà che mất người.
  for(const b of buildings)if(blocks(b,p))bad+=b.w<150?1.2:6;
  const v=bad*1000+Math.hypot(p.x-mx,p.y-my);
  if(!best||v<best.v)best={...p,v};
 }
 return best;
}
function begin(part,done){
 const C=clearRow(part.cast),cast=[],lots=buildings;
 // Thùng, bồn nước đứng chắn trước mặt thì cất tạm, vào trận trả lại.
 buildings=buildings.filter(b=>b.w>=150||!blocks(b,C));
 for(const [id,c] of Object.entries(part.cast)){
  const to=screenX(C,c[0]*STEP,(c[1]||0)*STEP);
  cast.push({id,...to,tx:to.x,ty:to.y,s:c[0],src:c[2],h:c[3]||0,art:c[4]||1,face:c[0]<.2?1:-1,vx:0,vy:0,hop:9,alpha:0,body:{}});
 }
 T={part,C,cast,i:0,who:'',t:0,last:null,boss,skin:'anh-hung',swap:0,view:null};
 boss=null;over=0;enemies=[];summons=[];projectiles=[];slash=[];
 try{G.Q4B.fx.splice(0)}catch{}
 post({talk:true});
 // Người của đội bước vào từ rìa trái, kẻ lạ từ rìa phải.
 for(const a of cast){a.in=on(a,0);if(a.in)enter(a);}
 D.body.classList.add('lw-cinematic');
 G.Q31Bong.play({lines:part.lines,at:line=>T&&head(line),
  onLine(i,who){if(!T)return;T.i=i;T.who=part.lines[i][2]||who;const sp=T.cast.find(a=>a.id===T.who);if(sp)sp.hop=0;
   for(const a of T.cast){const was=a.in;a.in=on(a,i);if(a.in&&!was)enter(a)}},
  done(){const old=T;T=null;buildings=lots;D.body.classList.remove('lw-cinematic');post({talk:false});boss=old.boss;done(old)}});
}
const on=(a,i)=>{const p=T.part;return i>=(p.from?.[a.id]??0)&&i<=(p.until?.[a.id]??99)};
function enter(a){const side=a.s<.2?-1:1,q=screenX({x:a.tx,y:a.ty},side*STEP*1.5,0);a.x=q.x;a.y=q.y;a.alpha=0}
function head(line){
 const v=T.view,a=T.cast.find(o=>o.id===(line[2]||line[0]));if(!v||!a)return null;
 const r=D.getElementById('game').getBoundingClientRect();
 return {x:r.left+a.sx/VW*r.width,y:r.top+a.sy/VH*r.height};
}
function actor(a,t){
 const hop=a.hop<.34?Math.sin(a.hop/.34*Math.PI)*7:0,q=pr(a.x,a.y,hop);
 const moving=Math.abs(a.vx)>8;
 ctx.save();ctx.globalAlpha*=Math.max(0,Math.min(1,a.alpha));
 try{
  shadow3(a.x,a.y,16);
  if(a.src){
   const im=imgs[a.src];if(im.naturalWidth){
    const w=a.h*im.naturalWidth/im.naturalHeight,sy=1+Math.sin(t*2.6+a.s)*.011;
    ctx.translate(q[0],q[1]);ctx.scale(a.face*a.art,sy);ctx.drawImage(im,-w/2,-a.h,w,a.h)}
   a.top=a.h;
  }else if(a.id==='m'){
   ctx.translate(q[0],q[1]);G.Q16Moc?.draw(ctx,{height:128,face:a.face,move:moving?'run':'idle',time:t});a.top=128;
  }else{
   const i=a.id==='a'?1:a.id==='l'?2:0,b=a.body;
   Object.assign(b,{x:a.x,y:a.y,z:hop,vx:a.vx,vy:0,face:a.face,dx:a.face,dy:0,ground:true,attack:0,inv:0,t:9,max:0,dash:0});
   b.trail||=[];b.frame||=0;
   const pose=charPose(i,moving,true,false,false),h=q444SpriteH(pose);a.top=h;
   const go=()=>actor57(i,b,t,q,pose,h,moving,Math.min(1,a.alpha),false,false);
   if(a.id==='o'&&G.Q444Skins?.borrow)G.Q444Skins.borrow(0,T.skin,go);else go();
  }
 }finally{ctx.restore()}
}
const queue0=G.h77queue;
G.h77queue=function(add){queue0?.apply(this,arguments);if(T){const t=T.time;for(const a of T.cast)if(a.alpha>0&&a.id!=='d')add(a.x,a.y,()=>actor(a,t))}};
function step(dt){
 T.t+=dt;
 if(T.part.glitch!=null&&T.i>=T.part.glitch){
  T.swap-=dt;if(T.swap<=0){const all=G.Q444Skins?.skinIds?.(0)||[];if(all.length)T.skin=all[Math.floor(Math.random()*all.length)];T.swap=T.i===T.part.glitch?.13:.42}
 }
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
 if(d&&player){Object.assign(player,{x:d.x,y:d.y,z:0,vx:d.vx,vy:0,face:d.face,dx:d.face,dy:0,ground:true,attack:0,inv:0,dash:0})}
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
const intro=G.Q97Boss;
G.Q97Boss={...intro,shown:b=>intro.shown(b),key:e=>!!T||intro.key(e),get actor(){return T||intro.actor},
 frame(ms){
  if(phase==='wait'){
   if(mode!=='play'||!boss?.ar||!Q4.R)return false;
   phase='talk';
   begin(scene,old=>{
    phase='fight';
    // Đánh ngay tại chỗ vừa nói chuyện.
    const b=boss,p=old.cast.find(a=>a.id===(stage==='moc'?'m':'o')),d=old.cast.find(a=>a.id==='d');
    if(b&&p){const at=freeNear(p.tx+IX*70,p.ty+IY*70);Object.assign(b,{x:at.x,y:at.y,z:0});b.ar.next=1.8}
    if(d&&player)Object.assign(player,{x:d.tx,y:d.ty,vx:0,face:1,inv:1});
   });
  }
  if(T){if(!D.hidden&&!lost72)paint(ms);tell();return true}
  if(phase==='fight'&&mode==='play')tell();
  return intro.frame(ms);
 }};
// Đấu xong: thắng thì nói nốt câu chuyện ngay tại chỗ, thua thì trả về cổng.
G.Q31Old=Object.freeze({end(won){
 if(!won||!player)return post({won});
 phase='after';begin(scene.after,()=>post({won:true}));
}});
async function go(){
 try{
  await Promise.race([Promise.all([stage==='moc'?G.Q16Moc?.load():0,...Object.values(imgs).map(im=>im.decode().catch(()=>0)),D.fonts?.ready]),new Promise(r=>setTimeout(r,5000))]);
  G.QCompass991?.skip?.();
  D.querySelectorAll('dialog[open]').forEach(d=>d.close());
  G.QArena999.rift();
  if(!G.QArena999.active)throw Error('Chưa vào được trận dị bản');
 }catch(e){console.error(e);post({fail:true})}
}
if(D.readyState==='complete')go();else G.addEventListener('load',go,{once:true});
})();
