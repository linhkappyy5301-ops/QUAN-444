// 10.25 • A speaker, the shutter and the open box. At the deadline even a team that only took errands can reach this rescue.
(()=>{
'use strict';
const G=globalThis,D=document,TAU=2*Math.PI,{sin,cos,min,max,abs,round}=Math;
if(G.Q14Fall)return;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)), smooth=u=>clamp(u)**2*(3-2*clamp(u));
const ink='#120e0e',red='#bc4123',brass='#c0884b',gold='#ffd481';
let showing=null;
const say=[
 ['Bà Tư','Cúi xuống, con! Nắm tay bà. Bà kéo vô!'],
 ['QUÁI! lêDUY','Bà… tay bà trầy hết rồi kìa.'],
 ['Bà Tư','Xước chút xíu. Con ngồi đây, dựa vô lưng bà cho đỡ run.'],
 ['Bà Tư','Ăn miếng xôi nghen. Bà ém đậu ở dưới, tới đáy mới ngon.'],
 ['QUÁI! lêDUY','Con để bóp ngoài kia rồi, bà ơi.'],
 ['Bà Tư','Ăn đi. Ai bắt con trả hồi nào.'],
 ['QUÁI! lêDUY','Dạ. Mai con ghé phụ bà dọn hàng nghen.'],
 ['Bà Tư','Ừ. Bà chờ.']
];
const css=`
#sb14[open]{position:fixed!important;inset:0!important;display:block!important;margin:0!important;padding:0!important;max-width:none!important;max-height:none!important;width:100%!important;height:100dvh!important;background:#180f0b!important;border:0!important;color:#f4deb4;overflow:hidden!important;isolation:isolate;touch-action:none;user-select:none;font:normal clamp(17px,3.1vmin,26px)/1.15 BangDo444,sans-serif;box-sizing:border-box;--x:max(3vw,env(safe-area-inset-left),16px);--y:max(2.6dvh,env(safe-area-inset-top),12px);--b:max(3dvh,env(safe-area-inset-bottom),10px)}
#sb14::backdrop{background:#100b09}
#sb14 *{box-sizing:border-box}
#sb14 [hidden]{display:none!important}
#sb14>canvas{width:100%;height:100%;display:block}
#sb14 button,#sb14 b{font:normal 1em/1.2 ButDe444,BangDo444,sans-serif!important;color:#fff6df;text-shadow:none;text-transform:uppercase}
#sb14 button{min-height:44px;min-width:46px;padding:8px 14px;touch-action:none;background:var(--q12-iron,#241812);border:1px solid #ba8d53;box-shadow:0 2px #170f0a;cursor:pointer;transform:none;border-radius:0}
#sb14 button:focus-visible{outline:3px solid #fff0bd;outline-offset:3px}
#sb14 button:active,#sb14 button[data-press]{background:#7b281b}
#sb14 header{position:absolute;left:var(--x);right:max(var(--x),env(safe-area-inset-right));display:flex;align-items:center;justify-content:space-between;gap:6px}
#sb14 header{top:var(--y);font-size:clamp(15px,2.9vmin,21px)}
#sb14 header b{display:block;font-size:clamp(23px,4.35vmin,40px)!important}
#sb14 header span{display:block;font:1em BangDo444,sans-serif;color:#ffcf87;letter-spacing:.04em}
#sb14 header button{font-size:.91em!important;flex:none}
#sb14 article{position:absolute;bottom:var(--b);left:50%;transform:translateX(-50%);width:min(93vw,960px);display:grid;align-items:center;grid-template-columns:auto 1fr auto;gap:clamp(9px,2vw,22px);padding:clamp(10px,2vmin,20px);background:var(--q12-iron,#211715);border:1px solid #a27244;border-left:5px solid #b73a21;box-shadow:0 5px 14px #0009}
#sb14 article .face{width:clamp(57px,13vmin,108px);aspect-ratio:1;background:#090807 url('v10-private/thoai-444.png') top left/200% 200% no-repeat;border:1px solid #976839}
#sb14 article .face[data-expression]{background-position:center;background-size:cover}
#sb14 article .face[data-expression="ba"]{background-image:url('assets/npc-tam.webp')}
#sb14 article .face[data-expression="dung"]{background-image:url('v10-private/giat-dung.webp')}
#sb14 article .face[data-expression="linh"]{background-image:url('v10-private/giat-linh.webp')}
#sb14 article .face[data-expression="duy"]{background-image:url('v10-private/giat-duy.webp')}
#sb14 article p{margin:.25em 0 0;font:normal clamp(18px,3.7vmin,29px)/1.18 BangDo444,sans-serif;color:#f4dfbd;text-transform:none}
#sb14 article button{background:var(--q12-paint,#852419);min-width:90px}
#sb14 article b{font-size:clamp(18px,3.55vmin,28px)!important}
@media (max-width:600px){#sb14 article{grid-template-columns:58px auto;width:93vw}
#sb14 article .face{align-self:start}
#sb14 article button{grid-column:1/3;width:100%}
#sb14 header button{padding:5px 8px}
#sb14 header b{font-size:clamp(17px,5.6vw,25px)!important}
}
@media (max-height:460px){#sb14 .msg{top:24%;left:22%;font-size:15px;padding:3px 10px}
#sb14 article{grid-template-columns:auto 1fr auto;width:95vw;gap:10px;padding:8px}
#sb14 article .face{width:48px}
#sb14 article p{font-size:16px;margin:.1em 0 0}
#sb14 article button{min-width:74px;grid-column:3}
#sb14 header b{font-size:20px!important}
#sb14 header button,#sb14 article button{padding:6px 10px}
}
`;
function start(done,{standalone=false}={}){
 if(showing)return false;
 // 12.0: sao băng diễn bằng người thật trong cảnh, hai cảnh liền nhau. Thiếu mô-đun thì về bản vẽ cũ dưới đây.
 if(G.Q36Canh?.has('sao')&&!G.Q36Canh.active&&G.Q36Canh.play('sao',()=>G.Q36Canh.play('sao2',done)||done?.()))return true;
 const root=D.createElement('dialog');
 root.id='sb14';root.setAttribute('aria-label','Sao Băng Xé Trời');
 root.innerHTML=`<style>${css}</style><canvas aria-label="Bà Tư kéo QUÁI! lêDUY vào sau cửa sắt."></canvas>
 <header><div><b>Sao Băng Xé Trời</b><span id="sbBeat">Bà Tư bán xôi</span></div><button id="sbSkip">Bỏ qua thoại</button></header>
 <article hidden><div class="face"></div><div aria-live="polite"><b></b><p></p></div><button id="sbNext">Tiếp</button></article>`;
 const find=q=>root.querySelector(q),canvas=find('canvas'),c=canvas.getContext('2d',{alpha:false});
 const street=new Image();street.src='v10-private/pho.webp?v=1402';
 const outside=standalone||G.Q14Story?.previewing===true;
 const first=outside?-3:0;
 const arrival=[
   ['Anh Dũng','Duy! Trên đầu em kìa! Sao Băng Xé Trời!'],
   ['Phương Linh','Anh Duy, né vô! Nó đập nát hết đường rồi!'],
   ['QUÁI! lêDUY','Anh bị kẹt ngoài này rồi. Hai người né trước đi!']
 ]; 
 const active=()=>showing===root,ctrl=new AbortController();
 const on=(el,n,f,o={})=>el.addEventListener(n,f,{...o,signal:ctrl.signal});
 let W,H,S,portrait,floor,back,request=0,prev=0,rescue=0,speech=null,handOff=0,lock=.24;
 const quiet=!!(G.matchMedia?.('(prefers-reduced-motion:reduce)').matches||G.Q4J?.state?.reduce);
 function cue(f,n=.13,type='triangle',vol=.04){try{if(typeof sound==='function')sound(f,n,type,vol)}catch{}}
 function finish(){
  if(!active())return;
  showing=null;cancelAnimationFrame(request);ctrl.abort();
  if(root.open)root.close();root.remove();
  if(typeof done==='function')done()
 }
 function talk(i){
  if(i>=say.length){finish();return}
  speech=i;handOff=rescue;root.dataset.state='talk';lock=.14;
  const [name,line]=i<0?arrival[3+i]:say[i];
  find('#sbBeat').textContent=i<0?'Trong chuyến đi săn':'Bà Tư bán xôi';
  find('article').hidden=false;find('article b').textContent=name;find('article p').textContent=line;
  const face=find('.face');
  if(i<0)face.dataset.expression=['dung','linh','duy'][3+i];
  else if(name==='Bà Tư')face.dataset.expression='ba';
  else delete face.dataset.expression;
  find('#sbNext').textContent=i===say.length-1?'Trở lại':'Tiếp';
  find('#sbNext').focus({preventScroll:true});
  if(i===3||i===7)cue(i===3?480:320,.46,'sine',.03)
 }
 function change(){
  if(lock>0)return;
  if(speech!==null)talk(speech+1);
  else if(rescue>=0){rescue=1.7;talk(first)}
 }
 function skip(){if(lock<=0)finish()}
 function key(e){
  if(!active())return;
  const k=e.key.toLowerCase();
  if(k==='tab'||e.metaKey||e.ctrlKey||e.altKey)return;
  e.stopImmediatePropagation();e.preventDefault();
  if(e.type==='keyup'||e.repeat)return;
  if(k==='escape'||(D.activeElement===find('#sbSkip')&&(k===' '||k==='enter')))skip();
  else if(k==='enter'||k===' '||k==='j')change()
 }
 function update(dt){
  lock=max(0,lock-dt);rescue+=dt;
  if(rescue>(outside?.36:1.2)&&speech===null)talk(first);
 }
 function art(g){
  function path(a){
   g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])
  }
  function p(col,...a){path(a);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=2.6;g.strokeStyle=ink;g.stroke()}
  function f(col,...a){path(a);g.closePath();g.fillStyle=col;g.fill()}
  function l(col,w,...a){path(a);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  function e(col,x,y,r,b=r,edge=0){
   g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,b,0,0,TAU);g.fill();
   if(edge){g.lineWidth=edge;g.strokeStyle=ink;g.stroke()}
  }
  function glow(x,y,r,col){
   const grad=g.createRadialGradient(x,y,0,x,y,r);
   grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00');
   g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
  }
  function r(x,y,w,h,v){g.fillStyle=v;g.fillRect(x,y,w,h)}
  function pin(x,y){
   e(brass,x,y,4,4,1.5);e(ink,x-.6,y+.5,2);l(gold,1.1,x-2,y-2,x+1,y-3)
  }
  return {p,f,l,e,glow,r,pin}
 }
 const {p,f,l,e,glow,r,pin}=art(c);
 function paper(w,h,k=1){
  const cv=D.createElement('canvas');cv.width=round(w*k);cv.height=round(h*k);
  const g=cv.getContext('2d');g.scale(k,k);g.lineJoin='round';g.lineCap='round';return g
 }
 function backdrop(){
  const g=paper(W,H),{l,p,e,r,f,glow}=art(g);
  const grd=g.createLinearGradient(0,0,0,H*.68);
  for(let [stop,col] of [[0,'#1b1018'],[.42,'#a52519'],[.72,'#d76d35'],[1,'#51221d']])grd.addColorStop(stop,col);
  r(0,0,W,H,grd);
  const mx=W*.56,my=H*.319,s=H*.202;
  glow(mx,my,s*2.32,'#ffac4d8c');e('#e96b36',mx,my,s);e('#65171c',mx+4,my-6,s*.94);
  let seed=144;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<212;i++){
   const x=rand()*W,y=rand()*H*.58,u=rand()*W*.17;
   l(i%4?'#380f1690':'#f28a4148',.5+rand()*4,x,y,x+u,y-u*.19+sin(i)*8)
  }
  // Impossible chimneys falling away from the tear in the sky.
  for(let i=0;i<19;i++){
   const x=i*W/17,h=(.115+rand()*.157)*H,hh=h*(i===2?1.3:1);
   g.save();g.translate(x,H*.59);g.rotate((x/W-.5)*.25);
   const a=rand()*W*.019+W*.012;
   p('#34191a',-a,0,-a*.64,-hh,a*.44,-hh-3,a,0);
   for(let j=0;j<3;j++)l('#ab562c',1.9,-a*.68,-hh+6+j*6,a*.4,-hh+2+j*6);
   for(let j=0;j<5;j++)r(-a*.4,-hh*.7+j*9,a*.6,3,j%3===0?'#b24f27':'#100c0d');
   g.restore()
  }
  // Use the same illustrated shop windows as the free roaming street.
  if(street.naturalWidth){
   const h=min(H*.495,W*.45),w=max(W,h*1.86);
   g.globalAlpha=.92;g.drawImage(street,(W-w)/2,H*.645-h*.69,w,h);g.globalAlpha=1;
   r(0,H*.645-h*.69,W,h,'#5c171d66')
  }
  const water=g.createLinearGradient(0,floor-H*.1,0,H);
  water.addColorStop(0,'#170f1200');water.addColorStop(.22,'#352120ea');water.addColorStop(1,'#0b0a0c');
  r(0,floor-H*.1,W,H,water);
  for(let i=0;i<2250;i++){
   const x=rand()*W,y=floor+rand()*(H-floor);
   r(x,y,rand()**3*65+2,rand()*1.8,i%5===1?'#ff88433b':'#0b070966');
  }
  for(let i=0;i<17;i++){
   const x=i/16*W;
   l('#0d090b',2,x,floor,W*.5+(x-W*.5)*2,H);
   l('#ffb16538',1,x+4,floor,W*.5+(x-W*.5)*2+4,H);
  }
  l(ink,7,0,floor,W,floor);l(brass,1.5,0,floor+5,W,floor+5);
  for(let i=0;i<5;i++){
   let side=i%2===0,dx=side?W:0,k=side?-1:1;
   g.beginPath();g.moveTo(dx,H*(.07+i*.02));
   g.quadraticCurveTo(dx+W*.25*k,H*(.28+i*.07),dx+W*.55*k,-5);
   g.lineWidth=i===0?3:1.7;g.strokeStyle=ink;g.stroke()
  }
  for(let i=0;i<18000;i++)r(rand()*W,rand()*H,rand()*3,rand()*1.6,rand()<.6?'#00000036':'#fac08321');
  return g.canvas
 }
 function shutter(w){
  r(-9,-8,W+18,H*w+8,'#21100e');
  for(let j=0;j<19;j++)l('#4f2924',3,-9,H*w-j*H*.053,W+9,H*w-j*H*.053);
  l(brass,4,-9,H*w,W+9,H*w)
 }
 function supper(t){
  // Bà Tư opens a seam in the iron shutter, then stands between Duy and the street.
  const s=S*(portrait?1.25:1.56),base=H*(portrait?.555:.65),cx=W*.50;
  const approach=quiet?1:smooth(rescue/1.46);
  c.drawImage(back,0,0,W,H);
  if(outside&&(speech===null||speech<0)){
    // A streak hits the same street if the story was opened outside a hunt.
    const k=quiet||speech!==null&&speech>-3?1:smooth(rescue/1.2);
    const x=W*(.80-.36*k),y=H*(.14+.33*k),u=S*10;
    glow(x,y,170*S,'#f49347cc');
    for(let i=-2;i<=2;i++)l(i?'#f76628':'#fff1cd',u*(i?.25:.7),x+u*i*.4,y,x+W*.35+u*i,y-H*.38);
    e('#ffd896',x,y,u,u*.92,1.6);
    return
  }
  r(0,0,W,H,'#140d0f91');
  const amber=H*.29;
  glow(cx,base-amber*.4,max(W*.38,amber),'#ffa23d96');
  for(let i=0;i<2;i++){
   c.save();c.translate(i?W:0,0);c.scale(i?-1:1,1);
   const limit=W*(portrait?.095:.205)*approach;
   for(let x=limit;x>=-1;x-=35*s){
    r(x-34*s,0,34*s,H,'#241a16');
    r(x-5*s,0,4*s,H,'#684024');l(ink,3,x-2*s,0,x-2*s,H);
    for(let j=0;j<9;j++)l('#100b0b9e',2.2*s,x-s*35,H*j/8,x-4*s,H*(j+.1)/8)
   }
   c.restore()
  }
  c.save();c.translate(cx,base);c.scale(s,s);

  e('#0f0a09cc',-51,1,85,10);
  p('#573122',-112,-69,-53,-69,-52,0,-108,-3);
  l('#ad7446',3,-104,-57,-58,-55);l(ink,2,-107,-12,-60,-14);
  for(let j=0;j<12;j++)l('#1b0e0c80',1.4,-108+j*4,-28,-96+j*4,-51);
  for(let x of [-100,-55]){e(ink,x,-3,10);e('#7c502a',x,-3,6);pin(x,-3)}
  // Brass steamer, bamboo basket, chimney and pole lamp.
  p('#734425',-112,-89,-65,-87,-68,-67,-109,-66);
  p('#905a30',-115,-93,-90,-105,-64,-92,-65,-88,-114,-88);
  e('#68402b',-90,-106,5,3,1);
  for(let j=0;j<3;j++)l('#c7944d',.9,-109,-72-j*5,-68,-73-j*5);
  l(ink,4,-110,-70,-110,-172,-63,-170);
  l(brass,1.3,-109,-73,-109,-171,-60,-169);
  l(ink,1.7,-77,-171,-78,-149);
  e('#d47128',-77,-139,13,18,2);e('#f2c460',-77,-139,9,15);
  for(let j=-1;j<2;j++)l('#593825',1,-88,-139+j*9,-66,-138+j*9);
  p('#4b3120',-85,-158,-69,-158,-65,-153,-88,-154);
  l(ink,3,-84,-123,-69,-123);
  glow(-77,-139,84,'#ffd67799');
  for(let i=0;i<3;i++){
   const off=sin(t*2+i)*3;
   l('#eee2b790',1.1,-99+i*8,-105,-99+i*8+off,-113,-103+i*8+off,-121,-99+i*8,-127)
  }
  // The lid and two turns of thread stay visible as the box slides across the counter.
  e('#10090688',25,2,87,8);
  for(const x of [-33,80]){
   p('#64381f',x-4,-43,x+4,-43,x+6,0,x-2,0);
   l('#ce8649',1,x-2,-36,x,-4)
  }
  p('#412519',-51,-48,95,-48,99,-35,-50,-34);
  p('#945934',-50,-48,93,-49,100,-41,-53,-40);
  l('#deb16d',1.9,-51,-41,96,-42);
  for(let j=0;j<6;j++)l('#703519',.8,-31+j*21,-46,-21+j*21,-45);
  for(const x of [-35,83])pin(x,-37);
  if(speech>=3)e('#1a0a08ad',20+24*(speech>=6),-44,34,2.7);
  c.restore();
  const hand=speech<3?0:quiet||speech>3?1:smooth((rescue-handOff)*2.8);
  if(hand>0){
   const pass=quiet?+(speech>=6):speech===6?smooth((rescue-handOff)*2):+(speech>6);
   const bx=cx+(20+24*pass)*s;
   c.save();c.translate(bx,base-68*s);c.scale(2.08*s,2.08*s);c.globalAlpha=hand;
   glow(0,4,51,'#ffd28765');
   p('#c5b38b',-17,0,16,-1,13,12,-13,12);
   p('#416655',-18,-3,18,-4,19,0,-19,2);l('#a3cd92',1.4,-16,-2,14,-3);
   p('#f0ddaf',-9,-3,-7,-7,-4,-7,0,-11,4,-9,10,-3);
   l('#e0b75f',2,-4,-5,5,-5);
   if(speech>=99){l(ink,1.9,-5,-6,-5,12,1,12,0,-6);l("#df9760",1,-5,-6,-5,12,1,12,0,-6)}
   for(let j=0;j<2;j++)l('#f5dba495',1.1,-6+j*7,-12,-3+j*7+sin(t*2)*2,-17,-6+j*7,-25);
   c.restore()
  }
  const shutterAge=outside?(speech===0?rescue-handOff:1):rescue;
  if(shutterAge<.55&&!quiet)shutter(1-smooth(shutterAge/.55));
 }
 function resize(){
  const w=max(1,root.clientWidth||G.innerWidth),h=max(1,root.clientHeight||G.innerHeight);
  const d=min(G.devicePixelRatio||1,1.88,1560/max(w,h));
  canvas.width=W=round(w*d);canvas.height=H=round(h*d);
  portrait=w/h<.93;S=min(H/645,W/(portrait?550:780));floor=H*(portrait?.586:.631);
  c.lineJoin='round';c.lineCap='round';
  back=backdrop()
 }
 function frame(ms){
  if(!active())return;
  try{
   if(!D.hidden){
    const dt=prev?min(.14,max(0,(ms-prev)*.001)):0;
    prev=ms;update(dt);if(!active())return;
    supper(quiet?1.8:rescue);
    const shade=c.createLinearGradient(0,0,0,H);
    shade.addColorStop(0,'#100c10ea');shade.addColorStop(.16,'#100c1044');
    shade.addColorStop(.33,'#100c1000');shade.addColorStop(.76,'#100c1000');shade.addColorStop(1,'#100b0cdd');
    r(0,0,W,H,shade)
   }
   request=requestAnimationFrame(frame)
  }catch(err){console.error('Sao Băng Xé Trời',err);finish()}
 }
 try{
  showing=root;D.body.append(root);root.dataset.state='save';root.showModal();root.tabIndex=-1;root.focus({preventScroll:true});
  resize();cue(91,.36,'sine');
  on(G,'resize',resize);on(street,'load',()=>{back=backdrop()});
  on(G,'keydown',key,{capture:true});on(G,'keyup',key,{capture:true});
  on(root,'cancel',e=>{e.preventDefault();skip()});
  on(root,'close',finish);
  on(root,'contextmenu',e=>e.preventDefault());
  on(find('#sbSkip'),'click',skip);on(find('#sbNext'),'click',change);
  on(canvas,'click',change);
  function pause(){prev=0}
  on(D,'visibilitychange',pause);on(G,'blur',pause);
  request=requestAnimationFrame(frame);
  return true
 }catch(err){console.error(err);finish();return false}
}
G.Q14Fall=Object.freeze({start,get active(){return !!showing}});
})();
