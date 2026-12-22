// Quận 444 • Sau cơn mưa. World units, same orthographic basis as pr().
// A mesh is flattened once per lot, never per frame. Gameplay owns the lot.
(()=>{
 'use strict';
 const G=globalThis,src='assets/ngo90.webp',A=IX*IZOOM,B=IY*IZOOM,C=IZ*IZOOM;
 const art=()=>G.Q4SG?.img(src),live=()=>player&&Q4.spec&&!G.Q444StreetHub?.active&&(ldAccepted||G.Q59Tap?.active);
 const still=()=>G.Q4J?.state?.reduce||media?.matches,media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
 const r=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const pts=(g,ps,col,stroke=0)=>{g.beginPath();for(const p of ps)g.lineTo(...p);
  if(stroke){g.lineWidth=stroke;g.strokeStyle=col;g.stroke()}else{g.closePath();g.fillStyle=col;g.fill()}};
 function grad(g,w,h,top,bot){let l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,top);l.addColorStop(1,bot);r(g,0,0,w,h,l)}
 const lamps=new Map();
 function glow(g,x,y,w,h,c,a=1){
  let n=lamps.get(c);
  if(!n){
   n=canvas(160,160);const pen=n.getContext('2d'),k=pen.createRadialGradient(80,80,0,80,80,80);
   for(const [i,m] of [[0,'ff'],[.16,'bf'],[.49,'52'],[.77,'10'],[1,'00']])k.addColorStop(i,c+m);
   r(pen,0,0,160,160,k);lamps.set(c,n);
  }
  let q=g.globalAlpha;g.globalAlpha*=a;g.drawImage(n,x-w,y-h,w*2,h*2);g.globalAlpha=q;
 }
 // Strict UV insets avoid bleeding across the 3 × 3 material sheet.
 const tiles=[];
 function tile(k){
  if(tiles[k])return tiles[k];
  const im=art();if(!im)return null;
  const w=im.naturalWidth/3,h=im.naturalHeight/3,n=canvas(272,272),g=n.getContext('2d');
  g.imageSmoothingQuality='high';
  g.drawImage(im,w*(k%3)+4,h*Math.floor(k/3)+4,w-8,h-8,0,0,n.width,n.height);
  return tiles[k]=n;
 }
 function repeat(g,id,x,y,w,h,size,a){
  const im=tile(id);if(!im||w<=0||h<=0)return;
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.globalAlpha*=a;
  for(let j=0;j*size<h;j++)for(let i=0;i*size<w;i++){
   g.save();g.translate(x+(i+i%2)*size,y+(j+j%2)*size);
   g.scale(i%2?-1:1,j%2?-1:1);g.drawImage(im,0,0,size+.7,size+.7);g.restore()
  }g.restore()
 }
 function floor(g,w,h,id){
  if(!live()||!art()||G.Q81Atlas?.maps[id])return;
  const market=['cho','bat','kho'].includes(id),port=['kho','bat','cau'].includes(id);
  const y=h/2-121;
  g.save();
  repeat(g,6,0,0,w,h,217,.18);
  if(!stage){
   repeat(g,port?7:market?6:8,0,y,w,242,port?182:market?281:238,port?.19:.17);
   for(const s of [-1,1]){
    const v=h/2+128*s;
    r(g,0,v-8,w,16,'#080c13c0');
    for(let x=0;x<w;x+=44){
     const warm=hash(x,s)>.77;
     r(g,x,v-6,43,10,warm?'#8d563b':'#525354');r(g,x,v-6,43,2,warm?'#c98e5f':'#b6b59d88');
     r(g,x,v+3,43,4,'#221c26');
     if(port)for(let n=0;n<2;n++)r(g,x+8+n*27,v-3,2,3,'#120c12');
    }
   }
  }
  r(g,0,0,w,h,stage?'#071a2932':port?'#3218291a':market?'#28112221':'#06162a24');
  if(!stage&&!port&&!market){
   for(let x=4;x<w;x+=132){
    for(let j=0;j<2;j++)r(g,x,h/2+j*6,72,2.3,'#d5ad6452');
    for(let m=0;m<20;m++)r(g,x+hash(x,m)*65,h/2+hash(m,x)*8,6,2,'#14192699')
   }
  }
  // Fallen petals, fragments and moss gather at kerbs, never in long rows.
  for(let n=0;n<95;n++){
   let x=hash(n,82)*w,v=hash(n,81)>.5?h-14:9;
   if(n%3)v=h/2+(n%2?-1:1)*139;
   glow(g,x,v,48,18,'#080c14',.45);
   for(let j=0;j<9;j++)r(g,x+hash(n*10+j,12)*33-17,v+hash(j,n)*16-8,2+hash(n,j)*4,1.7,
    (stage?['#82b7a455','#19252288','#97fbd225']:['#ffb4748c','#a8483785','#88814488','#15160daa'])[j%3])
  }
  g.restore()
 }
 function ink(g,R,at){
  if(!live()||!art())return;
  let w=R.x1-R.x0,h=R.y1-R.y0;
  const id=Q4.spec.theme,market=['cho','bat','lan88','cho81'].includes(id),cold=stage||id==='da88'||id==='lanh';
  g.save();g.transform(A,-B*ID,B,A*ID,...at(0,0));g.beginPath();g.rect(0,0,w,h);g.clip();
  const l=g.createLinearGradient(0,0,0,h);
  for(const [v,a] of [[0,'c2'],[.21,'12'],[.4,'00'],[.72,'00'],[1,'91']])l.addColorStop(v,'#060d19'+a);
  r(g,0,0,w,h,l);
  for(const b of buildings){
   if(!b.w||!b.d||!b.h||b.solid===false||b.lw||b.sgActor)continue;
   const x=b.x-R.x0,y=b.y-R.y0+b.d,sh=Math.min(114,(G.Q4KHOI?.visualHeight(b)||b.h)*.51);
   const d=x>w*.7?-sh*.53:sh*.53;
   pts(g,[[x,y-b.d],[x+b.w,y-b.d],[x+b.w+d,y-b.d+sh],[x+b.w+d,y+sh],[x+d,y+sh],[x,y]],'#02051362');
   glow(g,x+b.w/2,y+4,b.w*.9+10,38,'#010410',.83);
  }
  const tones=cold?['#33c5c6','#a78cf2']:market?['#ff923a','#e84022']:['#ffb456','#429d96'];
  g.globalCompositeOperation='lighter';
  for(let x=31,j=0;x<w;x+=202,j++){
   const c=tones[j%2];
   glow(g,x,45,154,204,c,.30);glow(g,x,12,65,139,c,.34);
   for(let i=0;i<38;i++)r(g,x+hash(i,x)*28-18,hash(x,i)*115,2+hash(i,j)*16,1.6,c+'40');
  }
  for(let x=68;x<w;x+=252)glow(g,x,h,88,112,tones[0],.2);
  g.restore()
 }
 // Each parallelogram carries the basis vectors of the corresponding plane.
 // In particular the roof slopes and the return wall are not screen rectangles.
 function mesh(g,origin){
  const v=(x,y,z)=>[origin[0]+x*A+y*B,origin[1]+(y*A-x*B)*ID-z*C];
  function panel(p,u,d,draw){
   const [x,y]=v(...p),[a,b]=v(...u),[c,e]=v(...d);
   const w=Math.hypot(...u.map((r,i)=>r-p[i])),h=Math.hypot(...d.map((r,i)=>r-p[i]));
   if(!w||!h)return;
   g.save();g.transform((a-x)/w,(b-y)/w,(c-x)/h,(e-y)/h,x,y);
   if(typeof draw==='string')r(g,-.32,-.32,w+.64,h+.64,draw);else draw(g,w,h);
   g.restore()
  }
  function block(x,y,z,w,d,h,c,f,t){
   panel([x,y,z+h],[x,y+d,z+h],[x,y,z],c);
   panel([x,y+d,z+h],[x+w,y+d,z+h],[x,y+d,z],f);
   panel([x,y,z+h],[x+w,y,z+h],[x,y+d,z+h],t);
  }
  return {v,panel,block};
 }
 function clad(k,a,b){
  return (g,w,h)=>{
   g.drawImage(tile(k),-.4,-.4,w+.8,h+.8);grad(g,w,h,a,b);
  }
 }
 const black='#0a0d16',bronze='#524035',rust='#9f5837',edge='#d59a5c';
 // Keep the address independent of simulation RNG. Shop signs on the same
 // block can have different hands, products, materials and opening hours.
 const paints={
  fish:   ['#193843','#e2d8ad','#376358'],
  cafe:   ['#783228','#ffe3a0','#1d4140'],
  bakery: ['#ce9a52','#582620','#742c20'],
  record: ['#154245','#f4bb66','#603329'],
  fruit:  ['#a93720','#ffdb83','#3f5738'],
  food:   ['#973422','#ffecbd','#614128'],
  shop:   ['#24504b','#ecc473','#773d24'],
  barber: ['#adaa87','#7b251b','#274546'],
  photo:  ['#203746','#f8e6c6','#3b5854'],
  pawn:   ['#6c2926','#f9c251','#403833'],
  home:   ['#283c4d','#d4d1b3','#523e39'],
  steel:  ['#27313b','#d6b06e','#242832']
 };
 const tenants=[['CÀ PHÊ VỢT','cafe'],['BÁNH MÌ','bakery'],['ĐĨA NHẠC','record'],
   ['MÌ GÕ','food'],['CHÈ BA MÀU','fruit'],['HỚT TÓC','barber'],['ĐẠI LÝ BIA','shop']];
 function address(b,far){
  const k=b.kind,n=Math.floor(hash(b.x,b.y)*9949),row=b.ho;
  const closed=['warehouse','cabinet','container','pump','shut'].includes(k);
  let name=b.sign||row?.sign,trade='shop';
  // The mission generator assigns zone signs even to named services.
  if(k==='photo'){name='RỬA ẢNH';trade='photo'}
  else if(k==='pawn'){name='CẦM ĐỒ';trade='pawn'}
  else if(k==='chungcu'){name='CHUNG CƯ 444';trade='home'}
  else if(closed)trade='steel';
  else if(!name){
   if(row?.shop==='gate'||far){trade='home'}
   else if(!row){
    if(b.x<0){name='CÀ PHÊ VỢT';trade='cafe'}
    else if(b.y>800){trade='home'}
    else {name='ĐÁ CÂY';trade='steel'}
   }
   else [name,trade]=tenants[n%tenants.length]
  }else if(name==='SẠP CÁ')trade='fish';
  else if(/TRÁI|MÍA/.test(name))trade='fruit';
  else if(/CƠM|PHỞ/.test(name))trade='food';
  else if(/HỚT/.test(name))trade='barber';
  else if(/KARAOKE/.test(name))trade='record';
  else if(/PHOTO/.test(name))trade='photo';
  else if(/TRỌ/.test(name))trade='home';
  else if(/VÀNG/.test(name))trade='pawn';
  else if(/KHO|VẮNG/.test(name))trade='steel';
  return {name,trade,n,colors:paints[trade],shut:closed||trade==='steel'||row?.shop==='shutter',far};
 }
 const deep='#120f19',bone='#e6cf96';
 function letter(g,t,x,y,max,size,c,slant=0){
  g.save();g.translate(x,y);g.transform(1,0,slant,1,0,0);
  g.textAlign='center';g.textBaseline='middle';g.font='800 '+size+'px "Q444 Ben Tau Punk", "Q444 Ben Tau", QUI, sans-serif' ;
  g.fillStyle=c;g.fillText(t,0,0,max);g.restore()
 }
 function wear(g,w,h,n,count){
  for(let i=0;i<count;i++){
   const x=hash(i,n)*w,y=hash(n,i)*h;
   r(g,x,y,1+hash(i+4,n)*4,1+hash(i,n+4)*1.4,i%3?'#180f1a39':'#eab46a3a')
  }
 }
 function enamel(a){
  return (g,w,h)=>{
   const {trade,name,n,colors:[bg,fg]}=a;
   const steel=trade==='steel',light=trade==='barber'||trade==='bakery',photo=trade==='photo';
   const tilt=steel||trade==='home'?0:-(.04+(n%3)*.065);
   const size=Math.min(h*.81,Math.max(15,w/(name.length*.49+.9)));
   r(g,-2,-2,w+4,h+6,'#0c0b11e6');
   r(g,0,0,w,h,bg);
   if(photo)for(let j=0;j<3;j++)r(g,2+j*3,0,3,h,['#b4522a','#d59543','#72916f'][j]);
   for(const y of [1,h-2])r(g,1,y,w-2,1,steel?'#634a3c':fg+'9c');
   for(const x of [4,w-(steel?6:17)]){
    if(steel){for(let j=0;j<3;j++)pts(g,[[x-1,3+6*j],[x+3,3+6*j],[x,6+6*j],[x-4,6+6*j]],fg)}
    else if(w>150)pts(g,[[x-3,h/2],[x+7,h/2-3],[x+16,h/2],[x+7,h/2+3]],fg);
   }
   // Leave the two exposed bulbs clear of the first and last letters.
   const room=w-(w>150?42:Math.min(38,w*.32)),cx=photo?w/2+2:w/2;
   g.save();g.translate(cx,h*.52);g.transform(1,0,tilt,1,0,0);
   g.textAlign='center';g.textBaseline='middle';g.font=G.V10Ink.titleFont(size);
   G.V10Ink.title(g,name,0,0,room,light);
   g.restore();
   wear(g,w,h,n,Math.round(w*.45));
   for(let i=0;i<8;i++)r(g,hash(i,n)*w,i%2?h-1:0,2+hash(i+5,n)*5,1.5,'#31201cc9');
   grad(g,w,h,'#ffe3a71a','#21131e25')
  }
 }
 function grille(g,w,h,n){
  r(g,0,0,w,h,'#0f1822');
  const spacing=w/Math.max(4,Math.round(w/10));
  for(let i=0;i<w-1;i+=spacing){
   r(g,i,0,spacing*.68,h,'#283331');
   r(g,i,0,1,h,'#746353');
   for(let y=h-12;y>15;y-=18)pts(g,[[i,y],[i+spacing*.58,y-7],[i,y-15]],'#8c7252',1.3);
  }
  for(const y of [h-24,h-43,h-6])r(g,0,y,w,2,'#574735');
  r(g,w*.46,h-42,4,5,'#cc9a4d');wear(g,w,h,n,85)
 }
 function vine(g,x,y,n,h){
  for(let i=0;i<5;i++){
   const count=2+Math.floor(hash(n,i)*h/4);
   for(let j=count;j>=0;j--){
    const dx=x+4*i+Math.round(6*hash(j+n,i))-3,dy=y+j*4;
    r(g,dx,dy,4,6,'#101e1c');r(g,dx-2,dy,5,3,i%2?'#455228':'#294032');
    r(g,dx-2,dy,3,1,j<2?'#af943f':'#617339');
    if(j<2&&(i+n)%3===1)r(g,dx+2,dy,3,3,'#b63848')
   }
  }
 }
 function upper(g,w,h,n){
  if(n%3===1){clad(1,'#111e2a55','#18222a4b')(g,w,h);return}
  const paint=['#385452','#765d43','#764633','#454048'][n%4];
  // Old plaster, two window shutters and breeze blocks under the eaves.
  clad(5,paint+'d5',paint+'b1')(g,w,h);
  wear(g,w,h,n,Math.round(w*1.5));
  for(let x=5;x<w-9;x+=11){
   r(g,x,6,9,9,deep);r(g,x,10,9,1.5,paint);r(g,x+4,6,1.5,9,paint);
   r(g,x,15,9,1,'#cead6f72')
  }
  const u=Math.floor(w*.42),v=Math.min(h*.55,65),x=Math.floor((w-u)*(n%2?.38:.62)),y=h-v-27;
  r(g,x-4,y-4,u+8,v+8,'#2d2724');r(g,x,y,u,v,n%4?'#513622':'#17222e');
  if(n%4)glow(g,x+u*.46,y+v*.41,u*.76,v*.65,'#eda83d',.68);
  for(const t of [-1,1]){
   const a=t===-1?x-17:x+u+2;
   r(g,a,y-2,15,v+3,'#382627');
   for(let f=0;f<v-3;f+=5){r(g,a+1,y+f,13,4,bronze);r(g,a+1,y+f,13,1,'#aa7540')}
  }
  for(let i=1;i<4;i++){
   r(g,x+i*u/4,y,i===2?3:1.5,v,'#21191d');r(g,x,y+i*v/4,u,2,'#21191d')
  }
  r(g,x-5,y+v,u+9,4,'#886342');
  grad(g,w,h,'#04102469','#03081821');
  if(n%2)vine(g,w-25,17,n,29)
 }
 function garland(g,w,h,n,fruit){
  // Uneven hanging lamps or fruit bags inside the hall.
  const y=Math.max(33,h-114),count=Math.floor(w/27);
  for(let i=0;i<count;i++){
   const x=14+Math.floor((w-29)*i/(count-1)),v=y+10+Math.floor(hash(n,i)*20);
   r(g,x,14,1,v-14,deep);
   if(fruit){
    for(let q=0;q<7;q++){
     const dx=x+Math.round(10*hash(i,q))-6,dy=v+q*2;
     r(g,dx-1,dy-1,6,6,'#36311a');r(g,dx,dy,5,4,q%2?'#9c8626':'#6e7a2f');
     r(g,dx+1,dy,2,1,'#d29e42')
    }
   }else{
    const tone=i%2?'#ff863b':'#ffbd65';
    r(g,x-4,v-3,8,16,'#83301c');r(g,x-6,v,12,10,'#be471c');r(g,x-3,v-1,6,11,tone);
    r(g,x-1,v,2,9,'#ffe5a9');r(g,x,v+12,1,8,'#97382a');glow(g,x,v+6,21,22,tone,.53)
   }
  }
 }
 // Pencil on scrap card. Small digits have their own strokes and angles.
 function price(g,right){
  g.save();g.rotate(right?.11:-.14);
  r(g,-1,0,2,9,bronze);r(g,-11,-11,22,14,'#48251d');
  pts(g,[[-11,-10],[11,-11],[11,2],[6,2],[5,1],[4,2],[-10,2]],'#e9cf95');
  const ink='#892817';
  g.lineCap='round';g.lineJoin='round';
  pts(g,[[-8,-6],[-5,-9],[-6,-1]],ink,1.6);
  pts(g,right?[[2,-9],[-2,-9],[-3,-6],[0,-6],[1,-5],[0,-2],[-3,-1]]:[[0,-9],[-2,-8],[-3,-3],[-2,-1],[0,-1],[2,-5],[2,-8],[0,-9]],ink,1.45);
  pts(g,[[5,-9],[4,-1]],ink,1.6);pts(g,[[9,-7],[4,-4],[8,-1]],ink,1.55);
  g.restore()
 }
 function tabby(g,x,y){
  // One sleepy cat by the dock, kept on the counter, never in the lane.
  const rows=['.........a...a','...baaa..aa.aa','..aaabbbaababa','.abaabbbaaaaaa','aabaabbaaaccac','aaaaaaaabbddda','abaaaadddaadd.','.bbbbdddd.dd..'];
  const palette={a:'#bb6331',b:'#682e1f',c:deep,d:'#dfb67a'};
  r(g,x,y,21,2,'#140e19');
  for(let i=0;i<rows.length;i++)for(let j=0;j<rows[i].length;j++){
   const col=palette[rows[i][j]];
   if(col)r(g,x+j*1.5,y-12+i*1.5,1.65,1.7,col)
  }
 }
 function stock(g,w,h,a,j){
  const {n,trade,colors:[bg,fg,paint]}=a;
  const cx=w/2,base=h-4,door=trade==='home'||a.shut;
  // An inset court and a different grille on each side of the doorway.
  if(door){
   if(a.shut&&j===0)clad(2,'#10132058','#070d19a2')(g,w,h);
   else grille(g,w,h,n);
   if(!a.far&&h>96){
    const x=j?w-25:7;
    r(g,x,44,16,10,'#172635');r(g,x+1,45,14,8,'#235068');
    letter(g,String(14+n%122)+(j?'B':''),x+8,49,13,8,'#cae2c5');
    if(n%2&&w>100){
     g.save();g.translate(w*.7,h*.55);g.rotate(-.08);
     r(g,-7,-11,15,20,'#b6986e');r(g,-6,-9,13,5,'#7b3023');
     for(let t=0;t<4;t++)r(g,-5,-1+t*2,8+t%2*3,1,'#443838');
     r(g,-4,-13,8,4,'#b4a177b0');g.restore()
    }
   }
   return
  }
  const warm=trade!=='barber'&&trade!=='photo';
  const key=warm?'#efa04f':'#8de0db';
  // Recessed stalls. The old material is only a shadowed back wall.
  const sx=19+Math.floor(hash(n,j)*92);
  g.drawImage(tile(0),sx,44,154,199,0,0,w,h);
  r(g,0,0,w,h,warm?'#1b0d16a1':'#102135b8');
  glow(g,cx,h*.38,w*.8,h*.74,key,.29);
  for(const x of [4,w-12]){
   r(g,x,0,8,h,paint);r(g,x+1,0,1,h,'#dec28c88');
   for(let y=20;y<h;y+=8){r(g,x+2,y,5,2,'#0d1422af');r(g,x+2,y,5,1,'#ccad7355')}
  }
  const shelf=(x,y,u)=>{
   r(g,x,y,u,4,'#23131b');r(g,x,y,u,1.4,'#b87b42')
  };
  if(trade==='barber'){
   // Blue enamel mirror, headrest and the scuffed seat of a barber chair.
   r(g,cx-16,base-67,32,43,'#8c7350');r(g,cx-14,base-65,28,39,'#457278');
   pts(g,[[cx-13,base-34],[cx+4,base-63],[cx+10,base-63],[cx-8,base-34]],'#8a9f92');
   shelf(14,base-25,w-28);
   r(g,cx-3,base-16,6,15,black);r(g,cx-11,base-3,22,3,'#523839');
   r(g,cx-12,base-26,24,13,'#461a1f');r(g,cx-11,base-25,22,5,'#a3402e');
   r(g,cx-5,base-31,10,6,'#803331');
   r(g,8,base-59,7,35,bone);
   for(let i=0;i<5;i++)pts(g,[[8,base-53+i*6],[15,base-56+i*6]],i%2?'#274962':'#932c23',3)
  }else if(trade==='photo'||trade==='record'){
   const print=trade==='photo';
   for(let row=0;row<2;row++){
    const y=base-58+row*18;
    const cols=Math.max(3,Math.floor((w-23)/16));
    for(let i=0;i<cols;i++){
     const x=cx-cols*8+i*16+1;
     if(!print&&(i+row+n)%5===1){r(g,x,y+8,12,6,'#8d6141');r(g,x,y+10,12,1,deep);continue}
     const ink=['#ad5543','#45717a','#91602c','#574964'][(i+row*2+n)%4];
     r(g,x,y,14,15,print?bone:ink);
     if(print){
      r(g,x+1,y+1,12,11,ink);r(g,x+5,y+3,4,5,'#d4a96c');r(g,x+3,y+8,8,4,'#2d2630')
     }else{
      g.fillStyle=black;g.beginPath();g.arc(x+7,y+7,6,0,Math.PI*2);g.fill();
      r(g,x+6,y+6,3,3,fg)
     }
    }
    shelf(11,y+15,w-22)
   }
  }else if(trade==='food'||trade==='cafe'){
   // Brushed stockpot, stack of soup bowls and plastic stool.
   const v=base-27;
   r(g,18,v-18,18,17,'#8d8576');r(g,23,v-14,10,1,'#c8b28a');r(g,19,v-18,5,17,'#cdc2a2');
   r(g,25,v-22,5,4,deep);r(g,16,v-19,22,3,'#caa371');
   for(let t=0;t<4;t++){
    const y=v-6-t*3;
    pts(g,[[w-34,y],[w-21,y],[w-24,y+5],[w-31,y+5]],t%2?bone:'#a28f76');
    r(g,w-34,y,13,1,'#3b4643')
   }
   shelf(11,v,w-20);
   r(g,19,v-3,15,3,'#594d44');r(g,21,v-14,3,7,'#efe0b65b');
   if(w>110){
    const cx=Math.floor(w*.49);
    r(g,cx-12,v-51,26,51,'#2b2223');r(g,cx-10,v-49,22,46,'#4d4735');
    for(let i=0;i<3;i++){
     const y=v-45+i*15;
     for(let j=0;j<3;j++){r(g,cx-9+j*7,y,5,9,'#c3833b');r(g,cx-9+j*7,y,5,2,'#ffe39e')}
     shelf(cx-10,y+9,22)
    }
    r(g,cx-5,v-48,2,43,'#dcefe134')
   }
   if(trade==='cafe'){
    const cx=w-27;
    r(g,cx-6,v-12,12,12,'#292325');r(g,cx-7,v-13,14,2,bone);
    r(g,cx-5,v-22,10,9,'#898677');r(g,cx-5,v-22,3,8,'#c9b899');
    r(g,cx-6,v-23,12,2,'#d3ad75')
   }
  }else if(trade==='fish'){
   // Tin trays, crushed ice and blue-backed fish.
   const y=base-31;
   r(g,11,y-9,w-22,20,'#355963');
   for(let i=0;i<70;i++)r(g,12+hash(n+j,i)*(w-27),y-11+hash(i,n)*16,3,3,'#b4c9b58d');
   for(let x=23;x<w-17;x+=16){
    g.save();g.translate(x,y-5);g.rotate(-.55);
    r(g,-4,-8,9,16,'#163a45');r(g,-3,-9,6,18,'#669f9d');
    r(g,0,-7,3,14,'#d2d8b4');r(g,0,-6,2,2,deep);
    pts(g,[[-5,14],[0,7],[5,14]],'#859e96');g.restore()
   }
   r(g,10,y+7,w-20,4,'#9da699');
   g.save();g.translate(j?w-18:17,y-17);price(g,j);g.restore()
  }else if(trade==='pawn'){
   // Dark velvet, hanging chains and a glass display.
   const y=base-59;
   r(g,12,y,w-24,35,'#37202a');r(g,11,y,w-22,2,bronze);
   for(let x=14;x<w-30;x+=19){
    pts(g,[[x,y+2],[x+3,y+18],[x+8,y+23],[x+13,y+17],[x+15,y+2]],'#d09536',1.4);
    r(g,x+6,y+22,4,5,'#f3c35d');r(g,x+6,y+22,2,2,bone)
   }
   r(g,15,y+3,w-30,30,'#66a8ba1f');shelf(11,base-25,w-22)
  }else if(a.name!=='SẠP ĐÈN'){
   const fruit=trade==='fruit'||trade==='bakery';
   for(let row=0;row<(fruit?1:2);row++){
    const y=base-(fruit?65:58)+row*19;
    for(let x=15,i=0;x<w-17;x+=7,i++){
     const top=y+7*hash(n+row,i);
     const ink=['#ba6640','#406c61','#cd9c52','#79553d'][(i+n+row)%4];
     r(g,x+1,top-2,3,4,bone);r(g,x,top,5,y+14-top,ink);
     r(g,x+1,top+2,1,6,'#f5d593a3');r(g,x+1,top+6,4,2,'#e5c69095')
    }
    shelf(11,y+14,w-22)
   }
  }
  if(trade!=='barber'){
   const x=j?5:13,u=w-24;
   r(g,x,base-22,u,22,paint);r(g,x,base-20,u,4,'#180e1c62');
   for(let m=1;m<u;m+=7)r(g,x+m,base-21,1,21,'#100d1795');
   shelf(x-2,base-22,u+4);
   if(trade==='fruit'||trade==='bakery'){
    // Produce in staggered baskets. One hand-priced sign per vendor.
    for(let i=0;i<3;i++){
     const d=x+u*i/3;
     r(g,d,base-22,u/3-2,11,'#8a4d2c');r(g,d,base-21,u/3-2,2,'#ce8841');
     for(let k=0;k<14;k++){
      const px=d+3+hash(k+n+19,i)*(u/3-11),py=base-24-hash(k+n+1,i)*9;
      const color=trade==='bakery'?'#bf7733':['#7f943e','#c84d2c','#cf8e24'][(j+i+n)%3];
      r(g,px-1,py,8,6,'#402115');r(g,px+1,py-1,4,8,color);r(g,px,py,6,5,color);
      r(g,px+1,py-2,3,2,'#52612a');r(g,px+1,py,3,1.6,'#ffd575ba')
     }
    }
    g.save();g.translate(j?x+10:x+u-11,base-35);price(g,j);g.restore()
   }
   if(trade==='food'||trade==='cafe'){
    r(g,cx+4,base-13,14,4,'#bb4227');r(g,cx+6,base-13,10,1,'#f3823e');
    for(const x of [cx+5,cx+14])r(g,x,base-10,3,10,'#962d21')
   }
  }
  if(trade==='fruit'||a.name==='SẠP ĐÈN')garland(g,w,h,n+j,trade==='fruit');
  if((n+j)%3!==2)vine(g,j?w-22:3,24,n,36);
  // Warm spill from one tube, leaving deep shadow under the eaves.
  grad(g,w,h,'#070d21ae','#0a121819');
  const lampX=cx+(j?1:-1)*w*.12;
  const length=h>135?14:7;
  r(g,lampX,28,1.5,12+length,deep);
  const y=39+length;
  pts(g,[[lampX-3,y-4],[lampX+3,y-4],[lampX+9,y],[lampX-9,y]],'#3d2523');
  glow(g,lampX,y+10,46,61,key,.33);
  glow(g,lampX,y+2,19,20,key,.61);
  r(g,lampX-5,y,10,1.5,bone);
  r(g,lampX-2,y+1,4,3,warm?'#fff2a4':'#daf2e9');
  if(trade==='cafe'&&w>148)tabby(g,39,base-27);
  wear(g,w,h,n+j,Math.floor(w*.6))
 }
 function laundry(g,w,h,n){
  const y=h*.5;
  const shade=['#a97c5a','#913b36','#719291','#656067'];
  g.strokeStyle=deep;g.lineWidth=1.6;g.beginPath();g.moveTo(2,y);g.quadraticCurveTo(w/2,y+11,w-2,y);g.stroke();
  for(let i=0;i<3;i++){
   const x=w*.2+16*i,k=y+4+i%2;
   const cloth=shade[(n+i)%4],length=17+Math.floor(10*hash(n,i));
   r(g,x,k,12,length,cloth);
   r(g,x+2,k+3,1,length-3,'#ebce9944');r(g,x+8,k+2,2,length-3,'#190f183f');
   if(i===1){r(g,x-3,k+2,18,6,cloth);r(g,x+4,k,4,2,deep)}
   r(g,x+1,k-2,1.5,5,bone)
  }
 }
 function house(b,far=false){
  const {w,d,h,kind}=b,salt=Math.floor(b.x+b.y),metal=['warehouse','pump','stall','cabinet','container','shed'].includes(kind);
  const tall=h>195,shop=address(b,far);
  const {trade,colors:[bg,fg,paint],name:sign}=shop;
  const tin=metal||salt%4===1,flat=kind==='container'||kind==='cabinet'||kind==='pump';
  const peak=flat?0:Math.min(43,d*.29);
  const left=16,top=Math.ceil((h+peak)*C+w*B*ID+25),width=Math.ceil(A*w+B*d+48),height=Math.ceil(top+d*A*ID+24);
  const k=far?.85:1.45,n=canvas(width*k,height*k),g=n.getContext('2d');g.scale(k,k);
  const {block,panel,v}=mesh(g,[left,top]);
  const wood=clad(5,'#12222e63','#141522ac'),side=clad(metal?4:5,'#0e1523b0','#020711ec');
  block(0,0,0,w,d,h,side,wood,'#221d1c');
  for(let a=3;a<d;a+=44)block(-2,a,0,3,4,h,black,'#684433','#957860');
  for(let a=0;a<h;a+=106)block(-3,1,a,5,d,4,black,bronze,'#68625b');
  if(!far){
   // Rust streaks and utility pipe on the return wall.
   panel([-.6,0,h],[-.6,d,h],[-.6,0,0],(c,s,t)=>{
    for(let i=0;i<19;i++)r(c,hash(i,shop.n)*s,0,1+hash(i,7)*5,hash(i,3)*t,'#04091951');
    for(let i=0;i<16;i++)r(c,hash(i,shop.n+1)*s,t-6-i*2,6+hash(i,5)*9,3,'#454c3658');
    wear(c,s,t,shop.n,100);
   });
   block(-5,d*.72-1,3,4,6,h-3,black,bronze,rust);
   for(let i=14;i<h-15;i+=43)block(-6,d*.72-2,i,6,8,3,black,bronze,edge);
  }
  const base=tall?Math.min(122,h*.45):h;
  const units=kind==='hall'||kind==='chungcu'||kind==='warehouse'?2:1;
  for(let j=0;j<units;j++){
   const x=3+w*j/units,u=w/units-6;
   panel([x,d+1,base],[x+u,d+1,base],[x,d+1,2],(c,w,h)=>{
    c.beginPath();c.rect(-.25,-.25,w+.5,h+.5);c.clip();stock(c,w,h,shop,j)
   });
   if(shop.shut){
    for(let i=0;i<=2;i++)block(x+i*(u-4)/2,d+1,0,4,3,base,black,'#3b3937','#9b7550');
    if(kind==='container')for(const t of [.12,.4,.6,.88])block(x+u*t,d+4,5,3,3,base-11,black,'#a08264',edge);
   }else if(trade!=='home'){
    for(const a of [x,x+u-5])block(a,d+1,0,5,7,base,black,paint,fg);
   }
   if(tall){
    const levels=h>325?2:1,step=(h-base)/levels;
    for(let a=0;a<levels;a++){
     const z=base+step*a;
     panel([x,d,z+step],[x+u,d,z+step],[x,d,z],(c,w,h)=>upper(c,w,h,shop.n+j+2*a));
     if((shop.n+j+2*a)%3===0){
      panel([x,d+6,z+step],[x+u,d+6,z+step],[x,d+6,z],(c,w,h)=>laundry(c,w,h,shop.n+j+a))
     }else if(!far){
      const ax=shop.n%2?x+4:x+u-34;
      block(ax,d+1,z+step-39,30,9,20,black,'#716553','#988465');
      for(let m=0;m<4;m++)block(ax+3,d+10,z+step-35+m*3,23,1,1.8,black,bronze,'#494039');
     }
     block(x-2,d,z,u+4,13,5,black,bronze,'#997554');
     for(let f=0;f<=u;f+=12)block(x+f,d+11,z,1.5,2,24,black,'#17161a',bronze);
     block(x-1,d+11,z+23,u+3,2,3,black,bronze,edge);
    }
   }
  }
  block(-1,d,0,w+2,5,5,black,'#262427','#ac764b');
  if(!flat){
   for(const end of [0,d-1])block(-3,end,0,6,5,h,black,bronze,rust);
   const pk=h+peak;
   pts(g,[v(-1,-1,h),v(-1,d/2,pk),v(-1,d+1,h)],'#171720');
   panel([-6,-7,h], [w+6,-7,h],[-6,d/2,pk],clad(tin?4:3,'#0b1928c0','#09121d83'));
   panel([-6,d/2,pk],[w+6,d/2,pk],[-6,d+8,h],clad(tin?4:3,'#21122666','#1212229c'));
   for(const x of [-6,w+5])pts(g,[v(x,-8,h+1),v(x,d/2,pk+2),v(x,d+9,h+1)],x<0?bronze:rust,3);
   block(-7,d*.5-3,pk-1,w+14,7,5,black,tin?bronze:rust,tin?'#a98664':'#e89953');
   block(-6,d+7,h-5,w+12,5,6,black,black,bronze);
   if(trade!=='steel'&&trade!=='home'){
    // Canvas valances on working stalls only, corrugated eaves elsewhere.
    const z=base-5,m=shop.n%3;
    panel([0,d+2,z],[w,d+2,z],[0,d+21,z-9],(c,w,h)=>{
     r(c,0,0,w,h,paint);const stripe=16+m*3;
     for(let a=0;a<w;a+=stripe)r(c,a,0,Math.min(w-a,m===0?3:stripe*.47),h,m===2?bg:'#ae9669');
     grad(c,w,h,'#0a0d17ac','#32121d0a');
    });
    block(-1,d+19,z-14,w+2,4,6,black,paint,'#a66a42');
    if(shop.name==='SẠP ĐÈN'||trade==='food'){
     for(const x of [8,w-8]){
      const p=v(x,d+19,z-36);
      r(g,p[0]-1,p[1]-24,2,20,deep);
      g.fillStyle='#ae3221';g.beginPath();g.ellipse(p[0],p[1],5,8,0,0,Math.PI*2);g.fill();
      r(g,p[0]-2,p[1]-6,4,11,'#ffc255');r(g,p[0],p[1]+8,1,5,edge);
      glow(g,...p,30,32,'#ff7320',.46);r(g,p[0]-1,p[1]-2,2,5,'#fff5b2')
     }
    }
   }
  }else{
   panel([0,0,h],[w,0,h],[0,d,h],clad(4,'#14192b78','#20172ca3'));
   if(kind==='pump'||kind==='cabinet'){
    for(const f of [.22,.67]){
     block(f*w,5,h,w*.18,d*.44,12,black,bronze,'#754735');
     for(let a=2;a<w*.18;a+=4)block(f*w+a,6,h+12,2,d*.4,1,black,black,'#241c1b')
    }
   }
  }
  if(sign&&!far){
   const sw=Math.min(w-(trade==='food'?20:10),Math.max(88,sign.length*12+22)),x=(w-sw)*.5;
   const sh=w>150?28:24,z=flat?h*.56:base-32,y=d+(flat||trade==='steel'||trade==='home'?8:23);
   panel([x,y,z+sh],[x+sw,y,z+sh],[x,y,z],enamel(shop));
  }
  if(far){g.globalCompositeOperation='source-atop';r(g,0,0,width,height,'#09213555')}
  return {n,left,top,width,height};
 }
 const cache=new WeakMap();
 const kinds=['house','chungcu','pawn','photo','warehouse','container','hall','stall','pump','cabinet'];
 function lot(b,t){
  if(G.Q14Front?.lot(b,t))return true;
  if(!live()||!art()||!kinds.includes(b.kind)||G.Q81Scenery?.has(Q4.spec.theme)&&b.kind!=='house')return false;
  let m=cache.get(b);
  if(!m){
   m=house({...b,h:G.Q4KHOI?.visualHeight(b)||b.h});cache.set(b,m);
  }
  const [x,y]=pr(b.x,b.y),left=x-m.left,top=y-m.top;
  const hidden=G.Q802Quay?.occludes(b),fade=hidden?.13:q4Fade({...b,h:G.Q4KHOI.visualHeight(b)})?.38:1;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=fade;
  ctx.drawImage(m.n,left,top,m.width,m.height);
  ctx.restore();return true;
 }
 art();
 G.Q90Block=Object.freeze({mesh,house,tile,clad,art,floor,ink,repeat,lot,glow,pts,live,still,canvas});
})();
