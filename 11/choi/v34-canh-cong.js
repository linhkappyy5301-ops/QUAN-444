/* 11.6 · Hai cảnh quay của chương Kẻ Gác Cổng, diễn ngay tại Hẻm Trên Cao:
   'cong' Bà Tư đỡ cổng cho cả xóm về, chốt hỏng · 'rach' cảnh lưu trong Dị Bản.
   v10-hem.js giữ khung, nút và phím. Tệp này giữ lời, máy quay và diễn xuất.
   Đơn vị U = chiều cao QUÁI! lêDUY. x tính từ tim cổng, y tính từ mặt sàn lên. */
(()=>{
'use strict';
const G=globalThis,{sin,cos,min,max,abs,PI}=Math,U=132,GATE=282;
const clamp=(v,a=0,b=1)=>max(a,min(b,v)),soft=v=>{v=clamp(v);return v*v*(3-2*v)};
const NAME={tu:'Bà Tư',nho:'Đứa nhỏ',duy:'QUÁI! lêDUY',quai:'QUÁI! lêDUY',linh:'Phương Linh',dung:'Anh Dũng',boss:'Bảy Móc'};
const TALL={duy:1,quai:1.1,dung:.971,linh:.959,tu:.9,nho:.6,boss:1.55};
const HANDS=122; // tay Bà Tư giơ tới đâu thì mép cổng nằm ở đó

// Mỗi nhịp: w ai nói ('-' lời dẫn, không có w là nhịp im, tự qua sau `hold` giây), t lời,
// cam [x, y, bề ngang khung] theo U, cut nhảy khung, slow tốc độ thời gian, on() lúc vào nhịp, tick(giây) mỗi khung.
const SCRIPT={
cong(f){const {a,put,go,cut}=f;
 const stream=[0,1,5,27,9,20].map((id,i)=>f.extra(id,-3.9-i*1.05,5,.92+(i%3)*.05));
 const last=[];
 return [
 {w:'-',t:'Cổng Hẻm Trên Cao chỉ còn mở một khe. Qua được là về nhà.',cam:[-.5,1.25,6.4],on(){put('tu',-1.02,1);put('nho',-1.5,1);put('duy',-2.02,1);put('linh',-2.55,1);put('dung',-3.05,1)}},
 {w:'tu',t:'Từ từ thôi mấy đứa. Con nít qua trước, người già qua sau. Ai cũng được về hết.',cam:[-.9,.95,4]},
 {w:'nho',t:'Bà ơi, bà không qua hả?',cam:[-1.25,.7,2.7],on(){a.tu.f=-1}},
 {w:'tu',t:'Bà qua sau. Cổng này nặng, phải có người đỡ.',cam:[-1.25,.75,2.7]},
 {w:'duy',t:'Con rửa cái hộp rồi nè bà. Qua bên kia con trả.',cam:[-1.55,.8,2.8]},
 {w:'tu',t:'Ừ. Bà có chừa xôi cho con đó.',cam:[-1.4,.75,2.5]},
 {hold:2.7,cam:[-2,1.1,4.2],on(){stream.forEach(p=>p.sp=2.2);put('boss',-5,1);go('boss',-2.95,1.1);f.sound('boss');go('duy',-1.75);go('linh',-1.5,1.8);go('dung',-2.05,1.6)},
  tick(t){for(const k of ['tu','nho','duy','linh','dung'])if(t>.7)a[k].f=-1}},
 {w:'boss',t:'Có lệnh giữ cổng. Đừng bước qua nữa!',cam:[-2.35,1.05,3.3],on(){cut.pull=.15}},
 // Bảy Móc siết chốt khóa lối. Chốt đã hỏng khiến cổng rớt, bà lao vô đỡ.
 {hold:2.9,cam:[-.3,1.05,4],on(){a.boss.pose='wind'},tick(t){
   if(t>.35&&!this.pull){this.pull=1;a.boss.pose='attack';cut.pull=1;f.sound('dash');go('tu',0,5.2)}
   const k=clamp((t-.45)/.42);cut.lift=f.top+(HANDS-f.top)*k*k;
   if(k===1&&!this.land){this.land=1;f.sound('hit');cut.jolt=1;cut.dust=1;a.tu.x=0;a.tu.pose='hold';a.tu.f=1;cut.pull=.35;
    for(const n of ['nho','duy','linh','dung'])a[n].f=1}
   if(t>1.6)a.boss.pose='idle'}},
 {w:'tu',t:'Duy, bồng thằng nhỏ qua trước! Bà giữ cổng cho.',cam:[-.35,.85,3]},
 {hold:3.1,cam:[.5,.95,4.4],on(){go('duy',-1.5,3)},tick(t){
   if(t>.35&&!this.lift){this.lift=1;a.nho.by='duy';a.duy.f=1;f.sound('step');go('duy',2.05,2.1);
    [6,1,5].forEach((id,i)=>last.push(f.extra(id,-3.7-i*.45,-1.05-i*.36,1.7)))}
   if(t>.8&&!this.l){this.l=1;go('linh',1.5,1.9)}
   if(t>1.15&&!this.d){this.d=1;go('dung',2.7,2)}
   if(t>2.2&&a.nho.by){a.nho.by=null;put('nho',2.4,-1);a.duy.f=-1}
   if(t>2.5)for(const n of ['duy','linh','dung'])if(a[n].x>1.3)a[n].f=-1}},
 {w:'linh',t:'Bà ơi, buông ra đi! Tay bà trầy hết rồi kìa!',cam:[.75,.85,3]},
 {w:'tu',t:'Chưa được. Còn người phía sau. Bà buông là sập liền.',cam:[-.35,.85,3.2],on(){a.tu.f=-1}},
 {w:'duy',t:'Vậy con đỡ với bà!',cam:[.35,.85,2.8],on(){go('duy',.29,3.1);a.duy.end=()=>{a.duy.f=1;a.duy.tilt=-.09;cut.jolt=.35;f.sound('hit')}}},
 {w:'tu',t:'Đừng run, Duy. Dựa vô lưng bà nè.',cam:[.14,.8,2],slow:.55,on(){a.tu.warm=true}},
 {w:'tu',t:'Một đứa. Hai đứa. Ba đứa… Đủ rồi.',cam:[.1,.9,3.5],slow:.7,on(){last.forEach((p,i)=>{p.to=4.6;p.sp=1.25-i*.12;p.front=true})}},
 {w:'duy',t:'Bảy! Giữ chốt lại! Bà Tư còn đứng dưới cổng!',cam:[-.75,.95,4.7],on(){a.duy.f=-1;a.duy.tilt=.05;a.boss.pose='wind';a.tu.warm=false;cut.pull=.55;f.sound('dash')}},
 {w:'boss',t:'Chốt kẹt rồi! Tao đang ghìm!',cam:[-2.55,1.15,2.3],cut:true,slow:.5},
 {w:'tu',t:'Cái hộp… mai nhớ đem trả bà nghen con.',cam:[.14,.82,1.75],cut:true,slow:.3,on(){a.duy.f=1;a.duy.tilt=-.09;a.tu.warm=true}},
 // Bà hất Duy ra. Cổng sập. Im bặt.
 {hold:4.3,cam:[.45,.9,2.9],slow:.32,on(){a.boss.pose='wind';cut.pull=0;f.sound('dash')},tick(t){
   if(t>.25&&!this.push){this.push=1;a.tu.tilt=.16;a.duy.pose='hit';a.duy.tilt=.14;go('duy',1.62,2.6);a.duy.keep=true}
   const k=clamp((t-1.05)/.13);cut.lift=HANDS*(1-k*k);
   if(k===1&&!this.slam){this.slam=1;f.sound('hit',{strong:true});cut.jolt=1;cut.dust=1;f.flash=f.still?0:1;f.mute(true)}
   f.black=t<1.3?0:t<3.3?1:1-soft((t-3.3)/1);
   if(t>1.4&&a.tu.a){a.tu.a=0;cut.hat=0;cut.pull=0;f.grade=1;a.boss.pose='idle';Object.assign(a.duy,{pose:'',keep:false,tilt:0,f:-1,x:1.62,to:1.62});
    last.length=0;f.clearExtras();put('linh',2.05,-1);put('dung',2.55,-1);put('nho',3.05,-1);f.jump([.3,.45,1.9])}}},
 {hold:2.6,cam:[.32,.42,1.9],cut:true,slow:.6,tick(t){cut.hat=clamp(t/1.7)}},
 {w:'boss',t:'Không… Tao chỉ khóa lối thôi mà…',cam:[-2.55,1.15,2.3],cut:true},
 {w:'dung',t:'Chốt gãy rồi! Linh, phụ anh nâng lên!',cam:[1,.85,3.2],on(){go('dung',1.02,2.6);go('linh',.62,2.2);cut.hat=1}},
 {w:'linh',t:'Anh Duy… em bắt mạch rồi. Bà Tư mất rồi.',cam:[1.05,.8,2.5],on(){f.mute(false)}},
 {w:'-',t:'Một đốm sáng rời chiếc nón lá, bay lên con mắt trên trời.',cam:[.35,1.55,4.4],slow:.6,on(){f.soul=0}},
 {w:'dung',t:'Mắt Xanh giữ lại dấu vết của bà… Nhưng bà không trở về được nữa.',cam:[1.15,.95,3.1],on(){a.dung.f=1;a.linh.f=1}},
 {w:'nho',t:'Bà nói bà qua sau mà…',cam:[2.5,.65,2.2],on(){go('nho',2.45,.7)}},
 {w:'duy',t:'Tao hẹn mai ghé trả cái hộp… Bà còn nói sẽ chừa xôi cho tao mà.',cam:[1.4,.7,2.1],slow:.6},
 {w:'duy',t:'Buông anh ra, Linh. Anh phải đuổi theo nó.',cam:[.4,.95,4.6],on(){a.boss.f=-1;go('boss',-3.2,.35);go('duy',1.15,1);go('linh',1.55,1.6);go('dung',2.1,1.5)}},
 {w:'linh',t:'Rồi lỡ anh cũng chết ở đây, em biết đi đâu kiếm anh?',cam:[1.4,.82,2.6],on(){a.linh.f=-1;a.duy.f=1}},
 {w:'dung',t:'Duy! Nghe tao nói hết đã. Để tụi tao đi với mày!',cam:[1.65,.85,2.9],on(){a.dung.f=-1}},
 {w:'duy',t:'Tao biết chết ở đây là sao. Kệ tao!',cam:[1.15,.82,2.2],on(){a.duy.f=-1}},
 {w:'quai',t:'Bà giữ cổng cho cả xóm về nhà. Tại sao mày còn khóa đường?',cam:[-1.1,1,5.4],on(){f.red=1;f.grade=.35;f.sound('evolve');a.duy.evo=true;go('duy',.55,1.4);a.boss.f=1;a.boss.to=a.boss.x;cut.jolt=.6}}
 ]},
rach(f){const {a,put,go,cut}=f;
 return [
 {w:'-',t:'Bảy Móc khuỵu xuống. QUÁI! lêDUY vẫn chưa buông tay.',cam:[-.2,1.05,5],cut:true,on(){cut.lift=0;cut.hat=1;cut.box=false;f.grade=1;put('boss',-1.15,1).pose='down';put('duy',.35,-1).evo=true;put('linh',1.6,-1);put('dung',2.3,-1)}},
 {w:'quai',t:'Trả bà lại đây.',cam:[-.1,.95,3]},
 {w:'boss',t:'Bả nằm trong con mắt kia rồi. Mày đánh tao, bả đâu có về.',cam:[-.7,.9,3.2]},
 {w:'duy',t:'Vậy tao đánh tới khi mày hết đường chạy.',cam:[.1,.85,2.7],on(){a.duy.evo=false}},
 {hold:3,cam:[-1.55,1.1,4],on(){a.boss.pose='idle';a.boss.f=-1;go('boss',-1.45,1)},tick(t){
   if(t>.55&&!this.up){this.up=1;a.boss.pose='wind';f.sound('dash')}
   if(t>1.15&&!this.c){this.c=1;a.boss.pose='attack';f.sound('hit',{strong:true});cut.jolt=1;f.rift={x:-2.55,k:0};f.sound('ult')}
   if(f.rift)f.rift.k=.35*soft((t-1.15)/.3)+.65*soft((t-1.6)/.8)
   if(t>1.2)for(const n of ['duy','linh','dung'])if(!this.back){a[n].tilt=.08}
   if(t>2.2&&!this.back){this.back=1;for(const n of ['duy','linh','dung'])a[n].tilt=0;a.boss.pose='idle'}}},
 {w:'linh',t:'Nó xé cái gì vậy? Cả khoảng trời rách luôn rồi!',cam:[-.6,1.05,4.8]},
 {hold:1.9,cam:[-1.7,1.05,3.8],on(){go('boss',-2.55,1.5);a.boss.into=true;f.sound('dash')}},
 {w:'dung',t:'Duy. Ghe tới rồi kìa.',cam:[2.1,.95,3.6],on(){a.boss.a=0;f.close=true;f.ghe=0;a.dung.f=1;a.linh.f=1}},
 {hold:2.6,cam:[2.6,.95,2.2]},
 {w:'dung',t:'Chú Sáu nói đợi tới sáng thôi. Khe thì đang khép.',cam:[1.4,.95,4.2],on(){a.dung.f=-1;a.linh.f=-1}},
 {hold:2.4,cam:[.3,.85,2.1],tick(t){a.duy.f=t<1.1?1:-1}},
 {w:'duy',t:'Chuyến sau mình về, anh Dũng.',cam:[.1,.85,2.8]},
 {w:'linh',t:'Đi thì đi chung. Bỏ ảnh một mình em còn mệt hơn.',cam:[.9,.85,3],nut:'Đuổi theo ›'},
 {hold:2.1,cam:[-1.2,1,4.6],on(){for(const [n,sp] of [['duy',2.5],['linh',2.75],['dung',2.9]]){go(n,-2.55,sp);a[n].into=true}f.sound('dash')},},
 // Máy không chạy theo. Nó ở lại với ngọn đèn dưới bến.
 {hold:3.6,cam:[2.6,.95,2.6],on(){f.rift.k=.55;for(const n of ['duy','linh','dung'])a[n].a=0},tick(t){f.white=soft((t-3)/.5)}}
 ]}
};

function play({id,root,ctx,arena,s,size,quiet,sound,duck,music,done}){
 const cut=s.cut={h:GATE,lift:9999,pull:0,hat:null,box:true,jolt:0,dust:0},a={},extras=[];
 const q=x=>root.querySelector(x),text=q('.text111');
 let i=-1,beat=null,T=0,over=false,cam=null,aim=[0,1,6],drift=0,ducked=false;
 const top=()=>size()*.72*.604;
 const f={a,cut,still:quiet,flash:0,black:0,white:0,red:0,grade:0,soul:null,rift:null,close:false,
  get top(){return top()},
  sound:(name,o)=>sound(name,o),
  mute(on){if(on!==ducked){ducked=on;duck(on);if(!on)music('story')}},
  extra(id,x,to,sp){const p={id,x,to,sp,f:1,cy:id};extras.push(p);return p},
  clearExtras(){extras.length=0},
  jump(c){aim=c;cam=null},
  put(k,x,face){return Object.assign(a[k]||={k,a:1,hop:9,tilt:0,pose:'',cy:0},{x,to:x,f:face,a:1,into:false})},
  go(k,x,sp=1.4){const o=a[k];o.to=x;o.sp=sp;o.end=null;if(quiet&&!o.into)o.x=x}};
 const list=SCRIPT[id](f);cut.lift=id==='cong'?top():0;
 function end(){
  if(over)return;over=true;f.mute(false);s.cut=null;delete root.dataset.phim;root.dataset.noi='';text.style.transform='';done();
 }
 function next(tap){
  if(over)return;
  if(tap&&beat&&!beat.w)return; // nhịp im: để cảnh diễn trọn, muốn bỏ thì có nút Bỏ qua
  if(tap&&T<.16)return;
  if(beat&&!beat.w){beat.tick?.(beat.hold)} // chốt đúng tư thế cuối
  if(++i>=list.length)return end();
  beat=list[i];T=0;drift=0;aim=beat.cam;if(beat.cut||quiet)cam=null;
  root.dataset.phim=i?'dien':'mo';root.dataset.noi=beat.w==='-'?'ke':beat.w||'im';
  beat.on?.();
  if(beat.w){
   text.querySelector('b').textContent=NAME[beat.w]||'';text.querySelector('small').textContent='';
   text.querySelector('p').textContent=beat.t;
   const o=a[beat.w==='quai'?'duy':beat.w];if(o)o.hop=0;
   const b=[...root.querySelectorAll('[data-do=next]')][0];b.textContent=beat.nut||(i===list.length-1&&id==='cong'?'Đánh ›':'Tiếp ›');b.focus({preventScroll:true});
   text.style.visibility='hidden';
  }
 }
 function move(o,dt){
  const d=o.to-o.x;o.moving=abs(d)>.012&&!!o.sp;
  if(!o.moving){if(o.end){const e=o.end;o.end=null;e()}return}
  const st=quiet?d:Math.sign(d)*min(abs(d),o.sp*dt);o.x+=st;o.cy=(o.cy||0)+abs(st)*1.35;
  if(!o.keep)o.f=Math.sign(d);
 }
 // Khe không gian: mép rách lởm chởm, nhìn qua thấy phố ghép bằng mặt phẳng của bản Low Poly.
 const JAG=[[.08,1],[.5,.86],[.3,.7],[.82,.55],[.62,.4],[1,.22],[.55,.1],[.2,0],[-.25,.02],[-.5,.16],[-.9,.3],[-.55,.46],[-.95,.62],[-.35,.76],[-.45,.9]];
 function riftPath(c,x,y,w,h){c.beginPath();for(const [u,v] of JAG)c.lineTo(x+u*w,y-v*h);c.closePath()}
 // Chuyến ghe về nhà: chỉ là một ngọn đèn dưới bến, sau lan can.
 function denGhe(c,y,t){
  const x=480+2.75*U,b=y-.4*U+sin(t*1.1)*2.4,g=c.createRadialGradient(x,b-26,2,x,b-26,.95*U);g.addColorStop(0,'rgba(255,190,96,.62)');g.addColorStop(1,'rgba(255,160,60,0)');c.fillStyle=g;c.fillRect(x-U,b-U-26,U*2,U*2);
  c.save();c.beginPath();c.rect(x-U*2,y-U*2,U*4,U*1.63);c.clip();c.lineJoin='round';const v=(col,...a)=>{c.beginPath();for(let n=0;n<a.length;n+=2)c.lineTo(x+a[n],b+a[n+1]);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#120e0e';c.lineWidth=2.6;c.stroke()};
  v('#4a2f1f',-62,-6,-44,8,40,8,64,-10,44,-3,-42,-1);v('#6d3322',-30,-3,-30,-22,18,-22,18,-3);c.strokeStyle='#120e0e';c.lineWidth=3;c.beginPath();c.moveTo(34,0);c.moveTo(x+34,b-4);c.lineTo(x+34,b-44);c.stroke();
  c.fillStyle='#ffd98a';c.beginPath();c.ellipse(x+34,b-46,5.5,7.5,0,0,7);c.fill();c.stroke();
  c.strokeStyle='#c8371f';c.lineWidth=2;c.beginPath();c.moveTo(x-56,b-4);c.quadraticCurveTo(x-74,b+4,x-86,b-8);c.stroke();c.restore();
  // song lan can che trước ghe
  for(let n=-6;n<=6;n++){const u=x+n*.1*U;c.strokeStyle='#0d1210';c.lineWidth=4.4;c.beginPath();c.moveTo(u,y-.37*U);c.lineTo(u,y-.72*U);c.stroke();c.strokeStyle='#5a5638';c.lineWidth=1.5;c.stroke()}
 }
 function drawRift(c,y){
  const r=f.rift;if(!r||r.k<=.01)return;
  const x=480+r.x*U,h=2.25*U*(.55+.45*r.k),w=.72*U*r.k,t=quiet?0:s.clock,by=y+6;
  c.save();
  const g=c.createRadialGradient(x,by-h/2,10,x,by-h/2,h*.95);g.addColorStop(0,'rgba(178,255,150,'+.55*r.k+')');g.addColorStop(1,'rgba(120,220,120,0)');
  c.fillStyle=g;c.fillRect(x-h,by-h*1.5,h*2,h*2);
  c.save();riftPath(c,x,by,w,h);c.clip();
  const sky=c.createLinearGradient(0,by-h,0,by);sky.addColorStop(0,'#5fb6b0');sky.addColorStop(.55,'#ffd79a');sky.addColorStop(1,'#e98d58');c.fillStyle=sky;c.fillRect(x-w,by-h,w*2,h);
  const tri=(col,...p)=>{c.fillStyle=col;c.beginPath();for(let n=0;n<p.length;n+=2)c.lineTo(x+p[n]*U,by-p[n+1]*U);c.fill()};
  tri('#3f8a83',-.9,.3,-.4,1.25,.1,.3);tri('#2f6d69',-.4,1.25,-.12,.3,.1,.3);tri('#4c9b8c',0,.3,.5,1.05,.95,.3);tri('#38786f',.5,1.05,.7,.3,.95,.3);
  tri('#b64f33',-.55,.2,-.55,.72,-.2,.8,-.2,.2);tri('#86361f',-.2,.2,-.2,.8,0,.68,0,.2);tri('#e8b04b',.14,.2,.14,.56,.44,.6,.44,.2);tri('#b27e2a',.44,.2,.44,.6,.6,.52,.6,.2);
  tri('#6f9a4b',-1,0,-1,.3,.2,.24,.1,0);tri('#557c3b',.1,0,.2,.24,1,.32,1,0);
  c.restore();
  riftPath(c,x,by,w,h);c.lineJoin='miter';c.lineWidth=11;c.strokeStyle='#0d1a12';c.stroke();c.lineWidth=5.5;c.strokeStyle='#a8f28a';c.stroke();c.lineWidth=1.8;c.strokeStyle='#fbffe9';c.stroke();
  for(let n=0;n<11;n++){const v=(n*.37+t*.5)%1,ang=n*2.4,R=w*.6+v*U*.9,px=x+cos(ang)*R,py=by-h/2+sin(ang)*R*1.25,z=(1-v)*9*r.k;
   c.fillStyle=n%3?'#a8f28a':'#ffd79a';c.beginPath();c.moveTo(px,py-z);c.lineTo(px+z*.9,py+z*.6);c.lineTo(px-z*.8,py+z*.7);c.fill()}
  c.restore();
 }
 function person(c,o,y){
  if(!o||o.a<=0)return;
  const k=o.k,evo=k==='duy'&&o.evo,t=quiet?1.4:s.clock,h=U*(evo?TALL.quai:TALL[k]);
  let x=480+o.x*U,by=y,sc=1,alpha=o.a;
  const hop=!quiet&&o.hop<.3?sin(o.hop/.3*PI)*U*.045:0;
  if(o.into&&f.rift){const n=clamp(1-(abs(o.x-f.rift.x))/.55);sc=1-.42*n;alpha*=1-soft(n*1.05);by-=n*U*.2}
  if(alpha<=0)return;
  // Chui qua mép cổng thì khom người.
  const duck=o.moving&&k!=='boss'&&k!=='tu'&&abs(o.x)<.95&&cut.lift<U*1.05?.2:0;
  c.save();c.globalAlpha=alpha;
  c.fillStyle='#07050399';c.beginPath();c.ellipse(x,y+3,h*(k==='boss'?.33:.26),U*.05,0,0,7);c.fill();
  if(o.pose==='hold'&&!quiet)x+=sin(t*47)*1.1;
  c.translate(x,by+4-hop);c.rotate((o.tilt||0)+duck*o.f);c.scale(sc,sc*(1-duck*.35));
  if(k==='boss')G.Q16Moc?.draw(c,{height:h,face:o.f,move:o.moving?'run':o.pose||'idle',time:t,progress:clamp(T/.5)*.6,cycle:o.cy*.5,still:quiet});
  else if(k==='tu')G.V10Residents?.draw(c,0,0,h,57,t,o.moving,o.f,o.pose==='hold'?(o.warm?'warm':'hold'):undefined);
  else if(k==='nho')G.V10Residents?.draw(c,0,0,h,6,t,o.moving,o.f);
  else G.Q15Team?.draw(c,{i:{duy:0,dung:1,linh:2}[k],evo,height:h,poseOnly:true,time:t+(k==='linh'),face:o.f,move:o.moving&&!o.keep?'run':o.pose||'idle',cycle:o.cy,progress:.35,step:1,run:1,skin:'original'});
  c.restore();
 }
 function frame(dt){
  if(over)return;
  const H=size(),y=H*.72;T+=dt;
  const slow=quiet?0:beat.slow||1,sd=dt*slow;
  s.clock+=sd;
  beat.tick?.(T);if(over)return;
  if(!beat.w&&T>=(quiet?1.5:beat.hold)){next();if(over)return}
  cut.jolt=quiet?0:max(0,cut.jolt-dt*2.6);cut.dust=max(0,cut.dust-dt*.7);
  const flow=quiet?dt:sd;
  for(const o of Object.values(a)){o.hop+=dt;if(o.by){const m=a[o.by];o.x=m.x+m.f*.17;o.f=m.f;o.moving=false}else move(o,flow)}
  for(const o of extras)move(o,flow);
  if(f.close&&f.rift&&!f.white)f.rift.k=max(.55,f.rift.k-dt*.09);
  f.flash=max(0,f.flash-dt*7);f.red=max(0,f.red-dt*1.5);if(f.soul!=null)f.soul+=quiet?9:dt*.42;
  // Máy quay
  drift=min(1,drift+dt/9);
  const span=aim[2]*(1-(quiet?0:.07*drift)),zoom=max(1,min(960/(span*U),H/(span*.62*U))),want=[480+aim[0]*U,y-aim[1]*U,zoom];
  if(!cam)cam=want;else{const k=1-Math.exp(-dt*3.1);cam=cam.map((v,n)=>v+(want[n]-v)*k)}
  const z=cam[2],cx=clamp(cam[0],480/z-9,960-480/z+9),cy=clamp(cam[1],H/2/z,H-H/2/z);
  const c=ctx;
  c.save();c.translate(480,H/2);c.scale(z,z);c.translate(-cx,-cy);
  s.scene=0;arena.paint(c,s,H,quiet);
  if(f.ghe!=null)denGhe(c,y,quiet?0:s.clock);
  drawRift(c,y);
  const walk=o=>{if(o.x>3.95||o.x<-3.95)return;c.fillStyle='#07050388';c.beginPath();c.ellipse(480+o.x*U,y+3,U*.22,U*.045,0,0,7);c.fill();G.V10Residents?.draw(c,480+o.x*U,y+4,U*(o.id===6?.62:.93),o.id,quiet?1:s.clock,o.moving,o.f)};
  extras.filter(o=>!o.front).forEach(walk);
  if(a.nho?.by){c.save();c.translate(0,-U*.3);person(c,a.nho,y);c.restore()}
  for(const k of ['boss','dung','linh','nho','duy','tu'])if(!(k==='nho'&&a.nho?.by))person(c,a[k],y);
  extras.filter(o=>o.front).forEach(walk);
  if(f.soul!=null&&f.soul<1.25){
   const k=soft(f.soul/1.2),px=480+(.1+.35*sin(k*4)*(1-k))*U,py=y-(.15+k*3.1)*U,r=U*(.34-.12*k),g=c.createRadialGradient(px,py,1,px,py,r);
   g.addColorStop(0,'rgba(240,255,220,.95)');g.addColorStop(.25,'rgba(168,242,138,.7)');g.addColorStop(1,'rgba(120,220,110,0)');c.fillStyle=g;c.fillRect(px-r,py-r,r*2,r*2);
   for(let n=1;n<8;n++){const kk=soft(max(0,f.soul-n*.035)/1.2);c.fillStyle='rgba(190,250,160,'+(.5-n*.06)+')';c.beginPath();c.arc(480+(.1+.35*sin(kk*4)*(1-kk))*U+sin(n*9)*3,y-(.15+kk*3.1)*U,max(.6,3.6-n*.4),0,7);c.fill()}
  }
  c.restore();
  // Lớp phim: tông lạnh sau khi bà mất, viền tối, chớp, đen.
  const wash=(col,al)=>{if(al>0){c.globalAlpha=al;c.fillStyle=col;c.fillRect(-2,-2,964,H+4);c.globalAlpha=1}};
  if(f.grade)wash('#0b1c2c',.3*f.grade);
  const v=c.createRadialGradient(480,H*.52,H*.34,480,H*.52,max(560,H*.72));v.addColorStop(0,'rgba(5,3,2,0)');v.addColorStop(1,'rgba(5,3,2,.62)');c.fillStyle=v;c.fillRect(-2,-2,964,H+4);
  wash('#a81f10',quiet?0:f.red*.45);wash('#fff6dc',f.flash);wash('#050302',f.black);wash('#c9ffb0',f.white);
  if(innerWidth/innerHeight>=.93){c.fillStyle='#050302';c.fillRect(-2,-2,964,H*.075);c.fillRect(-2,H*.925,964,H*.09)}
  // Bong bóng đi theo đầu người nói, sau khi máy đã đặt xong khung.
  if(beat.w){
   text.style.visibility=T>(beat.w==='-'?.15:.22)?'visible':'hidden';
   const r=root.querySelector('canvas').getBoundingClientRect(),w=text.offsetWidth,bh=text.offsetHeight;
   if(beat.w==='-'){const ty=min(innerHeight-bh-innerHeight*.1,r.bottom-bh-r.height*(innerWidth/innerHeight<.93?-.02:.1));text.style.transform='translate('+((innerWidth-w)/2).toFixed(1)+'px,'+ty.toFixed(1)+'px)'}
   else{const k=beat.w==='quai'?'duy':beat.w,o=a[k],hx=480+o.x*U,hy=y-U*(k==='duy'&&o.evo?TALL.quai:TALL[k])-(k==='tu'&&o.pose==='hold'?6:0);
    const x=r.left+((hx-cx)*z+480)/960*r.width,by=r.top+((hy-cy)*z+H/2)/H*r.height;
    const left=max(10,min(innerWidth-w-10,x-w/2)),ty=max(innerHeight*.1,by-bh-20);
    text.style.transform='translate('+left.toFixed(1)+'px,'+ty.toFixed(1)+'px)';text.style.setProperty('--duoi',max(26,min(w-26,x-left)).toFixed(1)+'px')}
  }
 }
 next();
 return {frame,next:()=>next(true),end,get beat(){return i},get total(){return list.length},get silent(){return !beat?.w}};
}
G.Q34Canh=Object.freeze({play});
})();
