// QUẬN 444 — Alpha 5.5 "PHỐ KHỐI": tòa nhà dạng KHỐI 3D (lấy cảm hứng cách dựng phố bằng khối hộp + nhân vật 2D đứng trước,
// KHÔNG chép asset, bố cục hay màn chơi của game nào; màu, biển hiệu, kiểu nhà là nhà ống/chợ/bãi xe Sài Gòn của Quận 444).
// · Mỗi loại địa điểm có MẬT ĐỘ nhà riêng (bảng DENS, đề xuất chờ Duy duyệt):
//     đông  = hẻm, chợ, Hẻm Khói: dãy nhà ống san sát phía sau + 2–3 căn nhà thật (có va chạm) chen trong ải
//     vừa   = sân chung cư, kho chợ: dãy nhà có khoảng hở + 1 căn trong ải
//     thưa  = bãi giữ xe, mé kênh, bến hàng, Bãi Xe Vô Chủ: lác đác vài căn, nhiều khoảng trống
//     không = cống ngầm B3 (giữ nguyên trần hầm cũ)
// · Công trình lớn trong gói "Sài Gòn Dị Thể" của ChatGPT (nhà phố, cơm tấm, quán ốc, bếp than, xe bánh mì, sửa xe,
//   chốt bảo vệ, nhà giữ xe) được dựng lại thành khối 3D cùng kích thước va chạm; đồ nhỏ (xe máy, bàn ghế, thùng dầu,
//   rào) vẫn dùng ảnh của ChatGPT. Thêm ?khoi=anh vào link để xem lại kiểu ảnh phẳng cũ.
// Không đổi save, chỉ số, quái hay nhân vật. Nạp SAU saigon444.js (cuối cùng).
(function(){
'use strict';
const G=globalThis;if(typeof q4Layout!=='function'||typeof Q4_DRAW!=='object')return;
const OFF=(()=>{try{return /[?&#]khoi=anh/.test(String(location.search+location.hash))}catch(e){return false}})();
// 0 không · 1 thưa · 2 vừa · 3 đông
const DENS={hem:3,cho:3,bat:3,'sg_hem-khoi-444':3,san:2,kho:2,xe:1,kenh:1,ray:1,cont:1,lanh:1,'sg_bai-xe-vo-chu':1};
const dens=()=>{if(stage)return 0;const th=Q4.spec&&Q4.spec.theme;return DENS[th]??2};
const NAME=['NHÀ ĐÔNG ĐÚC','NHÀ CÓ KHOẢNG HỞ','LÁC ĐÁC','KHÔNG'];

// ---------- màu ----------
const WALL=['#8a7650','#4f7470','#87595d','#5a6684','#8e8670','#637f55','#7c6a86','#9a6a48'];
const sh=(c,k)=>q4Shade(c,k);
function rnd(seed){let s=(seed*2654435761>>>0)||1;return ()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296}}
const lit=(r,day)=>r<.38?(r<.2?'#f2c278':'#9fe0d4'):'#1c2330';

// ---------- Nhà ống Sài Gòn bằng khối ----------
// o: {floors, col, shop:'open'|'shutter'|'gate', sign, signCol, awning, balcony, tank, ac, plant, glow}
// Roof fittings share the native oblique projection and depth order.
// Never consume layout RNG or put new obstacles into the mission graph.
function roofPipes(x,y,w,d,h,seed,t){
 const X=x+8,Y=y+d+2,tip=h+13+(seed%3)*4;
 if(!inView(X,Y,245))return;
 const lines=(a,b)=>{
  q4Line(a,b,'#221813',5);q4Line(a,b,'#99582d',3.5);
  q4Line([a[0]-.75,a[1],a[2]+.7],[b[0]-.75,b[1],b[2]+.7],'#efbb6b',1);
 };
 lines([X,Y,1],[X,Y,h-7]);lines([X,Y,h-7],[X+13,Y,h-7]);lines([X+13,Y,h-7],[X+13,Y,tip]);
 for(let z=14;z<h-9;z+=27)front(X-3.5,Y+1,z,7,3,'#c48f56','#20170f');
 q4Prism(X+13,Y,4,tip-2,4,'#8a4926','#d9a05f',8);
 const dial=pr(X,Y+2,26);
 ctx.save();
 ctx.fillStyle='#f6d897';ctx.strokeStyle='#562e1f';ctx.lineWidth=2;
 ctx.beginPath();ctx.arc(dial[0],dial[1],5.3,0,6.29);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(dial[0],dial[1]);ctx.lineTo(dial[0]+2.7,dial[1]-2.1);ctx.strokeStyle='#9c1916';ctx.lineWidth=1.4;ctx.stroke();
 if(!G.Q4J?.state?.reduce){
  const outlet=pr(X+13,Y,tip+2);
  for(let k=0;k<4;k++){
   const phase=(t*.62+(seed%19)*.12+k*.25)%1;
   ctx.fillStyle='rgba(226,211,177,'+(.23*(1-phase))+')';
   ctx.beginPath();ctx.ellipse(outlet[0]+phase*(9+Math.sin(t*2+seed)*4),outlet[1]-phase*24,2+phase*6,2+phase*4,0,0,6.3);ctx.fill();
  }
 }
 ctx.restore();
}

function house(x,y,w,d,h,o,t){o=o||{};const R=rnd((o.seed||1)+x*7+y*13),Y=y+d,col=o.col||WALL[Math.floor(R()*WALL.length)];
 const F=Math.max(1,o.floors||Math.round(h/40)),fh=h/F,gfh=Math.min(fh,46);
 // bóng đổ xuống nền
 ground(x-6,Y,w+8,10,'#04050744');
 box3(x,y,0,w,d,h,col,sh(col,-.42),sh(col,.32));
 // gờ tầng + mép mái
 for(let f=1;f<F;f++){front(x-1,Y+.4,f*fh-2,w+2,3,sh(col,.18),null);side(x-.4,y,f*fh-2,d,3,sh(col,-.2))}
 front(x-2,Y+.5,h-5,w+4,5,sh(col,.38),'#11151b');side(x-.6,y,h-5,d,5,sh(col,-.15),'#0a1118');
 // cửa sổ mặt hông (nhỏ, ít đèn)
 for(let f=1;f<F;f++)for(let k=0;k<Math.floor(d/40);k++){const r=R();side(x-.5,y+12+k*40,f*fh+fh*.3,16,fh*.38,r<.25?'#e8b86a':'#151b24',sh(col,-.6))}
 // tầng trên: cửa sổ, ban công, cây
 const nw=Math.max(1,Math.floor((w-10)/34)),ww=Math.min(24,(w-12)/nw-8);
 for(let f=1;f<F;f++){const z=f*fh;
  for(let k=0;k<nw;k++){const wx=x+8+k*((w-16)/nw)+((w-16)/nw-ww)/2,r=R(),c=lit(r);
   front(wx-1,Y+.6,z+fh*.22-1,ww+2,fh*.52+2,'#20242c',null);front(wx,Y+.8,z+fh*.22,ww,fh*.52,c,null);
   if(c!=='#1c2330'&&o.glow!==false){const q=pr(wx+ww/2,Y+1,z+fh*.45);light(q[0],q[1],16,c==='#f2c278'?'#ffcf8a26':'#7fe0d022')}
   front(wx+ww/2-.5,Y+1,z+fh*.22,1,fh*.52,'#20242c');
   if(r>.82)front(wx,Y+1,z+fh*.22,ww,fh*.3,['#3e7a8a','#8a3a3a','#6a8a3a'][k%3])}// rèm
  if(o.balcony!==false&&(f%2===1||F<=3)){box3(x+3,Y,z-1,w-6,7,3,sh(col,.1),sh(col,-.3),sh(col,.3));
   for(let a=0;a<=w-6;a+=5)q4Line([x+3+a,Y+7,z+2],[x+3+a,Y+7,z+12],'#2a2e34',1);q4Line([x+3,Y+7,z+12],[x+w-3,Y+7,z+12],'#3a3f46',1.5);
   if(o.plant!==false&&R()<.6){const px=x+8+R()*(w-24);box3(px,Y+1,z+2,10,5,5,'#6a3a2a','#4a2a1e','#7a4a34');const q=pr(px+5,Y+3,z+13);ctx.fillStyle='#3f7a3a';ctx.beginPath();ctx.ellipse(q[0],q[1],8,5,0,0,7);ctx.fill();ctx.fillStyle='#5a9a48';ctx.beginPath();ctx.ellipse(q[0]-2,q[1]-2,4,3,0,0,7);ctx.fill()}
   if(R()<.35){q4Line([x+6,Y+4,z+fh*.8],[x+w-8,Y+4,z+fh*.8],'#1a1d22',1);for(let a=10;a<w-14;a+=9)front(x+a,Y+4.2,z+fh*.8-8,5,8,['#c8b89a','#7a9ac8','#c87a7a','#e8e0d0'][(a/9|0)%4])}}// phơi đồ
 }
 // tầng trệt
 const sx=x+6,sw=w-12;
 if(o.shop==='shutter'){front(sx,Y+.6,0,sw,gfh-6,'#5a5f66','#22262c');for(let z=3;z<gfh-6;z+=3)front(sx,Y+.8,z,sw,1,'#3a3e44');if(R()<.6)label(sx+sw*.5,Y+1,gfh*.45,['444','CẤM ĐẬU XE','TRẢ NỢ','X'][Math.floor(R()*4)],'#c75049',10)}
 else if(o.shop==='gate'){front(sx,Y+.6,0,sw,gfh-6,'#14181c','#22262c');for(let a=0;a<sw;a+=5)front(sx+a,Y+.8,0,1.5,gfh-6,'#7a7e84');front(sx,Y+.9,gfh*.55,sw,2,'#7a7e84')}
 else{front(sx,Y+.6,0,sw,gfh-6,'#2a2024','#22262c');const g=pr(x+w/2,Y,gfh*.4);light(g[0],g[1],Math.min(60,w*.45),(o.glowCol||'#ffb46a')+'30');front(sx+4,Y+.8,2,sw-8,gfh*.35,'#4a3a30');
  for(let k=0;k<3;k++)box3(sx+8+k*(sw-16)/3,Y-8,0,10,6,gfh*.3,['#c8323a','#2f74b8','#d8b13a'][k],'#222','#333')}
 if(o.awning!==false){const ac=o.awning||['#8f2f2c','#2f5a7a','#3f6a4a','#9a6a2a'][Math.floor(R()*4)];roof(x+2,Y,gfh-4,w-4,14,ac,'#1a1414');for(let a=x+4;a<x+w-6;a+=14)roof(a,Y+1,gfh-3.8,7,12,sh(ac,.4));front(x+2,Y+14,gfh-10,w-4,6,sh(ac,-.3))}
 if(o.sign)q4Sign(x+8,Y+1.2,gfh+2,w-16,Math.min(16,fh*.4),o.sign,o.signCol||'#ffd36a',o.signBg||'#1a1410');
 else if(R()<.55&&F>1){const vx=x+w-12;box3(vx,Y,gfh+4,6,10,fh*1.2,'#14181c','#0c0f12','#22262c');const q=pr(vx+3,Y+10,gfh+fh*.7),c=['#ff5a7a','#6dffb0','#ffc04a'][Math.floor(R()*3)];light(q[0],q[1],18,c+'40')}
 // mái: két nước, máy lạnh, ăng-ten
 if(o.tank!==false&&R()<.75){const tx=x+12+R()*(w-36),ty=y+8+R()*(d-30);box3(tx-2,ty-2,h,14,14,6,'#5a5e64','#3a3e44','#6a6e74');q4Prism(tx+5,ty+5,7,h+6,14,R()<.5?'#c8ccd0':'#3a6aa8','#e0e4e8',10)}
 if(o.ac!==false)for(let k=0;k<1+Math.floor(R()*2);k++)box3(x+w-28-k*20,y+d-16,h,14,9,8,'#b9b5ab','#8a867e','#d4d0c6');
 if(R()<.35){const ax=x+10+R()*(w-20);q4Line([ax,y+10,h],[ax,y+10,h+34],'#9aa1a3',1);q4Line([ax-7,y+10,h+28],[ax+7,y+10,h+28],'#9aa1a3',1)}
 if(F>1&&w>65&&Math.abs((o.seed||0)+Math.round(x/5))%3!==0)roofPipes(x,y,w,d,h,Math.abs(o.seed||0),Number.isFinite(t)?t:0);
}
G.q4House=house;

// ---------- công trình của gói ChatGPT → khối ----------
function cart(b,t){const {x,y,w,d}=b,Y=y+d;for(const dx of [8,w-12]){const q=pr(x+dx,Y,7);ctx.fillStyle='#111';ctx.beginPath();ctx.arc(q[0],q[1],7,0,7);ctx.fill()}
 box3(x,y,6,w,d,26,'#c8b04a','#8a7a2a','#e0c860');front(x+4,Y+.5,10,w-8,12,'#a8281e','#2a1410');label(x+w/2,Y+1,13,'BÁNH MÌ','#ffe08a',9);
 box3(x+4,y+4,32,w-8,d-8,20,'rgba(200,240,230,.28)','rgba(200,240,230,.18)','rgba(230,255,245,.3)');for(let k=0;k<4;k++)box3(x+8+k*((w-20)/4),y+8,33,8,5,4,'#d89a4a','#a8702a','#f0b860');
 const g=pr(x+w/2,y+d/2,44);light(g[0],g[1],26,'#ffd88a44');q4Line([x+w-4,y+4,32],[x+w-4,y+4,72],'#555',1.5);let n=6;for(let i=0;i<n;i++){const a=i/n*6.283,c=(i+1)/n*6.283;poly([[x+w-4,y+4,80],[x+w-4+Math.cos(a)*26,y+4+Math.sin(a)*20,70],[x+w-4+Math.cos(c)*26,y+4+Math.sin(c)*20,70]],i%2?'#c8323a':'#e8dccc','#1a1a1a')}}
function booth(b,t){const {x,y,w,d,h}=b,Y=y+d;ground(x-4,Y,w+6,8,'#04050744');
 box3(x,y,0,w,d,h-10,'#5a6a7a','#3a4652','#6e7e8e');front(x+6,Y+.6,h*.38,w-12,h*.3,'#1c2a30','#9ab');front(x+8,Y+.8,h*.4,w-16,h*.26,'#7fd0c0');const q=pr(x+w/2,Y+1,h*.5);light(q[0],q[1],24,'#7fe0d033');
 front(x+w*.62,Y+.7,0,w*.28,h*.55,'#2a3238','#9ab');box3(x-4,y-4,h-10,w+8,d+10,6,'#2f5a7a','#1f3e56','#3f7aa0');q4Sign(x+4,Y+6.2,h-16,w-8,8,'BẢO VỆ · 444','#cfe8ff','#0f1a24',8);
 box3(x+w+4,Y-6,0,4,4,30,'#c8c0a8','#8a8270','#ddd');q4Line([x+w+6,Y-4,28],[x+w+40,Y-4,28],'#d23a2a',3);for(let a=10;a<34;a+=8)q4Line([x+w+6+a,Y-4,28],[x+w+10+a,Y-4,28],'#e8e0d0',3);
 const on=Math.sin(t*3)>0;const r=pr(x+w-8,Y,h-4);ctx.fillStyle=on?'#ff5050':'#5a1a1a';ctx.fillRect(r[0]-2,r[1]-2,4,4)}
function parking(b,t){const {x,y,w,d,h}=b,Y=y+d,L=Math.max(2,Math.round(h/62)),lh=h/L;ground(x-8,Y,w+12,12,'#04050744');
 for(let l=0;l<L;l++){const z=l*lh;// sàn tầng + cột
  box3(x,y,z,w,d,6,'#7a7e84','#55595e','#8a8e94');for(const cx of [x+4,x+w/2-4,x+w-12])box3(cx,Y-10,z+6,8,8,lh-6,'#8e9298','#5e6268','#9ea2a8');
  for(let k=0;k<Math.floor((w-30)/34);k++){const q=hash(k+l*7,b.seed||3);if(q<.55)q4Bike(x+14+k*34,Y-30+(k%2)*6,['#a5312c','#2f5f8a','#c9a12a','#7a7d82'][(k+l)%4],t)}
  front(x,Y+.5,z+6,w,4,'#d8b13a');for(let a=0;a<w;a+=24)front(x+a,Y+.7,z+6,12,4,'#1a1a1a');
  const q=pr(x+w*.3,Y-20,z+lh-6);light(q[0],q[1],30,'#d8f0ff22')}
 box3(x,y,h,w,d,5,'#6a6e74','#4a4e54','#7a7e84');front(x-1,Y+.6,h,w+2,5,'#8a8e94','#11151b');
 q4Sign(x+w*.15,Y+1.2,h-lh*.55,w*.7,16,'GIỮ XE 24/7 · VÉ NĂM SAU','#7dffb0','#0d1a14');
 box3(x-24,y+d*.2,0,24,d*.6,lh*.55,'#5a5e64','#3a3e44','#6a6e74')}// ram dốc (khối thấp bên hông)
function stall(b,t,label2,awn){house(b.x,b.y,b.w,b.d,b.h,{floors:b.h>90?2:1,sign:label2,awning:awn,seed:b.seed+3,tank:b.h>90,shop:'open'},t);
 // bếp than / nồi ốc trước quán
 const gx=b.x+b.w*.22,gy=b.y+b.d+16;box3(gx,gy,0,22,12,14,'#3a3a3e','#232326','#56565c');const q=pr(gx+11,gy+6,16);light(q[0],q[1],22,'#ff7a3a66');
 if(Q4.smoke.length<16&&Math.random()<.18)Q4.smoke.push({x:gx+11,y:gy+6,t:0,max:1.4+Math.random()});
 q4Stool(b.x+b.w*.55,gy+4);q4Stool(b.x+b.w*.55+16,gy+12,'#2f74b8');box3(b.x+b.w*.55+2,gy+2,9,16,10,3,'#8e9296','#5c6064','#b4b8bc')}
const SG3D={
 'nha-pho':(b,t)=>house(b.x,b.y,b.w,b.d,b.h,{floors:5,seed:b.seed+b.x,shop:hash(b.x,b.y)>.5?'shutter':'gate'},t),
 'com-tam':(b,t)=>Q4_DRAW.com(b,t),
 'oc':(b,t)=>stall(b,t,'ỐC ĐÊM · LUỘC · XÀO','#2f5a7a'),
 'bep-than':(b,t)=>stall(b,t,'BẾP THAN · NƯỚNG','#8f2f2c'),
 'banh-mi':cart,
 'sua-xe':(b,t)=>Q4_DRAW.repair(b,t),
 'chot-bao-ve':booth,
 'bai-xe':parking
};
// gắn id gói cho công trình (saigon444 chỉ giữ đường dẫn ảnh)
const PROPBYART={};try{for(const p of (G.Q4SG&&G.Q4SG.PK.props)||[])PROPBYART[p.asset]=p.id}catch(e){}
Q4_DRAW.house=(b,t)=>house(b.x,b.y,b.w,b.d,b.h,b.ho,t);

// ---------- nhà trong ải theo mật độ ----------
function fill(spec){const D=dens();if(D<2||spec.boss||spec.sg)return 0;const R=Q4.R;if(!R)return 0;
 const want=D===3?2+(Math.random()<.5?1:0):1,keep=[{x:R.x0,y:START.y-90,w:170,d:180},{x:R.x1-170,y:EXIT.y-100,w:170,d:200}];
 const free=b=>b.x>=R.x0+6&&b.x+b.w<=R.x1-6&&!keep.some(k=>q4Overlap(b,k,8))&&!buildings.some(o=>o.solid!==false&&o.kind!=='lamp'&&q4Overlap(b,o,46));
 let made=0;
 for(let j=0;j<40&&made<want;j++){const w=Math.round(84+Math.random()*60),d=Math.round(62+Math.random()*28),h=Math.round(D===3?120+Math.random()*90:100+Math.random()*60);
  const b={x:Math.round(R.x0+120+Math.random()*(R.x1-R.x0-240-w)),y:R.y0+6,w,d,h,kind:'house',seed:j,ho:{floors:Math.max(2,Math.round(h/42)),seed:j*31+made,shop:['open','shutter','gate'][j%3],sign:Math.random()<.3?pickSign():null}};
  if(!free(b))continue;buildings.push(b);
  const old=Q4.cells;Q4.cells=null;
  if(!q4Reach([[EXIT.x,EXIT.y],[START.x,START.y],...buildings.filter(o=>o.shop).map(o=>q4Front(o))])){buildings.pop();Q4.cells=old;continue}
  buildings=buildings.filter(o=>!(o.kind==='lamp'&&q4Overlap(o,b,4)));made++}
 Q4.cells=null;q4Flood&&(Q4.cells=q4Flood());return made}
const SIGNS=['PHỞ 444','TẠP HÓA CÔ TƯ','KARAOKE','IN ẤN · PHOTO','THUỐC TÂY','HỚT TÓC','TIỆM VÀNG','NHÀ TRỌ'];
const pickSign=()=>SIGNS[Math.floor(Math.random()*SIGNS.length)];
const _lay=q4Layout;
q4Layout=function(spec){const r=_lay.apply(this,arguments);try{if(!OFF&&spec)spec.khoi={dens:dens(),fill:fill(spec)}}catch(e){}return r};

// ---------- dãy nhà phía sau tường (backdrop) theo mật độ ----------
const _bd=q4Backdrop;
q4Backdrop=function(t){const D=dens();if(OFF||stage||D===0)return _bd.apply(this,arguments);
 const R=Q4.R,th=Q4.spec&&Q4.spec.theme,z=Q4.zone;
 if(z===3||th==='kenh'){_bd.apply(this,arguments);return}// bến cảng / mé kênh: giữ nước + container, đã thưa sẵn
 const span=R.x1-R.x0+520,step=D===3?118:D===2?150:260,x0=R.x0-260;
 // hàng xa (cao, tối) chỉ cho nơi đông
 if(D>=2)for(let x=x0,k=0;x<x0+span;k++){const w=100+hash(k,21)*40,h=170+hash(k,22)*150;box3(x,R.y0-300,0,w,90,h,'#1a1f2b','#11151d','#262c3a');
  for(let j=0;j<6;j++)if(hash(k*6,j+40)>.6){const q=pr(x+12+(j%3)*28,R.y0-210,40+Math.floor(j/3)*50+hash(j,k)*30);ctx.fillStyle=hash(j,k)>.5?'#e8b06a':'#7fd0c0';ctx.fillRect(q[0],q[1],3,4)}x+=w+(D===3?0:30)}
 // hàng gần: nhà ống khối đủ chi tiết
 for(let x=x0,k=0;x<x0+span;k++){const w=92+Math.floor(hash(k,Q4.idx+11)*44),gap=D===3?2:D===2?18+hash(k,9)*40:70+hash(k,9)*140;
  const vis=(()=>{const a=pr(x,R.y0-26,0),c=pr(x+w,R.y0-118,260);return Math.max(a[0],c[0])>-80&&Math.min(a[0],c[0])<VW+80&&a[1]>-40&&c[1]<VH+40})();
  if(!vis){}else if(!(D===1&&hash(k,5)<.35)){const h=(D===3?120:90)+Math.floor(hash(k,Q4.idx+12)*(D===3?110:70));house(x,R.y0-118,w,92,h,{floors:Math.max(2,Math.round(h/40)),seed:k*17+Q4.idx,glow:false,shop:['open','shutter','gate'][k%3],sign:hash(k,77)<.25?SIGNS[k%SIGNS.length]:null},t)}
  else{// bãi trống: cột điện + bụi
   box3(x+w/2,R.y0-80,0,5,5,120,'#6a5a48','#4a3e32','#7c6a56');q4Wire([x+w/2+2,R.y0-78,118],[x+w*1.6,R.y0-78,112],'#0e1014',12)}
  x+=w+gap}
 if(z===2){// chợ đêm: dây bóng đèn ngang ải
  for(let k=0;k<3;k++){const y=R.y0+40+k*((R.y1-R.y0)/3);for(let x=R.x0;x<R.x1-60;x+=72){const a=pr(x,y,118),b2=pr(x+72,y,118);ctx.strokeStyle='#1a1414';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo((a[0]+b2[0])/2,(a[1]+b2[1])/2+9,b2[0],b2[1]);ctx.stroke();const m=pr(x+36,y,113),on=Math.sin(t*2+x*.1+k)>-.6;light(m[0],m[1],on?18:8,on?'#ffc07a30':'#ffc07a10');ctx.fillStyle=on?'#ffd89a':'#6a5a40';ctx.fillRect(m[0]-1,m[1],3,3)}}}
};

// ---------- vẽ ----------
const _db=drawBuilding;
drawBuilding=function(b,t){
 if(!OFF&&b.kind==='sg'){const id=b.sgId||PROPBYART[b.sgArt],f=SG3D[id];if(f){const c=pr(b.x+b.w/2,b.y+b.d/2,b.h/2);if(c[0]<-460||c[0]>VW+460||c[1]<-460||c[1]>VH+320)return;
  ctx.save();if(q4Fade(b))ctx.globalAlpha=.42;try{f(b,t)}catch(e){}ctx.restore();
  if(b.shop==null&&(id==='oc'||id==='bep-than')){for(const s of Q4.smoke){const q=pr(s.x+Math.sin(s.t*3)*4,s.y,18+s.t*34);ctx.fillStyle='rgba(200,200,205,'+(.22*(1-s.t/s.max))+')';ctx.beginPath();ctx.arc(q[0],q[1],3+s.t*5,0,7);ctx.fill()}}
  return}}
 return _db.apply(this,arguments)};
G.Q4KHOI={DENS,dens,house,SG3D,fill,OFF,NAME};
})();
