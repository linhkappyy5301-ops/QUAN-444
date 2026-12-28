/* 11.8 · Những cảnh đời thường với Bà Tư, trước khi cổng sập: ba lần ghé hàng xôi và một tối ngoài hiên.
   Phông là tranh đã duyệt (chợ, đảo Mắt Xanh). Người vẽ bằng đúng bộ nét trong game.
   U = chiều cao QUÁI! lêDUY. x tính từ giữa khung, y tính từ mặt đất lên. */
(()=>{
'use strict';
const G=globalThis,D=document,{sin,cos,min,max,abs,PI,exp}=Math,TAU=PI*2;
const kep=(v,a=0,b=1)=>max(a,min(b,v)),em=v=>{v=kep(v);return v*v*(3-2*v)};
const TEN={tu:'Bà Tư',duy:'QUÁI! lêDUY',linh:'Phương Linh',dung:'Anh Dũng',khoa:'Người mới',ban:'Cô bán xôi',chu:'Chú đeo kính',nho:'Đứa nhỏ',mx:'Mắt Xanh',lai:'Mắt Xanh · Phát lại',sau:'Chú Sáu'};
const CAO={duy:1,dung:.95,linh:.965,tu:.9,khoa:.95,nho:.6,mx:1.2,sau:.8};
const ngay=()=>G.Q25Clock?.read?.().day||1;

const CANH={
xoi1:{ten:'Bốn gói',noi:'HÀNG XÔI BÀ TƯ',nen:'cho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'-',t:'Ngày '+ngay()+'. Trời chưa sáng, hàng xôi đã đỏ đèn.',cam:[0,.75,4.4],on(){dat('tu',-.45,1);dat('duy',.62,-1);dat('linh',1.2,-1);dat('dung',1.72,-1);tieng.nhac('ba-tu',.2)}},
 {w:'tu',t:'Xôi của mấy đứa nè. Ăn cho nóng.',cam:[.05,.72,2.7]},
 // Trên quầy có đúng bốn gói.
 {giay:1.9,cam:[.03,.38,1.15],cat:1},
 {w:'duy',t:'Ủa bà, tụi con kêu có ba gói mà. Sao bà làm bốn?',cam:[.35,.7,2.6],cat:1},
 {w:'tu',t:'Thì bà ăn nữa con.',cam:[-.3,.72,2],on(){a.tu.mat=1}},
 {giay:1.1,cam:[.6,.76,1.8],on(){a.tu.mat=0}},
 {w:'duy',t:'Bà do máy tạo ra mà cũng biết ăn xôi nữa hả?',cam:[.45,.72,2.3]},
 {w:'linh',t:'Anh Duy! Vô duyên quá à.',cam:[.95,.78,2.2],on(){a.duy.f=1}},
 {w:'tu',t:'Bán xôi mà không biết ăn xôi thì ai dám mua, con.',cam:[-.2,.74,2.3],on(){a.duy.f=-1;a.tu.mat=1}},
 {giay:1.8,cam:[.3,.75,3.6]}]}},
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
 {giay:3.7,cam:[-.45,.62,1.1],on(){a.tu.f=1;a.tu.mat=0;f.kinh=1},tick(t){for(const [i,m] of [[0,.3],[1,1.35],[2,2.4]])if(t>m&&!f.o[i]){f.o[i]=1;f.nhip=i+1;tieng.keu('tim',.8)}}}]}},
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
n12:{buon:['duy'],ten:'Một gói',noi:'ĐỢI GHE',nen:'cho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'-',t:'Ngày '+ngay()+'. Hàng xôi vẫn mở. Người khác đứng bán.',cam:[0,.75,4.4],on(){dat('ban',-.45,1).id=1;dat('duy',.62,-1)}},
 {w:'ban',t:'Của con nè. Ăn cho nóng.',cam:[.05,.72,2.7]},
 {giay:2.2,cam:[.03,.38,1.15],cat:1},
 {giay:2,cam:[.35,.72,2.2],cat:1},
 {w:'duy',t:'Còn gói của cô đâu?',cam:[.4,.75,2.3]},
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
n20:{buon:['duy'],ten:'Nhịp bốn',noi:'ĐỢI GHE',nen:'pho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'dung',t:'Quay khúc nữa đi em. Nhịp bốn quẹo trái, lần này anh nhớ rồi.',cam:[.2,.78,3.2],on(){dat('dung',-.3,1);dat('duy',.5,-1);dat('linh',-1.05,1)}},
 {giay:1.6,cam:[.5,.75,2.2]},
 {w:'duy',t:'Một.',cam:[.5,.75,1.9],on(){tieng.keu('not1',.5)}},
 {w:'duy',t:'Hai.',cam:[.5,.75,1.7],on(){tieng.keu('not2',.5)}},
 {giay:3.4,cam:[.5,.75,1.5]},
 {w:'dung',t:'Thôi. Bữa khác quay cũng được.',cam:[.2,.78,2.8],on(){a.dung.buon=1;a.dung.f=1}},
 {giay:2,cam:[.8,.75,3],on(){di('duy',2.9,.6)}}]}},
n24:{buon:['duy'],ten:'Mượn máy',noi:'ĐỢI GHE',nen:'cho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'duy',t:'Anh cho em mượn cái máy chút.',cam:[1.1,.78,2.6],on(){dat('ban',-1.7,1).id=1;dat('b2',-1.05,1).id=27;dat('b3',-.4,-1).id=5;dat('duy',.95,-1);dat('dung',1.55,-1)}},
 {giay:1.7,cam:[-1.7,.62,1.1],cat:1,on(){f.kinh=1}},{giay:1.7,cam:[-1.05,.62,1.1],cat:1},{giay:1.9,cam:[-.4,.62,1.1],cat:1,tick(t){f.xanh=.34+.3*em(t/1.6)}},
 {w:'duy',t:'Không ai có nhịp tim hết.',cam:[1,.78,2.3],cat:1,on(){f.kinh=0}},
 {w:'duy',t:'Tụi nó đâu có thiệt, anh Dũng.',cam:[1,.78,2.1]},
 {w:'dung',t:'Hôm qua em còn giỡn với người ta mà.',cam:[1.4,.78,2.1],on(){a.dung.f=-1;a.dung.buon=1}},
 {giay:2.6,cam:[0,.8,4.6]}]}},
n27:{buon:['duy','linh'],ten:'Ai?',noi:'ĐỢI GHE',nen:'pho',kich(f){const {a,dat,di,tieng}=f;return [
 {w:'nho',t:'Anh Duy! Chơi đếm số không?',cam:[-.3,.6,3],on(){dat('nho',-.9,1).id=6;dat('b2',-2.75,1).id=0;dat('duy',.7,-1);dat('linh',1.5,-1);f.xanh=.66}},
 {giay:2.4,cam:[.1,.65,3.2],on(){di('duy',-.2,.42);a.nho.f=1}},
 {w:'nho',t:'Một… hai…',cam:[-.8,.5,1.8],on(){tieng.keu('not1',.4);setTimeout(()=>tieng.keu('not2',.4),620)}},
 {giay:2.8,cam:[-.7,.65,3],on(){di('duy',-1.95,.55);a.nho.f=-1},tick(t){f.xanh=.66+.26*em(t/2)}},
 {w:'linh',t:'Anh Duy. Người ta kêu anh kìa.',cam:[.9,.78,2.6],on(){di('linh',.3,.8)}},
 {w:'duy',t:'Ai?',cam:[-1.9,.75,2]},
 {giay:2.6,cam:[-.7,.7,3.6],on(){a.duy.f=1}}]}},
// ---- Chương 8 · Ngày 29. Phần tự cầm Duy ở v37-ngay29.js, nằm giữa hai cảnh này. ----
n29a:{buon:['duy','linh','dung'],ten:'Ngày 29',noi:'HẾT HẠN',nen:'cho',lanh:.3,kich(f){const {a,dat,di,tieng}=f;return [
 {w:'-',t:'Ngày 29. Trời vẫn sáng như mọi bữa.',cam:[0,.8,5],on(){dat('ban',-.45,1).id=1;dat('b2',-1.9,1).id=9;dat('b3',-2.5,1).id=27;dat('b4',2.6,-1).id=5;dat('duy',.6,-1);dat('linh',1.3,-1);dat('dung',1.85,-1);di('b2',2.9,.3);di('b4',-2.9,.26);f.xanh=.9}},
 {w:'linh',t:'Hết hạn rồi mà không ai bị hút đi hết.',cam:[1.3,.78,2.5]},
 {w:'dung',t:'Cũng không ai tới đón.',cam:[1.6,.78,2.3]},
 {giay:2.2,cam:[.4,.75,2.2]},
 {w:'ban',t:'Của con nè. Ăn cho nóng.',cam:[-.1,.72,2.3]},
 {giay:2.6,cam:[.6,.78,1.5],tick(t){f.xanh=.9+.1*em(t/2);if(t>1.2&&!f.o.n){f.o.n=1;tieng.keu('nghien',.6)}}},
 {w:'dung',t:'Phía cổng có tiếng gì kìa.',cam:[1,.85,3.6],on(){a.dung.f=-1;tieng.keu('xich',.6)}},
 {giay:2.3,cam:[.6,.8,1.9],on(){tieng.nhac('mat-xanh',.3)},tick(t){f.do=em((t-.4)/1.4);if(t>1.7&&!f.o.e){f.o.e=1;a.duy.evo=1;f.loe=1}}},
 {w:'linh',t:'Duy! Khoan đã!',cam:[.95,.82,2.6]}]}},
n29b:{buon:['duy','linh','dung'],ten:'Ngày 29',noi:'HẾT HẠN',nen:'cho',lanh:.3,sau:1,kich(f){const {a,dat,di,tieng}=f;return [
 // Màu trở lại. Lần đầu người chơi thấy cái chợ.
 {giay:4.2,cam:[.25,.7,4.6],on(){const d=dat('duy',.42,1);d.quy=1;d.cui=1;d.ten=1;dat('nho',1.72,-1).id=6;a.nho.buon=1;dat('linh',-1.2,1);dat('dung',-1.75,1);[[0,2.6],[5,3],[27,3.4],[20,-2.7],[12,-3.1]].forEach(([id,x],i)=>{const p=dat('d'+i,x,x>0?-1:1);p.id=id;p.buon=1})}},
 {giay:3.4,cam:[-.75,.15,2.2]},
 {w:'duy',t:'Em tưởng…',cam:[.35,.45,2.1],on(){a.duy.cui=0}},
 {giay:3.2,cam:[-.5,.6,2.9],on(){di('dung',-.1,.56)}},
 {w:'dung',t:'Anh biết em tưởng gì. Anh nghe em nói rồi.',cam:[.1,.72,2.4]},
 {w:'linh',t:'Con có đau không?',cam:[1.3,.65,2.6],on(){dat('linh',1.27,1)}},
 {giay:2,cam:[1.5,.5,1.8],tick(t){a.nho.f=t>.5&&t<.8||t>1.1&&t<1.4?1:-1}},
 {giay:3.4,cam:[1.2,.6,3.6],on(){Object.assign(a.duy,{ten:0,quy:0});di('duy',.74,.3)},tick(t){if(t>1.1&&!f.o.l){f.o.l=1;for(const [k,x] of [['nho',2.12],['d0',2.85],['d1',3.25],['d3',-2.95]])if(a[k]){a[k].tx=x;a[k].toc=.36;a[k].lui=1}}}},
 {giay:3,cam:[.7,.45,2.4],on(){a.duy.f=-1;a.duy.quy=1}},
 // Đèn hàng xôi còn cháy. Không có ai đứng bán.
 {giay:5,cam:[-1.25,.8,2.3],cat:1,on(){a.dung.x=a.dung.tx=.1;dat('linh',2.4,1);a.d3.x=a.d3.tx=-4;a.d4.x=a.d4.tx=-4.4}}]}},
// ---- Mở màn: Ngày 29 nhìn qua khe tôn. Người chơi chưa biết con quái đó là ai. ----
mo:{ten:'',noi:'',nen:'cho',lanh:.42,kich(f){const {a,dat,di,tieng}=f;return [
 {giay:3,cam:[.5,.7,3],on(){f.khe=1;const d=dat('duy',2.4,-1);d.evo=1;tieng.keu('buoc',.12)},tick(t){for(const m of [.4,1.2,2])if(t>m&&!f.o[m]){f.o[m]=1;tieng.keu('buoc',.2+m*.12)}}},
 {giay:4.4,cam:[.5,.7,3],on(){di('duy',.5,.45)},tick(t){const n=Math.floor(t/.66);if(!f.o['b'+n]&&t<4.1){f.o['b'+n]=1;tieng.keu('buoc',.5)}}},
 // Nó dừng lại. Nó nghe.
 {giay:4.2,cam:[.5,.86,1.7],tick(t){for(const m of [.3,1.2,2,2.7,3.3,3.8])if(t>m&&!f.o[m]){f.o[m]=1;tieng.keu('tim',.8)}if(t>1.6)a.duy.f=1}},
 {giay:3.4,cam:[.5,.7,3],on(){di('duy',-2.6,.85)},tick(t){const n=Math.floor(t/.4);if(!f.o['c'+n]){f.o['c'+n]=1;tieng.keu('buoc',max(.05,.5-t*.14))}f.toi=em((t-2)/1.2)}},
 {w:'-',t:'Hai mươi tám ngày trước.',cam:[.5,.7,3],on(){tieng.im();f.toi=1;f.khe=0}}]}},
// ---- Chương 3 · Sao băng. Duy nợ bà một mạng. ----
sao:{ten:'Sao Băng Xé Trời',noi:'TRONG CHUYẾN ĐI SĂN',nen:'pho',kich(f){const {a,dat,di,tieng}=f;return [
 {giay:1.7,cam:[0,1.3,5],on(){dat('duy',.1,1);dat('dung',-1.5,1);dat('linh',-2.1,1);f.sao=0;tieng.keu('nghien',.5)},tick(t){f.sao=t/2.6}},
 {w:'dung',t:'Duy! Trên đầu em kìa!',cam:[-.8,.95,3.6],tick(t){f.sao=.6+(t*.35)%1}},
 {w:'linh',t:'Anh Duy, né vô! Nó đập nát hết đường rồi!',cam:[-1.4,.85,3],tick(t){f.sao=.6+(t*.35)%1}},
 {w:'duy',t:'Anh bị kẹt ngoài này rồi. Hai người né trước đi!',cam:[.2,.85,2.5],on(){di('dung',-4,1.6);di('linh',-4.4,1.6)},tick(t){f.sao=.6+(t*.35)%1}},
 // Cửa sắt hé. Trong bóng tối chỉ có một đôi mắt nâu.
 {giay:1.5,cam:[.9,.8,2.4],on(){f.cua=1;a.duy.f=1;tieng.keu('xich',.6)},tick(t){f.sao=.6+(t*.35)%1;f.o.m=1;f.mat=em((t-.4)/.3)}},
 {w:'tu',t:'Cúi xuống con. Đưa tay đây.',cam:[1.1,.8,1.9],on(){const p=dat('tu',1.5,-1);p.mo=.001},tick(t){f.sao=.6+(t*.35)%1}},
 {giay:1,cam:[1,.75,2.2],on(){di('duy',1.42,2.2)},tick(t){f.sao=.7+t*.3;f.toi=em((t-.5)/.4);if(t>.5&&!f.o.s){f.o.s=1;tieng.keu('sap',.7)}}}]},
 truoc(f,c,y,U,{p,l,e}){if(!f.cua)return;c.save();c.translate(480+1.5*U,y);c.scale(U/132,U/132);p('#2b1d15',-52,-176,52,-176,52,3,-52,3);p('#050302',-40,-164,40,-164,40,0,-40,0);for(let j=0;j<4;j++){p('#5b4a3e',-44,-172+j*11,44,-172+j*11,44,-162+j*11,-44,-162+j*11)}
  const m=f.mat||0;if(m>0&&!(f.a.tu?.mo>.5)){c.beginPath();c.rect(-39,-128,78,127);c.clip();const k=132*CAO.tu/172;c.globalAlpha=m;c.save();c.translate(3,2);c.scale(-k,k);G.V10Residents.print(c,57,0,'mo',false);c.restore();c.globalAlpha=1;const g=c.createLinearGradient(-40,0,40,0);g.addColorStop(0,'rgba(8,4,3,.3)');g.addColorStop(1,'rgba(8,4,3,.88)');c.fillStyle=g;c.fillRect(-40,-130,80,132)}c.restore()}},
sao2:{ten:'Sau cửa sắt',noi:'BÀ TƯ BÁN XÔI',nen:'trong',kich(f){const {a,dat,di,tieng}=f;return [
 {giay:1.8,cam:[0.62,.8,3.8],on(){dat('tu',1.08,1);const d=dat('duy',.42,-1);d.quy=1;f.toi=1;tieng.nhac('ba-tu',.22)},tick(t){f.toi=1-em(t/1.2)}},
 {w:'duy',t:'Bà… tay bà trầy hết rồi kìa.',cam:[0.52,.62,2.5]},
 {w:'tu',t:'Chút xíu à. Ngồi đây, dựa vô lưng bà cho đỡ run.',cam:[0.82,.72,2.5]},
 // Duy quay lưng nên không thấy. Người chơi thấy.
 {giay:4.6,cam:[1.12,.85,2.9],on(){a.tu.giu=1;tieng.keu('nghien',.6)},tick(t){f.lua=em((t-.5)/.9)*(1-em((t-3)/1.3));f.den1=f.lua}},
 {giay:1.6,cam:[1.3,.95,1.35],cat:1,tick(t){f.lua=.12}},
 {w:'tu',t:'Ăn miếng xôi nghen. Bà ém đậu ở dưới, tới đáy mới ngon.',cam:[0.72,.72,2.6],cat:1,on(){a.tu.giu=0;a.tu.f=-1;f.lua=0}},
 {w:'duy',t:'Con để bóp ngoài kia rồi, bà ơi.',cam:[0.42,.62,2.4]},
 {w:'tu',t:'Ăn đi. Ai bắt con trả hồi nào.',cam:[0.87,.74,2.2],on(){a.tu.mat=1}},
 {w:'duy',t:'Dạ. Mai con ghé phụ bà dọn hàng nghen.',cam:[0.42,.62,2.4]},
 {w:'tu',t:'Ừ. Bà chờ.',cam:[0.82,.76,2.1],on(){a.tu.mat=0}},
 {giay:2.4,cam:[0.67,.85,3.8]}]}},
// ---- Chương 9 · Khác màu thôi. Chỉ mở sau khi thắng trận cuối, như cũ. ----
rescue:{ten:'Khác màu thôi',noi:'BẾN RA CỔNG',nen:'ben',kich(f){const {a,dat,di,tieng}=f;return [
 {giay:2.6,cam:[-.5,.95,4.6],on(){const m=dat('mx',-1.15,1);m.quy=1;m.cao=.25;dat('duy',.25,-1).evo=1;dat('linh',1.15,-1);dat('dung',1.75,-1);tieng.keu('sap',.5)}},
 {w:'-',t:'Mắt Xanh khuỵu xuống. QUÁI! lêDUY còn đủ sức cho một đòn nữa.',cam:[-.4,.9,3.6]},
 {giay:2.8,cam:[-1.2,.85,3.2],on(){di('mx',-1.85,.5);a.mx.lui=1},tick(t){a.mx.cao=.25+.37*em(t/1.4);if(t>1.5){a.mx.roi=.62*em((t-1.5)/.35);if(!f.o.s){f.o.s=1;tieng.keu('nghien',.8)}}}},
 // Chỗ này Bảy Móc từng rơi. Lần này Duy dừng kịp.
 {giay:1.5,cam:[-1.3,.85,3],on(){a.duy.evo=0;di('duy',-1.18,2.6)},tick(t){a.duy.cao=.45*em(t/.6)}},
 {w:'duy',t:'Linh, giữ chân anh! Anh Dũng, phụ em một tay!',cam:[-1.3,.85,2.7],on(){a.duy.quy=1;di('linh',-.55,2.4);di('dung',0,2.4)},tick(t){a.linh.cao=a.dung.cao=.3*em(t/.8)}},
 {giay:3,cam:[-1.4,.85,2.7],on(){tieng.keu('nghien',.7)},tick(t){a.mx.roi=.62*(1-em((t-.4)/2));if(t>2.2&&!f.o.x){f.o.x=1;tieng.keu('buoc',.8)}}},
 {giay:2,cam:[-.9,.8,3.8],on(){a.mx.roi=0;a.mx.quy=1;a.mx.lui=0;a.mx.f=1;di('mx',-2.1,.5);a.mx.lui=1;di('duy',-.72,.6);di('linh',.95,.8);di('dung',1.5,.8)},tick(t){a.mx.cao=.62-.3*em(t);a.duy.cao=.45-.25*em(t);if(t>1.2)a.duy.f=-1}},
 {w:'mx',t:'Mày muốn tiêu diệt tao?',cam:[-1.7,.95,2.6]},
 {w:'duy',t:'Hồi trước thì có.',cam:[-1.1,.9,2.6]},
 {w:'mx',t:'Sao giờ không?',cam:[-1.75,.95,2.4]},
 {giay:2.6,cam:[-.75,.75,1.7],on(){a.duy.buon=1;f.boc=1;tieng.nhac('ba-tu',.2)}},
 {w:'duy',t:'Bà là do mày làm ra mà.',cam:[-1,.88,2.3]},
 {w:'mx',t:'Tao không làm ra cái đó.',cam:[-1.7,.95,2.4]},
 {w:'duy',t:'Ừ. Cái đó bà tự làm.',cam:[-1,.88,2.3]},
 {giay:1.8,cam:[-1.2,.85,3]},
 {w:'duy',t:'Còn tao là người thiệt, mà có bữa tao nhìn người ta không ra người.',cam:[-1,.9,2.3]},
 {w:'mx',t:'Vậy mày với tao khác gì?',cam:[-1.8,.95,2.2]},
 {giay:2.4,cam:[-2.03,.72,.8],cat:1},
 {giay:2,cam:[-.72,.93,.8],cat:1},
 {w:'duy',t:'Khác màu thôi.',cam:[-1.2,.9,2.7],cat:1,on(){a.duy.buon=0;tieng.nhac('hoa-hop',.4)}},
 {giay:4.6,cam:[-.9,1.1,4.8],on(){a.duy.quy=0},tick(t){f.den=em((t-1)/2.4)}}]},den:-1.4},
baTu:{ten:'Chuyện của Bà Tư',noi:'BẾN RA CỔNG',nen:'ben',buon:['duy','linh','dung'],kich(f){const {a,dat,di,tieng}=f;return [
 {giay:2,cam:[-.5,.9,4.2],on(){const m=dat('mx',-.95,1);m.quy=1;dat('duy',.35,-1);dat('linh',1.2,-1);dat('dung',1.75,-1)}},
 {w:'duy',t:'Mày nhớ bà Tư không?',cam:[-.1,.8,2.6]},
 {w:'lai',t:'Ừ. Đếm đi con.',cam:[-.8,.8,2.3],on(){tieng.keu('not1',.5)}},
 {giay:2.4,cam:[.35,.8,1.8]},
 {w:'duy',t:'Thôi. Mày nói giọng mày đi.',cam:[.2,.8,2.2]},
 {w:'mx',t:'Tao không biết giọng tao ra sao.',cam:[-.8,.8,2.3]},
 {w:'duy',t:'Thì tập.',cam:[.2,.8,2.3]},
 {giay:1.6,cam:[-.3,.85,3.2]},
 {w:'duy',t:'Cái ơn mày cứu tao, tao trả rồi.',cam:[.1,.8,2.5]},
 {w:'duy',t:'Còn chuyện của bà, với chuyện Ngày 29… tao lấy quyền gì bỏ qua giùm ai.',cam:[.2,.8,2.3]},
 {w:'mx',t:'Kể cả cho mày?',cam:[-.8,.8,2.3]},
 {w:'duy',t:'Kể cả cho tao.',cam:[.3,.8,2]},
 {giay:2.8,cam:[.3,.95,4.6]}]}},
home:{ten:'Về nhà',noi:'BẾN RA CỔNG',nen:'ben',cong:2.15,den:2.15,kich(f){const {a,dat,di,tieng}=f;const qua=(k,v=.7)=>{di(k,2.15,v);a[k].qua=1};return [
 {giay:3,cam:[.9,1.15,5],on(){dat('mx',1.05,1);dat('duy',-.35,1);dat('linh',-.95,1);dat('dung',-1.5,1);dat('sau',-2.05,1);[[0,-2.55],[27,-2.95],[5,-3.35]].forEach(([id,x],i)=>dat('d'+i,x,1).id=id);dat('nho',-3.8,1).id=6;a.nho.buon=1;tieng.nhac('hoa-hop',.35)}},
 {w:'-',t:'Không ai bắt nó mở. Mắt Xanh tự bước tới cổng.',cam:[1.2,1.1,4.2]},
 {giay:3.6,cam:[1.8,1.2,3.6],on(){a.mx.f=1;tieng.keu('nghien',.8)},tick(t){f.mo=em((t-.4)/2.8);if(t>2.9&&!f.o.x){f.o.x=1;tieng.keu('xich',.6)}}},
 {w:'sau',t:'Hổng biết bả còn chừa cơm cho tui không ta.',cam:[-.5,.85,3.6],on(){f.mo=1;di('mx',3.05,.9);di('sau',.2,1.3);di('d0',-1.7,.5)}},
 {giay:3.4,cam:[1.2,1,4.4],on(){qua('sau',1);qua('d0',1.3);qua('d1',1.3);qua('d2',1.25);a.mx.f=-1}},
 // Đứa nhỏ đi ngang Duy, không nhìn. Nó để lại một gói xôi.
 {giay:3.4,cam:[-.5,.7,3.2],on(){f.goi=0;di('nho',.3,1.25)},tick(t){if(t>.6&&!f.o.d){f.o.d=1;a.duy.f=-1}}},
 {giay:1.8,cam:[.3,.55,1.9],on(){a.duy.f=1},tick(t){if(t>.7&&!f.o.g){f.o.g=1;f.goi=.42;tieng.keu('rau',.6)}}},
 {giay:3,cam:[.7,.75,3.4],on(){qua('nho',.8)}},
 {giay:2.4,cam:[.1,.6,1.9]},
 {w:'dung',t:'Đủ bốn người chưa, Duy?',cam:[-.9,.8,3]},
 {w:'duy',t:'Dạ đủ. Chú Sáu qua trước rồi.',cam:[-.4,.8,2.6],on(){a.duy.f=-1}},
 {giay:3,cam:[.7,1,4],on(){a.duy.f=1;qua('dung',1.15);qua('linh',1)}},
 {giay:2,cam:[1,.9,3.4],on(){f.goi=0;f.cam1=1;di('duy',1.55,.75)}},
 {w:'mx',t:'Duy. Về nhà rồi, mày còn muốn chơi với tao nữa không?',cam:[2.2,.9,3]},
 {giay:3.2,cam:[1.75,.85,2],on(){a.duy.f=1},tick(t){if(t>1)a.duy.f=a.mx.x>a.duy.x?1:-1}},
 {giay:4.6,cam:[2.1,1.3,4.6],on(){qua('duy',.45)},tick(t){f.den=em(t/2);f.toi=em((t-3.2)/1.2)}}]}},
morning:{ten:'Sáng hôm sau',noi:'QUẬN 444, NGOÀI ĐỜI',nen:'cho',ghe:1,kich(f){const {a,dat,di,tieng}=f;return [
 {giay:2.6,cam:[.5,.8,4.6],on(){dat('dung',1.55,-1).ngoi=1;dat('linh',.95,-1).ngoi=1;dat('duy',.1,1).ngoi=1;f.toi=1;tieng.nhac('ba-tu',.3)},tick(t){f.toi=1-em(t/1.4)}},
 {w:'-',t:'Quận 444 ngoài đời. Năm giờ sáng.',cam:[.5,.78,4]},
 {w:'dung',t:'Duy, em mua dư một gói rồi.',cam:[1.2,.7,2.7]},
 {w:'duy',t:'Gói đó của bà.',cam:[.2,.68,2.4]},
 {giay:2.6,cam:[.5,.5,2.4],on(){f.goi=.54;tieng.keu('rau',.5)}},
 {giay:4,cam:[.54,.28,1.3]},
 {giay:4,cam:[.5,.95,5],tick(t){f.toi=em((t-2.8)/1.1)}}]}}
};

const G0=1000,anh={};function tranh(k){let i=anh[k];if(!i){i=anh[k]=new Image();i.v10Inked=true;i.src=k}return G.Q40Net?.(k)||i}
const mems=new Map();
function mem(im){
 let e=mems.get(im.src);if(e)return e;e=D.createElement('canvas');e.width=400;e.height=225;const g=e.getContext('2d');g.imageSmoothingQuality='high';
 const n=D.createElement('canvas');n.width=800;n.height=450;const q=n.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(im,0,0,800,450);g.drawImage(n,0,0,400,225);
 g.globalAlpha=.34;for(const [x,y] of [[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])g.drawImage(e,x,y);mems.set(im.src,e);if(mems.size>6)mems.delete(mems.keys().next().value);return e;
}
let nay=null;
// 13.6 · Mực khắc cho đồ vật: cùng thớ gạch, cùng nét to nhỏ không đều như nhân vật, không còn mảng màu trơn.
let vanGo;const CO=88;
function van(g){
 if(vanGo)return vanGo;
 const e=D.createElement('canvas');e.width=e.height=CO*3;const b=e.getContext('2d');b.scale(3,3);b.lineCap='round';
 let n=733;const q=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const net=(x,y,dx,dy,w,col)=>{b.lineWidth=w;b.strokeStyle=col;for(const u of [-CO,0,CO])for(const v of [-CO,0,CO]){b.beginPath();b.moveTo(x+u,y+v);b.quadraticCurveTo(x+u+dx*.5+.6,y+v+dy*.5-.5,x+u+dx,y+v+dy);b.stroke()}};
 for(let i=0;i<150;i++){const l=3+q()**3*13;net(q()*CO,q()*CO,l*.55,-l*.8,.35+q()*.75,'rgba(18,9,6,'+(.2+q()*.3)+')')}
 for(let i=0;i<46;i++){const l=2+q()**3*9;net(q()*CO,q()*CO,l*.55,-l*.8,.3+q()*.5,'rgba(255,205,140,'+(.1+q()*.2)+')')}
 vanGo=g.createPattern(e,'repeat');vanGo.setTransform?.(new DOMMatrix([1/3,0,0,1/3,0,0]));return vanGo;
}
function ve(g){
 const path=a=>{g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])};
 const khac=(x0,y0,x1,y1)=>{ // tối dần về phía khuất đèn, rồi tới thớ khắc
  if(min(x1-x0,y1-y0)<5)return;const k=g.createLinearGradient(x0,y0,x0+(x1-x0)*.35,y1);k.addColorStop(0,'rgba(255,190,110,.1)');k.addColorStop(.45,'rgba(20,8,5,0)');k.addColorStop(1,'rgba(16,7,5,.46)');g.fillStyle=k;g.fill();if(min(x1-x0,y1-y0)<200){g.fillStyle=van(g);g.fill()}};
 return {p(col,...a){path(a);g.closePath();g.fillStyle=col;g.fill();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<a.length;i+=2){x0=min(x0,a[i]);x1=max(x1,a[i]);y0=min(y0,a[i+1]);y1=max(y1,a[i+1])}if(col!=='#050302')khac(x0,y0,x1,y1);
   g.lineWidth=1.9;g.strokeStyle='#120e0e';g.stroke();
   // cạnh khuất dày hơn cạnh hứng sáng
   g.save();g.translate(.55,.75);g.lineWidth=1.5;g.stroke();g.restore()},
  l(col,w,...a){path(a);g.strokeStyle=col;g.lineWidth=w;g.stroke()},
  e(col,x,y,r,b=r,w=0){g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,b,0,0,TAU);g.fill();if(w){khac(x-r,y-b,x+r,y+b);g.lineWidth=w;g.strokeStyle='#120e0e';g.stroke()}},
  // Khói: dải mềm loe dần, không phải đường gấp khúc
  khoi(x,y,t,cao=46,al=.3){const X=q=>x+sin(t*1.3+q*4.2+x)*cao*.16*q+cao*.1*q,w=q=>.8+q*5*(1.15-q*.5);g.beginPath();for(let n=0;n<=16;n++)g.lineTo(X(n/16)-w(n/16),y-n/16*cao);for(let n=16;n>=0;n--)g.lineTo(X(n/16)+w(n/16),y-n/16*cao);g.closePath();const k=g.createLinearGradient(0,y,0,y-cao);k.addColorStop(0,'rgba(241,226,196,0)');k.addColorStop(.22,'rgba(241,226,196,'+al+')');k.addColorStop(1,'rgba(241,226,196,0)');g.fillStyle=k;g.fill()},
  sang(x,y,r,col){const k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,col);k.addColorStop(1,col.slice(0,7)+'00');g.fillStyle=k;g.fillRect(x-r,y-r,r*2,r*2)}};
}
// Xe xôi và quầy: cùng nét với hàng xôi trong cảnh sao băng.
function xe(c,t){
 const {p,l,e,sang,khoi}=ve(c),ink='#120e0e';
 e('#0f0a09aa',-20,2,112,9);
 p('#573122',-112,-69,-53,-69,-52,0,-108,-3);l('#ad7446',3,-104,-57,-58,-55);l(ink,2,-107,-12,-60,-14);
 for(let j=0;j<12;j++)l('#1b0e0c80',1.4,-108+j*4,-28,-96+j*4,-51);
 for(const x of [-100,-55]){e(ink,x,-3,10);e('#7c502a',x,-3,6);e('#ffd481',x,-3,2)}
 p('#734425',-112,-89,-65,-87,-68,-67,-109,-66);p('#905a30',-115,-93,-90,-105,-64,-92,-65,-88,-114,-88);e('#68402b',-90,-106,5,3,1);
 for(let j=0;j<3;j++)l('#c7944d',.9,-109,-72-j*5,-68,-73-j*5);
 l(ink,4,-110,-70,-110,-172,-63,-170);l('#c0884b',1.3,-109,-73,-109,-171,-60,-169);l(ink,1.7,-77,-171,-78,-149);
 sang(-77,-139,120,'#ffd67788');e('#d47128',-77,-139,13,18,2);e('#f2c460',-77,-139,9,15);for(let j=-1;j<2;j++)l('#593825',1,-88,-139+j*9,-66,-138+j*9);p('#4b3120',-85,-158,-69,-158,-65,-153,-88,-154);l(ink,3,-84,-123,-69,-123);
 for(let i=0;i<3;i++)khoi(-101+i*10,-106,t+i*1.7,42+i*7,.2);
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
 const a={},ten=[],f={a,o:{},tieng,vom:0,kinh:0,nhip:0,rau:0,cong:0,xanh:0,do:0,loe:0,mo:0,boc:0,goi:0,sao:-1,lua:0,khe:0,den:0,toi:0};
 let H=540,U=132,i=-1,b=null,T=0,het=false,cam=null,troi=0,raf=0,truoc=0,dem=0;const s={clock:0};
 const dat0=()=>.72*H;
 f.dat=(k,x,face)=>{const p=a[k]||=(ten.push(k),{k,hop:9,cy:0});return Object.assign(p,{x,tx:x,f:face,toc:0,mat:0,ngoi:0,ngua:0,quy:0,cui:0,evo:0,ten:0,buon:canh.buon?.includes(k)?1:0,lui:0,cao:0,roi:0,do:0,mo:1})};
 f.di=(k,x,toc)=>{const p=a[k];p.tx=x;p.toc=toc;if(quiet)p.x=x};
 const ds=canh.kich(f);
 function co(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const k=min(2,G.devicePixelRatio||1,1900/w);cv.width=Math.round(w*k);cv.height=Math.round(h*k);H=max(411,min(1440,h/w*960));U=min(.245*H,230);c.setTransform(cv.width/960,0,0,cv.height/H,0,0);cam=null}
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
  if(f.kinh&&!b.w)cv.setAttribute('aria-label',id==='xoi3'?'Máy quay ghi được ba nhịp tim của Bà Tư.':'Không có tiếng tim trong máy quay.');
  if(b.w){q('.text111 b').textContent=TEN[b.w]||'';q('.text111 p').textContent=b.t;bong.style.visibility='hidden';{const p=a[b.w==='lai'?'mx':b.w];if(p)p.hop=0}}
  nut.textContent=b.cham?b.nut:b.nut||'Tiếp ›';nut.focus({preventScroll:true});
 }
 function nen(t){
  if(canh.nen==='hien'){G.Q444Sky?.draw(c,H,s,quiet);return}
  if(canh.nen==='ben')return ben(t);if(canh.nen==='trong')return trongCua(t);
  const im=tranh('v10-private/'+(canh.nen==='pho'?'pho':'market')+'.webp');c.fillStyle='#1a0f0b';c.fillRect(-20,-20,1000,H+40);if(!im.naturalWidth)return;
  const k=max(960/1600,H/900)*1.02,w=1600*k,h=900*k,y=dat0()-(canh.nen==='pho'?.73:.665)*h;const X=480-w*.42,Y=min(0,max(H-h,y));c.drawImage(im,X,Y,w,h);
  // 13.6: máy lại gần thì phông mềm đi một chút như ống kính thật, để nét người là nét rõ nhất trên hình.
  const xa=kep(((cam?.[2]||1)-1.5)/2.2)*.42;if(xa>.02){const mo=mem(im);if(mo){const cu=c.globalAlpha;c.globalAlpha=xa;c.imageSmoothingQuality='high';c.drawImage(mo,X,Y,w,h);c.globalAlpha=cu}}
 }
// Bến ra cổng: phông của trận Mắt Xanh. Tỉ lệ khoá theo U để chỗ lan can gãy luôn đúng chỗ.
 const kBen=()=>U*.00553;
 function ben(t){
  const im=tranh('mx/stage/quay.webp'),k=kBen(),y=dat0();c.fillStyle='#0d0705';c.fillRect(480-4*U,-20,8*U,H+40);if(!im.naturalWidth)return;
  const w=1400*k,h=756*k;c.drawImage(im,480-w/2,y-.8*h,w,h);
  const g=c.createLinearGradient(0,y-.8*h-2,0,y-.8*h+U*.5);g.addColorStop(0,'#0d0705');g.addColorStop(1,'rgba(13,7,5,0)');c.fillStyle=g;c.fillRect(480-4*U,y-.8*h-2,8*U,U*.5);
  if(!canh.cong)return;
  const f1=tranh('mx/stage/floodgate.webp');if(!f1.naturalWidth)return;const n1=f1.naturalWidth/G0,q=U*2.35/327,X=480+canh.cong*U,Y=y-.3*U;
  if(f.mo>0){const a=c.createRadialGradient(X,Y-U*.9,4,X,Y-U*.9,U*2.4);a.addColorStop(0,'rgba(255,190,110,'+.5*f.mo+')');a.addColorStop(1,'rgba(255,150,70,0)');c.fillStyle=a;c.fillRect(X-U*2.5,Y-U*3.4,U*5,U*5)}
  c.drawImage(f1,22*n1,8*n1,343*n1,327*n1,X-171*q,Y-327*q,343*q,327*q);
  c.save();c.beginPath();c.moveTo(X-62*q,Y-40*q);c.lineTo(X-62*q,Y-160*q);c.quadraticCurveTo(X-55*q,Y-225*q,X,Y-250*q);c.quadraticCurveTo(X+55*q,Y-225*q,X+62*q,Y-160*q);c.lineTo(X+62*q,Y-40*q);c.closePath();c.clip();
  c.fillStyle='rgba(6,14,9,'+.72*(1-f.mo)+')';c.fillRect(X-70*q,Y-260*q,140*q,230*q);
  for(let n=-2;n<3;n++)c.drawImage(f1,872*n1,152*n1,44*n1,170*n1,X+n*27*q-14*q,Y-262*q-f.mo*225*q,28*q,226*q);c.restore();
 }
 // Trong tiệm, sau cửa sắt: lửa sao băng quét qua chỉ thấy bằng khe sáng.
 function trongCua(t){
  const y=dat0(),k=U/132;c.fillStyle='#0c0705';c.fillRect(480-4*U,-20,8*U,H+40);c.save();c.translate(480,y);c.scale(k,k);const {p,l,e,sang}=ve(c),L=f.lua;
  p('#1c100b',-520,-420,520,-420,520,-4,-520,-4);for(let j=0;j<16;j++)l('#120a07',2,-510+j*66,-420,-512+j*66,-6);p('#130b08',-520,-4,520,-4,520,260,-520,260);
  for(let j=0;j<3;j++){l('#3b2416',7,-420,-250+j*62,-170,-250+j*62);for(let i=0;i<6;i++)e(i%2?'#4a2a1a':'#39301c',-400+i*42,-264+j*62,12,14,2)}
  // cửa sắt kéo: lá sắt hồng lên khi lửa quét qua
  p('#2b1d15',58,-262,232,-262,232,2,58,2);for(let j=0;j<13;j++){const h=-256+j*19.5;c.fillStyle='rgb('+Math.round(62+170*L)+','+Math.round(52+38*L)+','+Math.round(44+4*L)+')';c.fillRect(66,h,158,15);l('#120c09',2,66,h+16,224,h+16);const s=c.createLinearGradient(0,h,0,h+15);s.addColorStop(0,'rgba(255,214,160,.16)');s.addColorStop(.35,'rgba(255,214,160,0)');s.addColorStop(1,'rgba(10,4,2,.55)');c.fillStyle=s;c.fillRect(66,h,158,15);if(L>.02)l('rgba(255,190,90,'+L+')',1.6+2*L,66,h+17.4,224,h+17.4)}c.fillStyle=van(c);c.fillRect(66,-256,158,254);
  l('#0d0806',5,58,-262,58,2);l('#0d0806',5,232,-262,232,2);
  if(L>.02){sang(145,-120,430,'#ff8a3a'+Math.round(L*130).toString(16).padStart(2,'0'))}
  sang(-150,-120,210,'#ffb45a44');l('#120e0e',2.4,-150,-420,-150,-168);e('#d47128',-150,-152,10,14,2);e('#ffe08a',-150,-149+sin(t*7)*.6,5,8);c.restore();
 }
 // Sao băng rơi xuống phố
 function saoBang(t){
  if(f.sao<0)return;const y=dat0();for(let n=0;n<9;n++){const u=f.sao*1.5-n*.13;if(u<0||u>1.05)continue;const x=480+(-2.6+n*.68)*U+u*U*1.1,yy=y-U*4.2+u*U*(4+(n%3)*.35),g=c.createLinearGradient(x-U*.5,yy-U*1.5,x,yy);g.addColorStop(0,'rgba(255,120,40,0)');g.addColorStop(1,'rgba(255,214,130,.95)');const w=4+n%3*2.4,nx=.949*w,ny=-.316*w;c.fillStyle=g;c.beginPath();c.moveTo(x-U*.5,yy-U*1.5);c.lineTo(x+nx,yy+ny);c.quadraticCurveTo(x+w*.5,yy+w*1.5,x-nx,yy-ny);c.fill();
   c.beginPath();c.moveTo(x-U*.27,yy-U*.8);c.lineTo(x+nx*.4,yy+ny*.4);c.lineTo(x-nx*.4,yy-ny*.4);c.fillStyle='rgba(255,246,214,.9)';c.fill();
   const R=w*6,q=c.createRadialGradient(x,yy,0,x,yy,R);q.addColorStop(0,'rgba(255,226,150,.75)');q.addColorStop(.3,'rgba(255,150,60,.28)');q.addColorStop(1,'rgba(255,110,40,0)');c.fillStyle=q;c.fillRect(x-R,yy-R,R*2,R*2)}
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(214,60,22,'+.62*kep(f.sao)+')');g.addColorStop(1,'rgba(255,140,60,'+.4*kep(f.sao)+')');c.globalCompositeOperation='soft-light';c.fillStyle=g;c.fillRect(-20,-20,1000,H+40);c.globalCompositeOperation='source-over';
 }
 // Khe tôn: đứa nhỏ nhìn ra ngoài.
 function kheTon(t){
  const thở=quiet?0:sin(t*2.6)*2.4,w=150+f.khe*46;c.fillStyle='#080605';c.fillRect(-2,-2,482-w,H+4);c.fillRect(480+w,-2,482-w,H+4);
  for(const m of [-1,1])for(let j=0;j<11;j++){const x=480+m*(w+8+j*46)+thở;const x0=x-(m<0?46:0),s=c.createLinearGradient(x0,0,x0+46,0);s.addColorStop(0,'#070908');s.addColorStop(.3,'#1b2320');s.addColorStop(.46,j?'#27322d':'#33443c');s.addColorStop(.62,'#151b18');s.addColorStop(1,'#070908');c.fillStyle=s;c.fillRect(x0,-2,46.5,H+4);if(j<4){c.fillStyle=van(c);c.fillRect(x0,-2,46.5,H+4)}if(!j){c.fillStyle='#3c5a4666';c.fillRect(x-(m<0?3:0),-2,3,H+4)}}
 }
 function haiDen(t){ // hai ngọn đèn, nâu và xanh, quay chung một vòng
  if(f.den<=0)return;const y=dat0()-U*1.75,X=480+(canh.den||0)*U,a=quiet?.8:t*.55;for(const [u,m] of [[0,'255,170,80'],[PI,'120,235,130']])for(let n=0;n<9;n++){const v=a+u-n*.12,x=X+Math.cos(v)*U*1.25,yy=y+sin(v)*U*.34,R=U*(.34-n*.03),g=c.createRadialGradient(x,yy,0,x,yy,R);g.addColorStop(0,'rgba('+m+','+f.den*(.62-n*.065)+')');g.addColorStop(1,'rgba('+m+',0)');c.fillStyle=g;c.fillRect(x-R,yy-R,R*2,R*2)}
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
  for(let j=0;j<11;j++){const x=-24+j*4.8;const g=sin(j*3)*.5,L=17+(j%3)*5;c.save();c.translate(x,-12);c.rotate(g);c.beginPath();c.moveTo(-1,0);c.bezierCurveTo(-7,-L*.45,-4,-L*.85,0,-L);c.bezierCurveTo(5,-L*.8,6,-L*.4,1,0);c.closePath();const s=c.createLinearGradient(-5,0,6,0);s.addColorStop(0,j%2?'#7fa552':'#6a9142');s.addColorStop(1,'#2c4420');c.fillStyle=s;c.fill();c.lineWidth=1.2;c.strokeStyle='#120e0e';c.stroke();l('#c2d58a99',.7,0,-1,.4,-L*.8);c.restore()}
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
  for(const [x,y,r] of [[-108,32,-.12],[46,42,.2]]){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(-12,1);c.bezierCurveTo(-13,-5,-3,-3,3,-4);c.bezierCurveTo(12,-5,14,3,5,4);c.bezierCurveTo(-1,4,-11,6,-12,1);c.fillStyle='#7a2f22';c.fill();c.fillStyle=van(c);c.fill();c.lineWidth=1.5;c.strokeStyle='#120e0e';c.stroke();l('#e8c48a',1.5,-1,-4,6,-1);l('#e8c48a',1.5,6,-1,0,3.6);c.restore()}
  goi(c,-62,34,.95);goi(c,-44,42,.95);c.beginPath();c.moveTo(114,37);c.quadraticCurveTo(132,28,141,14);c.quadraticCurveTo(149,28,168,37);c.quadraticCurveTo(141,46,114,37);{const s=c.createLinearGradient(118,0,166,0);s.addColorStop(0,'#e8c07a');s.addColorStop(1,'#7b5226');c.fillStyle=s}c.fill();c.fillStyle=van(c);c.fill();c.lineWidth=1.8;c.strokeStyle='#120e0e';c.stroke();for(const u of [.3,.55,.8]){c.lineWidth=.8;c.strokeStyle='#5e3c1c';c.beginPath();c.moveTo(141-27*u,14+23*u);c.quadraticCurveTo(141,14+31*u,141+27*u,14+23*u);c.stroke()}c.restore();
 }
 function nguoi(k,t){
  const p=a[k];if(p.mo<=0)return;const h=U*(k==='duy'&&p.evo?1.1:CAO[k]||.93)*(1-.1*p.cao),y=dat0()-p.cao*U,x=480+p.x*U,hop=!quiet&&p.hop<.3?sin(p.hop/.3*PI)*U*.035:0;
  c.save();c.globalAlpha=p.mo;if(p.roi){c.beginPath();c.rect(x-U*2,y-U*3,U*4,U*3+3);c.clip()}else{c.fillStyle='#07050399';c.beginPath();c.ellipse(x,y+3,h*.25,h*.045,0,0,7);c.fill()}
  if(p.ngoi)gheNho(c,x-p.f*h*.02,y+2,h/172*1.12*(k==='tu'?1:1.02),k==='tu'?'#9a2f22':'#2f5d86');
  c.translate(x,y+4-hop);
  if(k==='tu'){c.scale(p.f*h/172,h/172);const st=p.giu?'hold':p.ngoi?(p.mat?'ngoimo':'ngoi'):p.mat?'mo':p.chuyen?'walk':'idle';G.V10Residents.print(c,57,(quiet?0:Math.floor(t*5))/12*TAU,st,false)}
  else if(k==='mx'){const im=tranh('mx/mx.webp');if(im.naturalWidth){const thap=p.quy||p.roi,sx=thap?636:0,sw=thap?900:600,q=h/1005;c.translate(0,p.roi*h*.95);c.scale(-p.f,1+(quiet?0:sin(t*2.1)*.008));c.drawImage(im,sx,0,sw,1005,-sw*q/2,-h,sw*q,h)}}
  else if(k==='sau'){const im=tranh('v10-private/sau-pixel.png');if(im.naturalWidth){const w=h*.98,cw=im.naturalWidth/4,ch=im.naturalHeight/2,n=b.w==='sau'?[4,5,6][Math.floor(t*4)%3]:0;{const g=c.createLinearGradient(0,6,0,-h*.5);g.addColorStop(0,'rgba(168,255,110,.5)');g.addColorStop(1,'rgba(111,224,75,0)');c.fillStyle=g;c.beginPath();c.moveTo(-h*.06,h*.05);c.lineTo(h*.06,h*.05);c.lineTo(w*.42,-h*.3);c.lineTo(-w*.42,-h*.3);c.fill();c.translate(0,-h*.16)}c.globalCompositeOperation='screen';if(!quiet&&t%4.6<.09)c.globalAlpha*=.35;c.imageSmoothingEnabled=false;c.scale(p.f,1);c.drawImage(im,n%4*cw,(n>>2)*ch,cw,ch,-w/2,-h,w,h)}}
  else if(k==='khoa'||p.id!=null){
   const id=p.id??28,x1=f.xanh,ve1=g=>G.V10Residents.draw(g,0,0,h,id,t+id,p.chuyen,p.lui?-p.f:p.f,p.buon&&!p.chuyen?'buon':undefined);
   if(x1>.02)vienXanh(ve1,h,x1);else ve1(c);
  }
  else{
   if(p.ngua)c.rotate(-.05*p.f);
   const dich=p.cui?toi:c;if(p.cui){toi.setTransform(1,0,0,1,0,0);toi.globalCompositeOperation='source-over';toi.clearRect(0,0,700,700);toi.setTransform(700/(h*1.3),0,0,700/(h*1.3),350,665)}
   G.Q15Team.draw(dich,{i:{duy:0,dung:1,linh:2}[k],evo:!!p.evo,height:h,sit:p.quy?'quy':p.ngoi?'ngoi':'',poseOnly:true,time:t+(k==='linh'),face:p.f,move:p.chuyen?'run':'idle',cycle:p.cy,progress:0,step:1,run:.8,skin:'original',mood:p.buon?'buon':''});
   if(p.cui){toi.globalCompositeOperation='source-atop';for(const [gx,gy,gr,al] of k==='dung'?[[.05,-.8,.13,.72],[.07,-.735,.07,.97]]:[[.04,-.8,.125,.8],[.062,-.752,.062,.95]]){const g=toi.createRadialGradient(p.f*h*gx,h*gy,0,p.f*h*gx,h*gy,h*gr);g.addColorStop(0,'rgba(20,12,10,'+al+')');g.addColorStop(.55,'rgba(20,12,10,'+al*.8+')');g.addColorStop(1,'rgba(20,12,10,0)');toi.fillStyle=g;toi.fillRect(-h*.3,-h,h*.6,h*.45)}c.drawImage(toi.canvas,-h*.65,-h*1.235,h*1.3,h*1.3)}
   if(k==='duy'&&f.do>0&&!p.evo){const g=c.createRadialGradient(0,-h*.62,2,0,-h*.62,h*.34);g.addColorStop(0,'rgba(214,44,18,'+.5*f.do+')');g.addColorStop(1,'rgba(200,30,10,0)');c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(-h*.5,-h,h,h);c.globalCompositeOperation='source-over'}
   if(p.quy&&p.ten){c.restore();c.save();c.translate(x,y+3);muiTen(h)}
  }
  if(k==='duy'&&f.boc>0){const X=p.f*h*.2,Y=-h*.44,g=c.createRadialGradient(X,Y,2,X,Y,h*.3);g.addColorStop(0,'rgba(240,150,70,'+f.boc*(.5+.2*sin(t*2.1))+')');g.addColorStop(1,'rgba(220,120,40,0)');c.fillStyle=g;c.fillRect(X-h*.3,Y-h*.3,h*.6,h*.6);const {e,l,p:pp}=ve(c),q=h/172;c.save();c.translate(X,Y);c.scale(q,q);e('#a63a1d',0,0,9.5,8,2);l('#e8c48a',1.3,-7,-1,0,2,7,-1);pp('#c9512d',-4,-11,4,-11,0,-6);c.restore()}
  c.restore();
 }
 function khung(ms){
  if(het)return;const dt=truoc?min(.067,(ms-truoc)/1000):0;truoc=ms;
  try{quayPhim(dt)}catch(e){console.warn('Cảnh đời thường',e);return dong()}
  if(!het)raf=requestAnimationFrame(khung);
 }
 // Máy của Dũng ghi từng nhịp một. Ngày 24 chỉ còn vạch ngang, kể cả khi tắt tiếng.
 function tinHieu(m){
  c.save();c.translate(m+40,m+24);
  c.beginPath();c.moveTo(0,0);
  for(let i=0;i<3;i++){
   const x=i*29;
   if(i<f.nhip){c.lineTo(x+6,0);c.lineTo(x+10,-4);c.lineTo(x+13,7);c.lineTo(x+17,-10);c.lineTo(x+21,0)}
   c.lineTo(x+29,0);
  }
  c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#120c08b0';c.stroke();
  c.lineWidth=2.7;c.strokeStyle='#f6d0a0';c.stroke();c.restore();
 }
 function quayPhim(dt){
  T+=dt;if(!quiet)s.clock+=dt;const t=quiet?1.4:s.clock;b.tick?.(T);
  if(!b.w&&!b.cham&&T>=b.giay){tiep();if(het)return}
  for(const k of ten){const p=a[k];p.hop+=dt;const d=p.tx-p.x;p.chuyen=abs(d)>.012&&p.toc>0;if(p.chuyen){const v=Math.sign(d)*min(abs(d),p.toc*dt);p.x+=v;p.cy+=abs(v)*1.5;if(!p.lui)p.f=Math.sign(d)}if(p.qua){const xa=abs(p.x-(canh.cong||0));p.cao=max(p.cao,.3*em((.9-xa)/.8));if(xa<.12)p.mo=max(0,p.mo-dt*2.4)}}
  troi=min(1,troi+dt/10);const y=dat0(),[ax,ay,sp]=b.cam==='mat'?[0,(.72-.36)*H/U,1.5]:b.cam,span=sp*(1-(quiet?0:.05*troi)),z0=max(1,min(960/(span*U),H/(span*.62*U))),muon=[480+ax*U,y-ay*U,z0];
  if(!cam)cam=muon;else{const k=1-exp(-dt*2.5);cam=cam.map((v,n)=>v+(muon[n]-v)*k)}
  const z=cam[2],bien=canh.nen==='ben'?max(480,3.8*U):canh.nen==='trong'?max(480,3.6*U):489,cx=kep(cam[0],480-bien+480/z,480+bien-480/z),cy=kep(cam[1],H/2/z,H-H/2/z);
  c.save();c.translate(480,H/2);c.scale(z,z);c.translate(-cx,-cy);c.lineJoin='round';c.lineCap='round';
  nen(t);const mat=b.cam==='mat';if(!mat)G.Q38Sang?.tach(c);
  if(!mat){
   if(canh.nen==='hien'){hien(t);nguoi('tu',t);if(a.duy)nguoi('duy',t);roRau(t)}
   else{const k=U/132*1.02;if(canh.nen==='cho'&&!canh.trong){c.save();c.translate(480-.62*U,y);c.scale(k,k);xe(c,t);c.restore()}if(a.khoa)nguoi('khoa',t);for(const k of ['tu','ban'])if(a[k]&&(k==='tu'||abs(a[k].x+.45)<.2))nguoi(k,t);if(canh.nen==='cho'&&!canh.trong){c.save();c.translate(480-.42*U,y+5);c.scale(k*.86,k*.86);quay(c,id==='xoi1'?1:id==='n12'?2:id==='n29b'?3:0);c.restore()}if(canh.sau)doRoi(t);for(const k of ten)if(a[k].id!=null&&!(k==='ban'&&abs(a[k].x+.45)<.2))nguoi(k,t);for(const k of ['mx','sau'])if(a[k])nguoi(k,t);if(f.goi){const {p:pp}=ve(c),q=U/132;c.save();c.translate(480+f.goi*U,y);c.scale(q,q);if(canh.ghe){gheNho(c,0,2,1.12,'#9a2f22');goi(c,0,-31,1.1)}else{pp('#3a2517',-17,-34,17,-34,20,3,-20,3);pp('#7b522f',-20,-40,20,-40,20,-33,-20,-33);goi(c,0,-40,1.1)}c.restore()}for(const k of ['dung','linh','duy'])if(a[k])nguoi(k,t);canh.truoc?.(f,c,y,U,ve(c))}
   mua(t);
  }
  saoBang(t);if(!mat)haiDen(t);
  c.restore();
  if(f.khe)kheTon(t);if(f.toi>0){c.fillStyle='rgba(6,4,3,'+f.toi+')';c.fillRect(-2,-2,964,H+4)}
  const doc=innerWidth/innerHeight<.93,v=c.createRadialGradient(480,H*.52,H*.34,480,H*.52,max(560,H*.72));v.addColorStop(0,'rgba(5,3,2,0)');v.addColorStop(1,'rgba(5,3,2,.55)');c.fillStyle=v;c.fillRect(-2,-2,964,H+4);
  if(canh.lanh){c.fillStyle='rgba(20,34,46,'+canh.lanh+')';c.fillRect(-2,-2,964,H+4)}
  if(f.xanh>.3){c.fillStyle='rgba(8,34,18,'+(f.xanh-.3)*.42+')';c.fillRect(-2,-2,964,H+4)}
  if(!quiet&&f.loe>0){f.loe=max(0,f.loe-dt*1.4);c.fillStyle='rgba(168,31,16,'+.28*f.loe+')';c.fillRect(-2,-2,964,H+4)}
  if(canh.mua){c.fillStyle='rgba(14,30,40,.2)';c.fillRect(-2,-2,964,H+4)}
  if(f.kinh&&!b.w){c.strokeStyle='#f3e6c8b0';c.lineWidth=2.4;const m=doc?60:90;for(const [x,yy,u,w] of [[m,m,1,1],[960-m,m,-1,1],[m,H-m,1,-1],[960-m,H-m,-1,-1]]){c.beginPath();c.moveTo(x+u*46,yy);c.lineTo(x,yy);c.lineTo(x,yy+w*46);c.stroke()}if(quiet||T%1.2<.7){c.fillStyle='#d84326';c.beginPath();c.arc(m+22,m+24,7,0,7);c.fill()}tinHieu(m)}
  if(!doc){c.fillStyle='#050302';c.fillRect(-2,-2,964,H*.075);c.fillRect(-2,H*.925,964,H*.09)}
  G.Q38Sang?.phim(cv,mat||canh.nen==='trong'?0:1-((y-cy)*z+H/2)/H-.01,t);
  if(!b.w){return}
  bong.style.visibility=T>.22?'visible':'hidden';
  const r=cv.getBoundingClientRect(),w=bong.offsetWidth,bh=bong.offsetHeight;
  if(b.w==='-'){bong.style.transform='translate('+((innerWidth-w)/2).toFixed(1)+'px,'+min(innerHeight*.9-bh,r.bottom-bh-(doc?-14:r.height*.1)).toFixed(1)+'px)';return}
  const p=a[b.w==='lai'?'mx':b.w],hx=480+p.x*U,hy=y-p.cao*U-U*(CAO[b.w]||.93)*(p.ngoi||p.quy?.82:1),X=r.left+((hx-cx)*z+480)/960*r.width,Y=r.top+((hy-cy)*z+H/2)/H*r.height,le=max(10,min(innerWidth-w-10,X-w/2)),tr=max(innerHeight*.1,Y-bh-18);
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
