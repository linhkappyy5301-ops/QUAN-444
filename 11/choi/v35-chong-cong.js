/* Bà Tư chống cổng · Kẻ Gác Cổng. Bảy Móc kéo chốt để khóa đường, không nhằm giết người.
   Máy quay đứng phía an toàn nhìn vào: người mắc kẹt ở SAU song cổng, trên cây cầu đang gãy; ai qua được thì bước về phía mình.
   U = chiều cao QUÁI! lêDUY. Toạ độ người: x ngang (U), d chiều sâu (0 ngay dưới cổng, 1 cuối cầu, âm là phía mình).
   Vật Bà Tư giữ luôn quấn khăn: tên và hình của nó còn chờ duyệt, nên cảnh này không vẽ và không gọi tên. */
(()=>{
'use strict';
const G=globalThis,{sin,cos,min,max,abs,PI,exp}=Math,U=132,GATE=282,TAY=122;
const kep=(v,a=0,b=1)=>max(a,min(b,v)),em=v=>{v=kep(v);return v*v*(3-2*v)};
const TEN={tu:'Bà Tư',nho:'Đứa nhỏ',duy:'QUÁI! lêDUY',linh:'Phương Linh',dung:'Anh Dũng',boss:'Bảy Móc'};
const CAO={duy:1,dung:.971,linh:.959,tu:.9,nho:.6,boss:1.55};
// Phối cảnh: càng sâu càng nhỏ và càng cao trên khung.
const nho=d=>1/(1+1.08*d),len=d=>1.45*(1-nho(d));

function kich(f,quiet){
 const {a,o,dat,di,cong}=f,tieng=f.tieng;
 const dan=[];
 const them=(id,x,d)=>{const p=dat('d'+dan.length,x,d,1);p.id=id;dan.push(p);return p};
 return [
 {w:'-',t:'Qua khỏi cổng này là ra bến ghe. Đêm nay có chuyến về nhà.',cam:[0,1.35,5.6],on(){
   dat('duy',1.28,-.1,-1);dat('linh',1.95,-.05,-1);dat('dung',-1.5,-.12,1);dat('tu',-.3,.3,1);dat('nho',.12,.36,-1);
   for(const [i,id] of [[0,0],[1,5],[2,1]]){const p=them(id,(i%2?.18:-.16),.1+i*.26);di(p,i%2?-4.6:4.6,-.12,.62);p.roi=true}
   [[9,-.2,.66],[27,.2,.74],[20,-.12,.84],[28,.16,.92]].forEach(([id,x,d])=>them(id,x,d));
   tieng.nen('mua',.16);tieng.nhac('ba-tu',.5)}},
 {w:'dung',t:'Bà Tư, nhìn qua con cái coi! Qua cổng này là biết bà về nhà với tụi con được không đó nghen.',cam:[-.75,.95,3.3]},
 {w:'tu',t:'Bên đó có chợ sáng không con?',cam:[-.1,1.15,2.3],on(){a.tu.f=1}},
 {w:'linh',t:'Dạ có. Năm giờ là đông nghẹt rồi bà.',cam:[1.35,.85,2.6]},
 {w:'tu',t:'Vậy đi lẹ cho kịp.',cam:[-.1,1.1,2],on(){a.tu.goi=1}},
 {giay:2.6,cam:[-.14,1.02,1.35],on(){a.tu.goi=1;f.ngo=1}},
 // Con mắt tối đi vì có kẻ đứng chắn. Nhạc rút từng nốt.
 {giay:3.4,cam:[0,1.55,3.6],on(){f.ngo=0;tieng.nhac(null);dat('boss',0,1.32,1).a=0;tieng.keu('xich',.5)},tick(t){
   a.boss.a=em((t-.5)/1.2);if(t>1.3&&!o.r){o.r=1;tieng.keu('nghien',.45);f.rung=.5;for(const p of dan)if(!p.roi)p.f=-1;a.nho.f=1}}},
 {w:'nho',t:'Bà ơi, cầu rung.',cam:[0,1.2,2.4],on(){a.tu.f=1}},
 {w:'boss',t:'Có lệnh giữ cổng. Đừng bước qua nữa!',cam:[0,1.32,1.5],cat:true},
 // Bảy Móc siết chốt khóa lối. Hắn không lường được sức chịu của cơ cấu đã hỏng.
 {giay:3.2,cam:[0,1.15,4],on(){a.boss.the='wind';cong.keo=.4;tieng.keu('xich',.8)},tick(t){
   if(t>.55&&!o.k){o.k=1;a.boss.the='attack';cong.keo=1;tieng.keu('dut',.9);di('tu',0,0,3.4)}
   const k=kep((t-.75)/.42);cong.cao=f.dinh+(TAY-f.dinh)*k*k;
   if(k===1&&!o.d){o.d=1;tieng.keu('sap',.5);f.rung=1;f.bui=1;Object.assign(a.tu,{x:0,d:0,tx:0,td:0,the:'hold',f:-1,goi:0});f.den=.22;f.loe=1;cong.keo=.3}
   if(t>1.3)f.den=quiet?.13:.13+.05*sin(t*19)*sin(t*7);
   if(t>1.9)a.boss.the='idle'}},
 {w:'duy',t:'Bà! Buông ra, nó đè bà bây giờ!',cam:[.65,.85,2.9],on(){di('duy',.95,-.1,1.6)}},
 {w:'tu',t:'Trên cầu còn năm người kìa con.',cam:[0,1.15,3],on(){tieng.nen('nghien',.13)}},
 // Mắt Nâu nhìn từng người. Mắt Xanh nhìn cả đám. Hai khung, không lời.
 {giay:1.9,cam:[-.035,.655,.52],cat:true,on(){a.tu.f=-1},tick(t){a.tu.nga=.03*em(t/1.9)}},
 {giay:1.7,cam:'mat',cat:true,on(){f.an=true;tieng.nhac('mat-xanh',.3)},tick(t){if(t>1.68){f.an=false}}},
 // Vì sao phải mở cổng: cầu gãy dần từ đầu bên kia, đường duy nhất là chui qua đây.
 {giay:3.4,cam:[0,1.15,3.2],cat:true,on(){f.an=false;a.tu.nga=0;tieng.nhac(null)},tick(t){f.gay=.36*em(t/2.8);cong.cao=TAY-15*em((t-1)/2);a.tu.quy=.1*em((t-1)/2);if(t>.3&&!o.g){o.g=1;tieng.keu('dut',.6);f.rung=.5}
   if(t>1.5&&!o.g2){o.g2=1;tieng.keu('dut',.45);f.rung=.4}
   dan.filter(p=>!p.roi).forEach((p,i)=>{if(t>.6&&!p.don){p.don=1;di(p,p.x*.9,.24+i*.085,.4)}})}},
 {w:'duy',t:'Vậy con đỡ với bà.',cam:[.3,.95,2.7],on(){di('duy',.27,.005,2.2);a.duy.xong=()=>{Object.assign(a.duy,{f:1,nga:-.07});f.noi=1;tieng.keu('nghien',.4)}},tick(t){
   if(f.noi){cong.cao+=(TAY-cong.cao)*.05;a.tu.quy*=.93;f.den+=(.55-f.den)*.03;f.qt=min(.6,f.qt+.01)}}},
 {w:'tu',t:'Đừng run. Dựa vô lưng bà.',cam:[.12,.85,1.75],on(){a.tu.cuoi=1;tieng.nhac('ba-tu',.34)},tick(){f.den+=(.7-f.den)*.03;cong.cao=TAY;a.tu.quy=0}},
 // Người chơi giữ cùng bà. Thả tay thì đèn hẹp lại, cổng chùng xuống, người trên cầu khựng.
 {giu:true,cam:[0,1.12,3.5],on(){a.tu.cuoi=0;f.tiendo=0;f.hang=[...dan.filter(p=>!p.roi),a.nho]},tick(t,dt){
   const g=f.dangGiu,muc=g?1:.28;f.den+=(muc-f.den)*min(1,dt*3.2);cong.cao+=((g?TAY+5:TAY-16)-cong.cao)*min(1,dt*3);
   a.tu.quy+=((g?0:.12)-a.tu.quy)*min(1,dt*3);f.qt=min(1,f.qt+(g?.09:-.03)*dt);
   f.tiendo+=dt*(g?1:.4);                        // buông luôn thì vẫn qua, chỉ chậm: không ai bị kẹt ở đây
   f.hang.forEach((p,i)=>{if(!p.chay&&f.tiendo>.3+i*1.15){p.chay=1;di(p,i===4?-.98:i%2?-4.6:4.6,i===4?-.12:-.15,1.25);tieng.keu('buoc',.35)}
    if(p.chay)p.toc=(g||p.d<.04?1:.35)*(p.d<.04?1.35:.95)});
   return f.hang.every(p=>p.chay&&p.d<-.09)}},
 {w:'dung',t:'Đủ năm người rồi! Duy, ra đi em!',cam:[-.55,.95,3.4],on(){f.dangGiu=true;f.den=1;cong.cao=TAY;a.tu.quy=0;a.dung.f=1;tieng.nhac(null)}},
 {w:'duy',t:'Bảy! Dưới này còn người!',cam:[.1,1.25,3],on(){a.duy.f=-1}},
 {w:'boss',t:'Chốt kẹt rồi! Tao đang ghìm! Đừng buông!',cam:[0,1.32,1.35],cat:true,on(){f.an=true;a.boss.the='wind';cong.keo=0}},
 // Cơ cấu gãy dù Bảy Móc đang ghìm; đây là hậu quả ngoài dự tính, không phải một cú hành quyết.
 {giay:4.6,cam:[.06,.62,1.7],cat:true,on(){f.an=false;a.duy.f=1;a.duy.nga=-.07;a.boss.the='wind';cong.keo=0;f.rung=.7;tieng.keu('dut',.7)},tick(t){
   const k=em((t-1.1)/.5)-em((t-2.2)/.45);a.tu.x=-.13*k;a.tu.tx=a.tu.x;f.den=.86-.62*k;cong.cao=TAY-17*k;a.tu.quy=.11*k;
   if(t>1.5&&!o.n){o.n=1;tieng.keu('nghien',.7);f.rung=.35}}},
 {w:'duy',t:'Con đếm tới ba, bà với con chạy chung nghen.',cam:[.14,.86,1.9],on(){f.den=.86;cong.cao=TAY;a.tu.quy=0}},
 {w:'tu',t:'Ừ. Đếm đi con.',cam:[0,.76,.95],cat:true,on(){a.tu.cuoi=2;a.tu.f=1}},
 {w:'duy',t:'Một.',cam:[.2,.84,1.75],cat:true,on(){tieng.keu('not1',.6)}},
 {w:'duy',t:'Hai.',cam:[.2,.84,1.6],ngan:.95,on(){tieng.keu('not2',.6)}},
 // Bà hất Duy ra. Máy theo Duy, không quay theo bà. Đèn khép, một tiếng sập, rồi chỉ còn yên lặng.
 {giay:3.6,cam:[.6,.5,2.9],on(){f.dangGiu=false;f.noi=0;tieng.keu('hat',.5);a.tu.f=1;a.tu.nga=.2;Object.assign(a.duy,{the:'hit',nga:.3,f:-1});di('duy',1.12,-.14,2.3);a.duy.khoa=true;a.duy.xong=()=>{a.duy.the='';a.duy.quy=1;a.duy.nga=0;a.duy.toi=1}},tick(t){
   const k=kep((t-.62)/.17);f.den=.86*(1-em(t/.75));cong.cao=TAY*(1-k*k);
   if(k===1&&!o.s){o.s=1;tieng.keu('sap',1);tieng.im();f.rung=1.3;f.bui=1;a.tu.a=0;f.lanh=1;f.qt=.12;cong.keo=0;cong.non=0;a.boss.the='idle';
    dat('linh',1.95,-.06,-1);dat('dung',-1.75,-.1,1);dat('nho',-.98,-.12,1);dan.forEach((p,i)=>dat('d'+i,i%2?2.9+i*.2:-2.7-i*.2,.0,i%2?-1:1))}
   if(o.s)cong.non=kep((t-1)/1.9)}},
 {giay:3.2,cam:[.68,.22,2.2],cham:.7,on(){cong.non=1}},
 {w:'boss',t:'Không… Tao chỉ khóa lối thôi mà…',cam:[0,1.28,1.9],cat:true,on(){a.boss.the='idle';tieng.nen('mua',.10)}},
 {w:'nho',t:'Bà ơi?',cam:[-.6,.2,2.4]},
 // Linh tới sát song cổng, đưa tay qua, rồi rút về. Anh Dũng hạ máy. Không ai nói gì.
 {giay:5.2,cam:[.35,.45,3],on(){di('linh',.42,-.04,.62)},tick(t){a.linh.nga=-.2*(em((t-2.4)/.8)-em((t-4)/.8));a.dung.nga=.09*em((t-3.6)/1)}},
 {w:'linh',t:'Bà… không còn mạch nữa.',cam:[.42,.74,2],on(){a.linh.f=1}},
 {w:'dung',t:'Duy, coi anh. Đừng lao vô nó một mình.',cam:[-.75,.78,3]},
 {w:'nho',t:'Bà nói đi lẹ cho kịp mà.',cam:[-.62,.2,1.7]},
 {giay:3.4,cam:[1.18,.05,1.05],on(){a.duy.goi=1;f.ngo=1}},
 {w:'duy',t:'Tới ba rồi… bà ơi.',cam:[1.25,.15,1.5],cham:.7,on(){tieng.keu('not3',.6)}},
 // Đứa nhỏ kéo áo, Duy không nghe. Mầm của Ngày 29 nằm ở đây.
 {giay:5.6,cam:[.45,.55,3.6],on(){f.ngo=0;di('nho',.74,-.17,.5);a.boss.f=-1;di('boss',-.9,1.32,.16)},tick(t){
   f.qt=.12+.88*em((t-1.6)/2.6);if(t>.7){a.duy.quy=1-em((t-.7)/1.1);a.duy.goi=0}
   // Giảm chuyển động vẫn giữ động tác níu áo cho tới lúc Duy biến hình.
   a.nho.nga=quiet?(t>3&&t<4.5?.06:0):(t>3?.09*sin((t-3)*7)*exp(-(t-3)*.8):0);
   if(t>4.5&&!o.e){o.e=1;a.duy.evo=true;f.loeDo=1;tieng.nhac('save',.62);tieng.keu('nghien',.3)}}}
 ];
}

function quyGoi(c,p,h){ // chân gập: đùi đưa tới, cẳng chân và giày nằm ra sau
  const v=(col,...a)=>{c.beginPath();for(let n=0;n<a.length;n+=2)c.lineTo(a[n]*h*p.f,-a[n+1]*h);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#140f0e';c.lineWidth=h*.017;c.lineJoin='round';c.stroke()};
  v('#40351f',-.13,.21,.12,.21,.1,.0,-.12,.0);v('#33291d',-.1,.2,-.02,.02,-.27,.0,-.3,.075,-.17,.1);v('#2a2119',-.24,.085,-.24,-.005,-.36,-.005,-.35,.1);
  v('#54462c',-.125,.225,-.02,.262,.1,.25,.185,.215,.2,.165,.15,.125,.02,.1,-.1,.11);
  c.strokeStyle='#1d160ecc';c.lineWidth=h*.007;for(let n=0;n<9;n++){const u=-.09+n*.03;c.beginPath();c.moveTo(u*h*p.f,-(.205-.004*n)*h);c.lineTo((u+.035)*h*p.f,-(.15-.004*n)*h);c.stroke()}c.strokeStyle='#8a734a';c.lineWidth=h*.008;c.beginPath();c.moveTo(-.02*h*p.f,-.25*h);c.lineTo(.12*h*p.f,-.235*h);c.lineTo(.18*h*p.f,-.205*h);c.stroke();v('#43361f',.2,.19,.2,.02,.1,.01,.1,.14);v('#2a2119',.09,.055,.24,.045,.26,-.01,.08,-.012);
 }
function play({root,ctx,arena,s,size,quiet,tieng,done}){
 const cong=s.cut={h:GATE,lift:9999,pull:0,hat:null,box:false,jolt:0,dust:0,cao:0,keo:0,non:null};
 const a={},cacNguoi=[],q=x=>root.querySelector(x),bong=q('.text111'),nut=q('[data-do=next]');
 const f={a,o:{},cong,tieng,den:0,qt:0,noi:0,gay:0,rung:0,bui:0,loe:0,loeDo:0,lanh:0,ngo:0,dangGiu:false,
  mat:.36,an:false,get dinh(){return size()*.72*.604}};
 f.dat=(k,x,d,face)=>{const p=a[k]||=(cacNguoi.push(k),{k,cy:0,hop:9});return Object.assign(p,{x,d,tx:x,td:d,f:face,a:1,nga:0,quy:0,the:'',khoa:false,xong:null,toc:0})};
 f.di=(k,x,d,toc)=>{const p=typeof k==='string'?a[k]:k;Object.assign(p,{tx:x,td:d,toc});if(quiet)Object.assign(p,{x,d})};
 const ds=kich(f,quiet);cong.cao=f.dinh;
 let i=-1,b=null,T=0,het=false,cam=null,troi=0;
 function end(){if(het)return;het=true;tieng.het();s.cut=null;delete root.dataset.phim;root.dataset.noi='';bong.style.transform='';nut.textContent='Tiếp ›';done()}
 function next(tap){
  if(het)return;
  if(tap&&(!b?.w||T<.18))return;
  if(b&&!b.w&&!b.giu)b.tick?.(b.giay,0);
  if(++i>=ds.length)return end();
  b=ds[i];T=0;troi=0;for(const k in f.o)delete f.o[k];if(b.cat||quiet)cam=null;
  root.dataset.phim=i?'dien':'mo';root.dataset.noi=b.giu?'giu':b.w==='-'?'ke':b.w||'im';
  b.on?.();
  if(b.w){q('.text111 b').textContent=TEN[b.w]||'';q('.text111 small').textContent='';q('.text111 p').textContent=b.t;bong.style.visibility='hidden';if(a[b.w])a[b.w].hop=0}
  nut.textContent=b.giu?'GIỮ':'Tiếp ›';nut.focus?.({preventScroll:true});
 }
 const P=(x,d)=>{const n=nho(d);return [480+x*n*U,size()*.72-len(d)*U,n]};
 function buoc(p,dt){
  const dx=p.tx-p.x,dd=p.td-p.d,r=Math.hypot(dx,dd*2.1);p.chuyen=r>.012&&p.toc>0;
  if(!p.chuyen){if(p.xong){const e=p.xong;p.xong=null;e()}return}
  const st=quiet?1:min(1,p.toc*dt/r);p.x+=dx*st;p.d+=dd*st;p.cy+=p.toc*dt*1.5;if(!p.khoa&&abs(dx)>.03)p.f=Math.sign(dx);
 }
 const vat=(c,x,y,r,sang)=>{ // bọc khăn rằn, có chút sáng bên trong
  const g=c.createRadialGradient(x,y,0,x,y,r*4.6);g.addColorStop(0,'rgba(255,196,96,'+.75*sang+')');g.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=g;c.fillRect(x-r*5,y-r*5,r*10,r*10);
  c.fillStyle='#140f0e';c.beginPath();c.ellipse(x,y,r*1.2,r*1.06,0,0,7);c.fill();c.fillStyle='#a63a1d';c.beginPath();c.ellipse(x,y,r*.98,r*.84,0,0,7);c.fill();
  c.strokeStyle='#e8c48a';c.lineWidth=r*.13;for(const k of [-.4,.15]){c.beginPath();c.moveTo(x-r*.8,y+r*k);c.quadraticCurveTo(x,y+r*(k+.35),x+r*.8,y+r*k);c.stroke()}
  c.fillStyle='#140f0e';c.beginPath();c.moveTo(x-r*.5,y-r*1.5);c.lineTo(x+r*.55,y-r*1.45);c.lineTo(x,y-r*.6);c.fill();c.fillStyle='#c9512d';c.beginPath();c.moveTo(x-r*.3,y-r*1.36);c.lineTo(x+r*.34,y-r*1.32);c.lineTo(x,y-r*.76);c.fill()};
 // Sau khi cổng sập: Duy cúi mặt trong bóng tóc, một gối chống sàn. Hình gốc chỉ có một nét mặt nên dùng bóng thay cho vẻ mặt mới.
 let giay=null;
 function cuiDau(c,p,h,t,i){
  const K=2,W=Math.ceil(h*1.3*K*Math.min(3,cam?cam[2]:1)),q2=W/(h*1.3);giay||=document.createElement('canvas');if(giay.width!==W||giay.height!==W){giay.width=W;giay.height=W}
  const g=giay.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,W);g.setTransform(q2,0,0,q2,W/2,W*.95);
  G.Q15Team?.draw(g,{i,evo:false,height:h,sit:!i&&p.toi&&p.quy>.45?'quy':'',poseOnly:true,time:t,face:p.f,move:p.chuyen?'run':'idle',cycle:p.cy,progress:.35,step:1,run:1,skin:'original'});
  g.globalCompositeOperation='source-atop';
  if(i){g.fillStyle='rgba(14,16,20,.3)';g.fillRect(-h,-h*1.3,h*2,h*1.5)}
  else{const m=g.createRadialGradient(p.f*h*.05,-h*.79,h*.015,p.f*h*.03,-h*.8,h*.125);m.addColorStop(0,'rgba(16,10,9,.86)');m.addColorStop(.62,'rgba(16,10,9,.66)');m.addColorStop(1,'rgba(16,10,9,0)');g.fillStyle=m;g.fillRect(-h*.3,-h,h*.6,h*.4);
  const u=g.createRadialGradient(p.f*h*.062,-h*.752,0,p.f*h*.062,-h*.752,h*.062);u.addColorStop(0,'rgba(30,17,13,.97)');u.addColorStop(.55,'rgba(26,15,12,.85)');u.addColorStop(1,'rgba(20,12,10,0)');g.fillStyle=u;g.fillRect(-h*.2,-h*.84,h*.4,h*.16);}
  c.drawImage(giay,-h*.65,-h*1.3*.95,h*1.3,h*1.3);
 }
 function nguoi(c,k){
  const p=a[k];if(!p||p.a<=0)return;
  const [x0,y,n]=P(p.x,p.d);if(x0<-160||x0>1120)return;
  const t=quiet?1.4:s.clock,dan=p.id!=null,h=U*n*(dan?.93:k==='duy'&&p.evo?1.1:CAO[k]);
  let x=x0;const hop=!quiet&&p.hop<.3?sin(p.hop/.3*PI)*U*.04*n:0;
  c.save();c.globalAlpha=p.a*(k==='boss'?1:kep(1.12-p.d*.2));
  c.fillStyle='#07050399';c.beginPath();c.ellipse(x,y+3*n,h*.25,h*.05,0,0,7);c.fill();
  if(p.the==='hold'&&!quiet)x+=sin(t*43)*(.5+(1-f.den)*1.1);
  const quy=k==='duy'&&p.toi&&p.quy>.45; // 13.6: quỳ bằng chân thật trong tranh
  if(p.quy>0&&!quy){c.beginPath();c.rect(x-h,y-h*1.6,h*2,h*1.6+4*n);c.clip()}
  const chui=p.chuyen&&k!=='tu'&&k!=='boss'&&k!=='nho'&&abs(p.d)<.1&&abs(p.x)<.9&&cong.cao<U*1.1?.17:0;
  c.translate(x,y+4*n-hop+(quy?0:p.quy)*h*(k==='duy'&&p.toi?.2:.27));c.rotate((p.nga||0)+chui*p.f);
  if(k==='boss')G.Q16Moc?.draw(c,{height:h,face:p.f,move:p.chuyen?'run':p.the||'idle',time:t,progress:kep(T/.5)*.6,cycle:p.cy*.5,still:quiet});
  else if(k==='tu'){c.scale(p.f*h/172,h/172);const st=p.the==='hold'?(p.cuoi===2?'nhin':p.cuoi?'warm':'hold'):p.chuyen?'walk':'idle';G.V10Residents.print(c,57,(quiet?0:Math.floor(t*(p.chuyen?9.5:6)))/(p.chuyen?8:12)*2*PI,st,false)}
  else if(k==='nho'&&quiet&&f.lanh){
   // Print the held pose directly so a close-up never reuses a resized crowd tile.
   c.scale(p.f*h/172,h/172);G.V10Residents.print(c,6,0,'buon')
  }else if(dan||k==='nho')G.V10Residents.draw(c,0,0,h,dan?p.id:6,t+(p.id||0),p.chuyen,p.f,f.lanh&&!p.chuyen?'buon':undefined);
  else if(f.lanh&&!p.evo)cuiDau(c,p,h,t,{duy:0,dung:1,linh:2}[k]);
  else G.Q15Team?.draw(c,{i:{duy:0,dung:1,linh:2}[k],evo:!!p.evo,height:h,sit:quy?'quy':'',poseOnly:true,time:t+(k==='linh'),face:p.f,move:p.chuyen&&!p.khoa?'run':p.the||'idle',cycle:p.cy,progress:.35,step:1,run:1,skin:'original'});
  if(quy)c.translate(0,h*.2*p.quy);
  if(p.goi)vat(c,p.f*h*(k==='duy'?.12:.17),-h*(k==='duy'?.385:.45),h*(k==='duy'?.046:.058),.55+.35*sin(t*2.2)+(k==='duy'?-.25:0));
  if(k==='duy'&&f.qt>0&&!p.evo){const g=c.createRadialGradient(0,-h*.62,2,0,-h*.62,h*.3);g.addColorStop(0,'rgba(214,44,18,'+.34*f.qt*(.8+.2*sin(t*9))+')');g.addColorStop(1,'rgba(200,30,10,0)');c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(-h*.5,-h*1.1,h,h)}
  c.restore();
 }
 // Cầu treo sau cổng. Ván rớt dần từ đầu bên kia.
 function cau(c,y){
  const g=c.createLinearGradient(0,y-1.5*U,0,y);g.addColorStop(0,'rgba(8,16,11,0)');g.addColorStop(.35,'rgba(8,16,11,.9)');g.addColorStop(1,'#060a07');
  c.fillStyle=g;c.fillRect(480-.8*U,y-1.5*U,1.6*U,1.5*U);
  const N=15,line=(x,z,x2,z2,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,z);c.lineTo(x2,z2);c.stroke()};
  const cat=N*(1-f.gay);
  for(const m of [-1,1]){const [x1,y1]=P(m*.66,0),[x2,y2]=P(m*.66,1.22);line(x1,y1+3,x2,y2+2,6,'#0b0806');line(x1,y1,x2,y2,2.4,'#7b522f')}
  for(let k=N;k>=0;k--){
   const d=k/N*1.12,d2=(k+.9)/N*1.12,[x1,y1,n]=P(-.7,d),[x2]=P(.7,d),[x3,y3]=P(-.7,d2),[x4]=P(.7,d2);let dy=0,r=0,al=1;
   const roi=kep((k-cat)*.9);if(roi>0){dy=roi*roi*U*1.3;r=(k%2?1:-1)*roi*.5;al=1-roi}
   if(al<=0)continue;
   const mx=(x1+x2)/2,my=(y1+y3)/2;
   c.save();c.globalAlpha=al;c.translate(mx,my+dy);c.rotate(r);c.translate(-mx,-my);
   c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y1);c.lineTo(x4,y3);c.lineTo(x3,y3);c.closePath();c.fillStyle=k%3?'#33241a':'#3d2b1d';c.fill();c.strokeStyle='#0b0806';c.lineWidth=1.6*n;c.stroke();
   c.strokeStyle='#7b522f66';c.lineWidth=n;c.beginPath();c.moveTo(x1+3,y1-1.5*n);c.lineTo(x2-3,y1-1.5*n);c.stroke();
   c.fillStyle='#0b080666';for(let j=0;j<4;j++)c.fillRect(x1+(x2-x1)*(.06+(j*.29+k*.17)%.88),(y1+y3)/2,9*n,1.2*n);c.restore();
  }
  for(const m of [-1,1]){
   let px=null;
   for(let k=0;k<=4;k++){const d=k*.29,[x,z,n]=P(m*.72,d),hz=z-.58*U*n;line(x,z,x,hz,7*n,'#0b0806');line(x-n,z,x-n,hz,3*n,'#7b522f');
    if(px){const my=(px[1]+hz)/2+7*n;for(const [w,col] of [[4*n,'#0b0806'],[1.7*n,'#b0824b']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(px[0],px[1]);c.quadraticCurveTo((px[0]+x)/2,my,x,hz);c.stroke()}}px=[x,hz]}
  }
  const [bx,by,bn]=P(0,1.24);c.fillStyle='#0b0806';c.fillRect(bx-1.3*U*bn,by-3,2.6*U*bn,15*bn+3);c.fillStyle='#5e4029';c.fillRect(bx-1.27*U*bn,by-2,2.54*U*bn,7*bn);
 }
 // Đèn của bà mang hình nón lá: chóp chống vào mép cổng, vành trải ra che người bên dưới.
 function den(c,y){
  const k=f.den;if(k<=.02)return;
  const t=quiet?0:s.clock,cx=480+a.tu.x*U,cy=y-cong.cao-4,w=(.3+.98*k)*U,hh=(.12+.3*k)*U,al=kep(k*1.05)*(.93+.07*sin(t*5.3));
  c.save();c.globalCompositeOperation='lighter';
  const g=c.createRadialGradient(cx,cy+hh*.5,4,cx,cy+hh*.6,w*1.2);g.addColorStop(0,'rgba(196,112,44,'+.42*al+')');g.addColorStop(.6,'rgba(150,76,26,'+.15*al+')');g.addColorStop(1,'rgba(120,60,20,0)');c.fillStyle=g;c.fillRect(cx-w*1.4,cy-w,w*2.8,w*2.4);
  const vanh=v=>{c.beginPath();for(let n=-14;n<=14;n++){const u=n/14;c.lineTo(cx+w*v*sin(u*PI/2),cy+v*hh*(1+.13*cos(u*PI/2)))}};
  vanh(1);c.lineTo(cx,cy);c.closePath();const m=c.createLinearGradient(0,cy,0,cy+hh);m.addColorStop(0,'rgba(224,150,74,'+.3*al+')');m.addColorStop(1,'rgba(190,104,40,'+.1*al+')');c.fillStyle=m;c.fill();
  c.lineWidth=1;for(let n=-6;n<=6;n++){const u=n/6.4;c.strokeStyle='rgba(240,184,112,'+al*.2+')';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+w*sin(u*PI/2),cy+hh*(1+.13*cos(u*PI/2)));c.stroke()}
  for(const v of [.4,.72,1]){vanh(v);c.strokeStyle='rgba(238,176,100,'+al*(v===1?.75:.24)+')';c.lineWidth=v===1?2.4:1;c.stroke()}
  if(f.noi){const [dx,dy]=P(a.duy.x,a.duy.d);for(let n=0;n<9;n++){const v=(t*.75+n/9)%1,x=dx+(cx-dx)*v+sin(n*5)*4,z=dy-U*.62-v*U*.24+sin(v*PI)*-9;c.fillStyle=v<.5?'rgba(240,80,34,'+sin(v*PI)*.9+')':'rgba(214,132,62,'+sin(v*PI)*.9+')';c.beginPath();c.arc(x,z,2.3,0,7);c.fill()}}
  c.restore();
 }
 function frame(dt){
  if(het)return;
  const H=size(),y=H*.72;T+=dt;const sd=quiet?0:dt*(b.cham||1);s.clock+=sd;
  const xong=b.tick?.(T,dt);if(het)return;
  // Quiet changes the pose and camera, never the time available for the last pose.
  if(b.giu?xong===true:b.ngan?T>=b.ngan:!b.w&&T>=b.giay){next();if(het)return}
  for(const k of cacNguoi){a[k].hop+=dt;buoc(a[k],quiet?dt:sd)}
  f.rung=max(0,f.rung-dt*2.2);f.bui=max(0,f.bui-dt*.5);f.loe=max(0,f.loe-dt*2.5);f.loeDo=max(0,f.loeDo-dt*1.1);
  Object.assign(cong,{lift:cong.cao,pull:cong.keo,hat:cong.non,jolt:quiet?0:min(1,f.rung),dust:f.bui});
  if(a.boss?.a>0&&cong.keo>0){const [bx,by,n]=P(a.boss.x,a.boss.d);cong.ax=bx-480-.2*U*n;cong.ay=by-y-.95*U*n}else cong.ax=null;
  troi=min(1,troi+dt/10);
  const [ax,ay,sp]=b.cam==='mat'?[0,(.72-f.mat)*H/U,1.55]:b.cam,span=sp*(1-(quiet?0:.055*troi)),z0=max(1,min(960/(span*U),H/(span*.62*U))),muon=[480+ax*U,y-ay*U,z0];
  if(!cam)cam=muon;else{const k=1-exp(-dt*2.7);cam=cam.map((v,n)=>v+(muon[n]-v)*k)}
  const z=cam[2],cx=kep(cam[0],480/z-9,969-480/z),cy=kep(cam[1],H/2/z,H-H/2/z),c=ctx;
  c.save();c.translate(480,H/2);c.scale(z,z);c.translate(-cx,-cy);
  const theo=[...cacNguoi].sort((m,n)=>a[n].d-a[m].d);
  cong.an=f.an;cong.behind=()=>{if(b.cam==='mat')return;const p=G.Q38Rung?.day(c,cong.jolt,4)??cong.jolt*4;c.save();c.translate(sin(s.clock*46)*p,0);if(a.boss)nguoi(c,'boss');cau(c,y);for(const k of theo)if(k!=='boss'&&a[k].d>.02)nguoi(c,k);c.restore()};
  s.scene=0;arena.paint(c,s,H,quiet);
  if(!f.an)den(c,y);
  // Bên này ấm, bên kia lạnh: nhìn màu là biết phía nào an toàn.
  const am=c.createRadialGradient(480,y+.35*U,30,480,y+.35*U,3.3*U);am.addColorStop(0,'rgba(255,164,72,'+(f.lanh?.05:.2)+')');am.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=am;c.fillRect(-20,y-3.2*U,1000,H);
  if(!f.an){for(const k of theo)if(k!=='boss'&&a[k].d<=.02&&k!=='tu'&&k!=='duy')nguoi(c,k);
  if(a.duy?.d<-.05){nguoi(c,'tu');nguoi(c,'duy')}else{nguoi(c,'duy');nguoi(c,'tu')}}
  c.restore();
  const phu=(col,al)=>{if(al>0){c.globalAlpha=al;c.fillStyle=col;c.fillRect(-2,-2,964,H+4);c.globalAlpha=1}};
  if(f.lanh)phu('#0b1c2c',.28);
  const v=c.createRadialGradient(480,H*.52,H*.32,480,H*.52,max(560,H*.7));v.addColorStop(0,'rgba(5,3,2,0)');v.addColorStop(1,'rgba(5,3,2,'+(f.ngo?.86:.62)+')');c.fillStyle=v;c.fillRect(-2,-2,964,H+4);
  phu('#d99a56',quiet?0:f.loe*.3);phu('#a81f10',quiet?0:f.loeDo*.24);
  const doc=innerWidth/innerHeight<.93;
  if(!doc){c.fillStyle='#050302';c.fillRect(-2,-2,964,H*.075);c.fillRect(-2,H*.925,964,H*.09)}
  if(!b.w)return;
  bong.style.visibility=T>.24?'visible':'hidden';
  const r=root.querySelector('canvas').getBoundingClientRect(),w=bong.offsetWidth,bh=bong.offsetHeight;
  if(b.w==='-'){bong.style.transform='translate('+((innerWidth-w)/2).toFixed(1)+'px,'+min(innerHeight*.9-bh,r.bottom-bh-(doc?-14:r.height*.1)).toFixed(1)+'px)';return}
  const p=a[b.w],[hx,hy,n]=P(p.x,p.d),dau=hy-U*n*CAO[b.w]*(1-.27*p.quy)-(p.the==='hold'?6:0);
  const X=r.left+((hx-cx)*z+480)/960*r.width,Y=r.top+((dau-cy)*z+H/2)/H*r.height,le=max(10,min(innerWidth-w-10,X-w/2)),tr=max(innerHeight*.1,Y-bh-20);
  bong.style.transform='translate('+le.toFixed(1)+'px,'+tr.toFixed(1)+'px)';bong.style.setProperty('--duoi',max(26,min(w-26,X-le)).toFixed(1)+'px');
 }
 next();
 return {frame,next:()=>next(true),end,stop(){het=true;tieng.het()},giu(on){if(b?.giu)f.dangGiu=!!on},get canGiu(){return !!b?.giu},get beat(){return i},get total(){return ds.length},_f:f};
}
G.Q35Cong=Object.freeze({play,quyGoi});
})();
