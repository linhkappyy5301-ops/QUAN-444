/* 11.8 · Những cảnh đời thường với Bà Tư, trước khi cổng sập: ba lần ghé hàng xôi và một tối ngoài hiên.
   Phông là tranh đã duyệt (chợ, đảo Mắt Xanh). Người vẽ bằng đúng bộ nét trong game.
   U = chiều cao QUÁI! lêDUY. x tính từ giữa khung, y tính từ mặt đất lên. */
(()=>{
'use strict';
const G=globalThis,D=document,{sin,cos,min,max,abs,PI,exp}=Math,TAU=PI*2;
const kep=(v,a=0,b=1)=>max(a,min(b,v)),em=v=>{v=kep(v);return v*v*(3-2*v)};
const TEN={tu:'Bà Tư',duy:'QUÁI! lêDUY',linh:'Phương Linh',dung:'Anh Dũng',khoa:'Người mới',ban:'Cô bán xôi',chu:'Chú đeo kính',nho:'Đứa nhỏ'};
const CAO={duy:1,dung:.95,linh:.965,tu:.9,khoa:.95,nho:.6};
const ngay=()=>G.Q25Clock?.read?.().day||1;

const CANH={
xoi1:{ten:'Đếm lộn',noi:'HÀNG XÔI BÀ TƯ',nen:'cho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'-',t:'Ngày '+ngay()+'. Trời chưa sáng, hàng xôi đã đỏ đèn.',cam:[0,.75,4.4],on(){dat('tu',-.45,1);dat('duy',.62,-1);dat('linh',1.2,-1);dat('dung',1.72,-1);tieng.nhac('ba-tu',.2)}},
 {w:'tu',t:'Của ba đứa nè. Ăn cho nóng.',cam:[.05,.72,2.7]},
 {w:'duy',t:'Ủa bà, bốn gói mà.',cam:[.35,.68,2.6]},
 {w:'tu',t:'Con đếm lộn rồi. Bà gói có ba à.',cam:[-.3,.72,2],on(){a.tu.mat=1}},
 // Trên quầy có đúng bốn gói.
 {giay:2.1,cam:[.03,.38,1.15],cat:1},
 {giay:1.2,cam:[-.3,.74,1.7],cat:1,on(){a.tu.f=-1}},
 {w:'dung',t:'Thôi đừng cãi, Duy. Em đòi đếm xôi với người bán xôi.',cam:[1.15,.78,2.5],on(){a.dung.f=-1;a.duy.f=1}},
 {giay:1.5,cam:[-.1,.75,3.4],on(){a.duy.f=-1;a.tu.f=1;a.tu.mat=0}}]}},
xoi2:{ten:'Mưa',noi:'HÀNG XÔI BÀ TƯ',nen:'cho',mua:1,kich(f){const {a,dat,di,tieng}=f;return [
 {giay:2.4,cam:[.1,.95,4.4],on(){dat('tu',-.45,1);dat('duy',.42,-1);dat('linh',.98,-1);dat('dung',1.5,-1);tieng.nen('mua',.5)}},
 {w:'linh',t:'Nãy giờ có ai che dù không?',cam:[.9,.8,2.4],on(){a.linh.f=1}},
 {w:'dung',t:'Đâu có.',cam:[1.2,.8,2.2]},
 // Không ai nói gì về cái vòm này. Người chơi tự thấy.
 {giay:3.8,cam:[.45,1.2,4],on(){for(const k of ['duy','linh','dung'])a[k].ngua=1},tick(t){f.vom=em((t-.4)/1.6)}},
 {w:'tu',t:'Đứng xích vô đây mấy đứa. Ướt bây giờ.',cam:[-.1,.78,2.6],on(){di('duy',.3,.5);di('linh',.8,.5);di('dung',1.26,.5)}},
 {giay:2,cam:[.8,.72,1.9],on(){a.linh.f=-1},tick(t){f.vom=1-.6*em(t/2)}}]}},
xoi3:{ten:'Tên',noi:'HÀNG XÔI BÀ TƯ',nen:'cho',kich(f){const {a,dat,di,tieng}=f;return [
 {giay:2.7,cam:[.35,.75,4.2],on(){dat('tu',-.45,1);dat('linh',1.25,-1);dat('dung',1.75,-1);dat('khoa',-2.6,1);di('khoa',-1.2,.62)}},
 {w:'tu',t:'Khoa hả con? Lại đây ăn sáng.',cam:[-.7,.72,2.5],on(){a.tu.f=-1}},
 {w:'khoa',t:'Dạ… sao bà biết tên con?',cam:[-.95,.74,2.2]},
 {w:'tu',t:'Thì con tên Khoa mà.',cam:[-.6,.74,1.9],on(){a.tu.mat=1}},
 {w:'dung',t:'Linh. Thằng nhỏ đó hôm qua mới tới. Chưa ai hỏi tên nó hết.',cam:[1.45,.8,2.3],on(){a.linh.f=1}},
 {w:'linh',t:'Anh có quay khúc nãy không?',cam:[1.4,.8,2.1]},
 {w:'dung',t:'Có. Mà lạ lắm. Em nghe thử đi.',cam:[1.5,.75,1.8]},
 {giay:3.7,cam:[-.45,.62,1.1],on(){a.tu.f=1;a.tu.mat=0;f.kinh=1},tick(t){for(const [i,m] of [[0,.3],[1,1.35],[2,2.4]])if(t>m&&!f.o[i]){f.o[i]=1;tieng.keu('tim',.8)}}}]}},
hien:{ten:'Ngoài hiên',noi:'ĐÊM TRƯỚC CHUYẾN GHE',nen:'hien',kich(f){const {a,dat,di,tieng}=f;return [
 {giay:3.2,cam:[0,1.25,5.2],on(){dat('tu',-.72,1).ngoi=1;dat('duy',1.9,-1);di('duy',.28,.62);tieng.nen('mua',.05)}},
 {w:'tu',t:'Chưa ngủ hả con?',cam:[-.2,.70,3.4]},
 {giay:1.8,cam:[-.15,.65,3.2],on(){a.duy.ngoi=1},tick(t){if(t>.7&&!f.o.r){f.o.r=1;tieng.keu('rau',.5)}}},
 {w:'duy',t:'Bà có buồn không? Khi biết mình là do cái mắt đó tạo ra.',cam:[-.1,1.30,4.6],on(){a.duy.ngua=1}},
 {w:'tu',t:'Sao phải buồn hả con?',cam:[-.3,.60,2.6]},
 {w:'duy',t:'Thì bà đâu có giống tụi con.',cam:[0,.60,2.6],on(){a.duy.ngua=0}},
 {giay:1.5,cam:[-.45,.52,2.2],on(){a.tu.f=1;f.rau=0}},
 {w:'tu',t:'Con nhìn vô mắt bà coi. Màu gì?',cam:[-.6,.68,1],cat:1,on(){a.tu.mat=1}},
 {w:'duy',t:'Màu nâu.',cam:[.2,.55,2]},
 {w:'tu',t:'Còn cái mắt trên trời?',cam:[-.35,.60,2.4]},
 {giay:1.6,cam:'mat',cat:1},
 {w:'duy',t:'Màu xanh.',cam:[0,.60,2.6],cat:1},
 {w:'tu',t:'Khác màu thôi mà con.',cam:[-.5,.52,1.7],on(){a.tu.mat=1}},
 {giay:2.4,cam:[-.2,1.00,3.8],on(){a.tu.mat=0;tieng.nhac('ba-tu',.42);f.rau=1}},
 // Người chơi lặt rau với bà. Không điểm, không thua.
 {cham:5,nut:'LẶT RAU',cam:[-.2,.3,2.3],cham1(){tieng.keu('rau',.75);f.cong++;a.duy.hop=0}},
 {w:'tu',t:'Con lặt vầy chắc ăn toàn cọng.',cam:[-.2,.55,2.4]},
 {w:'duy',t:'Mai có ghe về. Bà đi với tụi con nghen.',cam:[0,.58,2.4]},
 {w:'tu',t:'Ừ. Để bà lặt xong rổ rau cái đã.',cam:[-.35,.58,2.2]},
 {giay:3.4,cam:[0,1.35,5.2]}]}}
,
// ---- Chương 7 · Đợi ghe. Từng mẩu một, mỗi lần người ta nhạt đi một chút trong mắt Duy. ----
n12:{ten:'Một gói',noi:'ĐỢI GHE',nen:'cho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'-',t:'Ngày '+ngay()+'. Hàng xôi vẫn mở. Người khác đứng bán.',cam:[0,.75,4.4],on(){dat('ban',-.45,1).id=1;dat('duy',.62,-1)}},
 {w:'ban',t:'Của con nè. Ăn cho nóng.',cam:[.05,.72,2.7]},
 {giay:2.2,cam:[.03,.38,1.15],cat:1},
 {giay:2,cam:[.35,.72,2.2],cat:1},
 {w:'duy',t:'Cô có gói dư không?',cam:[.4,.75,2.3]},
 {w:'ban',t:'Của con nè. Ăn cho nóng.',cam:[-.3,.74,1.9]},
 {giay:3,cam:[.05,.6,2.6],on(){di('duy',2.9,.75)}},
 {giay:2.2,cam:[.03,.38,1.3]}]}},
n16:{ten:'Hôm qua ăn gì',noi:'ĐỢI GHE',nen:'pho',kich(f){const {a,dat,di,tieng}=f;return [
 {giay:1.6,cam:[0,.75,4],on(){dat('chu',-.55,1).id=9;dat('duy',.35,-1);dat('dung',1.15,-1)}},
 {w:'duy',t:'Hôm qua chú ăn gì?',cam:[.1,.75,2.6]},
 {w:'chu',t:'Bữa nay trời đẹp hén.',cam:[-.4,.75,2.3]},
 {w:'duy',t:'Con hỏi hôm qua chú ăn gì.',cam:[.15,.75,2.1]},
 {w:'chu',t:'Bữa nay trời đẹp hén.',cam:[-.5,.75,1.8],tick(t){f.xanh=.34*em(t/1.4)}},
 {w:'dung',t:'Chú lãng tai mà Duy.',cam:[.7,.78,2.5]},
 {giay:2,cam:[0,.75,3.6],tick(t){f.xanh=.34}}]}},
n20:{ten:'Nhịp bốn',noi:'ĐỢI GHE',nen:'pho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'dung',t:'Quay khúc nữa đi em. Nhịp bốn quẹo trái, lần này anh nhớ rồi.',cam:[.2,.78,3.2],on(){dat('dung',-.3,1);dat('duy',.5,-1);dat('linh',-1.05,1)}},
 {giay:1.6,cam:[.5,.75,2.2]},
 {w:'duy',t:'Một.',cam:[.5,.75,1.9],on(){tieng.keu('not1',.5)}},
 {w:'duy',t:'Hai.',cam:[.5,.75,1.7],on(){tieng.keu('not2',.5)}},
 {giay:3.4,cam:[.5,.75,1.5]},
 {w:'dung',t:'Thôi. Bữa khác quay cũng được.',cam:[.2,.78,2.8],on(){a.dung.f=1}},
 {giay:2,cam:[.8,.75,3],on(){di('duy',2.9,.6)}}]}},
n24:{ten:'Mượn máy',noi:'ĐỢI GHE',nen:'cho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'duy',t:'Anh cho em mượn cái máy chút.',cam:[1.1,.78,2.6],on(){dat('ban',-1.7,1).id=1;dat('b2',-1.05,1).id=27;dat('b3',-.4,-1).id=5;dat('duy',.95,-1);dat('dung',1.55,-1)}},
 {giay:1.7,cam:[-1.7,.62,1.1],cat:1,on(){f.kinh=1}},{giay:1.7,cam:[-1.05,.62,1.1],cat:1},{giay:1.9,cam:[-.4,.62,1.1],cat:1,tick(t){f.xanh=.34+.3*em(t/1.6)}},
 {w:'duy',t:'Không ai có nhịp tim hết.',cam:[1,.78,2.3],cat:1,on(){f.kinh=0}},
 {w:'duy',t:'Tụi nó đâu có thiệt, anh Dũng.',cam:[1,.78,2.1]},
 {w:'dung',t:'Hôm qua em còn giỡn với người ta mà.',cam:[1.4,.78,2.1],on(){a.dung.f=-1;a.dung.cui=1}},
 {giay:2.6,cam:[0,.8,4.6]}]}},
n27:{ten:'Ai?',noi:'ĐỢI GHE',nen:'pho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'nho',t:'Anh Duy! Chơi đếm số không?',cam:[-.3,.6,3],on(){dat('nho',-.9,1).id=6;dat('b2',-2.75,1).id=0;dat('duy',.7,-1);dat('linh',1.5,-1);f.xanh=.66}},
 {giay:2.4,cam:[.1,.65,3.2],on(){di('duy',-.2,.42);a.nho.f=1}},
 {w:'nho',t:'Một… hai…',cam:[-.8,.5,1.8],on(){tieng.keu('not1',.4);setTimeout(()=>tieng.keu('not2',.4),620)}},
 {giay:2.8,cam:[-.7,.65,3],on(){di('duy',-1.95,.55);a.nho.f=-1},tick(t){f.xanh=.66+.26*em(t/2)}},
 {w:'linh',t:'Anh Duy. Người ta kêu anh kìa.',cam:[.9,.78,2.6],on(){di('linh',.3,.8)}},
 {w:'duy',t:'Ai?',cam:[-1.9,.75,2]},
 {giay:2.6,cam:[-.7,.7,3.6],on(){a.duy.f=1}}]}},
// ---- Chương 8 · Ngày 29. Phần tự cầm Duy ở v37-ngay29.js, nằm giữa hai cảnh này. ----
n29a:{ten:'Ngày 29',noi:'HẾT HẠN',nen:'cho',lanh:.3,kich(f){const {a,dat,di,tieng}=f;return [
 {w:'-',t:'Ngày 29. Trời vẫn sáng như mọi bữa.',cam:[0,.8,5],on(){dat('ban',-.45,1).id=1;dat('b2',-1.9,1).id=9;dat('b3',-2.5,1).id=27;dat('b4',2.6,-1).id=5;dat('duy',.6,-1);dat('linh',1.3,-1);dat('dung',1.85,-1).cui=1;di('b2',2.9,.3);di('b4',-2.9,.26);f.xanh=.9}},
 {w:'linh',t:'Hết hạn rồi mà không ai bị hút đi hết.',cam:[1.3,.78,2.5]},
 {w:'dung',t:'Cũng không ai tới đón.',cam:[1.6,.78,2.3]},
 {giay:2.2,cam:[.4,.75,2.2]},
 {w:'ban',t:'Của con nè. Ăn cho nóng.',cam:[-.1,.72,2.3]},
 {giay:2.6,cam:[.6,.78,1.5],tick(t){f.xanh=.9+.1*em(t/2);if(t>1.2&&!f.o.n){f.o.n=1;tieng.keu('nghien',.6)}}},
 {w:'dung',t:'Phía cổng có tiếng gì kìa.',cam:[1,.85,3.6],on(){a.dung.f=-1;tieng.keu('xich',.6)}},
 {giay:2.3,cam:[.6,.8,1.9],on(){tieng.nhac('mat-xanh',.3)},tick(t){f.do=em((t-.4)/1.4);if(t>1.7&&!f.o.e){f.o.e=1;a.duy.evo=1;f.loe=1}}},
 {w:'linh',t:'Duy! Khoan đã!',cam:[.95,.82,2.6]}]}},
n29b:{ten:'Ngày 29',noi:'HẾT HẠN',nen:'cho',lanh:.3,sau:1,kich(f){const {a,dat,di,tieng}=f;return [
 // Màu trở lại. Lần đầu người chơi thấy cái chợ.
 {giay:4.2,cam:[.25,.7,4.6],on(){const d=dat('duy',.42,1);d.quy=1;d.cui=1;d.ten=1;dat('nho',1.72,-1).id=6;a.nho.buon=1;dat('linh',-1.2,1);dat('dung',-1.75,1).cui=1;[[0,2.6],[5,3],[27,3.4],[20,-2.7],[12,-3.1]].forEach(([id,x],i)=>{const p=dat('d'+i,x,x>0?-1:1);p.id=id;p.buon=1})}},
 {giay:3.4,cam:[-.75,.15,2.2]},
 {w:'duy',t:'Em tưởng…',cam:[.35,.45,2.1]},
 {giay:3.2,cam:[-.5,.6,2.9],on(){di('dung',-.1,.56)}},
 {w:'dung',t:'Anh biết em tưởng gì. Anh nghe em nói rồi.',cam:[.1,.72,2.4]},
 {w:'linh',t:'Con có đau không?',cam:[1.3,.65,2.6],on(){dat('linh',1.27,1)}},
 {giay:2,cam:[1.5,.5,1.8],tick(t){a.nho.f=t>.5&&t<.8||t>1.1&&t<1.4?1:-1}},
 {giay:3.4,cam:[1.2,.6,3.6],on(){Object.assign(a.duy,{ten:0,quy:0});di('duy',.74,.3)},tick(t){if(t>1.1&&!f.o.l){f.o.l=1;for(const [k,x] of [['nho',2.12],['d0',2.85],['d1',3.25],['d3',-2.95]])if(a[k]){a[k].tx=x;a[k].toc=.36;a[k].lui=1}}}},
 {giay:3,cam:[.7,.45,2.4],on(){a.duy.f=-1;a.duy.quy=1}},
 // Đèn hàng xôi còn cháy. Không có ai đứng bán.
 {giay:5,cam:[-1.25,.8,2.3],cat:1,on(){a.dung.x=a.dung.tx=.1;dat('linh',2.4,1);a.d3.x=a.d3.tx=-4;a.d4.x=a.d4.tx=-4.4}}]}}
};

const anh={};function tranh(k){let i=anh[k];if(!i){i=anh[k]=new Image();i.v10Inked=true;i.src=k}return i}
let nay=null;
function ve(g){
 const path=a=>{g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])};
 return {p(col,...a){path(a);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=2.6;g.strokeStyle='#120e0e';g.stroke()},
  l(col,w,...a){path(a);g.strokeStyle=col;g.lineWidth=w;g.stroke()},
  e(col,x,y,r,b=r,w=0){g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,b,0,0,TAU);g.fill();if(w){g.lineWidth=w;g.strokeStyle='#120e0e';g.stroke()}},
  sang(x,y,r,col){const k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,col);k.addColorStop(1,col.slice(0,7)+'00');g.fillStyle=k;g.fillRect(x-r,y-r,r*2,r*2)}};
}
// Xe xôi và quầy: cùng nét với hàng xôi trong cảnh sao băng.
function xe(c,t){
 const {p,l,e,sang}=ve(c),ink='#120e0e';
 e('#0f0a09aa',-20,2,112,9);
 p('#573122',-112,-69,-53,-69,-52,0,-108,-3);l('#ad7446',3,-104,-57,-58,-55);l(ink,2,-107,-12,-60,-14);
 for(let j=0;j<12;j++)l('#1b0e0c80',1.4,-108+j*4,-28,-96+j*4,-51);
 for(const x of [-100,-55]){e(ink,x,-3,10);e('#7c502a',x,-3,6);e('#ffd481',x,-3,2)}
 p('#734425',-112,-89,-65,-87,-68,-67,-109,-66);p('#905a30',-115,-93,-90,-105,-64,-92,-65,-88,-114,-88);e('#68402b',-90,-106,5,3,1);
 for(let j=0;j<3;j++)l('#c7944d',.9,-109,-72-j*5,-68,-73-j*5);
 l(ink,4,-110,-70,-110,-172,-63,-170);l('#c0884b',1.3,-109,-73,-109,-171,-60,-169);l(ink,1.7,-77,-171,-78,-149);
 sang(-77,-139,120,'#ffd67788');e('#d47128',-77,-139,13,18,2);e('#f2c460',-77,-139,9,15);for(let j=-1;j<2;j++)l('#593825',1,-88,-139+j*9,-66,-138+j*9);p('#4b3120',-85,-158,-69,-158,-65,-153,-88,-154);l(ink,3,-84,-123,-69,-123);
 for(let i=0;i<4;i++){const o=sin(t*1.7+i)*4;l('#eee2b77a',1.4,-102+i*8,-107,-101+i*8+o,-119,-106+i*8+o,-131,-100+i*8-o,-144)}
}
function quay(c,bon){
 const {p,l,e}=ve(c);
 for(const x of [-33,80]){p('#64381f',x-4,-43,x+4,-43,x+6,0,x-2,0);l('#ce8649',1,x-2,-36,x,-4)}
 p('#412519',-51,-48,95,-48,99,-35,-50,-34);p('#945934',-50,-48,93,-49,100,-41,-53,-40);l('#deb16d',1.9,-51,-41,96,-42);
 for(let j=0;j<6;j++)l('#703519',.8,-31+j*21,-46,-21+j*21,-45);
 for(const [x,y] of bon===3?[[66,-50]]:bon===2?[[56,-50]]:[[52,-50],[70,-50],[61,-60],...(bon?[[24,-50]]:[])])goi(c,x,y,1);
}
function goi(c,x,y,k=1){const {p,l}=ve(c);c.save();c.translate(x,y);c.scale(k,k);p('#58743d',-9,0,-7,-9,0,-12,8,-8,9,0);l('#a9c274',1,-5,-7,4,-8);l('#c9512d',1.6,-1,-12,0,0);c.restore()}
function gheNho(c,x,y,k,mau){c.save();c.translate(x,y);c.scale(k,k);const {p,l}=ve(c);for(const m of [-13,9])p(mau,m,-22,m+6,-22,m+8+(m<0?-3:3),2,m+(m<0?-3:3),2);p(mau,-18,-29,18,-29,20,-21,-20,-21);l('#ffffff44',1.6,-15,-27,14,-27);c.restore()}

function choi(id,xong){
 const canh=CANH[id];if(nay||!canh||!G.V10Residents||!G.Q15Team)return false;
 const quiet=!!(G.V10Camera?.still?.()||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')||matchMedia('(prefers-reduced-motion:reduce)').matches);
 const root=D.createElement('dialog');root.id='hem111';root.className='canh36';root.dataset.view='intro';root.setAttribute('aria-label',canh.ten);
 root.innerHTML='<div class="art111"><canvas></canvas></div><div class="story111 band111"><span></span><div><small></small><b></b></div><button type="button" data-do="skip">Bỏ qua ›</button></div><section class="talk111" aria-live="polite"><div class="face111"></div><div class="text111"><div><b></b><small></small></div><p></p></div><button type="button" data-do="next" class="red111">Tiếp ›</button></section>';
 const q=s=>root.querySelector(s),cv=q('canvas'),c=cv.getContext('2d'),bong=q('.text111'),nut=q('[data-do=next]');
 cv.setAttribute('aria-label',canh.nen==='hien'?'Hiên nhà Bà Tư, Mắt Xanh ở trên trời':'Hàng xôi Bà Tư ở chợ');
 q('.band111 small').textContent=canh.noi;q('.band111 b').textContent=canh.ten;
 const M=G.Q4Music?._M,nhac=D.getElementById('music'),cu=nhac?.muted;let ac=M?.ctx;
 try{ac||=new (G.AudioContext||G.webkitAudioContext)();ac.resume?.().catch(()=>{})}catch{}
 if(nhac)nhac.muted=true;if(M?.master&&M.ctx)M.master.gain.setTargetAtTime(.0001,M.ctx.currentTime,.2);
 const cam0={keu(){},nen(){},nhac(){},im(){},het(){}},tieng=ac&&G.Q35Tieng?G.Q35Tieng.mo(ac):cam0;
 const a={},ten=[],f={a,o:{},tieng,vom:0,kinh:0,rau:0,cong:0,xanh:0,do:0,loe:0};
 let H=540,U=132,i=-1,b=null,T=0,het=false,cam=null,troi=0,raf=0,truoc=0,dem=0;const s={clock:0};
 const dat0=()=>.72*H;
 f.dat=(k,x,face)=>{const p=a[k]||=(ten.push(k),{k,hop:9,cy:0});return Object.assign(p,{x,tx:x,f:face,toc:0,mat:0,ngoi:0,ngua:0,quy:0,cui:0,evo:0,ten:0,buon:0,lui:0})};
 f.di=(k,x,toc)=>{const p=a[k];p.tx=x;p.toc=toc;if(quiet)p.x=x};
 const ds=canh.kich(f);
 function co(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const k=min(2,G.devicePixelRatio||1,1900/w);cv.width=Math.round(w*k);cv.height=Math.round(h*k);H=max(411,min(1200,h/w*960));U=min(.245*H,215);c.setTransform(cv.width/960,0,0,cv.height/H,0,0);cam=null}
 function dong(){if(het)return;het=true;cancelAnimationFrame(raf);nay=null;tieng.het();G.removeEventListener('resize',co);for(const k of ['keydown','keyup'])G.removeEventListener(k,phim,true);
  if(nhac)nhac.muted=cu;if(M){M.lastLevel=null;G.Q4Music.refresh?.(true)}root.close();root.remove();G.clearKeys?.();xong?.()}
 function tiep(tap){
  if(het)return;
  if(tap&&b?.cham){if(T<.15)return;b.cham1();if(++dem<b.cham)return}
  else if(tap&&(!b?.w||T<.18))return;
  if(b&&!b.w&&!b.cham)b.tick?.(b.giay);
  if(++i>=ds.length)return dong();
  b=ds[i];T=0;troi=0;dem=0;for(const k in f.o)delete f.o[k];if(b.cat||quiet)cam=null;
  root.dataset.phim=i?'dien':'mo';root.dataset.noi=b.cham?'giu':b.w==='-'?'ke':b.w||'im';b.on?.();
  if(b.w){q('.text111 b').textContent=TEN[b.w]||'';q('.text111 p').textContent=b.t;bong.style.visibility='hidden';if(a[b.w])a[b.w].hop=0}
  nut.textContent=b.cham?b.nut:b.nut||'Tiếp ›';nut.focus({preventScroll:true});
 }
 function nen(t){
  if(canh.nen==='hien'){G.Q444Sky?.draw(c,H,s,quiet);return}
  const im=tranh('v10-private/'+(canh.nen==='pho'?'pho':'market')+'.webp');c.fillStyle='#1a0f0b';c.fillRect(-20,-20,1000,H+40);if(!im.naturalWidth)return;
  const k=max(960/1600,H/900)*1.02,w=1600*k,h=900*k,y=dat0()-(canh.nen==='pho'?.73:.665)*h;c.drawImage(im,480-w*.42,min(0,max(H-h,y)),w,h);
 }
 function hien(t){ // mái hiên, cột, đèn dầu, rổ rau: khung gần, che một bên trời
  const {p,l,e,sang}=ve(c),y=dat0(),k=U/132;c.save();c.translate(480,y);c.scale(k,k);
  sang(-168,-150,250,'#ffb45a5c');
  const top=-H*.72/k-20;
  p('#2b1c14',-262,top,-240,top,-240,8,-262,8);l('#7b522f',2,-257,top,-257,6);p('#3b271a',-268,-4,-234,-4,-232,10,-270,10);
  for(let j=0;j<9;j++)l('#120e0e88',1.3,-258,-30-j*38,-245,-24-j*38);
  const my=-U*2.02/k;p('#231610',-500,my-42,-96,my-8,-96,my+4,-500,my-14);for(let j=0;j<14;j++)p(j%2?'#5d2a1c':'#6d3322',-500+j*29,my-46+j*2.45,-470+j*29,my-43+j*2.45,-466+j*29,my-28+j*2.4,-498+j*29,my-31+j*2.4);
  l('#120e0e',2.4,-168,my-2,-168,-176);p('#4b3120',-180,-178,-156,-178,-151,-171,-185,-171);e('#d47128',-168,-155,11,15,2);e('#ffe08a',-168,-152+sin(t*7)*.6,5,9);l('#120e0e',3,-176,-139,-160,-139);
  c.restore();
 }
 function roRau(t){
  const y=dat0(),k=U/132;c.save();c.translate(480-.2*U,y+4);c.scale(k,k);const {p,l,e}=ve(c);
  e('#07050388',0,3,34,6);p('#8a5a30',-30,-14,30,-14,23,2,-23,2);for(let j=0;j<7;j++)l('#5a3517',1.4,-27+j*9,-13,-20+j*6.6,1);l('#d9a45c',2,-31,-14,31,-14);
  for(let j=0;j<11;j++){const x=-24+j*4.8;l(j%2?'#5f8a3c':'#7ba34d',2.4,x,-13,x+sin(j*3)*7,-26-(j%3)*4);e(j%2?'#6f9c45':'#4f7a33',x+sin(j*3)*7,-27-(j%3)*4,4.6,3)}
  for(let j=0;j<f.cong;j++){l('#a9c274',2.2,46+j*7,1-(j%2)*3,54+j*7,-3-(j%2)*3)}
  // bọc khăn bà để cạnh rổ, chưa ai hỏi tới
  c.translate(-52,-6);const g=c.createRadialGradient(0,0,0,0,0,26);g.addColorStop(0,'rgba(224,140,64,'+(.3+.16*sin(t*2.1))+')');g.addColorStop(1,'rgba(200,110,40,0)');c.fillStyle=g;c.fillRect(-26,-26,52,52);
  e('#a63a1d',0,0,8.5,7.4,2);l('#e8c48a',1.2,-6,-1,0,2,6,-1);p('#c9512d',-4,-10,4,-10,0,-5);c.restore();
 }
 // Vòm khô hình nón lá: hạt mưa chạm vào rồi trượt xuống, không ai chỉ ra.
 const VX=()=>480+.35*U,VY=()=>dat0()-1.62*U,VW=()=>1.75*U*f.vom,mepVom=x=>{const u=abs(x-VX())/max(1,VW());return u>1?1e9:VY()+u*.72*U};
 function mua(t){
  if(!canh.mua)return;c.lineWidth=1.5;c.strokeStyle='#d6e6dc5c';c.beginPath();
  for(let n=0;n<150;n++){const x=(n*137.5+t*22)%1000-20,v=700+(n%5)*90,y=(n*61+t*v)%(H+60)-30;if(y>mepVom(x))continue;c.moveTo(x,y);c.lineTo(x-3,y+19)}c.stroke();
  if(f.vom>.05){c.fillStyle='#ffe3b4';for(let n=0;n<70;n++){const h1=(sin(n*78.2)*43758.5%1+1)%1,h2=(sin(n*31.7)*9631.3%1+1)%1,u=(h1+t*(.16+h2*.34))%1,m=n%2?1:-1,x=VX()+m*u*VW(),y=mepVom(x);if(y>1e8)continue;const toe=(t*(2+h2*2)+h1*9)%1;c.globalAlpha=f.vom*(.25+.5*h2)*(1-u*.6);c.beginPath();c.ellipse(x,y+h2*3,1.2+h2*2.6,.9+h2*.5,m*.42,0,TAU);c.fill();if(h2>.45){c.globalAlpha*=1-toe;c.beginPath();c.arc(x+m*toe*7,y-sin(toe*PI)*(5+h1*7),1.1,0,TAU);c.fill()}}
   const g=c.createRadialGradient(VX(),VY()+.9*U,10,VX(),VY()+.9*U,1.9*U);g.addColorStop(0,'rgba(214,138,62,'+.13*f.vom+')');g.addColorStop(1,'rgba(180,100,40,0)');c.globalAlpha=1;c.fillStyle=g;c.fillRect(VX()-2*U,VY()-U,4*U,3.2*U)}
  c.globalAlpha=.5;c.strokeStyle='#e7f1e4';c.lineWidth=1.2;for(let n=0;n<26;n++){const k=(t*1.7+n*.37)%1,x=(n*211)%960,y=dat0()+((n*47)%60)-6;if(mepVom(x)<1e8&&f.vom>.3)continue;c.globalAlpha=.45*(1-k);c.beginPath();c.ellipse(x,y,3+k*9,1+k*2.6,0,0,TAU);c.stroke()}c.globalAlpha=1;
 }
 // Trong mắt Duy: người chỉ còn là viền xanh.
 const o1=D.createElement('canvas').getContext('2d'),o2=D.createElement('canvas').getContext('2d'),toi=D.createElement('canvas').getContext('2d');o1.canvas.width=o1.canvas.height=o2.canvas.width=o2.canvas.height=460;toi.canvas.width=toi.canvas.height=700;
 function vienXanh(ve1,h,k){
  const S=460/(h*1.3);
  for(const g of [o1,o2]){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,460,460);g.setTransform(S,0,0,S,230,437);ve1(g);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop'}
  o2.fillStyle='#6fe08a';o2.fillRect(0,0,460,460);o1.globalAlpha=min(1,k*1.05);o1.fillStyle='#07120c';o1.fillRect(0,0,460,460);
  const W=h*1.3,al=c.globalAlpha;c.globalAlpha=al*k*.9;for(const [u,v] of [[1.8,0],[-1.8,0],[0,1.8],[0,-1.8]])c.drawImage(o2.canvas,-W/2+u,-h*1.235+v,W,W);c.globalAlpha=al;c.drawImage(o1.canvas,-W/2,-h*1.235,W,W);
 }
 function muiTen(h){ // mũi tên tinh thể của Linh ghim tay áo vào cột
  const k=h/172;c.save();c.scale(k,k);const {p,l,sang}=ve(c);sang(30,-58,46,'#a9dcff66');l('#0f1a24',5,-34,-70,34,-57);l('#9ed2f2',2.4,-34,-70,34,-57);p('#cfeeff',30,-66,48,-54,31,-49,25,-57);p('#8fc4ec',-34,-70,-46,-79,-40,-68,-48,-62);c.restore();
 }
 // Tấm tôn đứa nhỏ núp, và những thứ rơi lại trên nền chợ.
 function doRoi(t){
  const y=dat0(),k=U/132;c.save();c.translate(480,y);c.scale(k,k);const {p,l,e}=ve(c);
  p('#5b4030',62,-150,74,-150,75,4,61,4);
  p('#4c5a52',250,-96,316,-102,320,2,252,2);for(let j=0;j<8;j++)l(j%2?'#74867a':'#2f3a34',2.4,256+j*8,-96-j*.7,258+j*8,1);
  // một chiếc chiếu trải kín, hai bàn chân không lộ ra: người xem tự hiểu
  p('#8d6f3f',-268,24,-150,22,-140,42,-262,45);for(let j=0;j<11;j++)l('#5e4726',1.3,-262+j*11,25,-256+j*11,44);p('#a98a52',-262,22,-206,8,-152,21,-150,27,-262,29);l('#c9512d',2,-262,42,-141,39);
  p('#7a2f22',-120,30,-100,28,-97,33,-119,36);l('#e8c48a',1.6,-114,30,-108,26);p('#7a2f22',36,38,56,40,55,45,35,43);
  goi(c,-62,34,.95);goi(c,-44,42,.95);p('#d9a850',118,34,140,22,163,35,140,40);c.restore();
 }
 function nguoi(k,t){
  const p=a[k],h=U*(k==='duy'&&p.evo?1.1:CAO[k]||.93),y=dat0(),x=480+p.x*U,hop=!quiet&&p.hop<.3?sin(p.hop/.3*PI)*U*.035:0;
  c.save();c.fillStyle='#07050399';c.beginPath();c.ellipse(x,y+3,h*.25,h*.045,0,0,7);c.fill();
  if(p.ngoi)gheNho(c,x-p.f*h*.02,y+2,h/172*1.12*(k==='tu'?1:1.02),k==='tu'?'#9a2f22':'#2f5d86');
  c.translate(x,y+4-hop);
  if(k==='tu'){c.scale(p.f*h/172,h/172);const st=p.ngoi?(p.mat?'ngoimo':'ngoi'):p.mat?'mo':p.chuyen?'walk':'idle';G.V10Residents.print(c,57,(quiet?0:Math.floor(t*5))/12*TAU,st,false)}
  else if(k==='khoa'||p.id!=null){
   const id=p.id??28,x1=f.xanh,ve1=g=>G.V10Residents.draw(g,0,0,h,id,t+id,p.chuyen,p.lui?-p.f:p.f,p.buon&&!p.chuyen?'buon':undefined);
   if(x1>.02)vienXanh(ve1,h,x1);else ve1(c);
  }
  else{
   if(p.ngoi){c.save();c.beginPath();c.rect(-h,-h*1.6,h*2,h*1.6-h*.2);c.clip();c.translate(0,h*.17)}
   if(p.ngua)c.rotate(-.05*p.f);
   if(p.quy){c.beginPath();c.rect(-h,-h*1.6,h*2,h*1.6);c.clip();c.translate(0,h*.2)}
   const dich=p.cui?toi:c;if(p.cui){toi.setTransform(1,0,0,1,0,0);toi.globalCompositeOperation='source-over';toi.clearRect(0,0,700,700);toi.setTransform(700/(h*1.3),0,0,700/(h*1.3),350,665)}
   G.Q15Team.draw(dich,{i:{duy:0,dung:1,linh:2}[k],evo:!!p.evo,height:h,poseOnly:true,time:t+(k==='linh'),face:p.f,move:p.chuyen?'run':'idle',cycle:p.cy,progress:0,step:1,run:.8,skin:'original'});
   if(p.cui){toi.globalCompositeOperation='source-atop';for(const [gx,gy,gr,al] of k==='dung'?[[.05,-.8,.13,.72],[.07,-.735,.07,.97]]:[[.04,-.8,.125,.8],[.062,-.752,.062,.95]]){const g=toi.createRadialGradient(p.f*h*gx,h*gy,0,p.f*h*gx,h*gy,h*gr);g.addColorStop(0,'rgba(20,12,10,'+al+')');g.addColorStop(.55,'rgba(20,12,10,'+al*.8+')');g.addColorStop(1,'rgba(20,12,10,0)');toi.fillStyle=g;toi.fillRect(-h*.3,-h,h*.6,h*.45)}c.drawImage(toi.canvas,-h*.65,-h*1.235,h*1.3,h*1.3)}
   if(k==='duy'&&f.do>0&&!p.evo){const g=c.createRadialGradient(0,-h*.62,2,0,-h*.62,h*.34);g.addColorStop(0,'rgba(214,44,18,'+.5*f.do+')');g.addColorStop(1,'rgba(200,30,10,0)');c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(-h*.5,-h,h,h);c.globalCompositeOperation='source-over'}
   if(p.quy){c.restore();c.save();c.translate(x,y+3);G.Q35Cong?.quyGoi(c,p,h);if(p.ten)muiTen(h)}
   if(p.ngoi){c.restore();const v=(col,...m)=>{c.beginPath();for(let n=0;n<m.length;n+=2)c.lineTo(m[n]*h*p.f,-m[n+1]*h);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#140f0e';c.lineWidth=h*.016;c.lineJoin='round';c.stroke()};
    v('#43361f',-.1,.25,.06,.27,.2,.24,.23,.18,.2,.04,.11,.04,.12,.14,-.09,.13);v('#54462c',-.12,.26,.02,.28,.15,.25,.18,.19,.14,.04,.05,.04,.07,.15,-.11,.14);v('#2a2119',.03,.06,.15,.06,.21,.01,.2,-.015,.03,-.015);v('#241c15',.12,.06,.21,.06,.27,.01,.26,-.015,.19,-.01)}
  }
  c.restore();
 }
 function khung(ms){
  if(het)return;const dt=truoc?min(.067,(ms-truoc)/1000):0;truoc=ms;
  try{quayPhim(dt)}catch(e){console.warn('Cảnh đời thường',e);return dong()}
  if(!het)raf=requestAnimationFrame(khung);
 }
 function quayPhim(dt){
  T+=dt;if(!quiet)s.clock+=dt;const t=quiet?1.4:s.clock;b.tick?.(T);
  if(!b.w&&!b.cham&&T>=(quiet?min(1.6,b.giay):b.giay)){tiep();if(het)return}
  for(const k of ten){const p=a[k];p.hop+=dt;const d=p.tx-p.x;p.chuyen=abs(d)>.012&&p.toc>0;if(p.chuyen){const v=Math.sign(d)*min(abs(d),p.toc*dt);p.x+=v;p.cy+=abs(v)*1.5;if(!p.lui)p.f=Math.sign(d)}}
  troi=min(1,troi+dt/10);const y=dat0(),[ax,ay,sp]=b.cam==='mat'?[0,(.72-.36)*H/U,1.5]:b.cam,span=sp*(1-(quiet?0:.05*troi)),z0=max(1,min(960/(span*U),H/(span*.62*U))),muon=[480+ax*U,y-ay*U,z0];
  if(!cam)cam=muon;else{const k=1-exp(-dt*2.5);cam=cam.map((v,n)=>v+(muon[n]-v)*k)}
  const z=cam[2],cx=kep(cam[0],480/z-9,969-480/z),cy=kep(cam[1],H/2/z,H-H/2/z);
  c.save();c.translate(480,H/2);c.scale(z,z);c.translate(-cx,-cy);c.lineJoin='round';c.lineCap='round';
  nen(t);const mat=b.cam==='mat';
  if(!mat){
   if(canh.nen==='hien'){hien(t);nguoi('tu',t);if(a.duy)nguoi('duy',t);roRau(t)}
   else{const k=U/132*1.02;if(canh.nen==='cho'){c.save();c.translate(480-.62*U,y);c.scale(k,k);xe(c,t);c.restore()}if(a.khoa)nguoi('khoa',t);for(const k of ['tu','ban'])if(a[k]&&(k==='tu'||abs(a[k].x+.45)<.2))nguoi(k,t);if(canh.nen==='cho'){c.save();c.translate(480-.42*U,y+5);c.scale(k*.86,k*.86);quay(c,id==='xoi1'?1:id==='n12'?2:id==='n29b'?3:0);c.restore()}if(canh.sau)doRoi(t);for(const k of ten)if(a[k].id!=null&&!(k==='ban'&&abs(a[k].x+.45)<.2))nguoi(k,t);for(const k of ['dung','linh','duy'])if(a[k])nguoi(k,t)}
   mua(t);
  }
  c.restore();
  const doc=innerWidth/innerHeight<.93,v=c.createRadialGradient(480,H*.52,H*.34,480,H*.52,max(560,H*.72));v.addColorStop(0,'rgba(5,3,2,0)');v.addColorStop(1,'rgba(5,3,2,.55)');c.fillStyle=v;c.fillRect(-2,-2,964,H+4);
  if(canh.lanh){c.fillStyle='rgba(20,34,46,'+canh.lanh+')';c.fillRect(-2,-2,964,H+4)}
  if(f.xanh>.3){c.fillStyle='rgba(8,34,18,'+(f.xanh-.3)*.42+')';c.fillRect(-2,-2,964,H+4)}
  if(f.loe>0){f.loe=max(0,f.loe-dt*1.4);c.fillStyle='rgba(168,31,16,'+.28*f.loe+')';c.fillRect(-2,-2,964,H+4)}
  if(canh.mua){c.fillStyle='rgba(14,30,40,.2)';c.fillRect(-2,-2,964,H+4)}
  if(f.kinh&&!b.w){c.strokeStyle='#f3e6c8b0';c.lineWidth=2.4;const m=doc?60:90;for(const [x,yy,u,w] of [[m,m,1,1],[960-m,m,-1,1],[m,H-m,1,-1],[960-m,H-m,-1,-1]]){c.beginPath();c.moveTo(x+u*46,yy);c.lineTo(x,yy);c.lineTo(x,yy+w*46);c.stroke()}if(T%1.2<.7){c.fillStyle='#d84326';c.beginPath();c.arc(m+22,m+24,7,0,7);c.fill()}}
  if(!doc){c.fillStyle='#050302';c.fillRect(-2,-2,964,H*.075);c.fillRect(-2,H*.925,964,H*.09)}
  if(!b.w)return;
  bong.style.visibility=T>.22?'visible':'hidden';
  const r=cv.getBoundingClientRect(),w=bong.offsetWidth,bh=bong.offsetHeight;
  if(b.w==='-'){bong.style.transform='translate('+((innerWidth-w)/2).toFixed(1)+'px,'+min(innerHeight*.9-bh,r.bottom-bh-(doc?-14:r.height*.1)).toFixed(1)+'px)';return}
  const p=a[b.w],hx=480+p.x*U,hy=y-U*(CAO[b.w]||.93)*(p.ngoi||p.quy?.82:1),X=r.left+((hx-cx)*z+480)/960*r.width,Y=r.top+((hy-cy)*z+H/2)/H*r.height,le=max(10,min(innerWidth-w-10,X-w/2)),tr=max(innerHeight*.1,Y-bh-18);
  bong.style.transform='translate('+le.toFixed(1)+'px,'+tr.toFixed(1)+'px)';bong.style.setProperty('--duoi',max(26,min(w-26,X-le)).toFixed(1)+'px');
 }
 function phim(e){
  if(e.metaKey||e.ctrlKey||e.altKey)return;e.stopImmediatePropagation();if(e.key==='Tab')return;e.preventDefault();if(e.type==='keyup'||e.repeat)return;
  const k=e.key.toLowerCase();if(k==='escape'||D.activeElement?.dataset.do==='skip'&&(k==='enter'||k===' '))dong();else if(['enter',' ','j','arrowright'].includes(k))tiep(true);
 }
 root.addEventListener('cancel',e=>{e.preventDefault();dong()});root.addEventListener('contextmenu',e=>e.preventDefault());
 root.addEventListener('click',e=>e.target.closest('[data-do=skip]')?dong():tiep(true));
 for(const k of ['keydown','keyup'])G.addEventListener(k,phim,true);G.addEventListener('resize',co);
 nay={id,dong};(D.fullscreenElement||D.body).append(root);root.showModal();co();
 if(canh.nen==='hien')G.Q444Sky?.load();
 tiep();raf=requestAnimationFrame(khung);return true;
}
G.Q36Canh=Object.freeze({play:choi,has:id=>id in CANH,ten:id=>CANH[id]?.ten,get active(){return !!nay},close:()=>nay?.dong()});
})();
