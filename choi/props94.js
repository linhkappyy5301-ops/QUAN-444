// Quận 444 · Hàng quán dưới chân trạm phát.
// Bake in world units once. The street owns visibility, depth, lights and collision.
(()=>{
 'use strict';
 const G=globalThis,P=G.Q90Block,K=G.Q4KHOI;
 if(!P||!K||K.OFF)return;
 const {mesh,canvas,clad,pts,glow}=P;
 const active=()=>P.live()&&P.art();
 const ink='#0c101c',iron='#332937',copper='#a36841',warm='#ffd682',bone='#fff3cc';
 const fill=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function oval(g,x,y,w,h,c){
  g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=c;g.fill();
 }
 function brass(g,x,y,w,h,colors){
  const s=g.createLinearGradient(x,0,x+w,0);
  colors.forEach((c,i)=>s.addColorStop(i/(colors.length-1),c));
  fill(g,x,y,w,h,s)
 }
 const bank=new Map();
 function stamp(key,x,y,w,h,left,up,paint){
  let img=bank.get(key);
  if(!img){
   img=canvas(w*2,h*2);
   const g=img.getContext('2d');g.scale(2,2);g.lineJoin='round';
   paint(g,mesh(g,[left,up]));bank.set(key,img)
  }
  const [u,v]=pr(x,y);
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(img,u-left,v-up,w,h);ctx.restore();
 }
 function stool(g,{block:B,v},x,y,blue){
  const [s,m,e,hi]=blue?['#142230','#24515d','#418280','#8bc9ba']:['#47161d','#992d1e','#d35631','#ffb261'];
  const [u,k]=v(x+6,y+6,0);
  oval(g,u+1,k+1,10,5, '#040a17a8');
  for(const j of [1,10])for(const a of [9,1]){
   B(x+a,y+j,0,2.2,2,13,ink,s,m);
   B(x+a,y+j,2,1,2,10,s,m,e)
  }
  B(x+1,y,4,2,11,1.5,s,m,e);B(x,y+10,5,11,2,1.4,s,m,e);
  B(x,y,11,12,12,3,s,m,e);
  B(x+1,y+1,14,10,9,.8,m,e,e);B(x+1,y+10,14,10,1,1,m,e,hi);
  B(x+5,y+4,14,2,3,1,m,s,s)
 }
 function refuse(g,{v}){
  const [u,k]=v(14,14,0);
  glow(g,u,k,25,13,'#020410',.96);
  for(const [x,y,m,l] of [[21,9,'#303549','#657181'],[8,12,'#213339','#62766e'],[17,21,'#262333','#735751']]){
   const [a,b]=v(x,y,0);
   g.save();g.translate(a,b);
   oval(g,0,1,11,4,'#050914c7');
   pts(g,[[-9,0],[-11,-7],[-9,-13],[-4,-18],[3,-20],[8,-16],[11,-7],[8,-1],[2,1]],ink);
   pts(g,[[-9,-6],[-9,-12],[-4,-17],[2,-19],[7,-15],[9,-8],[5,-10],[1,-4],[-5,-3]],m);
   pts(g,[[-6,-10],[-6,-13],[-1,-17],[-3,-11]],l);
   pts(g,[[2,-18],[6,-14],[4,-10]],l);
   pts(g,[[-4,-18],[-6,-23],[0,-21],[5,-24],[2,-17]],m);
   fill(g,-4,-19,7,1.5,copper);
   fill(g,-3,-19,3,1,warm);
   g.restore()
  }
  for(const [x,y] of [[3,19],[7,22],[26,21],[27,18],[17,26]]){
   const [a,b]=v(x,y,0);fill(g,a,b,4,1.6,x%3?'#91715c':'#736d52')
  }
 }
 function cargo(g,{block:B,v}){
  glow(g,...v(23,21,0),37,19,'#040817',.92);
  for(const y of [0,18,36])B(1,y,0,44,4,4,ink,'#633729',copper);
  for(let i=0;i<6;i++)B(i*8,0,4,6,40,2,iron,'#6c4933',i%2?copper:'#84583f');
  const top=clad(4,'#455052af','#56686696'),side=clad(5,'#171d24ab','#151625cf');
  B(2,2,6,41,36,17,side,side,top);
  for(const x of [9,33]){
   B(x,2,23,3,36,1,ink,iron,'#bd8557');
   B(x,38,6,3,1,18,ink,copper,warm);B(x-.5,39,11,4,1,4,ink,'#cbbc95',bone)
  }
  B(3,20,23,39,2,1,ink,copper,'#d7ad65');
  B(17,38,10,10,1,8,iron,'#c5b688',bone);
  for(const x of [19,21,24])B(x,39,12,1,1,4,ink,ink,iron);
 }
 for(const [kind,paint] of [['trash',refuse],['pallet',cargo]]){
  const orig=Q4_DRAW[kind];
  Q4_DRAW[kind]=function(b,t){
   if(!active())return orig(b,t);
   stamp(kind,b.x,b.y,97,78,20,40,paint)
  }
 }
 const bareStool=q4Stool;
 q4Stool=function(x,y,c){
  if(!active())return bareStool(...arguments);
  const blue=c==='#2f74b8';
  stamp('seat'+blue,x,y,34,34,9,18,(g,M)=>stool(g,M,0,0,blue))
 };
 function bowl(g,[u,w]){
  oval(g,u,w+1,6,2,'#140e17b5');oval(g,u,w-1.4,4.3,3.1,'#715753');
  oval(g,u,w-2,4.5,2.4,'#e6b77f');oval(g,u,w-3,4.7,2.1,bone);
  oval(g,u,w-3,3.6,1.5,'#bc5725');fill(g,u-1,w-4,2,2,'#8aaf37');
  pts(g,[[u,w-3],[u+5,w-10]],warm,.9);pts(g,[[u,w-3],[u+7,w-9]],'#ffcc7a',.8)
 }
 function table(g,M){
  const {block:B,v,panel}=M;
  const [u,k]=v(18,14,0);
  glow(g,u+2,k,44,18,'#050817',.94);
  stool(g,M,37,7);stool(g,M,-15,3);
  // Low, folding, stainless steel. Negative space between splayed legs.
  for(const y of [1,20]){
   for(const j of [1,30]){
    const a=v(j,y,0),b=v(33-j,y,25);
    pts(g,[a,b],ink,3.8);pts(g,[a,b],y===20?'#ba9271':'#695355',1.9)
   }
   B(1,y,10,31,2,1.4,ink,iron,copper);
  }
  B(0,0,23,34,23,4,iron,'#705349','#957863');
  panel([0,0,28],[34,0,28],[0,23,28],(c,w,h)=>{
   brass(c,0,0,w,h,['#744c37','#d79b5e','#efd192','#997862','#bda184','#78696a']);
   for(let i=0;i<28;i++)fill(c,hash(i,3)*28,hash(i,6)*21,6,.65,i%2?'#ffddb949':'#29142631')
  });
  B(0,22,26,34,1.2,1.5,ink,copper,'#ffe4aa');
  bowl(g,v(9,14,28));bowl(g,v(25,11,28));
  B(16,3,28,4,4,8,iron,'#9d2216','#e84618');B(16,3,36,4,4,2,copper,warm,bone);
  B(16,12,28,5,7,4,'#583b34','#db9864','#ffe4c3');
  stool(g,M,4,26,true);stool(g,M,21,28)
 }
 function grill(g,{block:B,v}){
  const [u,k]=v(13,9,31);
  glow(g,u,k+29,30,12,'#040718',.95);
  for(const x of [1,22])for(const y of [1,14])B(x,y,0,3,3,19,ink,'#57433a',copper);
  B(0,0,6,26,17,2,ink,iron,copper);
  B(0,0,16,26,17,16,ink,'#43292a','#6e1814');
  for(let i=2;i<25;i+=4)B(i,17,21,2,1,5,ink,'#f25215','#ffba3c');
  for(let i=1;i<80;i++){
   const x=hash(i,81)*24,y=hash(i,82)*14;
   B(x,y,32,2,2,1,iron,copper,['#66111a','#ff6210','#fabb51','#e4360b'][i%4])
  }
  for(let i=1;i<26;i+=4)B(i,0,33,1,17,1,ink,iron,'#db7850');
  for(let j=0;j<3;j++){
   B(1+j*8,3+j,34,6,10,2,iron,'#7b2812','#c97428');
   for(let b=0;b<3;b++)B(1+j*8,4+j+b*3,36,5,1,.3,iron,iron,'#581811');
  }
  B(0,16,29,26,2,3,ink,iron,copper);B(1,18,30,24,1,1,ink,'#f8a33b','#ffffa2');
  g.globalCompositeOperation='lighter';
  glow(g,u,k,36,25,'#ff4c0f',.49);glow(g,u+3,k+10,16,5,'#ff450b',.69)
 }
 const com=Q4_DRAW.com;
 Q4_DRAW.com=function(b,t){
  if(!active())return com(b,t);
  const {x,y,w,d,h}=b,Y=y+d,gx=x+11,gy=Y+22;
  K.house(x,y,w,d,h,{floors:1,seed:b.seed,col:'#845847',sign:'CƠM SƯỜN · BÌ · CHẢ',
   signBg:'#7a1d1a',shop:'open',awning:'#8f2f2c',stripe:'#e8ddcf',tank:false},t);
  stamp('table',x+w*.53,Y+24,110,85,33,44,table);
  stamp('grill',gx,gy,106,87,36,58,grill);
  // Preserve the original kitchen's smoke source.
  if(Q4.smoke.length<14&&q4R()<.2)Q4.smoke.push({x:gx+13,y:gy+8,t:0,max:1.6+q4R()});
  for(const s of Q4.smoke){
   const q=pr(s.x+Math.sin(s.t*3)*4,s.y,34+s.t*34);
   ctx.fillStyle='rgba(200,200,205,'+(.22*(1-s.t/s.max))+')';ctx.beginPath();ctx.arc(q[0],q[1],3+s.t*5,0,7);ctx.fill()
  }
 };
 function speaker(g,w,h){
  const x=w/2;
  brass(g,0,0,w,h,['#3a1e1d','#905541','#37222b']);
  fill(g,2,2,w-4,h-4,'#130f16');
  for(let i=4;i<h-3;i+=2.5)fill(g,2,i,w-4,.65,'#a5785788');
  for(const [y,r] of [[h*.25,w*.20],[h*.66,w*.38]]){
   for(const [f,c] of [[1,copper],[.91,ink],[.75,'#463535'],[.52,'#1f1724'],[.3,'#915641']])oval(g,x,y,r*f,r*f,c);
   oval(g,x-1.2,y-1.4,1.4,1.2,warm)
  }
  for(const i of [2,w-3])for(const y of [2,h-4])fill(g,i,y,1,1.5,warm)
 }
 function radio(g,M,w,d,h){
  const {block:B,panel,v}=M;
  const brassEdge='#e4af72',mint='#71e6bb',accent='#234b49',pink='#ee6c39';
  B(0,0,0,w,d,h,clad(5,'#09101dd2','#0b1116b6'),clad(4,'#132d30ab','#151422aa'),clad(6,'#192028aa','#0912168a'));
  for(const y of [3,d*.5,d-8])B(-3,y,0,4,5,h,ink,iron,copper);
  for(const z of [4,40,107,h-6])B(-4,-1,z,5,d,4,iron,copper,brassEdge);
  for(const y of [d-31,d-24]){
   B(-6,y,4,5,4,h-4,'#423339',copper,brassEdge);
   for(let z=20;z<h;z+=31)B(-7,y-1,z,6,6,4,'#896141',iron,brassEdge)
  }
  for(const x of [0,w-8]){
   B(x,d,0,8,4,h,ink,'#704739',brassEdge);
   B(x+1,d+4,0,2,1,h,iron,copper,brassEdge);
   for(const z of [4,50,100,h-9])B(x-1,d,z,10,6,5,ink,iron,copper)
  }
  // Frequency rack in the door, acoustic baffles and twin stacked speaker boxes.
  B(41,d,0,w-82,5,102,ink,'#181c27',copper);
  for(const x of [42,w-47])B(x,d+5,1,4,3,100,ink,copper,brassEdge);
  const [x0,y0]=v(w/2,d+8,61);
  for(let j=0;j<8;j++){
   B(48,d+5,4+j*4,w-96,4,3,ink,'#434043','#71615a');
  }
  B(48,d+5,39,w-96,2,52,iron,'#15403a',brassEdge);
  glow(g,x0,y0,43,54,'#43b59d',.6);
  for(let i=0;i<10;i++){
   const hh=6+hash(i,5)*22;
   B(51+i*5,d+8,44,2.5,1,hh,ink,mint,bone);
   B(51+i*5,d+8,47+hh,2.5,1,2,ink,warm,bone);
   B(51+i*5,d+8,78,1,1,i%3?4:8,ink,mint,mint)
  }
  B(0,d+4,0,w,9,5,ink,iron,'#78614b');B(37,d+13,0,w-74,8,2,ink,iron,copper);
  for(const x of [11,w-39]){
   B(x,d,9,28,10,49,ink,speaker,brassEdge);
   B(x,d,61,28,6,34,iron,'#12202a',brassEdge);
   for(let i=0;i<4;i++){
    const col=i%3?'#e78234':mint;
    B(x+3+i*6,d+6,66,4,1,23,copper,col,bone);
    B(x+3+i*6,d+6,66,1,1,22,copper,bone,bone)
   }
   for(const z of [67,83])B(x,d+7,z,27,2,3,ink,'#724438',copper);
   glow(g,...v(x+14,d+8,76),27,34,'#ffa63d',.23)
  }
  // Recessed enamel lettering and a real overhanging cornice.
  B(-2,d-1,98,w+4,14,7,ink,'#724438',brassEdge);
  B(5,d+3,106,w-10,10,30,iron,(c,W,H)=>{
   brass(c,0,0,W,H,['#0f252a',accent,'#071a1f']);
   for(const y of [1,H-2])fill(c,0,y,W,1.5,copper);
   for(const x of [4,W-6])for(let j=0;j<4;j++)fill(c,x,6+j*5,2,2,warm);
   c.font='bold 20px QUI,sans-serif';c.textAlign='center';c.textBaseline='middle';
   for(const [y,col] of [[2,ink],[0,'#c7ffe7']]){
    c.fillStyle=col;c.fillText('TRẠM RADIO 444',W/2,H/2+y,W-20)
   }
  },copper);
  for(const z of [105,136])B(3,d+13,z,w-6,2,1,ink,mint,bone);
  B(-5,-4,h-6,w+10,d+14,7,iron,accent,clad(4,'#1a2431a8','#14142b8a'));
  B(-5,d+10,h-5,w+10,2,2,ink,copper,brassEdge);
  for(let j=0;j<3;j++){
   B(11+j*25,58,h,21,26,14,iron,accent,copper);
   for(let k=0;k<5;k++)B(13+j*25+4*k,60,h+14,2,22,1,iron,iron,'#272129')
  }
  B(w-60,14,h,43,43,5,ink,iron,clad(4,'#482d29ae','#3d46489c'));
  for(const x of [w-57,w-24])for(const y of [15,48])B(x,y,h+5,5,5,3,ink,copper,brassEdge);
  for(let i=0;i<160;i++){
   const x=hash(i,2)*w,y=hash(i,3)*12;
   const [u,z]=v(x,d+12,30+y*5);
   fill(g,u,z,1+hash(i,5)*4,1,i%2?'#88775544':'#17111344')
  }
  const [a,b]=v(32,28,h+31);
  B(30,26,h,4,4,26,iron,copper,brassEdge);
  g.save();g.translate(a,b);g.rotate(-.52);
  oval(g,0,0,20,12,iron);oval(g,0,-2,20,10,'#9b8f80');oval(g,0,-3,17,8,'#5f5959');
  pts(g,[[0,0],[0,-16]],brassEdge,2);oval(g,0,-16,3,3,pink);
  g.restore();
  g.globalCompositeOperation='lighter';glow(g,...v(w/2,d+12,118),85,31,'#68edb8',.17)
 }
 const oldRadio=Q4_DRAW.radio;
 Q4_DRAW.radio=function(b,t){
  if(!active())return oldRadio(b,t);
  const {x,y,w,d,h}=b,ax=x+w-38,ay=y+34;
  stamp('radio'+[w,d,h].join('/'),x,y,w+112,h+191,29,h+100,(g,M)=>radio(g,M,w,d,h));
  // Existing antenna height, radio signal and obstruction wire.
  const top=q4Lattice(ax,ay,h,150,16,'#a3876b');
  for(let k=0;k<3;k++){
   const r=(t*38+k*40)%120;ctx.strokeStyle='rgba(166,250,155,'+(.35*(1-r/120))+')';ctx.lineWidth=1.5;
   ctx.beginPath();ctx.arc(top[0],top[1],r,Math.PI*1.1,Math.PI*1.9);ctx.stroke()
  }
  const on=Math.sin(t*4)>0;light(top[0],top[1],on?26:12,on?'#ff3b3b88':'#ff3b3b33');
  ctx.fillStyle=on?'#ff5050':'#7a2020';ctx.fillRect(top[0]-2,top[1]-2,4,4);
  q4Wire([ax,ay,h+60],[x+4,y+d,h],'#1b1f22',8)
 };
})();
