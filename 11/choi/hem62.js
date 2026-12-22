// QUẬN 444 · Những gánh hàng sau nửa đêm.
// The stage owns every spawn, timer, damage multiplier, kill and reward.
(()=>{
 'use strict';
 const G=globalThis, TAU=Math.PI*2, limit=x=>clamp(x,0,1);
 // Sprite height at the same depth as a 75 px hero. Range and attacks use world units.
 function kind(id,name,call,tone,height,hp,speed,reach,wind,rest,damage,tip){
  const src='assets/hem62/'+id+'.webp',im=new Image();
  im.decoding='async';im.src=src;
  Q4_EN[id]={ai:1,name,hp};
  return {id,name,call,tone,height,hp,speed,reach,wind,rest,damage,tip,src,im};
 }
 const list=[
  kind('ba-gac','Xe ba gác','TÔNG THẲNG','#ff8d66',75,65,83,200,.88,2.5,15,'Đèn đỏ rực trước khi xe lao tới. Lướt ngang để tránh đường bánh xe.'),
  kind('ca-phe','Cà phê sữa đá','QUẤT VÒI','#ffbd82',62,48,65,156,.82,2.2,11,'Hai vòi quất chéo ngay chỗ bạn đứng. Lùi theo đường chéo khi ly nghiêng.'),
  kind('tru-dien','Trụ điện tơ nhện','PHÓNG ĐIỆN','#83e7ff',113,63,24,268,1.08,2.8,14,'Tia lửa chạy dọc đường dây. Bước sang bên khi ba đốm sáng nối vào nhau.'),
  kind('nuoc-mia','Xe nước mía','NGHIỀN','#d1f66f',77,74,72,88,.78,1.8,16,'Trục ép quay nhanh rồi ngoạm mạnh về phía trước. Lách ra sau bánh răng.'),
  kind('hu-tieu','Xe hủ tiếu gõ','TẠT NƯỚC LÈO','#ffb363',84,55,48,229,1.04,2.55,12,'Ba vá nước lèo rơi thành hàng ngang. Tiến một bước dài về phía xe.'),
  kind('trieu-cuong','Triều cường','SÓNG DỒN','#83e2c4',60,70,54,124,.95,2.4,14,'Nước dâng thành vành quanh miệng cống. Áp sát tâm hoặc nhảy qua vành nước.'),
  kind('lu-ga','Lu nướng gà','BẮN THAN','#ff8851',81,69,53,194,.98,2.75,12,'Than hồng văng theo tám hướng. Đứng giữa hai vệt sáng hoặc núp sau tường.'),
  kind('kem-dao','Xe kem dạo','MƯA ĐÁ','#a2edff',72,50,87,218,.83,2.45,11,'Chuông rung rồi xe bắn ba mảnh đá hình quạt. Lướt qua một bên sau tiếng chuông.'),
  kind('banh-trang','Xe bánh tráng','KẸP CÀNG','#ffd077',78,56,89,122,.74,2,13,'Hai càng khép ngang trước xe. Lùi khỏi vạch ngang khi chân nhện dựng lên.'),
  kind('nuoc-sam','Xe nước sâm','HÚT NHỰA','#a5edbe',83,59,61,182,1.02,2.7,10,'Rễ sâm hút máu hai lần trong vòng xanh. Ra khỏi vòng để xe không hồi máu.')
 ];
 const byId=Object.fromEntries(list.map(m=>[m.id,m]));
 const baseHeight=Q59Size.height;
 Q59Size.height=e=>byId[e.hem62]?.height??baseHeight(e);
 // Keep original enemy counts and all authored encounters. Deal without repeats.
 let deck=[];
 function deal(except){
  if(!deck.length)deck=ldShuffle(list);
  if(deck[deck.length-1]?.id===except&&deck.length>1)deck.unshift(deck.pop());
  return deck.pop().id;
 }
 function eligible(s,c){
  return !!c&&LD_RANKS.includes(c.rank)&&!s.practice&&!G.Q59Tap?.active&&!s.boss&&!s.dem&&!s.sg&&
   !c.dem&&c.song==null&&s.song==null&&c.a5!=='fin';
 }
 Q4.onEnter.push((s,i)=>{
  if(!eligible(s,ldContract)||!Q4.spawns.length)return;
  const cost=o=>dist(START,o)+(visible(START,o)?0:330);
  const lead=Q4.spawns.reduce((a,b)=>cost(a)<cost(b)?a:b);
  lead.type=deal();
  // Use the same reachable flood cells and entrance grace as q4Spot. Prefer a
  // clear sightline for the tutorial so a first-time player can see the roll.
  if(!i&&ldContract.a5==='tut'&&cost(lead)>312){
   const opts=[];
   for(const [x,y] of Q4.cells){
    const o={x,y},d=dist(START,o);
    if(d>=235&&d<=300&&clearAt(x,y,20)&&visible(START,o)&&
     !Q4.spawns.some(v=>v!==lead&&dist(o,v)<72)&&!crystals.concat(specimens).some(v=>dist(o,v)<50))opts.push(o);
   }
   if(opts.length)Object.assign(lead,q4Pick(opts));
  }
  for(const wave of Q4.waves)if(wave.length&&(wave.length>1||q4R()<.45))wave[Math.floor(q4R()*wave.length)]=deal(lead.type);
 });
 const create=q4Enemy;
 q4Enemy=function(type,x,y,k){
  const e=create.apply(this,arguments);
  if(!byId[type])return e;
  return Object.assign(e,{hem62:type,dir:player&&IX*(player.x-x)+IY*(player.y-y)>0?1:-1,
   phase:k||0,step:0,clock:0,cast:null,flash62:0});
 };
 // A zone is a disk, a hollow ring or a capsule. Painting and collision share
 // these exact endpoints. All attacks lock once, before their warning starts.
 function plan(e,p){
  const a=Math.atan2(p.y-e.y,p.x-e.x),d=dist(e,p),c=Math.cos(a),s=Math.sin(a);
  const point=(x,y=0)=>({x:e.x+x*c-y*s,y:e.y+x*s+y*c});
  const circle=(o,r,hole=0)=>({a:o,b:o,r,hole});
  const strip=(a,b,r)=>({a,b,r,hole:0});
  const origin=point(0),target=point(d);
  const cast={a,origin,target,zones:[],rays:[],age:0,next:0};
  switch(e.hem62){
   case 'ba-gac': {
    let n=0;
    while(n+6<=d+42&&clearAt(e.x+c*(n+6),e.y+s*(n+6),15))n+=6;
    cast.end=point(n);cast.zones=[strip(origin,cast.end,30)];break;
   }
   case 'ca-phe':cast.zones=[-1,1].map(j=>strip(point(d-49,-j*49),point(d+49,j*49),17));break;
   case 'tru-dien':cast.zones=[1/3,2/3,1].map(k=>circle(point(d*k),32));break;
   case 'nuoc-mia':cast.zones=[circle(point(48),53)];break;
   case 'hu-tieu':cast.zones=[0,-1,1].map(j=>circle(point(d,j*69),34));break;
   case 'trieu-cuong':cast.zones=[circle(origin,133,41)];break;
   case 'lu-ga':cast.rays=Array.from({length:8},(_,i)=>a+i*TAU/8);break;
   case 'kem-dao':cast.rays=[a-.32,a,a+.32];break;
   case 'banh-trang':cast.zones=[strip(point(d,64),point(d,-64),27)];break;
   case 'nuoc-sam':cast.zones=[circle(target,53)];break;
  }
  return cast;
 }
 function inside(p,z){
  const dx=z.b.x-z.a.x,dy=z.b.y-z.a.y;
  const k=limit(((p.x-z.a.x)*dx+(p.y-z.a.y)*dy)/(dx*dx+dy*dy||1));
  const d=Math.hypot(p.x-z.a.x-k*dx,p.y-z.a.y-k*dy);
  return d<=z.r&&d>=z.hole;
 }
 function rest(e,t){
  e.st='move';e.t=0;e.cool=t;e.cast=null;
 }
 function strike(e,p,m,dt){
  const a=e.cast,col=m.tone,id=m.id;
  a.age+=dt;
  if(id==='ba-gac'){
   const d=dist(e,a.end),step=Math.min(d,dt*395);
   const x=e.x+Math.cos(a.a)*step,y=e.y+Math.sin(a.a)*step;
   if(clearAt(x,y,15)){e.x=x;e.y=y}else return rest(e,m.rest);
   e.step+=step;
   if(!a.hit&&dist(e,p)<=30&&visible(e,p)){hurt(m.damage);a.hit=true}
   if(d<=step+1||a.age>.68){ring(e.x,e.y,col,36,.26);rest(e,m.rest)}
   return;
  }
  if(a.rays.length){
   const speed=id==='lu-ga'?164:230;
   for(const dir of a.rays)projectiles.push({x:e.x,y:e.y,z:24,vx:Math.cos(dir)*speed,vy:Math.sin(dir)*speed,life:285/speed,enemy:true,dmg:m.damage,color:col});
   return rest(e,m.rest);
  }
  const chain=id==='tru-dien'||id==='hu-tieu',drain=id==='nuoc-sam';
  if(a.age<a.next)return;
  const zones=chain?[a.zones[a.pulse]]:a.zones;
  for(const z of zones){
   if(!visible(e,z.a)&&!visible(e,z.b))continue;
   const x=(z.a.x+z.b.x)/2,y=(z.a.y+z.b.y)/2;
   ring(x,y,col,z.r,.32);burst(x,y,col,9);
   if(inside(p,z)&&visible(e,p)){
    const hero=party[active],hp=hero.hp;
    hurt(m.damage);
    if(drain&&hero.hp<hp){e.hp=Math.min(e.max,e.hp+Math.min(6,hp-hero.hp));ring(e.x,e.y,col,36,.36)}
    break;
   }
  }
  a.pulse++;a.next=drain ? .94 : a.pulse*.15;
  if(a.pulse>=(chain?3:drain?2:1))rest(e,m.rest);
 }
 const nativeAI=q4AI;
 q4AI=function(e,p,dt){
  const m=byId[e.hem62];
  if(!m)return nativeAI.apply(this,arguments);
  e.flash62=Math.max(0,e.flash62-dt);
  if(e.stun>0||e.frozen>0||e.lwSpawn>0){
   if(e.cast)rest(e,.86);
   return true;
  }
  e.clock+=dt;
  if(e.st==='move'){
   e.cool=Math.max(0,e.cool-dt);
   const d=dist(e,p);
   if(d>352||!visible(e,p))return true;
   e.dir=IX*(p.x-e.x)+IY*(p.y-e.y)>0?1:-1;
   if(!e.cool&&d<=m.reach){
    e.cast=plan(e,p);e.cast.pulse=0;e.st='warn';e.t=m.wind;
    sound(m.id==='kem-dao'?966:235,.14,m.id==='kem-dao'?'sine':'triangle',.024);
   }else if(d>m.reach*.72){
    const step=Math.min(m.speed*dt,d-m.reach*.72),x=e.x,y=e.y;
    moveO(e,(p.x-x)*step/d,(p.y-y)*step/d,15);
    e.step+=Math.hypot(e.x-x,e.y-y);
   }
  }else{
   if(e.st==='warn'){
    e.t=Math.max(0,e.t-dt);
    if(e.t>0)return true;
    e.st='fire';e.flash62=.29;burst(e.x,e.y,m.tone,8);
    sound(m.id==='tru-dien'?580:105,.16,m.id==='tru-dien'?'sawtooth':'triangle',.038);
   }
   strike(e,p,m,dt);
  }
  return true;
 };
 // Project all danger markings onto the pavement, including the ends of a
 // braking lane. They stay visible under the player even when a cart turns.
 function warning(e,m,k){
  const a=e.cast,q=pr(a.origin.x,a.origin.y,1);
  const col=m.tone;
  ctx.save();ctx.translate(...q);
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,0,0);
  ctx.strokeStyle=col;ctx.fillStyle=col+'28';ctx.lineWidth=2.1;
  ctx.lineCap='round';
  for(const [j,z] of a.zones.entries()){
   if(j<a.pulse&&a.zones.length>1)continue;
   ctx.save();ctx.translate(z.a.x-a.origin.x,z.a.y-a.origin.y);
   const d=dist(z.a,z.b),r=z.r;
   ctx.rotate(Math.atan2(z.b.y-z.a.y,z.b.x-z.a.x));
   ctx.beginPath();
   if(d){
    ctx.arc(0,0,r,Math.PI/2,Math.PI*1.5);
    ctx.arc(d,0,r,-Math.PI/2,Math.PI/2);
    ctx.closePath();
   }else{
    ctx.arc(0,0,r,0,TAU);
    if(z.hole){ctx.moveTo(z.hole,0);ctx.arc(0,0,z.hole,0,TAU,true)}
   }
   ctx.fill('evenodd');ctx.stroke();
   ctx.strokeStyle='#fff0bfbb';ctx.lineWidth=1.6;ctx.beginPath();
   if(d){ctx.moveTo(0,0);ctx.lineTo(d*k,0)}
   else ctx.arc(0,0,r-4,-Math.PI/2,TAU*k-Math.PI/2);
   ctx.stroke();ctx.restore();
  }
  for(const r of a.rays){
   ctx.save();ctx.rotate(r);ctx.setLineDash([9,7]);
   ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(285,0);ctx.stroke();
   ctx.fillStyle=col;ctx.fillRect(26+k*210,-3,6,6);ctx.restore();
  }
  ctx.restore();
 }
 // Artwork is anchored on its feet. Local coordinates run from 0 to 100,
 // so bearings, cables, claws and steam follow both attack and recoil poses.
 function line(col,w,...pts){
  ctx.strokeStyle=col;ctx.lineWidth=w;
  ctx.beginPath();ctx.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);
  ctx.stroke();
 }
 function wheel(x,y,r,a,col,n=6){
  ctx.save();ctx.translate(x,y);ctx.scale(.73,1);ctx.rotate(a);
  for(let i=0;i<n;i++){
   ctx.rotate(TAU/n);line('#221b1ce0',2.8,0,0,r,0);line(col,1.1,1,0,r,0);
  }
  ctx.fillStyle='#ede3c5';ctx.fillRect(-1.8,-1.8,3.6,3.6);ctx.restore();
 }
 function tendril(x,y,side,t,ink,lit,k){
  const end=x+side*(24+9*k+5*Math.sin(t)),tip=y-5+9*Math.cos(t);
  for(const [col,width] of [['#231a1b',6],[ink,4],[lit,1.1]]){
   ctx.strokeStyle=col;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);
   ctx.bezierCurveTo(x+side*12,y+14,end-side*9,tip-20,end,tip);ctx.stroke();
  }
 }
 function steam(x,y,t,col,n,dir=1){
  for(let j=0;j<n;j++){
   const u=(t+j*.618)%1;
   ctx.fillStyle=col;ctx.fillRect(x+Math.sin(6*u+j)*5+j*2,y-dir*u*20,2.4-u,3-u);
  }
 }
 function accents(e,m,t,k){
  const a=e.step*.11,b=Math.sin(t*6),col=m.tone;
  ctx.lineJoin=ctx.lineCap='round';
  switch(m.id){
   case 'ba-gac':
    wheel(63,76,10,-a,'#c0a18b');
    for(const x of [16,37]){light(x,18,7+7*k,col+'dd');ctx.fillStyle='#fff1c0';ctx.fillRect(x-1.5,16,3,4)}
    if(k)steam(77,25,t*2,'#ffaf65',4);break;
   case 'ca-phe':
    for(const j of [-1,1])tendril(50+j*17,81,j,t*5+j,'#85492f','#e7a367',k);
    steam(24,16,t*1.5,'#ffbe7a',3);break;
   case 'tru-dien':
    for(const j of [-1,1]){
     const x=50+j*34,y=59+3*b;
     line('#172330',3.8,50+j*14,71,x-j*7,78,x,y);
     line(col,1.7,x,y,x+j*5,y-5,x+j*(1+3*b),y-7,x+j*9,y-13-8*k);
     light(x,y,8+6*k,col+'99');
    }break;
   case 'nuoc-mia':
    wheel(79,27,11,a+t*2+5*k,'#c7c5b8',7);
    for(let j=0;j<3;j++)line('#d7e58c',1.4,33,31+(j*4+t*8)%12,53,32+(j*4+t*8)%12);
    steam(35,59,t,'#c8e575',3,-1);break;
   case 'hu-tieu':
    light(52,50,11+2*b,'#ff7215ac');
    for(const j of [-1,1])tendril(50+j*17,55,j,t*4+j,'#bb7b38','#ffe5a5',k);
    steam(48,44,t*.8,'#ffebc9ce',5);wheel(72,80,10,-a,'#e5ac72');break;
   case 'trieu-cuong':
    for(let j=0;j<4;j++){
     const u=(j*.25+t*.82)%1;
     ctx.strokeStyle='#89e7d3a0';ctx.lineWidth=1.6;
     ctx.beginPath();ctx.ellipse(22+j*18,89-u*14,1+3*u,1+3*u,0,0,TAU);ctx.stroke();
    }
    light(37,54,10+6*k,'#92ffbf66');break;
   case 'lu-ga':
    light(50,27,16+6*k+b*3,'#ff6421bd');
    steam(44,26,t*1.7,'#ffbc61',7);
    steam(38,18,t*.57,'#ffede596',4);break;
   case 'kem-dao':
    wheel(31,75,13,-a,'#e3ebf0',8);
    for(const j of [-1,1]){
     const x=j===1?83:9;
     line('#ffe19a',2,x,21,x+4*b,25+j*4,x+6*b,24+j*5);
     steam(x,65,t*1.1,'#a9efff',2,-1);
    }break;
   case 'banh-trang':
    for(const j of [-1,1]){
     const x=49+j*23,y=72+j*b*6-j*k*12;
     line('#130f13',4.5,x,71,x+j*11,y-9,x+j*20,y+9);
     line('#978979',1.8,x,71,x+j*11,y-9,x+j*20,y+9);
    }
    steam(38,77,t,'#fd8955',2,-1);break;
   case 'nuoc-sam':
    for(let i=0;i<6;i++){
     const u=(i*.45+t*.72)%1;
     ctx.fillStyle='#fff6bbaa';ctx.fillRect(30+i*7+Math.sin(i+7*u)*2,49-u*18,1.8,2.6);
    }
    for(const j of [-1,1])steam(50+j*39,38,t*.9,'#ffc76f',2,-1);
    wheel(68,81,10,-a,'#cdab85');break;
  }
 }
 function arcs(e,m,k,t){
  const a=e.cast;
  if(!a||!['tru-dien','ca-phe','hu-tieu','nuoc-sam'].includes(m.id))return;
  const [x,y]=pr(e.x,e.y,m.height*.46),[X,Y]=pr(a.target.x,a.target.y,3);
  ctx.save();ctx.globalAlpha=.4+.5*k;ctx.lineCap='round';
  if(m.id==='tru-dien'){
   const pts=[];
   for(let j=0;j<=12;j++){
    const u=k*j/12;
    pts.push(x+(X-x)*u,y+(Y-y)*u+Math.sin(t*24+j*9)*4);
   }
   line('#2fa6d0',4,...pts);line('#defcff',1.6,...pts);
  }else if(m.id==='hu-tieu'){
   for(const z of a.zones){
    const [u,v]=pr(z.a.x,z.a.y);
    const xx=x+(u-x)*k,yy=y+(v-y)*k-155*k*(1-k);
    light(xx,yy,10,'#ff985595');ctx.fillStyle='#ffdc89';ctx.fillRect(xx-2,yy-2,5,5);
   }
  }else{
   const j=m.id==='ca-phe'?1:-1;
   for(const side of [-1,1]){
    ctx.strokeStyle=side>0?m.tone:'#96583b';ctx.lineWidth=2.5;
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.quadraticCurveTo((x+X)*.5+side*24,(y+Y)*.5-j*20+Math.sin(t*5)*8,x+(X-x)*k+side*4,y+(Y-y)*k);
    ctx.stroke();
   }
  }
  ctx.restore();
 }
 const nativeDraw=mob25;
 mob25=function(e,t){
  const m=byId[e.hem62];
  if(!m)return nativeDraw.apply(this,arguments);
  const q=pr(e.x,e.y,0),h=m.height,im=m.im;
  const k=e.cast?limit(1-e.t/m.wind):0,hit=limit(e.hit/.18),fire=limit(e.flash62/.29);
  const born=e.lwSpawn>0?limit(1-e.lwSpawn/e.lwTotal):1;
  const motion=G.Q4J?.state.reduce ? .25 : 1;
  const time=Math.floor((e.clock+e.phase*.61)*24)/24,breath=Math.sin(time*4),walk=Math.sin(e.step*.21);
  const soft=['ca-phe','trieu-cuong'].includes(m.id);
  ctx.save();
  if(e.cast){warning(e,m,k);arcs(e,m,k,time)}
  shadow3(e.x,e.y,Math.min(33,h*.36));
  if(born<1){
   ctx.strokeStyle=m.tone;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(...q,16+22*born,9+11*born,0,0,TAU);ctx.stroke();
  }
  ctx.save();ctx.globalAlpha=Q59Size.alpha(e,q,h)*(.32+.68*born);
  const lean=motion*(walk*.026+breath*.015+k*.065-fire*.17+hit*.14);
  const squash=motion*(breath*(soft ? .04 : .015)+Math.abs(walk)*.02-k*.08+fire*.09-hit*.085);
  const w=im.naturalWidth&&im.naturalHeight?h*im.naturalWidth/im.naturalHeight:h;
  ctx.translate(Math.round(q[0]),Math.round(q[1]));
  ctx.scale(-e.dir,1);ctx.rotate(lean);ctx.scale(1-squash*.6,(1+squash)*(.75+.25*born));
  ctx.imageSmoothingEnabled=true;
  if(hit>0)ctx.filter='brightness('+(1+hit*1.25)+')';
  if(im.naturalWidth&&im.complete!==false){
   ctx.drawImage(im,-w/2,-h,w,h);
   if(!G.Q14Beasts?.ids.includes(m.id)){
    ctx.translate(-w/2,-h);ctx.scale(w/100,h/100);accents(e,m,time,k);
   }
  }else{
   // A local fallback still exposes the target during a slow image decode.
   q4Blit('pounce:run1',0,0,Math.min(h,60),1,1);
  }
  ctx.restore();
  if(e.frozen>0)light(q[0],q[1]-h*.48,h*.56,'#b3ebffa6');
  Q59Size.bar(e,q,h);
  if(e.cast||e.marked>0||dist(e,player)<255){
   label(e.x,e.y,Q59Size.z(h,19),e.cast?'! '+m.call:(e.marked>0?'⌖ ':'')+m.name.toUpperCase(),e.cast?'#fff0ac':m.tone,e.cast?11:10);
  }
  ctx.restore();
 };
 // Scans share the existing cooldown and line-of-sight checks. These entries
 // have their own save key, so an alley sighting cannot mint a legacy card.
 const KEY='qt444-hem62-v1',seen=new Set();
 try{for(const id of JSON.parse(Q98Save.local.getItem(KEY)||'[]'))if(byId[id])seen.add(id)}catch{}
 const nativeScan=scan;
 scan=function(){
  const near=mode==='play'&&scanCD<=0&&!G.Q59Tap?.active?targets(player,160).filter(e=>e.hem62):[];
  const r=nativeScan.apply(this,arguments);
  if(mode==='play'&&scanCD>0){
   const fresh=near.filter(e=>e.marked>0&&!seen.has(e.hem62));
   if(fresh.length){
    for(const e of fresh)seen.add(e.hem62);
    try{Q98Save.local.setItem(KEY,JSON.stringify([...seen]))}catch{}
    toast('ĐÃ QUÉT · '+byId[fresh[0].hem62].name.toUpperCase()+' · '+seen.size+'/10');
   }
  }
  return r;
 };
 function dossier(){
  const cards=list.filter(m=>seen.has(m.id)).map(m=>'<article><img loading="lazy" src="'+m.src+'" alt=""><div><b>'+m.name+'</b><small>'+m.call+'</small><p>'+m.tip+'</p></div></article>').join('');
  return '<section class="demFile"><h3>DỊ THỂ TRONG HẺM · '+seen.size+'/10</h3>'+(cards||'<p>Đến gần xe hàng hoặc dị thể trong hẻm và bấm QUÉT để ghi cách né đòn.</p>')+'</section>';
 }
 const nativeBook=showArchive;
 showArchive=function(){
  const r=nativeBook.apply(this,arguments);
  if(!G.Q59Tap?.active)$('dialog').querySelector('.q4intro')?.insertAdjacentHTML('afterend',dossier());
  return r;
 };
 G.Q62Hem={list,byId,seen,dossier,eligible};
})();
