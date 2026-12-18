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

// 5.9 • 75 px for a 1.72 m adult, projected Z = .88 * 1.04 px.
// Keep every source footprint/height intact for physics, navigation and saves.
// These proxies belong to rendering only. The back terraces are scaled for distance.
const DOOR=100, FLOOR=139;
const heights={
 'com-tam':154,com:154,oc:139,'bep-than':139, 'banh-mi':104,
 'chot-bao-ve':128,'bai-xe':258,'sua-xe':134,repair:134,
 radio:146,photo:274,pawn:256,chungcu:386,stall:127,hall:181,
 warehouse:171,container:111,cafe:110,barrier:39,lamp:153
};
function visualHeight(b){
 const id=b.sgId||(b.kind==='sg'&&PROPBYART[b.sgArt])||b.kind;
 if(id==='nha-pho'||id==='house')return b.h>=250?b.h:250+Math.round(clamp((b.h-95)*.36,0,48));
 return heights[id]||b.h;
}
// Screen-space silhouette test for people behind tall roofs. The old
// world-Y heuristic missed the high side of an oblique wall.
const fadeBefore=q4Fade;
if(!OFF)q4Fade=function(b){
 if(fadeBefore(b))return true;
 if(!player||mode!=='play'||depth(player.x,player.y)>=depth(b.x,b.y+b.d))return false;
 const height=visualHeight(b);
 if(!(height>=100))return false;
 const foot=pr(player.x,player.y,player.z||0),left=pr(b.x,b.y,0),right=pr(b.x+b.w,b.y+b.d,0);
 if(foot[0]<left[0]-19||foot[0]>right[0]+19)return false;
 const roofY=pr(b.x+b.w,b.y,height+24)[1];
 return foot[1]+5>=roofY;
};

// ---------- màu ----------
const WALL=['#8a7650','#4f7470','#87595d','#5a6684','#8e8670','#637f55','#7c6a86','#9a6a48'];
const sh=(c,k)=>q4Shade(c,k);
function rnd(seed){let s=(seed*2654435761>>>0)||1;return ()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296}}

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

// Cache only flat plaster and interiors. The structural parts still use the
// district's actual projected solids, depth queue and cutaway transparency.
const facades=new Map();
function paintFacade(c,w,h,floors,col,seed,shop,far){
 const pick=rnd(seed), fh=h/floors;
 // Coordinates measured up from the shop threshold, snapped to the texel grid.
 const rect=(x,z,W,H,color)=>{
  c.fillStyle=color;
  c.fillRect(Math.round(x),h-Math.round(z+H),Math.round(x+W)-Math.round(x),Math.round(z+H)-Math.round(z));
 };
 const wash=(z,H,low,high)=>{
  const g=c.createLinearGradient(0,h-z,0,h-z-H);
  g.addColorStop(0,low);g.addColorStop(1,high);return g;
 };
 rect(0,0,w,h,col);
 rect(0,0,w,h,wash(0,h,'#10162ada','#19183530'));
 for(let f=0;f<floors;f++){
  const z=f*fh;
  rect(0,z+fh*.54,w,fh*.46,wash(z+fh*.54,fh*.46,'#0a162500','#0a1025a8'));
  rect(0,z,w,2,'#d5aa7b60');
  for(let k=0;k<7;k++)rect(pick()*w,z+pick()*fh,2+pick()*8,1+pick()*4,k%2?'#fae3ac0d':'#100d211c');
 }
 rect(0,0,4,h,'#f1b0792a');rect(w-5,0,5,h,'#0c102c66');
 const n=Math.max(1,Math.floor((w-8)/(far?33:49))), bay=(w-16)/n;
 const W=Math.min(far?24:42,bay-8),H=Math.min(far?31:58,fh*.55);
 // Shaded ledge, black window recess, slatted blinds and silhouettes inside.
 for(let f=1;f<floors;f++)for(let k=0;k<n;k++){
  const x=8+bay*(k+.5)-W*.5,z=fh*(f+.21);
  const value=pick(),on=value<.49,cool=value<.135;
  const tint=cool?'#a4f8e3':'#ffe8a1';
  if(on){
   const p=c.createRadialGradient(x+W/2,h-z-H/2,2,x+W/2,h-z-H/2,W*1.26);
   p.addColorStop(0,cool?'#29c6ae73':'#ff9d3699');p.addColorStop(1,'#20131400');
   rect(x-W*.65,z-H*.65,2.3*W,2.3*H,p);
  }
  rect(x-2,z-2,W+4,H+4,'#212332');
  rect(x-1,z-1,W+2,H+2,'#11182a');
  rect(x,z,W,H,on?wash(z,H,cool?'#357a85':'#c36a32',tint):wash(z,H,'#263147','#101624'));
  if(on){
   rect(x,z+H*.7,W,2,tint);
   rect(x+2,z,4,pick()*H*.47,'#24213699');
   if(pick()>.48)rect(x+W*.7,z,W*.3,H,'#48233986');
  }else rect(x,z,W*.33,H,'#10152770');
  if(value>.69 || pick()>.78){
   const drop=Math.floor(H*(.18+pick()*.43));
   rect(x,z+H-drop,W,drop,on?'#5e3334d0':'#394656');
   for(let j=2;j<drop;j+=3)rect(x,z+H-j,W,1,'#18132780');
  }
  rect(x+W*.5-1,z,2,H,'#1a1a28');rect(x,z+H*.7,W,1,'#1a1a28');
  rect(x-2,z-3,W+4,2,on?(cool?'#649e99':'#b87f53'):'#59606c');
  rect(x-1,z-5,W+3,2,'#12152491');
 }
 const x=7,Wd=w-14,door=far?Math.min(42,fh-7):Math.min(DOOR,fh-12);
 rect(x-2,0,Wd+4,door+1,'#131321');
 if(shop==='shutter'){
  rect(x,0,Wd,door,wash(0,door,'#141728','#495162'));
  for(let j=3;j<door;j+=4)rect(x,j,Wd,1,'#0a11247d');
  rect(x,1,Wd,1,'#b07240');rect(w/2-6,4,12,3,'#171828');
 }else if(shop==='gate'){
  rect(x,0,Wd,door,wash(0,door,'#171321','#463647'));
  rect(w*.32,0,w*.25,door*.88,wash(0,door,'#754336','#ffcd70'));
  for(let j=x;j<w-x;j+=5){
   rect(j,0,3,door,'#161927');rect(j,1,1,door,'#485058');
  }
  rect(x,door*.55,Wd,2,'#212333');rect(x,2,Wd,4,'#202538');rect(w/2-2,0,4,door,'#111521');
 }else{
  // A yellow shop light behind a deep red lintel. Bottles along the shelf
  // and jars on the counter remain readable at the phone's native scale.
  rect(x,0,Wd,door,wash(0,door,'#7c3630','#ffd97f'));
  rect(x,0,Wd*.25,door,'#3a2330b5');rect(x+Wd*.65,0,Wd*.35,door,'#56243166');
  rect(w*.38,0,w*.19,door*.9,wash(0,door,'#7d4225','#ffed9c'));
  for(const u of [.16,.7]){
   const a=x+Wd*u;
   rect(a-4,door*.46,22,2,'#40242a');
   for(let j=0;j<5;j++)rect(a-4+4*j,door*.46+2,3,3+pick()*6,['#673833','#9a412d','#433033','#ffe592','#3e5555'][j]);
  }
  const counter=door*.41;
  rect(x,0,Wd,counter,'#351e2c');rect(x,counter,Wd,2,'#ffc074');
  rect(x,4,Wd,counter-8,'#562c31');
  for(let j=7;j<counter-4;j+=6)rect(x,j,Wd,1,'#39212a');
  // Leave a full-height opening between the two halves of the display.
  const passage=Math.min(45,Wd*.43),middle=w*.48-passage*.5;
  rect(middle-2,0,passage+4,door,'#3d2327');
  rect(middle,0,passage,door-3,wash(0,door,'#8d4733','#351f2b'));
  rect(middle+4,0,passage-7,door*.84,wash(0,door,'#351c2a','#eb9648'));
  rect(middle,0,passage,3,'#feb969');
  rect(middle+passage-3,0,2,door-5,'#cc6934');
  for(const u of [.03,.96]){
   const a=x+u*Wd;
   rect(a-2,0,4,door,'#3d2327');rect(a+1,2,1,door-3,'#ce6e39');
  }
  for(const u of [.15,.8]){
   const a=x+u*Wd;
   rect(a-1,door*.68,2,door*.32,'#4c322b');
   rect(a-4,door*.65,8,3,'#842f28');rect(a-2,door*.56,4,4,'#fff2b5');
  }
 }
 if(far){
  for(let f=1;f<floors;f+=2){
   rect(3,f*fh,w-6,5,'#1b1b29');
   rect(3,f*fh+12,w-6,2,'#191627');
   for(let k=4;k<w-4;k+=7)rect(k,f*fh+4,2,8,'#1c1c2a');
  }
  rect(3,door-4,w-6,8,'#402332');
  for(let k=6;k<w-11;k+=16)rect(k,door,8,5,'#ab7559');
  rect(0,0,w,h,'#0d1a368a');
 }
}
function facade(x,y,w,h,floors,col,seed,shop,far){
 const key=[w,h,floors,col,seed,shop,far].join('/');
 let image=facades.get(key);
 if(!image){
  image=document.createElement('canvas');
  image.width=Math.round(w);image.height=Math.round(h);
  const tex=image.getContext('2d');if(!tex||tex===ctx)return;
  paintFacade(tex,image.width,image.height,floors,col,seed,shop,far);
  if(facades.size>=28)facades.delete(facades.keys().next().value);
  facades.set(key,image);
 }
 const a=pr(x,y,h),b=pr(x+w,y,h),d=pr(x,y,0);
 ctx.save();
 ctx.transform((b[0]-a[0])/image.width,(b[1]-a[1])/image.width,0,(d[1]-a[1])/image.height,Math.round(a[0]),Math.round(a[1]));
 ctx.drawImage(image,0,0);ctx.restore();
}
// Warm fan of light on the actual paving plane. Narrow dark breaks are the
// projected shadows of the timber supports and doorway.
function spill(x,y,w){
 const end=Math.min(80,w*.64);
 const a=pr(x+w*.5,y),b=pr(x+w*.5,y+end);
 const g=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);
 g.addColorStop(0,'#ffc15b90');g.addColorStop(.68,'#f8993932');g.addColorStop(1,'#fc8c2700');
 for(const [u,v] of [[.07,.26],[.3,.62],[.67,.91]]){
  const left=x+w*u,right=x+w*v;
  poly([[left,y,0],[right,y,0],[right+(v-.34)*22,y+end,0],[left+(u-.34)*22,y+end,0]],g);
 }
 light(a[0],a[1]-12,Math.min(73,w*.49),'#ff972959');
}
function house(x,y,w,d,h,o,t){
 o=o||{};
 const Y=y+d,frontCorner=pr(x,Y,0),backCorner=pr(x+w,y,h+40);
 if(frontCorner[1]<-82||backCorner[1]>VH+12||pr(x+w,Y)[0]<-40||pr(x,y)[0]>VW+32)return;
 const seed=(o.seed||1)+x*7+y*13,R=rnd(seed),col=o.col||WALL[Math.floor(R()*WALL.length)];
 const far=o.glow===false, F=Math.max(1,o.floors||Math.round(h/FLOOR));
 const fh=h/F,gfh=far?Math.min(fh,48):DOOR+10;
 const open=o.shop!=='gate'&&o.shop!=='shutter';
 ground(x-6,Y,w+8,10,'#04050777');
 if(open&&!far)spill(x,Y,w);
 // Far terraces share a cooler haze. Rails, curtains and shop lights are
 // baked into their face, leaving just the silhouette and roofs in relief.
 if(far){
  box3(x,y,0,w,d,h,sh(col,-.48),'#161b29',sh(col,-.49));
  roof(x+4,y+4,h,w-8,d-8,'#16213b6e');
  facade(x,Y,w,h,F,col,seed,o.shop,true);
  front(x-1,Y,h-4,w+2,4,'#4a4549','#171c29');
  if(R()<.57){
   const a=x+R()*(w-30);
   box3(a,y+7,h,19,16,18,'#404253','#222733','#68636a');
   front(a,y+23,h+4,19,2,'#292838');
  }else{
   q4Line([x+24,y+8,h],[x+24,y+8,h+25],'#554e54',2);
   q4Line([x+15,y+8,h+19],[x+33,y+8,h+19],'#5e5c62',2);
  }
  if(o.sign)q4Sign(x+8,Y+1,gfh+3,w-16,13,o.sign,'#dba25b','#34272b');
  return;
 }
 box3(x,y,0,w,d,h,sh(col,-.18),sh(col,-.62),sh(col,-.22));
 facade(x,Y,w,h,F,col,seed,o.shop,false);
 const frontType=o.shop==='shutter'?'shutter':o.sign?.match(/CƠM|ỐC ĐÊM|BẾP THAN/)?'kitchen':null;
 if(frontType)G.Q73Quay?.storefront(x+3,Y,w-6,gfh-6,frontType);
 if(F>1)G.Q73Quay?.storefront(x+3,Y,w-6,fh-4,'home',fh);
 const trim=sh(col,.07);
 for(let f=1;f<F;f++){
  const z=f*fh;
  side(x-.4,y,z-2,d,3,sh(col,-.45));
  for(let k=0;k<Math.floor(d/40);k++){
   const r=R(),a=y+12+k*40;
   side(x-.5,a,z+fh*.3,25,fh*.38,r<.25?'#d39552':'#131928','#141523');
   if(r<.25)side(x-.6,a+12,z+fh*.3,2,fh*.38,'#3e3034');
  }
  if(o.balcony!==false&&(f%2===1||F<=3)){
   box3(x+3,Y,z-1,w-6,7,3,sh(col,-.25),sh(col,-.53),trim);
   if(o.plant!==false&&R()<.67){
    const px=x+10+R()*(w-29);
    front(px,Y+4,z+2,13,10,'#b36142','#402327');
    front(px-3,Y+4,z+12,18,12,'#28574d');front(px+3,Y+4,z+24,9,11,'#537845');
    front(px+2,Y+4,z+17,6,9,'#779152');front(px+9,Y+4,z+12,5,9,'#315446');
   }
   // A single stroke for the whole railing keeps dense rows cheap to pan.
   ctx.beginPath();
   for(let a=0;a<=w-6;a+=6){const p=pr(x+3+a,Y+7,z+2);ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0],p[1]-38*IZ*IZOOM)}
   ctx.strokeStyle='#13192a';ctx.lineWidth=1.5;ctx.stroke();
   q4Line([x+3,Y+7,z+40],[x+w-3,Y+7,z+40],'#0d111b',2);
   if(R()<.25){
    q4Line([x+6,Y+4,z+fh*.8],[x+w-8,Y+4,z+fh*.8],'#1a1d22',1);
    for(let a=10;a<w*.55;a+=13)front(x+a,Y+4.2,z+fh*.8-23,11,23,['#bfa580','#627c9c','#ad5e5c','#c8bfaa'][(a/13|0)%4]);
   }
  }
 }
 const sx=x+6,sw=w-12;
 if(o.shop==='shutter'&&R()<.6)label(sx+sw*.5,Y+1,gfh*.18,['444','CẤM ĐẬU XE','TRẢ NỢ','X'][Math.floor(R()*4)],'#cf7659',10);
 if(o.awning!==false){
  const ac=o.awning||['#96352c','#2f5a7a','#3f6a4a','#9a6a2a'][Math.floor(R()*4)];
  roof(x+2,Y,gfh-4,w-4,14,ac,'#1a1414');
  for(let a=x+4;a<x+w-10;a+=14)roof(a,Y+1,gfh-3.8,7,12,o.stripe||sh(ac,.55));
  front(x+2,Y+14,gfh-10,w-4,6,sh(ac,-.3));
  if(open)front(x+8,Y+14,gfh-11,w-16,1.5,'#ffc375');
 }
 if(o.sign)q4Sign(x+8,Y+1.2,gfh+2,w-16,Math.max(12,Math.min(18,fh-115)),o.sign,o.signCol||'#ffd36a',o.signBg||'#1a1410');
 else if(R()<.55&&F>1){
  const vx=x+w-15,z=gfh+3,c=['#ff6274','#60e7ca','#ffc04a'][Math.floor(R()*3)];
  box3(vx,Y,z,10,10,fh*1.2,'#151823','#10111a','#363243');
  for(let j=0;j<3;j++)front(vx+2,Y+10,z+4+j*fh*.35,6,fh*.25,c);
  const q=pr(vx+4,Y+10,z+fh*.55);light(q[0],q[1],33,c+'50');
 }
 // A parapet enclosing sloping sheets, service fittings and short cast shadows.
 front(x-2,Y+.5,h-5,w+4,5,trim,'#11151b');
 side(x-.6,y,h-5,d,5,sh(col,-.45),'#0a1118');
 roof(x+4,y+3,h,w-8,d-7,'#25253775');
 for(let a=7;a<w-8;a+=12)roof(x+a,y+4,h,2,d-9,'#d6c59e25');
 roof(x+4,y+3,h,w-8,7,'#14142365');
 if(o.tank!==false&&R()<.75){
  const tx=x+12+R()*(w-36),ty=y+8+R()*(d-30);
  roof(tx-5,ty-1,h,17,22,'#13152488');
  box3(tx-2,ty-2,h,14,14,6,'#5a5e64','#3a3e44','#6a6e74');
  q4Prism(tx+5,ty+5,8,h+6,16,R()<.5?'#929ca3':'#31547e','#bac4c6',8);
 }
 if(o.ac!==false)for(let k=0;k<1+Math.floor(R()*2);k++){
  const tx=x+w-28-k*20,ty=y+d-16;
  box3(tx,ty,h,14,9,8,'#948f85','#635d59','#c7bcaa');
  front(tx+2,ty+9,h+2,8,4,'#43454f');
 }
 if(R()<.35){
  const ax=x+10+R()*(w-20);
  q4Line([ax,y+10,h],[ax,y+10,h+34],'#9aa1a3',1);
  q4Line([ax-7,y+10,h+28],[ax+7,y+10,h+28],'#9aa1a3',1);
 }
 if(F>1&&w>65&&Math.abs((o.seed||0)+Math.round(x/5))%3!==0)roofPipes(x,y,w,d,h,Math.abs(o.seed||0),Number.isFinite(t)?t:0);
}
G.q4House=house;

// Same food stall, seats, smoke and service point on both procedural and
// authored streets. Keep the doorway below the striped awning's lower edge.

if(!OFF)Q4_DRAW.com=function(b,t){
 const {x,y,w,d,h}=b,Y=y+d;
 house(x,y,w,d,h,{floors:1,seed:b.seed,col:'#845847',sign:'CƠM SƯỜN · BÌ · CHẢ',
  signBg:'#7a1d1a',shop:'open',awning:'#8f2f2c',stripe:'#e8ddcf',tank:false},t);
 const gx=x+11,gy=Y+22;
 // Low pavement dining tables, hot grill, red and blue stools.
 box3(x+w*.53,Y+24,0,34,23,28,'#888684','#525267','#ccc9c3');
 q4Stool(x+w*.53-15,Y+27);q4Stool(x+w*.53+37,Y+31);
 q4Stool(x+w*.53+4,Y+50,'#2f74b8');q4Stool(x+w*.53+21,Y+52);
 q4Prism(x+w*.53+11,Y+36,5,28,4,'#d6be9f','#ffe6c8',7);
 box3(gx,gy,0,26,17,33,'#3a3a3e','#232326','#9b6750');
 for(let j=1;j<6;j++)roof(gx+j*4,gy,34,2,17,j%2?'#e66a29':'#62302e');
 const gr=pr(gx+13,gy+8,34);light(gr[0],gr[1],27,'#ff7a3a66');
 if(Q4.smoke.length<14&&q4R()<.2)Q4.smoke.push({x:gx+13,y:gy+8,t:0,max:1.6+q4R()});
 for(const s of Q4.smoke){
  const q=pr(s.x+Math.sin(s.t*3)*4,s.y,34+s.t*34);
  ctx.fillStyle='rgba(200,200,205,'+(.22*(1-s.t/s.max))+')';ctx.beginPath();ctx.arc(q[0],q[1],3+s.t*5,0,7);ctx.fill();
 }
};

// ---------- công trình của gói ChatGPT → khối ----------
function cart(b,t){const {x,y,w,d}=b,Y=y+d;spill(x,Y,w);for(const dx of [8,w-12]){const q=pr(x+dx,Y,7);ctx.fillStyle='#111';ctx.beginPath();ctx.arc(q[0],q[1],7,0,7);ctx.fill()}
 box3(x,y,6,w,d,26,'#c8b04a','#8a7a2a','#e0c860');front(x+4,Y+.5,10,w-8,12,'#a8281e','#2a1410');label(x+w/2,Y+1,13,'BÁNH MÌ','#ffe08a',9);
 box3(x+4,y+4,32,w-8,d-8,20,'rgba(200,240,230,.28)','rgba(200,240,230,.18)','rgba(230,255,245,.3)');for(let k=0;k<4;k++)box3(x+8+k*((w-20)/4),y+8,33,8,5,4,'#d89a4a','#a8702a','#f0b860');
 const glass=Y-4;
 front(x+5,glass,33,w-10,18,'#ffc35055');
 front(x+4,glass,50,w-8,2,'#fff0aa');
 for(let j=0;j<4;j++){
  const dx=x+8+j*((w-16)/4);
  front(dx,glass,35,9,5,'#9e4c24');front(dx+1,glass,37,8,3,'#ffcd65');
  front(dx+2,glass,40,4,5,['#3b6542','#aa4425','#e9a838','#4b7342'][j]);
 }
 for(let j=0;j<3;j++)front(x+4+j*((w-10)/2),glass,32,2,18,'#674736');
 const g=pr(x+w/2,glass,45);light(g[0],g[1],35,'#ffd47077');q4Line([x+w-4,y+4,32],[x+w-4,y+4,97],'#555',1.5);let n=6;for(let i=0;i<n;i++){const a=i/n*6.283,c=(i+1)/n*6.283;poly([[x+w-4,y+4,104],[x+w-4+Math.cos(a)*26,y+4+Math.sin(a)*20,95],[x+w-4+Math.cos(c)*26,y+4+Math.sin(c)*20,95]],i%2?'#c8323a':'#e8dccc','#1a1a1a')}}
function booth(b,t){const {x,y,w,d,h}=b,Y=y+d;ground(x-4,Y,w+6,8,'#04050744');
 box3(x,y,0,w,d,h-10,'#5a6a7a','#3a4652','#6e7e8e');front(x+6,Y+.6,h*.38,w-12,h*.3,'#1c2a30','#9ab');front(x+8,Y+.8,h*.4,w-16,h*.26,'#7fd0c0');const q=pr(x+w/2,Y+1,h*.5);light(q[0],q[1],24,'#7fe0d033');
 front(x+w*.48,Y+.7,0,w*.45,DOOR,'#2a3238','#9ab');front(x+w*.48+3,Y+1,44,w*.45-6,48,'#447076','#9cb0aa');
 front(x+w*.48+5,Y+1,38,4,3,'#d7bd77');
 box3(x-4,y-4,h-10,w+8,d+10,6,'#2f5a7a','#1f3e56','#3f7aa0');q4Sign(x+4,Y+6.2,h-16,w-8,8,'BẢO VỆ · 444','#cfe8ff','#0f1a24',8);
 box3(x+w+4,Y-6,0,4,4,47,'#c8c0a8','#8a8270','#ddd');q4Line([x+w+6,Y-4,45],[x+w+40,Y-4,45],'#d23a2a',3);for(let a=10;a<34;a+=8)q4Line([x+w+6+a,Y-4,45],[x+w+10+a,Y-4,45],'#e8e0d0',3);
 const on=Math.sin(t*3)>0;const r=pr(x+w-8,Y,h-4);ctx.fillStyle=on?'#ff5050':'#5a1a1a';ctx.fillRect(r[0]-2,r[1]-2,4,4)}
function parking(b,t){const {x,y,w,d,h}=b,Y=y+d,L=2,lh=h/L;ground(x-8,Y,w+12,12,'#04050744');
 for(let l=0;l<L;l++){const z=l*lh;// sàn tầng + cột
  box3(x,y,z,w,d,6,'#7a7e84','#55595e','#8a8e94');for(const cx of [x+4,x+w/2-4,x+w-12])box3(cx,Y-10,z+6,8,8,lh-6,'#8e9298','#5e6268','#9ea2a8');
  for(let k=0;k<Math.floor((w-30)/77);k++){const q=hash(k+l*7,b.seed||3);if(q<.55)q4Bike(x+18+k*77,Y-30+(k%2)*6,['#a5312c','#2f5f8a','#c9a12a','#7a7d82'][(k+l)%4],t,z+6)}
  front(x,Y+.5,z+6,w,4,'#d8b13a');for(let a=0;a<w;a+=24)front(x+a,Y+.7,z+6,12,4,'#1a1a1a');
  const q=pr(x+w*.3,Y-20,z+lh-6);light(q[0],q[1],30,'#d8f0ff22')}
 box3(x,y,h,w,d,5,'#6a6e74','#4a4e54','#7a7e84');front(x-1,Y+.6,h,w+2,5,'#8a8e94','#11151b');
 q4Sign(x+w*.15,Y+1.2,h-23,w*.7,18,'GIỮ XE 24/7 · VÉ NĂM SAU','#7dffb0','#0d1a14');
 box3(x-24,y+d*.2,0,24,d*.6,lh*.55,'#5a5e64','#3a3e44','#6a6e74')}// ram dốc (khối thấp bên hông)
function stall(b,t,label2,awn){house(b.x,b.y,b.w,b.d,b.h,{floors:1,sign:label2,awning:awn,seed:b.seed+3,tank:b.h>90,shop:'open'},t);
 // bếp than / nồi ốc trước quán
 const gx=b.x+b.w*.22,gy=b.y+b.d+16;box3(gx,gy,0,22,12,31,'#3a3a3e','#232326','#56565c');const q=pr(gx+11,gy+6,33);light(q[0],q[1],22,'#ff7a3a66');
 if(Q4.smoke.length<16&&Math.random()<.18)Q4.smoke.push({x:gx+11,y:gy+6,t:0,max:1.4+Math.random()});
 q4Stool(b.x+b.w*.55,gy+4);q4Stool(b.x+b.w*.55+16,gy+12,'#2f74b8');box3(b.x+b.w*.55+2,gy+2,16,16,10,4,'#8e9296','#5c6064','#b4b8bc')}
const SG3D={
 'nha-pho':(b,t)=>house(b.x,b.y,b.w,b.d,b.h,{floors:2,seed:b.seed+b.x,shop:hash(b.x,b.y)>.5?'shutter':'gate'},t),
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
Q4_DRAW.house=(b,t)=>house(b.x,b.y,b.w,b.d,b.h,{...b.ho,floors:2},t);
if(!OFF){
 Q4_DRAW.chungcu=(b,t)=>{
  ctx.save();if(q4Fade(b))ctx.globalAlpha=globalThis.Q802Quay?.occludes(b) ? .14 : .42;
  house(b.x,b.y,b.w,b.d,b.h,{floors:3,shop:'gate',seed:b.seed,col:'#736575',
   sign:b.k===8?'HẺM TÔN ĐẢN':b.k===10?'KHU TẬP THỂ':'CHUNG CƯ 444',awning:false},t);
  ctx.restore();
 };
 Q4_DRAW.photo=(b,t)=>{
  const {x,y,w,d,h}=b;
  house(x,y,w,d,h,{floors:2,shop:'open',seed:b.seed,col:'#69435b',
   sign:'RỬA ẢNH 1 GIỜ',signCol:'#8cf0e9',awning:'#23635b'},t);
  for(let k=0;k<3;k++){
   const a=x+13+k*22;
   front(a,y+d+2,15,15,18,'#ecdbb8','#231822');
   front(a+2,y+d+3,19,11,12,['#9e4354','#415974','#a7644f'][k]);
  }
 };
 Q4_DRAW.pawn=(b,t)=>house(b.x,b.y,b.w,b.d,b.h,{floors:2,shop:'gate',seed:b.seed,col:'#796449',
   sign:'CẦM ĐỒ · 24H',signCol:'#ffc94a',awning:'#754d29'},t);
}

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
 if(!OFF){
  const h=visualHeight(b);
  if(h!==b.h)b={...b,h};
 }
 if(!OFF&&b.kind==='sg'){const id=b.sgId||PROPBYART[b.sgArt],f=SG3D[id];if(f){const c=pr(b.x+b.w/2,b.y+b.d/2,b.h/2);if(c[0]<-460||c[0]>VW+460||c[1]<-460||c[1]>VH+320)return;
  ctx.save();if(q4Fade(b))ctx.globalAlpha=globalThis.Q802Quay?.occludes(b) ? .14 : .42;try{f(b,t)}catch(e){}ctx.restore();
  if(b.shop==null&&(id==='oc'||id==='bep-than')){for(const s of Q4.smoke){const q=pr(s.x+Math.sin(s.t*3)*4,s.y,33+s.t*34);ctx.fillStyle='rgba(200,200,205,'+(.22*(1-s.t/s.max))+')';ctx.beginPath();ctx.arc(q[0],q[1],3+s.t*5,0,7);ctx.fill()}}
  return}}
 return _db.call(this,b,t)};
G.Q4KHOI={visualHeight,DOOR,DENS,dens,house,SG3D,fill,OFF,NAME};
})();
