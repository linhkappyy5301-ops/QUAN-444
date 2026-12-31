// Quận 444 · Ma Mị, Xóm Vọng, Xưởng Đá Cây và sân rổ dưới cầu.
// These buildings use the same world rectangles for sorting, collision and art.
(()=>{
 'use strict';
 const G=globalThis,src='assets/mat-pho88.webp';
 const places={
  rap88:['RẠP MA MỊ','VÉ SUẤT KHUYA',154,81,'#ffcc75','#310f1b'],
  lan88:['LÂN XÓM VỌNG','KHO TRỐNG',142,90,'#ffda76','#350f19'],
  da88:['ĐÁ CÂY 444','MÁY NÉN',147,86,'#97f6ff','#0e2938'],
  bong88:['SÂN CHÂN CẦU','ĐỘI NHÀ',151,78,'#ff994f','#101933']
 };
 for(const [key,p] of Object.entries(places))for(const small of [false,true]){
  const kind=key+(small?'B':'A');
  Q4_KINDS[kind]={name:p[+small],w:small?150:230,d:small?88:105,h:p[2+(+small)],z:0};
  Q4_DRAW[kind]=(b,t)=>building(b,t,key,small,p);
 }
 Q4.onEnter.push(s=>{if(places[s?.theme])G.Q4SG?.img(src)});
 const tiles=new Map();
 function tile(id,row=2){
  if(!places[id])return null;
  const col=G.Q81Atlas.maps[id].facade88,index=4*row+col;
  if(tiles.has(index))return tiles.get(index);
  const sheet=G.Q4SG?.img(src);
  if(!sheet?.naturalWidth)return null;
  const w=sheet.naturalWidth/4,h=sheet.naturalHeight/3;
  const c=document.createElement('canvas');c.width=w-10;c.height=h-10;
  c.getContext('2d').drawImage(sheet,col*w+5,row*h+5,c.width,c.height,0,0,c.width,c.height);
  tiles.set(index,c);
  return c;
 }
 const TAU=Math.PI*2;
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function line(g,x,y,X,Y,c,n=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=n;g.stroke();
 }
 function arc(g,x,y,r,c,n,start=0,end=TAU){
  g.beginPath();g.arc(x,y,r,start,end);g.strokeStyle=c;g.lineWidth=n;g.stroke();
 }
 function stamp(g,s,x,y,max,size,c){
  g.font='900 '+size+'px BangDo444,"Arial Black",Arial,sans-serif';
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y,max);
 }
 function border(g,x,y,w,h,c,n){g.strokeStyle=c;g.lineWidth=n;g.strokeRect(x,y,w,h)}
 function cinema(g,w,h){
  // One continuous runner to the projection room, punched like 35mm film.
  const cy=h/2;
  rect(g,0,cy-98,w,196,'#701125b5');
  for(const sign of [-1,1]){
   const y=cy+sign*86;
   rect(g,0,y-6,w,12,'#1a101ec5');
   for(let x=4;x<w;x+=18)rect(g,x,y-3,8,6,'#ecb16d97');
   for(const d of [7,16])rect(g,0,y-d*sign,w,2,'#ffce7496');
   for(let x=26;x<w;x+=99){
    g.save();g.translate(x,y+sign*38);g.scale(1,sign);
    for(let j=-3;j<=3;j++){
     const endY=31+21*Math.cos(j*.5);
     line(g,0,0,j*12,endY,'#df985962',4);
    }
    arc(g,0,0,25,'#fcc57971',2,.52,2.6);g.restore();
   }
  }
  for(let x=56;x<w;x+=116){
   g.save();g.translate(x,cy);g.rotate(Math.PI/4);
   for(const n of [23,32])border(g,-n,-n,2*n,2*n,'#ffc66650',2);
   g.restore();
  }
 }
 function lion(g,w,h){
  // Red lacquer practice ring, inlaid brass cloud curls and eight trigrams.
  const gold='#fabc6097',edge='#55161abf';
  for(const m of [17,24,37])border(g,m,m,w-2*m,h-2*m,gold,m===24?5:2);
  g.save();g.translate(w/2,h/2);
  for(const r of [222,188,103])arc(g,0,0,r,edge,17);
  for(const r of [232,220,215,166,158,100,91])arc(g,0,0,r,gold,r===220?6:2);
  for(let i=0;i<8;i++){
   g.save();g.rotate(i*TAU/8);
   for(let j=0;j<3;j++){
    const y=178+j*11;
    if(i&(1<<j)){rect(g,-36,y,31,6,gold);rect(g,5,y,31,6,gold)}
    else rect(g,-36,y,72,6,gold);
   }
   arc(g,-19,122,16,gold,3,-2.1,3.8);arc(g,12,122,16,gold,3,.94,6.8);
   g.restore();
  }
  stamp(g,'444',0,5,136,73,'#ffd47b81');g.restore();
  for(const x of [100,w-100])for(const y of [98,h-98]){
   for(const n of [29,40,56])border(g,x-n,y-n,2*n,2*n,gold,3);
  }
 }
 function ice(g,w,h){
  for(const y of [142,h-142]){
   rect(g,0,y-14,w,28,'#041521a8');
   for(let x=1;x<w;x+=7)rect(g,x,y-10,3,20,'#8db9c77a');
   for(const s of [-1,1])rect(g,0,y+s*12,w,2,'#bbeaff91');
  }
  for(const x of [24,w-47]){
   rect(g,x,0,23,h,'#0e2030ce');
   for(let y=0;y<h;y+=30)line(g,x+2,y,x+21,y+16,'#ffbc5899',10);
  }
  for(let x=88,i=0;x<w-62;x+=169,i++){
   border(g,x,h/2-121,139,242,'#c8faff58',3);
   stamp(g,'0'+(i+1),x+68,h/2,112,77,'#b3ecf634');
   for(let j=0;j<3;j++)for(const s of [-1,1]){
    const y=h/2+s*(82+j*10);
    line(g,x+42,y,x+70,y+s*10,'#a1fbff5c',4);
    line(g,x+70,y+s*10,x+98,y,'#a1fbff5c',4);
   }
  }
 }
 function court(g,w,h){
  const chalk='#fff4d19f',paint='#df5c26a1',cx=w/2,cy=h/2;
  const inset=36,xr=w-inset*2,yr=h-inset*2;
  rect(g,inset,inset,xr,yr,'#13316536');
  border(g,inset,inset,xr,yr,chalk,5);
  line(g,cx,inset,cx,h-inset,chalk,4);
  arc(g,cx,cy,85,paint,15);arc(g,cx,cy,94,chalk,3);
  arc(g,cx,cy,68,'#112249',10);
  g.save();g.translate(cx,cy);g.rotate(-.18);
  rect(g,-68,-32,136,64,'#112749da');stamp(g,'444',0,3,131,68,'#ff9d4ebf');g.restore();
  for(const sign of [-1,1]){
   g.save();g.translate(sign===1?inset:w-inset,cy);g.scale(sign,1);
   rect(g,2,-95,178,190,paint);border(g,0,-95,180,190,chalk,4);
   arc(g,180,0,63,chalk,4,-Math.PI/2,Math.PI/2);
   g.setLineDash([11,8]);arc(g,180,0,63,chalk,3,Math.PI/2,Math.PI*1.5);g.setLineDash([]);
   for(const y of [-250,250])line(g,0,y,54,y,chalk,4);
   arc(g,54,0,250,chalk,4,-Math.PI/2,Math.PI/2);
   line(g,34,-35,34,35,chalk,5);arc(g,51,0,12,chalk,4);
   arc(g,51,0,43,chalk,3,-Math.PI/2,Math.PI/2);
   for(const x of [45,82,119,154])for(const y of [-108,95])rect(g,x,y,4,13,chalk);
   g.restore();
  }
 }
 const floors={rap88:cinema,lan88:lion,da88:ice,bong88:court};
 function floor(g,w,h,id){
  const p=places[id];
  if(!p)return;
  // Called by the existing quay cache before contact shadows and reflections.
  g.save();
  const surface=tile(id),size=id==='lan88'?203:258;
  rect(g,0,0,w,h,p[5]);
  if(surface){
   g.imageSmoothingEnabled=true;
   for(let y=0,j=0;y<h;y+=size,j++)for(let x=0,i=0;x<w;x+=size,i++){
    g.save();g.translate(x+i%2*size,y+j%2*size);g.scale(i%2?-1:1,j%2?-1:1);
    g.drawImage(surface,0,0,size+.8,size+.8);g.restore();
   }
  }
  rect(g,0,0,w,h,p[5]+'42');
  floors[id](g,w,h);
  const falloff=g.createLinearGradient(0,0,0,h);
  for(const [pos,alpha] of [[0,'98'],[.26,'0a'],[.71,'00'],[1,'9b']])falloff.addColorStop(pos,'#050a17'+alpha);
  rect(g,0,0,w,h,falloff);g.restore();
 }
 const models=new Map();
 // Preproject the three faces as a single sprite. Fading behind a building
 // then applies exactly once to the wall, the shadows and all roof detail.
 function assemble(b,key,small,p,face,lid){
  const {w,h,d}=b,accent=p[4],ink=p[5],X=IX*IZOOM,Y=IY*IZOOM,Z=IZ*IZOOM;
  const left=6,top=Math.ceil(Y*w*ID+(h+28)*Z)+4;
  const c=document.createElement('canvas');
  c.width=Math.ceil(w*X+d*Y+left*2)*2;c.height=(top+Math.ceil(d*X*ID)+6)*2;
  const g=c.getContext('2d');g.scale(2,2);g.translate(left,top-h*Z);
  g.save();g.transform(Y,X*ID,0,Z,0,0);
  g.drawImage(lid,0,0,d,h);
  rect(g,0,0,d,h,ink+'a8');
  for(let x=3;x<d;x+=22){
   rect(g,x,0,5,h,'#0a0b1699');rect(g,x+4,0,1,h,accent+'59');
   if(x<d-16)for(let j=0;j<5;j++)rect(g,x+6,15+4*j,14,3,'#090b169d');
  }
  rect(g,0,h-10,d,10,'#0d101eb9');rect(g,0,2,d,5,'#080c13');
  line(g,0,h-15,d,h-15,accent+'80',2);g.restore();
  g.save();g.transform(X,-Y*ID,Y,X*ID,0,0);
  g.drawImage(lid,-.5,-.5,w+1,d+1);
  rect(g,0,0,w,d,ink+'34');border(g,1,1,w-2,d-2,'#080914bd',4);
  line(g,0,d-3,w,d-3,accent+'a1',2);
  if(small&&key==='rap88'){
   // Pair of projector reels on the ticket kiosk.
   for(const x of [51,97]){
    arc(g,x,45,17,'#20202a',15);arc(g,x,45,21,accent,3);
    for(let j=0;j<5;j++){
     const a=j*TAU/5;arc(g,x+12*Math.cos(a),45+12*Math.sin(a),3,'#baa579',3);
    }
   }
  }else if(!small&&key==='lan88'){
   for(let x=7;x<w;x+=18)arc(g,x,d-5,5,'#f5b149c9',3);
  }
  g.restore();
  g.save();g.transform(X,-Y*ID,0,Z,d*Y,d*X*ID);
  const wide=face.width,tall=face.height;
  if(!small)g.drawImage(face,-.6,0,w+1,h);
  else if(key==='da88'){
   for(const x of [0,75])g.drawImage(face,wide*.58,0,wide*.4,tall*.42,x,0,75,h);
   for(const x of [0,74,146])rect(g,x,0,4,h,ink);
  }else if(key==='lan88'){
   g.drawImage(face,wide*.71,tall*.55,wide*.28,tall*.44,0,0,w*.48,h);
   g.drawImage(face,wide*.53,tall*.54,wide*.46,tall*.46,w*.48,0,w*.52,h);
   rect(g,w*.48-2,0,5,h,ink);
  }else if(key==='rap88'){
   for(let i=0;i<2;i++)g.drawImage(face,i?wide*.76:0,tall*.47,wide*.23,tall*.5,i*(w-38),0,38,h);
   rect(g,38,0,w-76,h,'#521a24');
   rect(g,42,6,w-84,h*.58,'#1b1624');
   for(let x=46;x<w-42;x+=10)rect(g,x,6,2,h*.58,accent+'96');
   rect(g,34,h*.67,w-68,4,accent);
   stamp(g,'VÉ',w/2,h*.85,45,14,accent);
  }else{
   g.drawImage(lid,0,0,w,h);
   rect(g,11,13,w-22,46,'#060b19');border(g,10,12,w-20,48,'#706a61',2);
   stamp(g,'NHÀ',40,24,52,12,'#ffb873');stamp(g,'KHÁCH',110,24,55,12,'#8eddf9');
   stamp(g,'44',40,45,52,27,'#ff834b');stamp(g,'44',110,45,52,27,'#79dcff');
   rect(g,74,33,3,3,'#ffde93');rect(g,74,46,3,3,'#ffde93');
  }
  const fade=g.createLinearGradient(0,0,0,h);
  fade.addColorStop(0,'#07071673');fade.addColorStop(.38,'#0c122000');fade.addColorStop(1,'#0c0c1955');
  rect(g,0,0,w,h,fade);rect(g,0,h-4,w,4,'#040915ae');
  for(const x of [0,w-5]){
   rect(g,x,0,5,h,'#130d19c6');rect(g,x+2,0,1,h,accent+'84');
  }
  // Steel channel letters mounted above each bay, clear of the painted art.
  const panel=small?115:183,len=small?19:26,l=(w-panel)/2;
  rect(g,l-3,3-len,panel+6,len+3,'#0d101a');rect(g,l,1-len,panel,len,ink);
  border(g,l,1-len,panel,len,accent+'bd',1.7);
  g.font=G.V10Ink.titleFont(small?13:19);g.textAlign='center';g.textBaseline='middle';
  G.V10Ink.title(g,p[+small],w/2,2-len*.5,panel-12);
  g.restore();
  return {c,top,left};
 }
 function building(b,t,key,small,p){
  const face=tile(key,0),lid=tile(key,1),{x,y,w,d,h}=b;
  if(!face||!lid){
   box3(x,y,0,w,d,h,p[5],p[5],p[5]);
   front(x+8,y+d,h-26,w-16,2,p[4]);label(x+w/2,y+d,h-15,p[+small],p[4],13);return;
  }
  let model=models.get(b.kind);
  if(!model){model=assemble(b,key,small,p,face,lid);models.set(b.kind,model)}
  const {c,top,left}=model,[u,v]=pr(x,y);
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(c,u-left,v-top,c.width/2,c.height/2);
  ctx.restore();
  if(ctx.globalAlpha<.7)return;
  const time=G.Q4J?.state?.reduce?0:t;
  function lamp(f,k,col,r){const [a,b]=pr(x+w*f,y+d,h*k);light(a,b,r,col)}
  if(small){lamp(.5,1,p[4]+'2a',43);return}
  switch(key){
   case 'rap88':
    for(let j=0;j<9;j++)lamp(.1+j*.1,.65,Math.floor(time*7+j)%4?'#ffad362e':'#ffe18992',20);
    break;
   case 'lan88':
    for(const f of [.1,.89])lamp(f,.61,'#ff58185b',36+4*Math.cos(time*2));
    break;
   case 'da88':
    for(const f of [.39,.72])lamp(f,.67,'#65ffff65',32);
    break;
   case 'bong88':
    lamp(.16,.79,'#ffad485e',27);lamp(.81,.79,'#ffad485e',27);break;
  }
 }
 G.Q88Street=Object.freeze({tile,floor});
})();
