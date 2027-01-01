// 15.0 · Quán Đêm. Thắng kèo thì có đồ nấu từ quái vừa hạ; tối mở quán vỉa hè bán
// lại cho xóm. Khách gọi món, bưng đúng món trước khi khách bỏ về, ăn xong mỗi
// món gây một phản ứng khác nhau. Không tốn buổi, vì đồ nấu chỉ có khi đi săn.
(()=>{
 'use strict';
 const G=globalThis,D=document,KEY='qt444-quan-dem-v1';
 if(G.QQuan1500||typeof update!=='function')return;
 const {sin,cos,PI,min,max,abs,floor,round,random}=Math,TAU=PI*2,INK='#150d08';
 // Giá một phần = 3% tiền kèo cùng hạng, bưng nhanh thêm một nửa. Mười khách được
 // tối đa 45% một kèo, dưới trần 90% dành cho việc phụ.
 const N=Object.freeze({share:.03,tip:.5,guests:10,least:3,hold:30,wait:11,cap:99});
 const MENU=[
  {id:'cang',ten:'Càng rang muối',ngan:'Càng',tu:'Chân và mai dị thể bò',noi:['Giòn dữ!','Gãy răng tui!'],mau:'#d9562f'},
  {id:'canh',ten:'Cánh chấm mắm',ngan:'Cánh',tu:'Cánh dị thể bay',noi:['Bay luôn!','Ủa, tui đâu?'],mau:'#d79a45'},
  {id:'nhot',ten:'Cháo nhớt hành',ngan:'Cháo',tu:'Nhớt dị thể phun',noi:['Mát ruột!','Xì khói rồi!'],mau:'#8fc96a'},
  {id:'rau',ten:'Râu nướng mỡ',ngan:'Râu',tu:'Râu dị thể nhảy',noi:['Tê lưỡi!','Giật giật nè!'],mau:'#7fb9b0'}];
 const KINDS={crawler:0,mai:0,vo:0,bat:1,fly:1,spit:2,nhieu:2,zombie64:2,pounce:3,kim:3};
 const kind=e=>{const a=KINDS[e.qKind]??(e.qKind?[...String(e.qKind)].reduce((n,c)=>n+c.charCodeAt(0),0)%4:KINDS[e.type]);return a??0};

 const box=()=>G.Q98Save?.local||localStorage;
 const kho={co:[0,0,0,0],dem:0,khach:0};
 try{const d=JSON.parse(box().getItem(KEY));if(d&&Array.isArray(d.co)){kho.co=MENU.map((_,i)=>min(N.cap,max(0,d.co[i]|0)));kho.dem=max(0,d.dem|0);kho.khach=max(0,d.khach|0)}}catch{}
 const save=()=>{try{box().setItem(KEY,JSON.stringify(kho))}catch{}};
 const total=()=>kho.co.reduce((a,b)=>a+b,0);

 // ---- Lụm đồ trong kèo. Chỉ cất vào kho khi kèo khép lại.
 let job=null,bag=[0,0,0,0],seen=new WeakSet(),last=null;
 const fair=()=>ldAccepted&&ldContract&&!ldContract.practice&&!ldContract.arena999&&!Q4.spec?.practice&&!G.QArena999?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q18Practice?.active&&!G.Q14Train?.active;
 const step=update;
 update=function(){
  const r=step.apply(this,arguments);
  if(!ldRewarded&&fair()){
   if(job!==ldContract){job=ldContract;bag=[0,0,0,0];seen=new WeakSet();last=null}
   for(const e of enemies)if(e.dead&&!seen.has(e)){seen.add(e);bag[kind(e)]++}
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
   const ok=LD.completed>wins,got=bag.map(n=>ok?n:floor(n/2));
   last={job,got,n:got.reduce((a,b)=>a+b,0)};kho.co=kho.co.map((n,i)=>min(N.cap,n+got[i]));save();job=null;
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
  g.translate(42,40);
  ink(g,el(0,8,36,11),'#d8c9a2',3.2,{sw:5});cut(g,'M-27 9Q0 17 27 9','#8a775599',1.4);
  if(i===0){for(const [x,y,r,k] of [[-14,-1,-.5,.9],[15,0,.5,.9],[0,-7,0,1.15]]){g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);
    ink(g,'M-4 10C-13 4-14-9-6-15C-4-10-2-8 0-7C2-10 5-13 9-14C14-6 11 5 4 10Z','#c9482a',2.8,{sw:5});cut(g,'M-6-4L-8-9M5-3L7-8','#ffd9a0',1.4);g.restore()}
   g.fillStyle='#fff3d2';for(let k=0;k<12;k++)g.fillRect(-26+k*4.7,2+sin(k*3)*5,1.7,1.7)}
  else if(i===1){ink(g,'M-25 5C-27-9-15-19-2-18C-6-12-4-9 0-7C6-11 14-13 23-9C27-2 22 6 12 8C0 11-16 11-25 5Z','#c98436',3,{sw:7,hatch:[[-17,-4,14,.5,4,5]]});cut(g,'M-3-7C-8-3-13 0-20 1M3-5C8-3 13-2 19-3','#5b2f16',1.7);
   ink(g,el(24,11,8,4.4),'#7a2e1c',2.4,{sw:2})}
  else if(i===2){ink(g,'M-27-5C-25 12-13 17 0 17C13 17 25 12 27-5Z','#3f6c6a',3.2,{sw:8});ink(g,el(0,-5,27,8),'#a9d36f',3,{sw:4});
   for(const [x,y] of [[-12,-6],[4,-3],[13,-7],[-3,-8]])ink(g,el(x,y,2.6,1.6),'#eaf7c0',1.4,{sw:1});cut(g,'M-7-5L2-7M9-4L15-3','#3e7a3a',2)}
  else{for(let k=0;k<4;k++){const x=-18+k*12;cut(g,`M${x} 9C${x-7} 0 ${x+8}-6 ${x}-16C${x-3}-20 ${x+3}-23 ${x+7}-20`,INK,7);cut(g,`M${x} 9C${x-7} 0 ${x+8}-6 ${x}-16C${x-3}-20 ${x+3}-23 ${x+7}-20`,k%2?'#8a4632':'#a85a3a',3.9)}
   g.fillStyle='#7fae3e';for(let k=0;k<9;k++)g.fillRect(-22+k*5.4,-3+sin(k*2.2)*8,3.4,1.6)}
 })}
 const plate=(g,i,x,y,k,a=1)=>{g.save();g.globalAlpha*=a;g.drawImage(dish(i),x-42*k,y-40*k,84*k,64*k);g.restore()};
 const pic=src=>{let im=images.get(src);if(!im){im=new Image();im.src=src;images.set(src,im)}return im.complete&&im.naturalWidth?im:null};
 // Xe quán: dùng chung cho ngoài phố và làm quầy trước mặt.
 const cart=()=>bake('xe',190,150,g=>{g.translate(95,142);
  ink(g,el(-52,-8,13),'#2c211b',3.4);ink(g,el(52,-8,13),'#2c211b',3.4);ink(g,el(-52,-8,4),'#b98f55',2);ink(g,el(52,-8,4),'#b98f55',2);
  ink(g,'M-74-58L74-60L70-14L-70-13Z','#7a3a24',4,{sw:12,hatch:[[-60,-46,26,1.5,5,4],[36,-44,24,1.5,6,4]]});
  ink(g,'M-50-50L50-51L48-24L-48-23Z','#33443d',3,{sw:5});
  // Dấu quán: cái chén bốc khói, không chữ.
  cut(g,'M-15-38Q0-23 15-38Z','#f0c56e',3);cut(g,'M-7-43Q-10-47-7-50M6-43Q3-47 6-50','#f0c56e',2);
  ink(g,'M-80-64L80-66L78-57L-78-55Z','#a8794a',3.4,{sw:4});
  cut(g,'M-70-64L-72-118M70-65L72-119',INK,6);cut(g,'M-70-64L-72-118M70-65L72-119','#b98f55',3);
  ink(g,'M-88-112L-74-138L74-139L88-113Q77-102 66-113Q55-102 44-113Q33-102 22-113Q11-102 0-113Q-11-102-22-113Q-33-102-44-113Q-55-102-66-113Q-77-102-88-112Z','#b5402a',4,{sw:9});
  for(const x of [-55,-11,33])ink(g,`M${x*.86} -138L${(x+22)*.86} -138L${x+22} -113Q${x+11} -102 ${x} -113Z`,'#e6cf9d',2.4,{sw:4});
  ink(g,el(-34,-69,18,6),'#3a3029',3);ink(g,'M18-66L46-67L43-84L21-83Z','#6c8378',3,{sw:5});ink(g,el(0,-97,6,8),'#ffd27a',2.6,{sw:2});
 });

 // ---- Bán hàng.
 let on=null;
 const money=n=>G.QTien999?.money?.(n)??n+' xu';
 const price=()=>max(1,round(G.Q4H.H.coins[ldRank()]*N.share));
 const still=()=>!!G.Q4J?.state?.reduce||matchMedia('(prefers-reduced-motion:reduce)').matches;
 function enter(back=()=>{}){
  if(on||!H()?.ink||!G.V10Residents)return false;
  const d=D.createElement('dialog');d.id='quan1500';d.setAttribute('aria-label','Quán Đêm');
  d.innerHTML='<canvas class="q15san" aria-hidden="true"></canvas><header><div><h2>Quán Đêm</h2><p role="status"></p></div><b class="q15tien"></b><button type="button" class="q15x" aria-label="Đóng quán">×</button></header><section class="q15bang"></section><footer>'+
   MENU.map((m,i)=>'<button type="button" data-mon="'+i+'" style="--c:'+m.mau+'"><canvas width="168" height="128" aria-hidden="true"></canvas><b>'+m.ngan+'</b><span></span></button>').join('')+'</footer>';
  D.body.append(d);
  const q=s=>d.querySelector(s),cv=q('.q15san'),c=cv.getContext('2d');
  on={d,q,cv,c,back,phase:'bay',t:0,seats:[null,null,null],left:0,done:0,served:0,coins:0,streak:0,next:0,pops:[],shake:-1,used:[0,0,0,0],raf:0,last:0,calm:still(),ids:[]};
  d.querySelectorAll('[data-mon]').forEach((b,i)=>{const g=b.querySelector('canvas').getContext('2d');g.drawImage(dish(i),0,0,168,128);b.onclick=()=>serve(i)});
  q('.q15x').onclick=leave;d.addEventListener('cancel',e=>{e.preventDefault();leave()});
  d.addEventListener('keydown',e=>{const n=+e.key;if(n>=1&&n<=4&&!e.repeat){e.preventDefault();serve(n-1)}});
  d.showModal();bay();paintStock();size();on.raf=requestAnimationFrame(loop);return true;
 }
 function card(html){const s=on.q('.q15bang');s.hidden=!html;s.innerHTML=html||''}
 function bay(){
  const o=on,n=total(),enough=n>=N.least;
  o.phase='bay';o.q('header p').textContent=enough?'Đồ nấu: '+n+' phần':'Hết đồ nấu';
  card('<h3>'+(enough?'Mở quán tối nay?':'Chưa đủ đồ để bán')+'</h3><p>'+(enough?'Khách gọi món gì, chạm đúng món đó. Bưng nhanh thì có thêm tiền.':'Đi săn về là có đồ nấu. Cần ít nhất '+N.least+' phần.')+'</p><ul>'+
   MENU.map((m,i)=>'<li><b>'+m.ten+'</b><span>'+m.tu+'</span><strong>'+kho.co[i]+'</strong></li>').join('')+'</ul><div>'+
   (enough?'<button type="button" class="q15chinh" data-mo>Mở quán</button>':'<button type="button" class="q15chinh" data-dong>Để tối mai</button>')+'</div>');
  o.q('[data-mo]')?.addEventListener('click',open);o.q('[data-dong]')?.addEventListener('click',leave);
  (o.q('[data-mo]')||o.q('[data-dong]')).focus({preventScroll:true});
 }
 function open(){
  const o=on;if(o.phase!=='bay')return;
  // Đồ nấu dành cho buổi này; khách chỉ gọi món còn trong nồi.
  o.phase='ban';o.t=0;o.have=kho.co.slice();o.want=[0,0,0,0];o.guests=o.left=min(N.guests,total());o.next=.35;card('');paintStock();status();
 }
 function pickDish(){
  const o=on,w=o.have.map((n,i)=>max(0,n-o.want[i])),sum=w.reduce((a,b)=>a+b,0);if(!sum)return -1;
  // Lệch nhẹ về món ít hơn để tay không lặp một nút.
  const soft=w.map(n=>n?1+Math.sqrt(n):0);let r=random()*soft.reduce((a,b)=>a+b,0);return soft.findIndex(n=>(r-=n)<0);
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
  o.want[m]++;o.left--;o.seats[k]={m,im:someone(),t:0,eat:-1,gone:-1,wait:max(6.5,N.wait-o.done*.35),say:''};
 }
 function serve(m){
  const o=on;if(!o||o.phase!=='ban')return;
  let best=-1;o.seats.forEach((s,k)=>{if(s&&s.m===m&&s.eat<0&&s.gone<0&&s.t>.25&&(best<0||s.t/s.wait>o.seats[best].t/o.seats[best].wait))best=k});
  if(best<0||!(o.have[m]>0)){o.streak=0;const b=o.q('[data-mon="'+m+'"]');b.classList.remove('sai');void b.offsetWidth;b.classList.add('sai');o.q('header p').textContent='Chưa ai gọi món này';return}
  const s=o.seats[best],quick=s.t/s.wait<.5,pay=quick?max(1,round(G.Q4H.H.coins[ldRank()]*N.share*(1+N.tip))):price();
  o.have[m]--;o.want[m]--;o.used[m]++;o.served++;o.done++;o.coins+=pay;o.streak++;
  s.eat=0;s.say=MENU[m].noi[random()<.5?0:1];o.pops.push({k:best,t:0,s:'+'+money(pay),quick});
  try{sound(quick?760:600,.1,'sine',.035)}catch{}
  // Ghi ngay từng phần: tắt máy giữa chừng cũng không mất đồ hay tiền.
  kho.co[m]=max(0,kho.co[m]-1);kho.khach++;LD.coins+=pay;ldSave();save();
  paintStock();status();
 }
 function status(){const o=on;o.q('header p').textContent=o.streak>=3?'Liền tay ×'+o.streak:'Khách '+min(o.guests,o.done+(o.phase==='ban'?1:0))+'/'+o.guests;o.q('.q15tien').textContent=o.coins?'+'+money(o.coins):''}
 function paintStock(){const o=on;o.d.dataset.phase=o.phase;o.d.querySelectorAll('[data-mon]').forEach((b,i)=>{const n=o.phase==='ban'?o.have[i]:kho.co[i];b.querySelector('span').textContent='×'+n;b.disabled=!n||o.phase!=='ban';b.setAttribute('aria-label',MENU[i].ten+', còn '+n)})}
 function close(){
  const o=on;o.phase='xong';kho.dem++;save();paintStock();
  const best=o.used.indexOf(max(...o.used)),miss=o.guests-o.served;
  card('<h3>'+(miss===0?'Sạch nồi!':o.served?'Dọn quán':'Ế rồi')+'</h3><p class="q15tong">+'+money(o.coins)+'</p><p>'+o.served+'/'+o.guests+' khách no bụng'+(o.served?' · Chạy nhất: '+MENU[best].ten:'')+'</p><div>'+(total()>=N.least?'<button type="button" class="q15phu" data-them>Bán tiếp</button>':'')+'<button type="button" class="q15chinh" data-ve>Dọn về</button></div>');
  o.q('[data-ve]').onclick=leave;o.q('[data-them]')?.addEventListener('click',()=>{o.seats=[null,null,null];o.done=o.served=o.coins=o.streak=0;o.used=[0,0,0,0];o.phase='bay';open()});o.q('[data-ve]').focus({preventScroll:true});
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
  if(o.phase!=='ban')return;
  o.next-=dt;
  o.seats.forEach((s,k)=>{
   if(!s){if(o.left>0&&o.next<=0){seat(k);o.next=max(.9,2.1-o.done*.13)}return}
   if(s.eat>=0){if((s.eat+=dt)>1.9)o.seats[k]=null}
   else if(s.gone>=0){if((s.gone+=dt)>.8)o.seats[k]=null}
   else if((s.t+=dt)>=s.wait){s.gone=0;s.say='Lâu quá!';o.want[s.m]--;o.done++;o.streak=0;status()}
  });
  if(o.left<=0&&o.seats.every(s=>!s))close();
 }
 // Năm nhịp phản ứng: mỗi món một kiểu, chỉ biến dạng hình người có sẵn.
 function react(c,s,h,t,calm){
  const u=s.eat;if(u<.35)return;const v=min(1,(u-.35)/1.1),w=sin(PI*v);
  if(calm){c.translate(0,-w*6);return}
  if(s.m===0){c.translate(sin(t*62)*2.4*w,0);c.scale(1+.05*w,1-.03*w)}
  else if(s.m===1){c.translate(sin(t*5)*5*w,-h*.3*w);c.rotate(sin(t*6)*.07*w)}
  else if(s.m===2)c.scale(1+.13*w,1-.06*w);
  else c.translate(0,-abs(sin(t*19))*17*w);
 }
 const lift=(s,h,calm)=>s.m===1&&!calm&&s.eat>.35?h*.3*sin(PI*min(1,(s.eat-.35)/1.1)):0;
 function extras(c,s,x,top,h,t,calm){
  const u=s.eat;if(u<.35||u>1.7)return;const v=(u-.35)/1.35,a=min(1,(1-v)*3);c.save();c.globalAlpha=a;c.lineCap='round';
  const line=(d,col,w)=>{c.strokeStyle=INK;c.lineWidth=w+2.6;c.stroke(new Path2D(d));c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))};
  c.translate(x,top+h*.15);
  if(s.m===0)for(let i=0;i<6;i++){const g=-PI*.9+i*PI*.16,r=30+14*(calm?.5:abs(sin(t*20+i)));line(`M${cos(g)*26} ${sin(g)*24}L${cos(g)*r*1.5} ${sin(g)*r*1.35}`,'#ffc861',2.6)}
  else if(s.m===1)for(const e of [-1,1]){const f=calm?0:sin(t*30)*9;line(`M${e*30} 34C${e*50} ${14+f} ${e*66} ${18+f} ${e*62} ${38+f*.5}C${e*52} ${34} ${e*42} 44 ${e*30} 46`,'#e9c98a',3)}
  else if(s.m===2)for(const e of [-1,1])for(let i=0;i<3;i++){const z=(v*1.6+i/3)%1;c.globalAlpha=a*(1-z);c.fillStyle='#8fc96a';c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.ellipse(e*(28+z*34),6-z*26,5+z*9,4+z*7,0,0,TAU);c.fill();c.stroke()}
  else for(let i=0;i<4;i++){const q=i%2?1:-1,y=-14+i*16,j=calm?0:sin(t*40+i)*4;line(`M${q*34} ${y}L${q*44} ${y-7+j}L${q*41} ${y+2}L${q*54} ${y-4-j}`,'#a6f0e0',2.4)}
  c.restore();
 }
 function bubble(c,x,y,w,h,tail){c.beginPath();c.moveTo(x-w/2+3,y+1);c.lineTo(x+w/2-4,y-1);c.lineTo(x+w/2,y+h-3);c.lineTo(x+8,y+h);c.lineTo(x+tail,y+h+10);c.lineTo(x-7,y+h);c.lineTo(x-w/2,y+h-1);c.closePath();c.lineJoin='round';c.lineWidth=4.6;c.strokeStyle=INK;c.stroke();c.fillStyle='#f3e2b8';c.fill()}
 function paint(now){
  const o=on,{c,W,H:hh,calm}=o,foot=o.q('footer').getBoundingClientRect().top-o.cv.getBoundingClientRect().top,wide=W>hh;
  c.setTransform(o.k,0,0,o.k,0,0);
  // Cảnh chợ đêm đã duyệt, lấy khung giữa; ngang thì lấy trọn.
  const im=pic('v10-private/market.webp');c.fillStyle='#1b120e';c.fillRect(0,0,W,hh);
  const table=foot-(wide?34:58);
  if(im){const sh=table+40,sc=max(W/im.width,sh/ (im.height*.72)),sw=W/sc,sx=min(im.width-sw,max(0,wide?(im.width-sw)/2:300));c.drawImage(im,sx,0,sw,min(im.height,sh/sc),0,0,W,min(im.height,sh/sc)*sc)}
  const night=c.createLinearGradient(0,0,0,table);night.addColorStop(0,'#0d0a12b8');night.addColorStop(.5,'#1a0e0a50');night.addColorStop(1,'#1a0e0a30');c.fillStyle=night;c.fillRect(0,0,W,table+40);
  const t=calm?0:now,gap=min(190,W/3),h=min(gap*2.15,(table-70)*.86);
  c.font='400 '+(wide?15:16)+'px BangDo444,sans-serif';c.textAlign='center';c.textBaseline='middle';
  o.seats.forEach((s,k)=>{
   if(!s)return;
   const x=W/2+(k-1)*gap,inn=min(1,s.t/.3),out=s.gone>=0?s.gone/.8:s.eat>1.5?(s.eat-1.5)/.4:0,y=table+h*.36+(1-inn)*h*.3+out*h*.45;
   c.save();c.globalAlpha=max(0,min(inn,1-out));c.translate(x,y);if(s.eat>=0)react(c,s,h,now,calm);
   // Mỗi khách nướng ba tấm khi ngồi xuống, rồi chỉ chép ảnh và nhún nhẹ.
   const pose=s.eat>.35&&s.eat<1.4?(calm?1:1+floor(now*7)%2):0,b=h/172;c.scale((k===2?-1:1)*b,b*(1+(calm?0:sin(now*2.4+k*2)*.008)));
   const im=s.im[pose];c.drawImage(im,-GW/2,-GH+4,GW,GH);c.restore();
   if(s.eat>=0)extras(c,s,x,y-h-lift(s,h,calm),h,now,calm);
  });
  // Quầy gỗ trước mặt.
  const q=bake('quay'+round(W),round(W)+8,76,g=>{const w=round(W)+8;ink(g,`M0 12L${w} 10L${w} 30L0 31Z`,'#a8794a',4,{sw:6,hatch:[[20,22,60,0,6,w/6]]});ink(g,`M0 31L${w} 30L${w} 78L0 78Z`,'#5b2f1e',4,{sw:10});for(let x=14;x<w;x+=46){ink(g,el(x,44,3),'#d7b17b',1.8,{sw:1});cut(g,`M${x+23} 34L${x+22} 76`,'#150d0888',2)}},2);
  c.drawImage(q,-4,table-14,round(W)+8,76);c.fillStyle='#2a1710';c.fillRect(0,table+60,W,hh-table-60);
  o.seats.forEach((s,k)=>{
   if(!s)return;const x=W/2+(k-1)*gap,top=table+h*.36-h;
   if(s.eat>=0){if(s.eat<1.5)plate(c,s.m,x,table+4,(wide?.62:.8)*(1-max(0,s.eat-.5)*.3),s.eat<.9?1:max(0,1-(s.eat-.9)*2));
    if(s.eat>.3){const w=c.measureText(s.say).width+20,by=max(wide?40:62,top-30-lift(s,h,calm));bubble(c,min(W-w/2-5,max(w/2+5,x)),by,w,27,0);c.fillStyle='#2a1710';c.fillText(s.say,min(W-w/2-5,max(w/2+5,x)),by+14)}}
   else if(s.gone>=0){const w=c.measureText(s.say).width+20,by=max(wide?40:62,top-30);bubble(c,x,by,w,27,0);c.fillStyle='#8a2a18';c.fillText(s.say,x,by+14)}
   else if(s.t>.2){
    const u=1-s.t/s.wait,bw=wide?72:84,bh=wide?58:70,by=max(wide?36:60,top-bh+6),hot=u<.3&&!calm?sin(now*14)*1.6:0;
    bubble(c,x+hot,by,bw,bh,0);plate(c,s.m,x+hot,by+(wide?26:32),wide?.68:.84);
    // Ống kiên nhẫn: dịch xanh cạn dần, gần hết thì đỏ.
    c.fillStyle=INK;c.fillRect(x-bw/2+9+hot,by+bh-13,bw-18,7);c.fillStyle=u>.5?'#7fae3e':u>.3?'#e0a13c':'#c9402a';c.fillRect(x-bw/2+10.5+hot,by+bh-11.5,(bw-21)*max(0,u),4);
   }
  });
  for(const p of o.pops){const x=W/2+(p.k-1)*gap,y=table-(wide?6:34)-p.t*34;c.save();c.globalAlpha=min(1,(1.3-p.t)*2.5);c.font='400 '+(p.quick?21:18)+'px BangDo444,sans-serif';c.lineWidth=5;c.lineJoin='round';c.strokeStyle=INK;c.strokeText(p.s,x,y);c.fillStyle=p.quick?'#ffd76f':'#f3e2b8';c.fillText(p.s,x,y);c.restore()}
 }
 // Ngoài phố: cái xe ở Phố Ốc, có ai đó đứng coi, đèn sáng khi có đồ bán.
 const SPOT=Object.freeze({id:'quan1500',x:405,z:-205,h:150,marker:'service',name:'Quán Đêm',verb:'Mở quán'});
 function street(list,g,o){
  if(!(g.spots||[]).some(s=>s.id==='quan1500'))return;
  list.push({x:SPOT.x,z:SPOT.z-6,hem(c,_,t){
   const p=o.project(SPOT.x,SPOT.z-6),k=p.k*.98;if(p.x<-130*k||p.x>o.W+130*k)return;
   c.save();c.translate(p.x,p.y);c.scale(k,k);c.globalAlpha=.45;c.fillStyle='#070402';c.beginPath();c.ellipse(0,0,84,10,0,0,TAU);c.fill();c.globalAlpha=1;
   c.drawImage(cart(),-95,-142,190,150);
   if(total()>=N.least){G.QHat1490?.glow(c,0,-97,64,'#ffc861',.5);if(!o.reduce)for(let i=0;i<3;i++){const u=(t*.34+i/3)%1;c.globalAlpha=.34*(1-u);c.fillStyle='#e9dcc0';c.beginPath();c.ellipse(-34+sin(u*5+i)*8,-78-u*44,5+u*11,4+u*8,0,0,TAU);c.fill()}}
   c.restore();
  }});
 }
 const picture=()=>{try{return '<img class="quan1500anh" alt="" src="'+cart().toDataURL()+'">'}catch{return ''}};
 G.QQuan1500=Object.freeze({picture,enter,street,receipt,total,SPOT,MENU,N,KEY,get ready(){return total()>=N.least},get stock(){return kho.co.slice()},get active(){return !!on},get opened(){return kho.dem>0},
  get state(){return on&&{phase:on.phase,seats:on.seats.map(s=>s&&{m:s.m,t:s.t,eat:s.eat}),served:on.served,done:on.done,guests:on.guests,coins:on.coins}},add(a){kho.co=kho.co.map((n,i)=>min(N.cap,n+(a[i]|0)));save()}});
})();
