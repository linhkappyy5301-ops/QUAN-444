// 15.0 · Sạp Đồ Nghề. Quái hạ trong kèo được chế thành đồ cho dân thám hiểm và
// người trong hẻm. Khách không gọi tên món: họ kể chuyện nhà, mình đoán họ cần gì.
// Người tò mò thì đưa bóng con quái, mình lấy đúng tấm ảnh đã chụp lúc hạ nó.
// Mỗi tối hẻm gặp một chuyện; đỡ được thì xóm gửi một món vào kèo săn sau.
(()=>{
 'use strict';
 const G=globalThis,D=document,KEY='qt444-sap-nghe-v1';
 if(G.QQuan1500||typeof update!=='function')return;
 const {sin,cos,PI,min,max,abs,floor,round,random}=Math,TAU=PI*2,INK='#150d08';
 // Món thường trả 3% tiền kèo gốc, ảnh 5%. Đưa nhanh thêm một nửa, tối đa 10 khách.
 const N=Object.freeze({share:.03,photo:.05,tip:.5,guests:10,least:3,photos:2,help:3,wait:13,cap:99,roll:4});
 const MENU=[
  {id:'den',ten:'Đèn nhớt',dung:'Nhà tối, hầm tối',ke:['Nhà tui tối thui!','Tui sắp xuống cống.','Bóng đèn lại cháy.'],noi:['Sáng trưng!','Thấy đường rồi!'],mau:'#8fc96a'},
  {id:'non',ten:'Nón mai',dung:'Gạch rơi, đồ rớt',ke:['Gạch rớt hoài!','Ban công nó rụng.','Mới bị u đầu nè.'],noi:['Cốp! Hổng sao.','Rớt nữa đi!'],mau:'#d9762f'},
  {id:'du',ten:'Dù cánh',dung:'Mưa, nhà dột',ke:['Nhà dột quá!','Đi săn gặp mưa.','Ướt hết cái giường.'],noi:['Khô ráo!','Ủa, bay luôn?'],mau:'#b99ad6'},
  {id:'ang',ten:'Ăng-ten râu',ngan:'Ăng-ten',dung:'Mất sóng, rè đài',ke:['Tivi toàn hột!','Bộ đàm rè quá.','Mất sóng rồi!'],noi:['Có sóng rồi!','Đài gì lạ vậy?'],mau:'#7fb9b0'}];
 const ANH={ten:'Ảnh quái',dung:'Khách đưa bóng, chọn đúng con',noi:['Đúng nó rồi!','Ghê vậy trời!'],mau:'#e0c48a'};
 // Chuyện của hẻm tối nay. Thứ tự khớp MENU; qua = món xóm gửi vào kèo sau (QHem1480).
 const NIGHT=[
  {ten:'Cúp điện',xong:'Hẻm sáng lại rồi',qua:'dien',mon:'tủ điện'},
  {ten:'Gạch rơi',xong:'Hết ai u đầu',qua:'ga',mon:'bình ga'},
  {ten:'Mưa dột',xong:'Cả hẻm khô ráo',qua:'nuoc',mon:'phuy nước'},
  {ten:'Mất sóng',xong:'Tivi lên hình lại',qua:'loa',mon:'loa kẹo kéo'}];
 // Dáng quái nào cho món nấy: nhớt làm đèn, mai làm nón, cánh làm dù, râu làm ăng-ten.
 const STUFF=['spit oc-mat-nguoi kim loc tre hoa nhan trieu-cuong boss bao nhieu song ma-lon ma-ao-mua ca-phe ca-phe-sua-da sos tay-troi zombie64',
  'crawler bo hut81 ghe-mat-den cua-kim-sat rac81 mai gac banh-mi-rang ba-gac nuoc-mia hu-tieu nuoc-sam banh-trang kem-dao xe-may-quy',
  'bat fly dieu81 angel guong luoi81 z0 z1 z2 z3 reaper','pounce meo vo ho-kim-giay lion cot tru-dien neo81 sac81 cau81 xi81 ren81 mieu may-doi-no lu-ga pha-lau-song com-suon-quy loa81 ret snake helix'].map(a=>new Set(a.split(' ')));
 const kind=e=>{for(const id of [e.qKind,e.type]){const i=id?STUFF.findIndex(a=>a.has(String(id).replace(/^foe-/,''))):-1;if(i>=0)return i}return 1};
 const beast=e=>[e.qKind,e.type].find(id=>id&&G.Q14Beasts?.has(id))||null;

 const box=()=>G.Q98Save?.local||localStorage;
 let kho={v:1,co:[0,0,0,0],anh:{},hang:['','','',''],hangAnh:{},dem:0,khach:0,qua:''};
 // Mỗi chữ số là hạng kèo của một món. Bán theo thứ tự nhặt, tránh bán đồ F giá S.
 // Hàng cũ chưa có dấu giữ hạng của chủ sạp lúc mở bản lưu.
 const stamps=(v,n)=>typeof v==='string'&&v.length===n&&/^[0-6]*$/.test(v)?v:String(ldRank()).repeat(n);
 try{
  // Once the main profile contains a Sạp, the old key is read-only backup.
  // Q98Save scopes both keys to the active save; never merge them or reimport.
  const d=LD.sapNghe1500?.v===1?LD.sapNghe1500:JSON.parse(box().getItem(KEY));
  if(d&&Array.isArray(d.co)){
   kho.co=MENU.map((_,i)=>min(N.cap,max(0,d.co[i]|0)));
   kho.hang=kho.co.map((n,i)=>stamps(d.hang?.[i],n));
   kho.dem=max(0,d.dem|0);kho.khach=max(0,d.khach|0);kho.qua=NIGHT.some(x=>x.qua===d.qua)?d.qua:'';
   for(const [id,n] of Object.entries(d.anh||{}))if(/^[a-z0-9-]{1,24}$/.test(id)&&(n|0)>0){
    kho.anh[id]=min(9,n|0);kho.hangAnh[id]=stamps(d.hangAnh?.[id],kho.anh[id]);
   }
  }
 }catch{}
 // One atomic main-profile write, so goods, gift receipts and coins cannot
 // diverge when local storage is full, stale, or the player changes accounts.
 const copyKho=()=>JSON.parse(JSON.stringify(kho));
 function save(next,delta=0){
  const old=LD.sapNghe1500,cash=LD.coins,balance=cash+delta;
  if(!Number.isSafeInteger(balance)||balance<0)return false;
  LD.sapNghe1500=next;LD.coins=balance;
  try{if(ldSave()===true){kho=next;return true}}catch{}
  if(old===undefined)delete LD.sapNghe1500;else LD.sapNghe1500=old;
  LD.coins=cash;return false;
 }
 function add(items,ids=[],ri=ldRank()){
  const next=copyKho(),mark=String(Number.isInteger(ri)&&ri>=0&&ri<=6?ri:0);
  const got=next.co.map((n,i)=>min(N.cap-n,max(0,items[i]|0)));
  got.forEach((count,i)=>{next.co[i]+=count;next.hang[i]+=mark.repeat(count)});
  let anh=0;
  for(const id of ids)if((next.anh[id]||0)<9){
   next.anh[id]=(next.anh[id]||0)+1;next.hangAnh[id]=(next.hangAnh[id]||'')+mark;anh++;
  }
  if(!save(next))return {got:[0,0,0,0],n:0,anh:0};
  return {got,n:got.reduce((a,b)=>a+b,0),anh};
 }
 // Nursery products already have physical species identity. Only the two
 // approved pilot groups have a proven STUFF mapping. Old stock is preserved.
 const gardenKinds=Object.freeze({'cua-kim-sat':1,'ma-ao-mua':0});
 function gardenQuote(species){
  if(!G.QVuon444?.flowEnabled?.()||!Object.hasOwn(gardenKinds,species))return null;
  const i=gardenKinds[species];return {i,name:MENU[i].ten,can:!on&&kho.co[i]<N.cap};
 }
 function stageGardenTransfer(species){
  const q=gardenQuote(species);if(!q?.can)return null;
  const next=copyKho();next.co[q.i]++;
  // Garden harvests currently do not store hunt rank provenance. Use the
  // conservative F stamp in this pilot, never sell F materials at rank S.
  next.hang[q.i]+='0';return next;
 }
 function syncGardenStock(){
  if(G.QVuon444?.flowEnabled?.()&&LD.sapNghe1500?.v===1)kho=JSON.parse(JSON.stringify(LD.sapNghe1500));
 }
 const total=()=>kho.co.reduce((a,b)=>a+b,0);
 const album=()=>Object.keys(kho.anh).filter(id=>kho.anh[id]>0&&G.Q14Beasts?.has(id));
 const photos=()=>album().reduce((a,id)=>a+kho.anh[id],0);

 // ---- Lụm đồ và chụp ảnh trong kèo. Chỉ cất vào kho khi kèo khép lại.
 let job=null,bag=[0,0,0,0],roll=new Set(),seen=new WeakSet(),last=null;
 const fair=()=>ldAccepted&&ldContract&&!ldContract.practice&&!ldContract.arena999&&!Q4.spec?.practice&&!G.QArena999?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q18Practice?.active&&!G.Q14Train?.active;
 const step=update;
 update=function(){
  const r=step.apply(this,arguments);
  if(!ldRewarded&&fair()){
   if(job!==ldContract){job=ldContract;bag=[0,0,0,0];roll=new Set();seen=new WeakSet();last=null}
   for(const e of enemies)if(e.dead&&!seen.has(e)){seen.add(e);bag[kind(e)]++;const id=beast(e);if(id&&roll.size<N.roll)roll.add(id)}
   if(boss?.dead&&!seen.has(boss)){seen.add(boss);for(let i=0;i<4;i++)bag[i]++}
  }
  return r;
 };
 const finish=ldComplete;
 ldComplete=function(win){
  const before=ldRewarded,wins=LD.completed,mine=job&&job===ldContract&&fair();
  const r=finish.apply(this,arguments);
  if(!before&&ldRewarded&&mine){
   // Thua vẫn mang về được một nửa.
   const ok=LD.completed>wins,items=bag.map(n=>ok?n:floor(n/2));
   const shots=[...roll].slice(0,ok?N.roll:floor(roll.size/2));
   last={job,...add(items,shots,job.ri)};job=null;
  }
  return r;
 };
 const receipt=()=>last&&last.job===ldContract&&last.n?last:null;

 // ---- Hình, nướng một lần.
 const art=new Map(),images=new Map();
 const H=()=>G.QHem1480;
 function bake(id,w,h,paint,S=3){let a=art.get(id);if(a)return a;const im=D.createElement('canvas');im.width=w*S;im.height=h*S;const g=im.getContext('2d');g.scale(S,S);paint(g);art.set(id,a=im);return a}
 const ink=(g,d,f,w=3,o)=>H().ink(g,d,f,w,o),cut=(g,d,c,w)=>H().cut(g,d,c,w),el=(...a)=>H().el(...a);
 function dish(i){return bake('mon'+i,84,64,g=>{
  g.translate(42,36);
  if(i===0){cut(g,'M-11-18C-11-32 11-32 11-18',INK,5);cut(g,'M-11-18C-11-32 11-32 11-18','#b98f55',2.2);
   ink(g,'M-15-12L15-12C19 0 18 12 13 21L-13 21C-18 12-19 0-15-12Z','#26403a',3.2,{sw:6});
   ink(g,'M-13 0C-6-6 5 4 14-3C16 8 15 14 11 18L-11 18C-15 12-15 6-13 0Z','#a9e05f',2,{sw:3,hi:'#f4ffc8'});
   for(const [x,y,q] of [[-5,8,3],[6,10,2.2],[2,1,1.8]])ink(g,el(x,y,q),'#efffb6',1.3,{sw:1});
   ink(g,'M-17-19L17-19L15-11L-15-11Z','#7a4a2c',2.8,{sw:4});ink(g,'M-16 19L16 19L18 25L-18 25Z','#7a4a2c',2.8,{sw:4})}
  else if(i===1){ink(g,'M-25 9C-28-14-12-23 0-23C13-23 28-14 25 9Z','#c9602c',3.4,{sw:8,hatch:[[-19,-2,13,1.3,4,3]]});
   cut(g,'M-9 7C-12-6-9-16-5-22M9 7C12-6 9-16 5-22',INK,2.4);ink(g,'M-4-22L0-31L5-22Z','#e9c98a',2.4,{sw:3});
   ink(g,'M-32 8Q0 1 32 8L29 15Q0 8-29 15Z','#8d3d20',3,{sw:5});cut(g,'M-21 14C-17 24-8 27 0 27C8 27 17 24 21 14',INK,4.4);cut(g,'M-21 14C-17 24-8 27 0 27C8 27 17 24 21 14','#d2ad72',1.9)}
  else if(i===2){cut(g,'M0-16L0 20C0 28-10 28-10 20',INK,6);cut(g,'M0-16L0 20C0 28-10 28-10 20','#b98f55',2.8);
   ink(g,'M-33 0C-31-20-14-28 0-28C14-28 31-20 33 0Q27-6 22 2Q16-7 11 1Q5-7 0 1Q-5-7-11 1Q-16-7-22 2Q-27-6-33 0Z','#7c5a98',3.3,{sw:7});
   cut(g,'M0-27C-4-18-10-8-11 0M0-27C4-18 10-8 11 0M0-27C-12-20-20-10-22 0M0-27C12-20 20-10 22 0','#2a1830',1.9);ink(g,'M-3-27L0-35L3-27Z','#e9c98a',2,{sw:2})}
  else{for(const e of [-1,1]){const d=`M${e*3} 8C${e*6}-4 ${e*20}-8 ${e*19}-20C${e*18}-29 ${e*29}-30 ${e*28}-22`;cut(g,d,INK,7.4);cut(g,d,'#b0573c',4);for(const [x,y] of [[7,-3],[15,-10],[19,-18]])ink(g,el(e*x,y,1.6),'#f0c6a0',1,{sw:1})}
   ink(g,'M-19 7L19 6L21 24L-21 25Z','#4f7a73',3.2,{sw:6});ink(g,el(-9,15,5),'#e6cf9d',2.2,{sw:2});cut(g,'M-9 15L-6 12','#7a2e1c',1.7);ink(g,el(8,13,2.3),'#b8df77',1.5,{sw:1});cut(g,'M4 20L15 20','#150d08',2)}
 })}
 const beastArt=id=>{try{return G.Q14Beasts.frame(id,0)}catch{return null}};
 const photo=id=>bake('anh'+id,84,64,g=>{
  g.translate(42,32);g.rotate(-.05);ink(g,'M-27-30L27-30L27 29L-27 29Z','#f1e2bd',3,{sw:3});g.fillStyle='#6f8f6c';g.fillRect(-23,-26,46,42);g.fillStyle='#a9c08a';g.fillRect(-23,8,46,8);
  const im=beastArt(id);if(im){g.save();g.beginPath();g.rect(-23,-26,46,42);g.clip();g.drawImage(im,-24,-30,48,48);g.restore()}
  cut(g,'M-17 22L9 22','#8a7755',2)});
 const shade=id=>bake('bong'+id,64,64,g=>{const im=beastArt(id);if(!im)return;g.drawImage(im,0,0,64,64);g.globalCompositeOperation='source-in';g.fillStyle='#2a1710';g.fillRect(0,0,64,64)});
 const roll0=()=>bake('xap',84,64,g=>{for(const [x,y,a,col] of [[30,30,-.22,'#35524a'],[52,30,.2,'#5a3a2c'],[42,33,0,'#22352c']]){g.save();g.translate(x,y);g.rotate(a);ink(g,'M-18-22L18-22L18 22L-18 22Z','#f1e2bd',2.8,{sw:3});g.fillStyle=col;g.fillRect(-14,-18,28,28);g.restore()}
  ink(g,'M30 30Q42 18 54 30Q42 41 30 30Z','#b8df77',2,{sw:2});ink(g,el(42,30,3.4),'#150d08',1,{sw:1})});
 const plate=(g,i,x,y,k,a=1,id)=>{g.save();g.globalAlpha*=a;g.drawImage(i===4?photo(id):dish(i),x-42*k,y-36*k,84*k,64*k);g.restore()};
 const pic=src=>{let im=images.get(src);if(!im){im=new Image();im.src=src;images.set(src,im)}return im.complete&&im.naturalWidth?im:null};
 // Xe sạp: dùng chung cho ngoài phố và làm quầy trước mặt.
 const cart=()=>bake('xe',190,150,g=>{g.translate(95,142);
  ink(g,el(-52,-8,13),'#2c211b',3.4);ink(g,el(52,-8,13),'#2c211b',3.4);ink(g,el(-52,-8,4),'#b98f55',2);ink(g,el(52,-8,4),'#b98f55',2);
  ink(g,'M-74-58L74-60L70-14L-70-13Z','#7a3a24',4,{sw:12,hatch:[[-60,-46,26,1.5,5,4],[36,-44,24,1.5,6,4]]});
  ink(g,'M-50-50L50-51L48-24L-48-23Z','#33443d',3,{sw:5});
  // Dấu sạp: con mắt trong ống kính, không chữ.
  cut(g,el(0,-37,11),'#f0c56e',2.6);cut(g,'M-7-37Q0-44 7-37Q0-30-7-37Z','#f0c56e',2);ink(g,el(0,-37,2.4),'#b8df77',1,{sw:1});
  ink(g,'M-80-64L80-66L78-57L-78-55Z','#a8794a',3.4,{sw:4});
  cut(g,'M-70-64L-72-118M70-65L72-119',INK,6);cut(g,'M-70-64L-72-118M70-65L72-119','#b98f55',3);
  ink(g,'M-88-112L-74-138L74-139L88-113Q77-102 66-113Q55-102 44-113Q33-102 22-113Q11-102 0-113Q-11-102-22-113Q-33-102-44-113Q-55-102-66-113Q-77-102-88-112Z','#b5402a',4,{sw:9});
  for(const x of [-55,-11,33])ink(g,`M${x*.86} -138L${(x+22)*.86} -138L${x+22} -113Q${x+11} -102 ${x} -113Z`,'#e6cf9d',2.4,{sw:4});
  const bay=(i,x,y,k)=>g.drawImage(dish(i),x-42*k,y-36*k,84*k,64*k);cut(g,'M-62-98L-62-88M58-98L58-90',INK,2);bay(1,-42,-76,.62);bay(3,0,-78,.62);bay(0,40,-79,.66);cut(g,'M-70-101Q0-88 70-102',INK,1.8);for(const [x,c0] of [[-34,'#35524a'],[-14,'#5a3a2c'],[10,'#22352c']]){ink(g,`M${x-6}-96L${x+6}-96L${x+6}-82L${x-6}-82Z`,'#f1e2bd',1.8,{sw:1.5});g.fillStyle=c0;g.fillRect(x-4,-94,8,8)}
 });

 // ---- Bán hàng.
 let on=null;
 const money=n=>G.QTien999?.balance?.(n)??n+' xu';
 const pays=(m,quick,ri)=>max(1,round(G.Q4H.H.coins[min(ri,ldRank())]*(m===4?N.photo:N.share)*(quick?1+N.tip:1)));
 // Chuyện tối nay đi theo vòng, tải lại trang không đổi được.
 const night=()=>{const e=[0,3,1,2][kho.dem%4];return kho.co[e]?e:kho.co.indexOf(max(...kho.co))};
 const still=()=>!!G.Q4J?.state?.reduce||matchMedia('(prefers-reduced-motion:reduce)').matches;
 function enter(back=()=>{}){
  if(on||!H()?.ink||!G.V10Residents)return false;
  const d=D.createElement('dialog');d.id='quan1500';d.setAttribute('aria-label','Sạp Đồ Nghề');
  d.innerHTML='<canvas class="q15san" aria-hidden="true"></canvas><header><div><h2>Sạp Đồ Nghề</h2><p role="status"></p></div><b class="q15tien"></b><button type="button" class="q15x" aria-label="Đóng sạp">×</button></header><section class="q15bang"></section><footer>'+
   [...MENU,ANH].map((m,i)=>'<button type="button" data-mon="'+i+'" style="--c:'+m.mau+'"><canvas width="168" height="128" aria-hidden="true"></canvas><b>'+(m.ngan||m.ten)+'</b><span></span></button>').join('')+'<nav class="q15anh" aria-label="Chọn ảnh" hidden></nav></footer>';
  D.body.append(d);
  const q=s=>d.querySelector(s),cv=q('.q15san'),c=cv.getContext('2d');
  on={d,q,cv,c,back,phase:'bay',t:0,seats:[null,null,null],left:0,done:0,served:0,coins:0,streak:0,next:0,pops:[],shake:-1,used:[0,0,0,0,0],giup:0,need:0,e:0,raf:0,last:0,calm:still(),ids:[]};
  d.querySelectorAll('[data-mon]').forEach((b,i)=>{const g=b.querySelector('canvas').getContext('2d');g.drawImage(i===4?roll0():dish(i),0,0,168,128);b.onclick=()=>serve(i)});
  q('.q15x').onclick=leave;d.addEventListener('cancel',e=>{e.preventDefault();leave()});
  d.addEventListener('keydown',e=>{const n=+e.key;if(n>=1&&n<=5&&!e.repeat){e.preventDefault();const t=o15();if(t&&n<=t.length)t[n-1].click();else if(!t)serve(n-1)}});
  d.showModal();bay();paintStock();size();on.raf=requestAnimationFrame(loop);return true;
 }
 // Khay ảnh đang mở thì phím số chọn ảnh.
 const o15=()=>{const t=on?.q('.q15anh');return t&&!t.hidden?[...t.querySelectorAll('button')]:null};
 function card(html){const s=on.q('.q15bang');s.hidden=!html;s.innerHTML=html||''}
 function bay(){
  const o=on,n=total(),enough=n>=N.least,e=o.e=night(),x=NIGHT[e],need=min(N.help,kho.co[e]);
  o.phase='bay';o.giup=0;o.need=enough?need:0;o.q('header p').textContent=enough?'Hàng: '+n+' món':'Hết hàng';o.q('.q15tien').textContent='';
  card('<h3>'+(enough?'Tối nay: '+x.ten:'Chưa đủ hàng để bán')+'</h3><p>'+(enough?'Giá theo hạng kèo nhặt đồ. Đoán đúng, giao nhanh có thêm tiền. Bán '+need+' '+MENU[e].ten.toLowerCase()+' là hẻm qua nạn, xóm gửi quà cho kèo sau.':'Hạ quái là có đồ chế hàng và ảnh. Cần ít nhất '+N.least+' món.')+'</p><ul>'+
   [...MENU,ANH].map((m,i)=>'<li'+(enough&&i===e?' data-nay':'')+'><b>'+m.ten+'</b><span>'+m.dung+'</span><strong>'+(i===4?photos():kho.co[i])+'</strong></li>').join('')+'</ul><div>'+
   (enough?'<button type="button" class="q15chinh" data-mo>Mở sạp</button>':'<button type="button" class="q15chinh" data-dong>Để tối mai</button>')+'</div>');
  o.q('[data-mo]')?.addEventListener('click',open);o.q('[data-dong]')?.addEventListener('click',leave);
  (o.q('[data-mo]')||o.q('[data-dong]')).focus({preventScroll:true});
 }
 function open(){
  const o=on;if(o.phase!=='bay')return;
  // Hàng của buổi này; khách chỉ cần món còn trên sạp, chỉ hỏi con quái đã chụp được.
  o.phase='ban';o.t=0;o.have=kho.co.slice();o.want=[0,0,0,0];o.shots=album().length>1?min(N.photos,photos()):0;
  o.guests=o.left=min(N.guests,total()+o.shots);o.asked=0;o.next=.35;card('');paintStock();status();
 }
 function pickDish(){
  const o=on,w=o.have.map((n,i)=>max(0,n-o.want[i])),sum=w.reduce((a,b)=>a+b,0);
  // Chừa đủ lượt cho chuyện của hẻm, kể cả khi lỡ tay để khách đi mất.
  const miss=o.need-o.giup-o.want[o.e];if(miss>0&&w[o.e]&&o.left<=miss+o.shots)return o.e;
  if(o.shots>0&&(!sum||o.left<=o.shots||o.asked>1&&random()<.3&&!o.seats.some(s=>s?.m===4)))return 4;
  if(!sum)return -1;
  // Lệch nhẹ về món ít hơn để tay không lặp một nút, và nặng hơn về chuyện tối nay.
  const soft=w.map((n,i)=>n?(1+Math.sqrt(n))*(i===o.e&&miss>0?2.2:1):0);let r=random()*soft.reduce((a,b)=>a+b,0);return max(0,soft.findIndex(n=>(r-=n)<0));
 }
 const GW=170,GH=206;
 function guest(id){
  const S=min(3.2,max(1.6,on.k*1.25)),one=(phase,state)=>{const im=D.createElement('canvas');im.width=round(GW*S);im.height=round(GH*S);const g=im.getContext('2d');g.scale(S,S);g.translate(GW/2,GH-4);G.V10Residents.print(g,id,phase,state);return im};
  return [one(.6,'idle'),one(1.2,'attack'),one(3.4,'attack')];
 }
 // Danh sách cư dân có chỗ trống; gặp số không có người thì bốc lại.
 function someone(){for(let i=0;i<40;i++){const id=floor(random()*50);if(on.ids.includes(id))continue;try{const im=guest(id);on.ids.push(id);if(on.ids.length>12)on.ids.shift();return im}catch{on.ids.push(id)}}return guest(0)}
 function seat(k){
  const o=on,m=pickDish();if(m<0){o.left=0;return}
  const ids=m===4?album():null,id=ids?ids[floor(random()*ids.length)]:null;
  if(m===4)o.shots--;else o.want[m]++;o.left--;o.asked++;
  let ke='Con gì đây?';if(m<4){const a=MENU[m].ke.filter(x=>x!==o.cu);ke=o.cu=a[floor(random()*a.length)]}
  o.seats[k]={m,id,ke,im:someone(),t:0,eat:-1,gone:-1,wait:max(8,N.wait-o.done*.4)+(m===4?2:0),say:''};
 }
 const shake=(b,say)=>{const o=on;o.streak=0;b?.classList.remove('sai');void b?.offsetWidth;b?.classList.add('sai');o.q('header p').textContent=say};
 // Ảnh: mở khay, khách đưa bóng con nào thì rút đúng tấm đó.
 function tray(s){
  const o=on,nav=o.q('.q15anh');nav.hidden=!s;nav.replaceChildren();o.tray=s||null;if(!s)return;
  const rest=album().filter(id=>id!==s.id).sort(()=>random()-.5).slice(0,2),ids=[s.id,...rest].sort(()=>random()-.5);
  ids.forEach((id,i)=>{const b=D.createElement('button');b.type='button';b.dataset.anh=id;b.setAttribute('aria-label','Ảnh '+(i+1));const g=D.createElement('canvas');g.width=168;g.height=128;g.getContext('2d').drawImage(photo(id),0,0,168,128);b.append(g);
   b.onclick=()=>{if(s.eat>=0||s.gone>=0)return tray(null);if(id===s.id)give(o.seats.indexOf(s));else shake(b,'Không phải con này')};nav.append(b)});
  const x=D.createElement('button');x.type='button';x.className='q15lui';x.textContent='‹ Hàng';x.onclick=()=>tray(null);nav.append(x);
 }
 function serve(m){
  const o=on;if(!o||o.phase!=='ban')return;
  let best=-1;o.seats.forEach((s,k)=>{if(s&&s.m===m&&s.eat<0&&s.gone<0&&s.t>.25&&(best<0||s.t/s.wait>o.seats[best].t/o.seats[best].wait))best=k});
  if(best<0||m<4&&!(o.have[m]>0))return shake(o.q('[data-mon="'+m+'"]'),m===4?'Chưa ai hỏi ảnh':'Không ai cần món này');
  if(m===4)return tray(o.seats[best]);
  give(best);
 }
 function give(best){
  const o=on,s=o.seats[best];if(!s||s.eat>=0||s.gone>=0)return;
  const m=s.m,quick=s.t/s.wait<.5,id=m===4?s.id:m;
  const next=copyKho(),items=m===4?next.anh:next.co,stamps=m===4?next.hangAnh:next.hang;
  if(!items[id]||!stamps[id])return;
  const marks=stamps[id],pay=pays(m,quick,+marks[0]);
  if(!Number.isSafeInteger(LD.coins+pay))return;
  const gift=m===o.e&&o.giup+1===o.need;
  if(gift)next.qua=NIGHT[o.e].qua;
  next.khach++;items[id]--;stamps[id]=marks.slice(1);
  if(m===4&&!items[id]){delete items[id];delete stamps[id]}
  if(!save(next,pay))return shake(null,'Chưa lưu được. Mở lại sạp để thử lại.');
  if(m===4)tray(null);
  else{o.have[m]--;o.want[m]--}
  o.used[m]++;o.served++;o.done++;o.coins+=pay;o.streak++;
  s.eat=0;s.say=(MENU[m]||ANH).noi[random()<.5?0:1];o.pops.push({k:best,t:0,s:'+'+money(pay),quick});
  // Hẻm qua nạn: xóm gửi một món, để sẵn trong kèo thường kế tiếp.
  if(m===o.e&&o.giup<o.need)o.giup++;
  if(gift)o.vui=2.6;
  try{sound(quick?760:600,.1,'sine',.035)}catch{}
  paintStock();status();
 }
 function status(){const o=on,x=NIGHT[o.e];o.q('header p').textContent=o.giup>=o.need?x.xong:x.ten+' '+o.giup+'/'+o.need+' · Khách '+min(o.guests,o.done+1)+'/'+o.guests;o.q('.q15tien').textContent=o.coins?'+'+money(o.coins):''}
 function paintStock(){const o=on;o.d.dataset.phase=o.phase;o.d.querySelectorAll('[data-mon]').forEach((b,i)=>{const n=i===4?photos():o.phase==='ban'?o.have[i]:kho.co[i];b.querySelector('span').textContent='×'+n;b.disabled=!n||o.phase!=='ban';b.setAttribute('aria-label',(MENU[i]||ANH).ten+', còn '+n)})}
 function close(){
  const o=on;o.phase='xong';const next=copyKho();next.dem++;save(next);paintStock();
  tray(null);const best=o.used.indexOf(max(...o.used)),miss=o.guests-o.served,ok=o.giup>=o.need,x=NIGHT[o.e];
  o.q('header p').textContent='Dọn sạp';
  card('<h3>'+(ok?x.xong+'!':miss===0?'Sạch sạp!':o.served?'Dọn sạp':'Ế rồi')+'</h3><p class="q15tong">+'+money(o.coins)+'</p><p>'+(ok?'Xóm gửi '+x.mon+' vào kèo sau. ':'')+'Bán cho '+o.served+'/'+o.guests+' khách'+(o.served?', chạy nhất là '+(MENU[best]||ANH).ten.toLowerCase():'')+'.</p><div>'+(total()>=N.least?'<button type="button" class="q15phu" data-them>Bán tiếp</button>':'')+'<button type="button" class="q15chinh" data-ve>Dọn về</button></div>');
  o.q('[data-ve]').onclick=leave;o.q('[data-them]')?.addEventListener('click',()=>{o.seats=[null,null,null];o.done=o.served=o.coins=o.streak=0;o.used=[0,0,0,0,0];bay();paintStock()});o.q('[data-ve]').focus({preventScroll:true});
 }
 function leave(){const o=on;if(!o)return;on=null;cancelAnimationFrame(o.raf);try{o.d.close()}catch{}o.d.remove();updateHUD?.call?.(null);o.back()}
 function size(){const o=on,r=o.cv.getBoundingClientRect(),k=min(2,G.devicePixelRatio||1);o.W=r.width;o.H=r.height;const w=round(r.width*k),h=round(r.height*k);if(o.cv.width!==w||o.cv.height!==h){o.cv.width=w;o.cv.height=h}o.k=k}
 function loop(now){
  const o=on;if(!o)return;o.raf=requestAnimationFrame(loop);
  if(D.hidden){o.last=0;return}
  const dt=o.last?min(.05,(now-o.last)/1000):0;o.last=now;tick(dt);if(on)paint(now/1000);
 }
 function tick(dt){
  const o=on;o.t+=dt;if((o.sz=(o.sz||0)+1)%30===1)size();
  for(let i=o.pops.length-1;i>=0;i--)if((o.pops[i].t+=dt)>1.3)o.pops.splice(i,1);
  if(o.vui>0)o.vui-=dt;
  if(o.phase!=='ban')return;
  o.next-=dt;
  if(o.tray&&(o.tray.eat>=0||o.tray.gone>=0))tray(null);
  // Hai tối đầu: khách đợi hơi lâu thì món đúng sáng viền để học.
  if(o.sz%12===0){const w=kho.dem<2&&!o.tray?o.seats.find(s=>s&&s.eat<0&&s.gone<0&&s.t>s.wait*.38):null;o.d.querySelectorAll('[data-mon]').forEach((b,i)=>b.classList.toggle('goi',!!w&&w.m===i))}
  o.seats.forEach((s,k)=>{
   if(!s){if(o.left>0&&o.next<=0){seat(k);o.next=max(.9,2.1-o.done*.13)}return}
   if(s.eat>=0){if((s.eat+=dt)>2.1)o.seats[k]=null}
   else if(s.gone>=0){if((s.gone+=dt)>.8)o.seats[k]=null}
   else if((s.t+=dt)>=s.wait){s.gone=0;s.say='Lâu quá!';if(s.m<4)o.want[s.m]--;o.done++;o.streak=0;status()}
  });
  if(o.left<=0&&o.seats.every(s=>!s))close();
 }
 // Mỗi món dùng thử ngay tại sạp: hình người có sẵn chỉ nhún, món đồ vẽ đè lên.
 const go=s=>max(0,min(1,(s.eat-.35)/1.3));
 function react(c,s,h,t,calm){
  const v=go(s),w=sin(PI*v);if(!v)return;
  if(calm){c.translate(0,-w*5);return}
  if(s.m===1){const b=v>.3&&v<.5?sin((v-.3)*5*PI):0;c.scale(1+.06*b,1-.08*b)}
  else if(s.m===2){c.translate(sin(t*3)*6*w,-h*.24*w);c.rotate(sin(t*3)*.05*w)}
  else if(s.m===3)c.translate(sin(t*13)*3*w,-abs(sin(t*9))*8*w);
  else if(s.m===4)c.translate(0,-h*.05*w);
  else c.translate(0,-abs(sin(t*7))*6*w);
 }
 const lift=(s,h,calm)=>s.m===2&&!calm?h*.24*sin(PI*go(s)):0;
 function extras(c,s,x,top,h,t,calm,side=1){
  const v=go(s);if(!v||s.eat>1.95)return;const a=min(1,v*6,(1.95-s.eat)*4),k=h/250;
  c.save();c.globalAlpha=max(0,a);c.translate(x,top);c.scale(k,k);c.lineCap='round';
  const line=(d,col,w)=>{const p=new Path2D(d);c.strokeStyle=INK;c.lineWidth=w+3;c.stroke(p);c.strokeStyle=col;c.lineWidth=w;c.stroke(p)};
  const put=(i,px,py,z,r=0)=>{c.save();c.translate(px,py);c.rotate(r);c.drawImage(dish(i),-42*z,-36*z,84*z,64*z);c.restore()};
  if(s.m===0){G.QHat1490?.glow(c,58*side,86,150,'#c8ff7a',.75+(calm?0:.1*sin(t*9)));put(0,58*side,90,1.25,calm?0:sin(t*4)*.12)}
  else if(s.m===1){put(1,0,22-(v<.12?(1-v/.12)*40:0),1.5);
   // Viên gạch rớt xuống, văng ra.
   const q=v<.35?v/.35:1,z=v<.35?0:(v-.35)/.65;if(!calm&&z<.9){c.save();c.translate(z*95*-side,-120+q*q*92-sin(z*PI)*46+z*z*90);c.rotate(.3+z*7);c.fillStyle=INK;c.fillRect(-15,-10,30,20);c.fillStyle='#b5552f';c.fillRect(-12,-7,24,14);c.restore()}
   if(v>.35&&v<.62)for(let i=0;i<5;i++){const g=-PI*.85+i*PI*.175;line(`M${cos(g)*58} ${-8+sin(g)*40}L${cos(g)*80} ${-8+sin(g)*60}`,'#ffc861',3)}}
  else if(s.m===2){put(2,60*side,-8,2.1,calm?0:sin(t*3)*.08);
   c.globalAlpha*=.85;for(let i=0;i<7;i++){const z=calm?i/7:(t*1.7+i*.37)%1,px=-64+i*22+60*side;line(`M${px-z*6} ${-96+z*46}l-3 9`,'#a9d8e8',2)}}
  else if(s.m===3){put(3,0,-6,1.3);for(let i=0;i<3;i++){const z=calm?i/3:(t*1.2+i/3)%1;c.globalAlpha=a*(1-z);for(const e of [-1,1]){const p=new Path2D();p.ellipse(e*34,-42,10+z*30,10+z*30,0,e<0?PI*.75:-PI*.25,e<0?PI*1.25:PI*.25);c.strokeStyle=INK;c.lineWidth=6;c.stroke(p);c.strokeStyle='#b8f0dc';c.lineWidth=3;c.stroke(p)}}}
  else if(s.m===4){if(v<.16&&!calm)G.QHat1490?.glow(c,40*side,80,260,'#fff6d8',1-v/.16);c.save();c.translate(54*side,96);c.rotate(calm?-.1:-.1+sin(t*5)*.05);c.drawImage(photo(s.id),-58,-44,116,88);c.restore()}
  c.restore();
 }
 // ---- Chuyện của hẻm tối nay: nặng lúc đầu, nhẹ dần theo số món đã bán.
 function trouble(o,c,W,T,now){
  const sev=o.need?1-o.giup/o.need:0,t=o.calm?0:now;o.nang=(o.nang??sev)+(sev-(o.nang??sev))*.06;const n=o.nang;
  if(o.e===0){c.fillStyle='rgba(5,7,14,'+.62*n+')';c.fillRect(0,0,W,T+40);
   for(let i=0;i<o.giup;i++)G.QHat1490?.glow(c,W*[.22,.78,.5][i],T*[.42,.5,.3][i],W*.34,'#d8ff8a',.5)}
  if(n<.03)return;c.save();c.lineCap='round';
  if(o.e===1)for(let i=0;i<5;i++){const z=(t*.55+i*.217)%1,x=W*((i*.37+.11+floor(t*.55+i*.217)*.29)%1);c.globalAlpha=n*.9;c.save();c.translate(x,z*z*(T+30)-10);c.rotate(z*6+i);const k=5+i%3*2;c.fillStyle=INK;c.fillRect(-k-2,-k*.7-2,k*2+4,k*1.4+4);c.fillStyle=i%2?'#a8532f':'#8d7358';c.fillRect(-k,-k*.7,k*2,k*1.4);c.restore()}
  else if(o.e===2){c.globalAlpha=.55*n;c.strokeStyle='#a9c8d6';c.lineWidth=1.6;c.beginPath();for(let i=0;i<46;i++){const z=(t*1.5+i*.618)%1,x=(i*67.3+z*-26)%(W+30);c.moveTo(x,z*(T+30)-16);c.lineTo(x-4,z*(T+30))}c.stroke()}
  else if(o.e===3){for(let i=0;i<9;i++){const b=floor(t*7)+i*13,y=(b*97.7)%T;c.globalAlpha=n*(.1+.16*((b*.377)%1));c.fillStyle=i%3?'#cfe0dc':'#150d08';c.fillRect(0,y,W,2+(b*3)%7)}}
  c.restore();
 }
 const split=(c,text,w)=>{const out=[];let l='';for(const k of text.split(' ')){const n=l?l+' '+k:k;if(l&&c.measureText(n).width>w){out.push(l);l=k}else l=n}out.push(l);return out};
 function bubble(c,x,y,w,h,tail){c.beginPath();c.moveTo(x-w/2+3,y+1);c.lineTo(x+w/2-4,y-1);c.lineTo(x+w/2,y+h-3);c.lineTo(x+8,y+h);c.lineTo(x+tail,y+h+10);c.lineTo(x-7,y+h);c.lineTo(x-w/2,y+h-1);c.closePath();c.lineJoin='round';c.lineWidth=4.6;c.strokeStyle=INK;c.stroke();c.fillStyle='#f3e2b8';c.fill()}
 function paint(now){
  const o=on,{c,W,H:hh,calm}=o,foot=o.q('footer').getBoundingClientRect().top-o.cv.getBoundingClientRect().top,wide=W>hh;
  c.setTransform(o.k,0,0,o.k,0,0);
  // Cảnh chợ đêm đã duyệt, lấy khung giữa; ngang thì lấy trọn.
  const im=pic('v10-private/market.webp');c.fillStyle='#1b120e';c.fillRect(0,0,W,hh);
  const table=foot-(wide?34:58);
  if(im){const sh=table+40,sc=max(W/im.width,sh/ (im.height*.72)),sw=W/sc,sx=min(im.width-sw,max(0,wide?(im.width-sw)/2:300));c.drawImage(im,sx,0,sw,min(im.height,sh/sc),0,0,W,min(im.height,sh/sc)*sc)}
  const night=c.createLinearGradient(0,0,0,table);night.addColorStop(0,'#0d0a12b8');night.addColorStop(.5,'#1a0e0a50');night.addColorStop(1,'#1a0e0a30');c.fillStyle=night;c.fillRect(0,0,W,table+40);
  trouble(o,c,W,table,now);
  const gap=min(190,W/3),h=min(gap*2.15,(table-70)*.86);
  c.font='400 '+(wide?15:16)+'px BangDo444,sans-serif';c.textAlign='center';c.textBaseline='middle';
  o.seats.forEach((s,k)=>{
   if(!s)return;
   const x=W/2+(k-1)*gap,inn=min(1,s.t/.3),out=s.gone>=0?s.gone/.8:s.eat>1.75?(s.eat-1.75)/.35:0,y=table+h*.36+(1-inn)*h*.3+out*h*.45;
   c.save();c.globalAlpha=max(0,min(inn,1-out));c.translate(x,y);if(s.eat>=0)react(c,s,h,now,calm);
   // Mỗi khách nướng ba tấm khi ngồi xuống, rồi chỉ chép ảnh và nhún nhẹ.
   const pose=s.eat>.35&&s.eat<1.7?(calm?1:1+floor(now*7)%2):0,b=h/172;c.scale((k===2?-1:1)*b,b*(1+(calm?0:sin(now*2.4+k*2)*.008)));
   const im=s.im[pose];c.drawImage(im,-GW/2,-GH+4,GW,GH);c.restore();
   if(s.eat>=0)extras(c,s,x,y-h-lift(s,h,calm),h,now,calm,k===2?-1:1);
  });
  // Quầy gỗ trước mặt.
  const q=bake('quay'+round(W),round(W)+8,76,g=>{const w=round(W)+8;ink(g,`M0 12L${w} 10L${w} 30L0 31Z`,'#a8794a',4,{sw:6,hatch:[[20,22,60,0,6,w/6]]});ink(g,`M0 31L${w} 30L${w} 78L0 78Z`,'#5b2f1e',4,{sw:10});for(let x=14;x<w;x+=46){ink(g,el(x,44,3),'#d7b17b',1.8,{sw:1});cut(g,`M${x+23} 34L${x+22} 76`,'#150d0888',2)}},2);
  c.drawImage(q,-4,table-14,round(W)+8,76);c.fillStyle='#2a1710';c.fillRect(0,table+60,W,hh-table-60);
  // Lời nói đáy ở y; máy hẹp thì xuống dòng để không lấn người bên.
  const talk=(text,x,y,col)=>{const l=split(c,text,max(88,gap-24)),w=max(...l.map(a=>c.measureText(a).width))+18,hh=l.length*18+9,bx=min(W-w/2-4,max(w/2+4,x));bubble(c,bx,y-hh,w,hh,0);c.fillStyle=col;l.forEach((a,i)=>c.fillText(a,bx,y-hh+14+i*18))};
  o.seats.forEach((s,k)=>{
   if(!s)return;const x=W/2+(k-1)*gap,top=table+h*.36-h;
   if(s.eat>=0){if(s.eat<.45)plate(c,s.m,x,table-s.eat*70,wide?.7:.95,1,s.id);
    if(s.eat>.3&&s.eat<1.95)talk(s.say,x,table-13,'#2a1710')}
   else if(s.gone>=0)talk(s.say,x,max(wide?40:62,top-30)+27,'#8a2a18');
   else if(s.t>.2){
    const u=1-s.t/s.wait,hot=u<.3&&!calm?sin(now*14)*1.6:0,lines=split(c,s.ke,gap-28),lh=18;
    const shot=s.m===4?(wide?44:58):0,bw=min(gap-6,max(70,shot+10,...lines.map(l=>c.measureText(l).width+18))),bh=lines.length*lh+shot+19,by=max(wide?34:60,top-bh+8);
    bubble(c,x+hot,by,bw,bh,0);if(shot)c.drawImage(shade(s.id),x+hot-shot/2,by+3,shot,shot);
    c.fillStyle='#2a1710';lines.forEach((l,i)=>c.fillText(l,x+hot,by+shot+12+i*lh));
    // Ống kiên nhẫn: dịch xanh cạn dần, gần hết thì đỏ.
    c.fillStyle=INK;c.fillRect(x-bw/2+9+hot,by+bh-13,bw-18,7);c.fillStyle=u>.5?'#7fae3e':u>.3?'#e0a13c':'#c9402a';c.fillRect(x-bw/2+10.5+hot,by+bh-11.5,(bw-21)*max(0,u),4);
   }
  });
  for(const p of o.pops){const x=W/2+(p.k-1)*gap,y=table-(wide?52:64)-p.t*26;c.save();c.globalAlpha=min(1,(1.3-p.t)*2.5);c.font='400 '+(p.quick?21:18)+'px BangDo444,sans-serif';c.lineWidth=5;c.lineJoin='round';c.strokeStyle=INK;c.strokeText(p.s,x,y);c.fillStyle=p.quick?'#ffd76f':'#f3e2b8';c.fillText(p.s,x,y);c.restore()}
 }
 // Ngoài phố: cái xe ở Phố Ốc, đèn sáng khi có hàng bán.
 const SPOT=Object.freeze({id:'quan1500',x:405,z:-205,h:150,marker:'service',name:'Sạp Đồ Nghề',verb:'Mở sạp'});
 function street(list,g,o){
  if(!(g.spots||[]).some(s=>s.id==='quan1500'))return;
  list.push({x:SPOT.x,z:SPOT.z-6,hem(c,_,t){
   const p=o.project(SPOT.x,SPOT.z-6),k=p.k*.98;if(p.x<-130*k||p.x>o.W+130*k)return;
   c.save();c.translate(p.x,p.y);c.scale(k,k);c.globalAlpha=.45;c.fillStyle='#070402';c.beginPath();c.ellipse(0,0,84,10,0,0,TAU);c.fill();c.globalAlpha=1;
   c.drawImage(cart(),-95,-142,190,150);
   if(total()>=N.least){G.QHat1490?.glow(c,40,-79,70,'#c8ff7a',.5+(o.reduce?0:.08*sin(t*3)))}
   c.restore();
  }});
 }
 const picture=()=>{try{return '<img class="quan1500anh" alt="" src="'+cart().toDataURL()+'">'}catch{return ''}};
 G.QQuan1500=Object.freeze({picture,enter,street,receipt,total,SPOT,MENU,NIGHT,N,KEY,gardenQuote,stageGardenTransfer,syncGardenStock,
  // Món xóm gửi cho kèo kế tiếp; QHem1480 đặt xong thì nhận.
  get gift(){return kho.qua},take(){if(!kho.qua)return false;const next=copyKho();next.qua='';return save(next)},get photos(){return photos()},get ready(){return total()>=N.least},get stock(){return kho.co.slice()},get active(){return !!on},get opened(){return kho.dem>0},
  get state(){return on&&{phase:on.phase,e:on.e,giup:on.giup,need:on.need,seats:on.seats.map(s=>s&&{m:s.m,id:s.id,t:s.t,eat:s.eat}),served:on.served,done:on.done,guests:on.guests,coins:on.coins}},add(a,ids){add(a,ids)}});
})();
