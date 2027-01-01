// 14.8 · Hẻm là vũ khí. Bình ga, tủ điện, phuy nước, loa kẹo kéo nằm sẵn trong
// các kèo thường. Mỗi món có một tính chất; ghép lại mới ra chuyện:
// nước dẫn điện, nhạc gom quái, ga nổ lan. Đòn của quái cũng làm chúng chạy.
// Không đụng xu, XP, phần thưởng, máu quái. Người chơi không bao giờ bị thương vì đồ.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.QHem1480||typeof update!=='function'||typeof Q4==='undefined')return;
 const {sin,cos,PI,min,max,abs,hypot,floor,round}=Math,TAU=PI*2,KEY='qt444-hem-vu-khi-v1';
 // Số cân bằng, gom một chỗ. Sát thương tính theo phần máu tối đa của quái, nên
 // kèo nào cũng đáng dùng mà không món nào tự quét sạch một ải.
 const N=Object.freeze({blast:108,blastHit:.34,blastStun:.85,fuse:.62,shock:96,link:130,shockHit:.22,bossHit:.03,dance:1.5,shockStun:1.5,bossStun:.45,pool:88,poolTime:14,slow:.55,song:4.2,hear:310,reach:82});
 const KINDS={ga:['BÌNH GA',30],dien:['TỦ ĐIỆN',62],nuoc:['PHUY NƯỚC',40],loa:['LOA KẸO KÉO',46]};
 const TIPS=Object.freeze([
  ['loa','Đứng lại nghe nhạc','Bật loa khi quái đang rượt.'],
  ['nuocdien','Nước dẫn điện','Đổ nước trước, đập tủ điện sau.'],
  ['ga3','Một bình ba mạng','Nổ trúng ba con cùng lúc.'],
  ['karaoke','Karaoke giật điện','Gom quái bằng nhạc rồi cho điện chạy.'],
  ['phao','Pháo cuối bài','Nổ bình ga khi quái đang nghe nhạc.'],
  ['day','Nổ dây chuyền','Cho món này làm món kia chạy.'],
  ['gay','Gậy ông đập ông','Để quái bắn trúng đồ trong hẻm.'],
  ['trum','Trùm cũng giật','Cho trùm nếm điện hoặc ga.']]);

 // ---- Sổ nhỏ: mẹo đã tìm ra và chuyện mới nhất cho người trong phố kể.
 const box=()=>G.Q98Save?.local||localStorage;
 const book={used:{},tips:[],feat:null};
 try{const d=JSON.parse(box().getItem(KEY));
  if(d&&typeof d==='object'){
   for(const k in KINDS)book.used[k]=min(9,max(0,d.used?.[k]|0));
   if(Array.isArray(d.tips))book.tips=TIPS.map(t=>t[0]).filter(id=>d.tips.includes(id));
   if(d.feat&&TALK()[d.feat.id])book.feat={id:d.feat.id,n:min(40,max(1,d.feat.n|0)),told:!!d.feat.told};
  }}catch{}
 const save=()=>{try{box().setItem(KEY,JSON.stringify(book))}catch{}};
 function TALK(){return {
  ga3:n=>['Hồi nãy nổ cái đùng!','Bình ga nhà tui đó…'],
  loa:n=>[n+' con quái đứng nghe nhạc.','Mà không con nào đúng nhịp.'],
  nuocdien:n=>['Ai làm cúp điện vậy?','Tại '+n+' con quái đứng dưới nước.'],
  karaoke:n=>['Nhạc vừa lên là giật '+n+' con.','Chủ loa đòi tiền mở bài.'],
  phao:n=>['Hát chưa hết bài đã nổ.','Karaoke xóm mình lúc nào chả vậy.'],
  day:n=>['Nổ một cái, kéo theo cả hẻm.','Ở đây cái gì cũng nối với nhau.'],
  gay:n=>['Nó tự bắn trúng đồ rồi nó bay.','Tui đứng trên gác, thấy hết.'],
  trum:n=>['Con trùm bị giật dựng tóc.','Nó có tóc hả?'],
  quan:n=>['Duy vác về '+n+' món đồ nghề kìa.','Mở sạp đi, nhà tui dột quá rồi!']}}
 const WEIGHT={loa:1,nuocdien:2,ga3:3,gay:4,day:5,phao:6,trum:7,karaoke:8};
 let seed=1,run=null,things=[],pools=[],shocks=[],booms=[],lastSet=-1,wasAttack=0,best=null,now=0,blasts=0;
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 function ordinary(){
  const s=Q4.spec,c=ldContract;
  return !!(ldAccepted&&c&&!ldRewarded&&s&&!s.practice&&!s.z&&!s.dem&&!s.gate22&&s.song==null&&
   !c.practice&&!c.special&&!c.longMach444&&!c.arena999&&!c.gate22&&!c.dem&&!c.do99&&c.song==null&&!c.a5&&
   !G.QArena999?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q18Practice?.active&&
   !G.Q444StreetHub?.active&&!G.Q14Story?.active&&!G.Q14Train?.active);
 }
 const SETS=[['nuoc','dien'],['loa','ga'],['ga','nuoc','dien'],['loa','nuoc','dien'],['loa','ga','ga']];
 function enter(s,i){
  things=[];pools=[];shocks=[];booms=[];wasAttack=0;
  if(!ordinary()){run=null;return}
  if(run!==ldContract){run=ldContract;best=null;seed=(Math.random()*4294967296)>>>0}
  // Kèo đầu tiên của người mới để yên cho bài học đánh và né.
  if(LD.completed<1)return;
  let set;
  if(s.boss)set=['nuoc','dien','ga'];
  else if(ldContract.ri===0&&i===0)set=LD.completed%2?['ga']:['loa'];
  else{let k=floor(rnd()*SETS.length);if(k===lastSet)k=(k+1)%SETS.length;lastSet=k;set=SETS[k]}
  const cells=Q4.cells||[];if(!cells.length)return;
  const free=(x,y,r)=>clearAt(x,y,22)&&dist({x,y},START)>r&&dist({x,y},EXIT)>120&&
   ![...crystals,...specimens,...heals].some(o=>dist(o,{x,y})<44)&&!things.some(o=>dist(o,{x,y})<62);
  // Đỡ được chuyện của hẻm ở Sạp Đồ Nghề thì xóm để sẵn thêm một món ở chặng đầu.
  const gift=i===0?G.QQuan1500?.gift:'';if(gift)set=[...set,gift];
  let mid=null;
  for(const [j0,kind] of set.entries()){
   let at=null;
   for(let j=0;j<160&&!at;j++){
    const q=cells[floor(rnd()*cells.length)],x=q[0]+(rnd()-.5)*12,y=q[1]+(rnd()-.5)*12;
    // Món sau nằm gần món trước để hai món ghép được với nhau.
    if(mid&&j<120&&(dist(mid,{x,y})>190||!visible(mid,{x,y})))continue;
    if(free(x,y,mid?100:150))at={x,y};
   }
   if(!at)continue;
   const gifted=!!gift&&j0===set.length-1;if(gifted&&!G.QQuan1500.take())continue;
   mid??=at;things.push({kind,...at,id:things.length,state:'yen',t:0,seen:0,vx:0,vy:0,spin:0,phase:rnd()*6});if(gifted)things.at(-1).gui=true;
  }
 }
 const alive=e=>e&&!e.dead&&e.hp>0&&!e.hide&&!e.c80?.buried&&!(e.lwSpawn>0);
 const heavy=e=>e===boss||e.dem!=null||!!e.meteor64;
 const foes=()=>{const a=enemies.filter(alive);if(alive(boss))a.push(boss);return a};
 function harm(e,times){
  const n=max(1,round(e.max*(heavy(e)?N.bossHit:times)/(e.marked>0?1.25:1)));
  e===boss?hitBoss(n,false):hitEnemy(e,n,false);
 }
 function feat(id,n){
  const fresh=!book.tips.includes(id);
  if(fresh){book.tips.push(id);save();const t=TIPS.find(x=>x[0]===id);toast('MẸO HẺM '+book.tips.length+'/'+TIPS.length+' · '+t[1].toLocaleUpperCase('vi'))}
  if(!best||WEIGHT[id]>WEIGHT[best.id]||id===best.id&&n>best.n)best={id,n};
 }
 const listening=()=>things.find(o=>o.kind==='loa'&&o.state==='hat');
 // by: 'ta' | 'quai' | 'day' (món khác kích)
 function trigger(o,by,from){
  if(!o||o.state!=='yen')return;
  o.by=by;o.t=0;book.used[o.kind]=min(9,(book.used[o.kind]||0)+1);
  if(by==='day')feat('day',2);
  if(o.kind==='ga'){
   o.state='xi';const a=from?Math.atan2(o.y-from.y,o.x-from.x):rnd()*TAU,v=by==='day'?60:210;
   o.vx=cos(a)*v;o.vy=sin(a)*v;if(by==='day')o.t=.3;
   sound(620,.16,'sawtooth',.02);
  }else if(o.kind==='nuoc'){
   o.state='do';pools.push({x:o.x,y:o.y,r:0,t:0});
   burst(o.x,o.y,'#9fd8cc',16);ring(o.x,o.y,'#8fc9bb',N.pool,.5);sound(180,.16,'sine',.03);
  }else if(o.kind==='dien'){o.state='chay';shock(o,by)}
  else{o.state='hat';sound(520,.12,'triangle',.03);ring(o.x,o.y,'#ffcf7c',150,.5)}
 }
 function wet(e){return pools.find(p=>p.r>20&&dist(p,e)<p.r&&!(e.type==='bat'||e.c80?.wing))}
 function shock(o,by){
  // Điện lan từ tủ sang mọi vũng nước với tới được, rồi từ vũng sang vũng.
  const live=[];let edge=pools.filter(p=>dist(p,o)<max(p.r,40)+N.link);
  while(edge.length){const p=edge.pop();if(live.includes(p))continue;live.push(p);for(const q of pools)if(!live.includes(q)&&dist(p,q)<p.r+q.r+20)edge.push(q)}
  const hit=foes().filter(e=>dist(e,o)<N.shock&&visible(o,e)||live.some(p=>dist(p,e)<p.r));
  const song=listening(),dance=song?hit.filter(e=>dist(e,song)<115).length:0;
  const inWater=hit.filter(e=>live.some(p=>dist(p,e)<p.r)).length;
  shocks.push({x:o.x,y:o.y,t:0,live:live.slice(),hit:hit.map(e=>({x:e.x,y:e.y}))});
  for(const e of hit){const big=heavy(e);e.stun=max(e.stun||0,big?N.bossStun:N.shockStun);harm(e,N.shockHit*(song&&dist(e,song)<115?N.dance:1));if(big)feat('trum',1)}
  ring(o.x,o.y,'#c9ffb0',N.shock,.34);sound(90,.22,'sawtooth',.04);
  if(inWater)feat('nuocdien',inWater);
  if(dance>=2)feat('karaoke',dance);
  if(by==='quai'&&hit.length)feat('gay',hit.length);
  for(const b of things)if(b!==o&&b.state==='yen'&&(dist(b,o)<N.shock||live.some(p=>dist(p,b)<p.r)))b.arm=.16;
 }
 function boom(o){
  o.state='het';booms.push({x:o.x,y:o.y,t:0});blasts++;
  const song=listening(),hit=foes().filter(e=>dist(e,o)<N.blast+(e===boss?34:0)&&visible(o,e));
  const dance=song?hit.filter(e=>dist(e,song)<115).length:0;
  for(const e of hit){
   const d=dist(e,o)||1,big=heavy(e);
   if(!big)moveO(e,(e.x-o.x)/d*34,(e.y-o.y)/d*34);
   e.stun=max(e.stun||0,big?N.bossStun:N.blastStun);harm(e,N.blastHit*(song&&dist(e,song)<115?N.dance:1));if(big)feat('trum',1);
  }
  ring(o.x,o.y,'#ffb04f',N.blast,.42);burst(o.x,o.y,'#ff9a45',22);burst(o.x,o.y,'#3a2a20',10);
  shake=max(shake,.16);sound(70,.34,'square',.06);
  if(hit.length>=3)feat('ga3',hit.length);
  if(dance>=2)feat('phao',dance);
  if(o.by==='quai'&&hit.length)feat('gay',hit.length);
  for(const b of things)if(b!==o&&b.state==='yen'&&dist(b,o)<N.blast)b.arm=.14;
 }
 const last=new WeakMap();
 function strikes(){
  const p=player,rise=p.attack>wasAttack+.05;wasAttack=p.attack;
  const idle=things.filter(o=>o.state==='yen'&&!o.arm);if(!idle.length)return;
  idle.sort((a,b)=>dist(a,p)-dist(b,p));const o=idle[0],d=dist(o,p);
  if(p.dash>0&&d<30){trigger(o,'ta',p);return}
  if(rise){
   const foe=targets(p,300).sort((a,b)=>dist(a,p)-dist(b,p))[0];
   if(d<N.reach&&visible(p,o)&&(!foe||d<62||dist(foe,p)>d-10)){o.arm=.1;o.hand=true;return}
   // Người đánh xa: không có quái gần hơn thì viên đạn vừa bắn bay về phía món đồ.
   if(active!==0&&d<250&&visible(p,o)&&(!foe||dist(foe,p)>d)){
    for(const q of projectiles.slice(-3))if(!q.enemy&&dist(q,p)<40){const v=hypot(q.vx,q.vy)||400;q.vx=(o.x-p.x)/d*v;q.vy=(o.y-p.y)/d*v;q.aim80=null}
    o.arm=d/420;o.hand=true;
   }
  }
 }
 function tick(dt){
  now+=dt;
  if(!run||run!==ldContract||!things.length&&!pools.length)return;
  if(!ordinary()){things=[];pools=[];return}
  strikes();
  for(const o of things){
   o.t+=dt;if(o.arm>0&&(o.arm-=dt)<=0){const by=o.hand?'ta':'day';o.arm=0;o.hand=false;trigger(o,by,player)}
   if(o.state==='yen'){for(const q of projectiles)if(dist(q,o)<17&&(q.z??30)<KINDS[o.kind][1]+14){trigger(o,q.enemy?'quai':'ta',{x:q.x-q.vx,y:q.y-q.vy});q.life=0;break}}
   else if(o.kind==='ga'&&o.state==='xi'){
    const x=o.x,y=o.y;moveO(o,o.vx*dt,o.vy*dt,10);if(o.x===x)o.vx*=-.7;if(o.y===y)o.vy*=-.7;
    o.vx*=1-min(1,dt*2.6);o.vy*=1-min(1,dt*2.6);o.spin+=dt*13;if(o.t>=N.fuse)boom(o);
   }else if(o.kind==='loa'&&o.state==='hat'){
    let n=0;const crowd=foes().filter(e=>!heavy(e)&&dist(e,o)<N.hear);
    crowd.forEach((e,k)=>{
     const d=dist(e,o)||1,want=40+(k%3)*17;
     // Giữ đứng bằng khoảng khựng ngắn: hết bài là quái trở lại như cũ.
     e.stun=max(e.stun||0,.2);
     if(d>want+6)moveO(e,(o.x-e.x)/d*min(165*dt,d-want),(o.y-e.y)/d*min(165*dt,d-want));
     else{n++;e.dir=floor(now*3.6+k*.5)%2?1:-1}
    });
    o.crowd=max(o.crowd||0,n);if(n>=2&&!o.told){o.told=true;feat('loa',n)}
    if(o.t>=N.song){o.state='het';o.t=0}
   }
  }
  for(let i=pools.length-1;i>=0;i--){const p=pools[i];p.t+=dt;p.r=N.pool*min(1,p.t/.45)*min(1,(N.poolTime-p.t)/1.6);if(p.t>=N.poolTime)pools.splice(i,1)}
  for(const e of enemies){
   if(!alive(e))continue;const q=last.get(e)||{x:e.x,y:e.y};
   if(pools.length&&!heavy(e)&&wet(e)){const dx=e.x-q.x,dy=e.y-q.y;if(hypot(dx,dy)<40){e.x=q.x+dx*N.slow;e.y=q.y+dy*N.slow}}
   q.x=e.x;q.y=e.y;last.set(e,q);
  }
  for(const a of [shocks,booms])for(let i=a.length-1;i>=0;i--)if((a[i].t+=dt)>.8)a.splice(i,1);
 }
 const step=update;
 update=function(dt){const r=step.apply(this,arguments);if(mode==='play'&&player)tick(dt);return r};
 // Xong kèo thì giữ chuyện hay nhất, để người trong phố kể lại một lần.
 let told=null;
 function settle(){if(!best||told===run)return;told=run;book.feat={...best,told:false};save()}

 // ---- Hình: nướng một lần, cùng nét mực với Hẻm sống.
 const INK='#150d08',PX=2.6,arts=new Map();
 function ink(g,d,fill,w=3.2,o={}){
  const p=new Path2D(d);g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.lineWidth=w;g.stroke(p);
  g.save();g.translate(.6,.8);g.lineWidth=w*.8;g.stroke(p);g.restore();g.fillStyle=fill;g.fill(p);
  g.save();g.clip(p);g.save();g.translate(-2,-2);g.lineWidth=o.sw??5;g.strokeStyle='#1d0f0a66';g.stroke(p);g.restore();
  g.save();g.translate(1.2,1.3);g.lineWidth=1.2;g.strokeStyle=o.hi||'#ffe3a677';g.stroke(p);g.restore();
  for(const [x,y,len,a,n,gap] of o.hatch||[])for(let i=0;i<n;i++){g.save();g.translate(x+i*gap,y+sin(i*3.1));g.rotate(a);g.fillStyle='#150d0899';g.beginPath();g.moveTo(0,-.7);g.lineTo(len*(.7+.3*abs(sin(i*2.3+x))),0);g.lineTo(0,.7);g.fill();g.restore()}
  g.restore();
 }
 const cut=(g,d,col,w)=>{g.lineJoin=g.lineCap='round';g.lineWidth=w;g.strokeStyle=col;g.stroke(new Path2D(d))};
 const el=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${a*2} 0a${a} ${b} 0 1 0 ${-a*2} 0Z`;
 function art(id,w,h,ox,oy,paint){
  let a=arts.get(id);if(a)return a;
  const im=document.createElement('canvas');im.width=Math.ceil(w*PX);im.height=Math.ceil(h*PX);
  const g=im.getContext('2d');g.setTransform(PX,0,0,PX,ox*PX,oy*PX);paint(g);
  arts.set(id,a={im,w:im.width/PX,h:im.height/PX,ox,oy});return a;
 }
 const put=(a,x,y,r=0,sx=1,sy=sx)=>{ctx.save();ctx.translate(x,y);if(r)ctx.rotate(r);ctx.scale(sx,sy);ctx.drawImage(a.im,-a.ox,-a.oy,a.w,a.h);ctx.restore()};
 const ga=()=>art('ga',34,44,17,40,g=>{
  ink(g,'M-9-3L9-3L10 1L-10 1Z','#4a3527',2.6);
  ink(g,'M-12-22C-12-29-6-31 0-31C6-31 12-29 12-22L12-7C12-2 7-1 0-1C-7-1-12-2-12-7Z','#b5402a',3.4,{sw:8,hatch:[[-7,-20,15,1.5,3,2.6],[4,-12,9,1.5,3,2.4]]});
  cut(g,'M-11.500-18Q0-15 11.500-18M-11.500-9Q0-6 11.500-9','#150d0888',1.6);
  ink(g,'M-7-36L7-36L8-30L-8-30Z','#7d8a78',2.8,{sw:3});ink(g,'M-3-39L3-39L2.500-35L-2.500-35Z','#d7b17b',2.2,{sw:2});
  // Hình ngọn lửa, không chữ.
  cut(g,'M0-20C5-16 5-11 0-10C-5-11-4-15-2-16C-2-14 0-14 0-20Z','#f6d491',1.9);
 });
 const dien=open=>art(open?'dien2':'dien',54,76,27,70,g=>{
  ink(g,'M-4-14L4-14L5 1L-5 1Z','#4b3a2b',2.8);
  ink(g,'M-19-60L17-62L20-14L-18-12Z','#4e6a5b',3.6,{sw:9,hatch:[[-13,-28,13,1.5,5,2.8],[7,-50,14,1.5,4,2.6]]});
  ink(g,'M-22-65L20-67L22-60L-21-58Z','#8a5a34',3,{sw:3});
  if(open){ink(g,'M-13-54L11-55L13-20L-12-19Z','#1b1512',2.6);cut(g,'M-7-50C-2-40-9-34-3-24M2-51C8-42 0-36 6-25','#c3502c',2);cut(g,'M-3-52L-4-22M9-50L7-28','#d7b17b',1.5)}
  else{ink(g,'M-13-54L11-55L13-20L-12-19Z','#5f7f6c',2.4,{sw:4});
   ink(g,'M2-50L-7-35L-1-36L-4-24L7-40L1-39Z','#f0b64f',2.2,{sw:2})}
  ink(g,el(15,-38,2.6),'#d7b17b',1.8,{sw:1});
  cut(g,'M-14-66C-18-74-24-70-26-69M12-67C16-75 23-72 26-70',INK,3);
 });
 const nuoc=down=>art(down?'nuoc2':'nuoc',down?60:42,50,down?30:21,44,g=>{
  if(down){ink(g,'M-22-24L14-25C21-25 23-18 23-12C23-5 20 1 14 1L-22 0C-27-4-27-20-22-24Z','#2f6f78',3.5,{sw:7,hatch:[[-14,-8,16,.05,1,1]]});cut(g,'M-9-24L-9 0M4-25L4 1',INK,2.6);ink(g,el(15,-12,6,11.5),'#173036',2.8,{sw:3});return}
  ink(g,'M-16-34L16-34C18-24 18-8 16-2C8 2-8 2-16-2C-18-8-18-24-16-34Z','#2f7680',3.6,{sw:9,hatch:[[-11,-24,16,1.5,4,2.7],[6,-16,12,1.5,3,2.6]]});
  cut(g,'M-17-23Q0-18 17-23M-17-12Q0-7 17-12',INK,2.6);
  ink(g,el(0,-34,16,5.5),'#7fb9b0',3,{sw:3});cut(g,'M-9-35Q-3-37 3-35','#e9fff2aa',1.4);
 });
 const loa=()=>art('loa',54,62,25,56,g=>{
  cut(g,'M17-44L22-58L8-58',INK,4.6);cut(g,'M17-44L22-58L8-58','#b98f55',2);
  ink(g,el(-9,0,5),'#2c211b',2.8,{sw:2});ink(g,el(11,0,5),'#2c211b',2.8,{sw:2});
  ink(g,'M-18-48L17-49L19-3L-17-2Z','#5b2c20',3.6,{sw:9,hatch:[[-13,-8,8,0,1,1]]});
  ink(g,el(0,-17,11.5),'#241a16',3,{sw:5});ink(g,el(0,-17,5),'#c98a2b',2.2,{sw:3});
  ink(g,el(0,-37,6.500),'#241a16',2.6,{sw:3});ink(g,el(0,-37,2.4),'#8fc96a',1.6,{sw:1});
  cut(g,'M-14-45L-10-45M10-46L14-46','#f0b64f',2.4);
 });
 const note=()=>art('not',18,24,7,20,g=>{cut(g,'M3-2L3-15L11-12',INK,4.4);ink(g,el(0,-2,4,3),'#ffd88a',2.4,{sw:1});cut(g,'M3-2L3-15L11-12','#ffd88a',1.9)});
 const star=k=>art('no'+k,250,190,125,110,g=>{
  const jag=(r,n,fill,w,s)=>{let d='';for(let i=0;i<n*2;i++){const a=i/n*PI,q=r*(i%2?.58:1)*(1+.16*sin(i*5.3+s));d+=(i?'L':'M')+cos(a)*q+' '+sin(a)*q*.72}ink(g,d+'Z',fill,w,{sw:6,hi:'#fff2c499'})};
  if(k){for(const [x,y,r] of [[-52,8,25],[48,12,27],[-18,-26,31],[26,-30,26],[2,20,24]])ink(g,el(x,y,r,r*.82),'#4a3a30',4,{sw:12,hatch:[[x-r*.5,y,r,.4,3,4]]});return}
  jag(98,11,'#c3502c',5,1);jag(70,10,'#f0a347',3,2);jag(38,8,'#fff0c5',2.4,4);
 });
 const soft=()=>!!(G.Q4J?.state?.reduce);
 function bolt(x1,y1,x2,y2,s){
  const d=hypot(x2-x1,y2-y1),n=max(2,min(9,round(d/17)));ctx.beginPath();ctx.moveTo(x1,y1);
  for(let i=1;i<n;i++){const u=i/n,j=sin(i*12.9+s*78.2)*9;ctx.lineTo(x1+(x2-x1)*u-(y2-y1)/d*j,y1+(y2-y1)*u+(x2-x1)/d*j)}
  ctx.lineTo(x2,y2);ctx.lineJoin='round';ctx.strokeStyle='#16240fcc';ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle='#b9f58d';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#f8ffe4';ctx.lineWidth=1.2;ctx.stroke();
 }
 function draw(add,t){
  if(!run||run!==ldContract)return;
  const calm=soft(),beat=calm?0:floor(t*14);
  // Chỉ món gần nhất được gọi tên, để chữ không chồng nhau.
  const first=things.filter(o=>o.state==='yen'&&dist(o,player)<118).sort((a,b)=>dist(a,player)-dist(b,player))[0];
  for(const p of pools)if(p.r>2)add(p.x+IY*p.r,p.y-IX*p.r,()=>{
   const [x,y]=pr(p.x,p.y),r=p.r;ctx.save();ctx.translate(x,y);ctx.scale(1,.61);
   ctx.beginPath();for(let i=0;i<=22;i++){const a=i/22*TAU,q=r*(1+.07*sin(a*3+p.x)+.05*sin(a*5+p.y));ctx[i?'lineTo':'moveTo'](cos(a)*q,sin(a)*q)}
   ctx.closePath();ctx.fillStyle='#16302fb8';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#0a100ec0';ctx.stroke();
   ctx.lineWidth=1.6;ctx.strokeStyle='#a9d8c088';for(let i=0;i<4;i++){const a=i*1.7+p.x,q=r*(.28+.16*i);ctx.beginPath();ctx.ellipse(cos(a)*r*.16,sin(a)*r*.2,q,q*.8,0,a,a+.8);ctx.stroke()}
   ctx.restore();
  });
  for(const o of things){
   if(o.state==='het'&&o.kind==='ga')continue;
   add(o.x,o.y,()=>{
    const [x,y]=pr(o.x,o.y),shakeX=o.arm>0?sin(t*70)*1.5:0,near=o.state==='yen'&&dist(o,player)<118;
    shadow3(o.x,o.y,o.kind==='ga'?11:17);
    if(near){ctx.save();ctx.strokeStyle='#ffd88acc';ctx.lineWidth=2;ctx.setLineDash([7,6]);ctx.lineDashOffset=calm?0:-t*14;ctx.beginPath();ctx.ellipse(x,y,25,14,0,0,TAU);ctx.stroke();ctx.restore()}
    if(o.kind==='ga'){const k=o.state==='xi'?o.t/N.fuse:0;put(ga(),x,y-(k?10+8*abs(sin(o.t*13)):0),k?o.spin:shakeX*.03,1+k*.16);
     if(k&&beat%2)put(star(0),x,y-16,0,.16+.1*k)}
    else if(o.kind==='dien')put(dien(o.state!=='yen'),x+shakeX,y);
    else if(o.kind==='nuoc')put(nuoc(o.state!=='yen'),x+shakeX,y);
    else{const on=o.state==='hat',b=on&&!calm?abs(sin(now*11.3)):0;put(loa(),x+shakeX,y,0,1+b*.05,1-b*.06);
     if(on)for(let i=0;i<3;i++){const u=(now*.55+i/3)%1;ctx.globalAlpha=min(1,(1-u)*2);put(note(),x+sin(u*6+i*2)*17+(i-1)*13,y-46-u*48,sin(u*7)*.24,.9+u*.3);ctx.globalAlpha=1}}
    if(o.gui&&o.state==='yen')label(o.x,o.y,KINDS[o.kind][1]+13,'XÓM GỬI','#cfe58d',13);
    else if(o===first&&(book.used[o.kind]||0)<2)label(o.x,o.y,KINDS[o.kind][1]+13,KINDS[o.kind][0]+' · ĐẬP','#ffe2a6',13);
   });
  }
  for(const s of shocks)if(s.t<.55)add(s.x,s.y,()=>{
   const a=pr(s.x,s.y,38);G.QHat1490?.glow(ctx,a[0],a[1],120,'#a6ff8a',calm?.3:.34+.16*sin(t*60));for(const p of s.live){const q=pr(p.x,p.y);G.QHat1490?.glow(ctx,q[0],q[1],p.r*1.25,'#a6ff8a',.34)}ctx.save();ctx.globalAlpha=min(1,(.55-s.t)*5);
   s.live.forEach((p,i)=>{const q=pr(p.x,p.y);bolt(a[0],a[1],q[0],q[1],beat+i);for(let k=0;k<5;k++){const u=k/5*TAU+beat*.7;bolt(q[0],q[1],q[0]+cos(u)*p.r*.9,q[1]+sin(u)*p.r*.55,beat+k*3)}});
   s.hit.slice(0,7).forEach((e,i)=>{const q=pr(e.x,e.y,28);if(!s.live.length)bolt(a[0],a[1],q[0],q[1],beat+i*2);else bolt(q[0],q[1]+28,q[0],q[1]-20,beat+i*2)});
   ctx.restore();
  });
  for(const b of booms)add(b.x-IY*30,b.y+IX*30,()=>{
   const [x,y]=pr(b.x,b.y,24),u=b.t/.8;if(u<.5)G.QHat1490?.glow(ctx,x,y,210,'#ff9a45',.8*(1-u*2));ctx.save();
   if(u>.16){ctx.globalAlpha=max(0,1-(u-.16)/.84);put(star(1),x,y-26*u,0,.62+.5*u)}
   if(u<.34){ctx.globalAlpha=1-u/.34*.5;put(star(0),x,y,.1,.5+.55*min(1,u*6))}
   ctx.restore();
  });
 }

 // ---- Người trong phố kể lại: hai cư dân vô danh, một lần, rồi thôi.
 let pair=null,calmFor=0,lastK=0,nhac=false;
 function wrap(c,s,w){const out=[];let l='';for(const k of s.split(' ')){const n=l?l+' '+k:k;if(c.measureText(n).width>w&&l){out.push(l);l=k}else l=n}out.push(l);return out}
 function bubble(c,x,y,s,W){
  c.save();c.font='400 16px BangDo444,sans-serif';c.textAlign='center';c.textBaseline='middle';
  let lines=wrap(c,s,168);
  // Chia dòng cho cân, không để rơi một chữ xuống cuối.
  for(let v=160;v>84&&lines.length>1;v-=8){const q=wrap(c,s,v);if(q.length!==lines.length)break;lines=q}
  const w=max(...lines.map(l=>c.measureText(l).width))+24,h=lines.length*20+15;
  const bx=max(8+w/2,min(W-8-w/2,x)),top=y-h-11;
  const shape=()=>{c.beginPath();c.moveTo(bx-w/2+3,top+1);c.lineTo(bx+w/2-4,top-1);c.lineTo(bx+w/2,top+h-3);c.lineTo(max(bx-w/2+22,min(bx+w/2-10,x+7)),top+h);c.lineTo(x,y);c.lineTo(max(bx-w/2+10,min(bx+w/2-22,x-7)),top+h);c.lineTo(bx-w/2,top+h-1);c.closePath()};
  shape();c.lineJoin='round';c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.fillStyle='#f3e2b8';c.fill();
  c.fillStyle='#2a1710';lines.forEach((l,i)=>c.fillText(l,bx,top+18+i*20));c.restore();
 }
 function street(list,g,o){
  // Có hàng mà chưa mở sạp lần nào: xóm nhắc một câu mỗi lần vào game.
  if(!nhac&&(!book.feat||book.feat.told)&&G.QQuan1500?.ready&&!G.QQuan1500.opened){nhac=true;book.feat={id:'quan',n:min(40,G.QQuan1500.total()),told:false}}
  if(!book.feat||book.feat.told||g.ride||g.longMount||g.cut||!G.V10Residents){if(pair&&(g.ride||g.cut))pair=null;if(!pair)return}
  const hero=list[0];if(!hero)return;
  if(pair&&g.labGate&&g.labGate.edge(pair.x,74,46)>-196)pair=null;
  if(!pair){
   // Chờ máy quay vào phố đứng yên rồi mới chọn chỗ.
   const k=o.project(hero.x,-196).k;calmFor=abs(k-lastK)<.002?calmFor+o.dt:0;lastK=k;if(calmFor<.5)return;
   // Chọn chỗ trống rộng nhất trên lề, ngay trong màn hình đang thấy.
   let x=null,room=50;
   for(let q=hero.x-330;q<=hero.x+330;q+=15){
    if(g.labGate&&g.labGate.edge(q,74,46)>-196)continue;
    const at=o.project(q,-196);if(abs(q)>880||at.x<74||at.x>o.W-74)continue;
    let near=min(200,abs(q-hero.x));for(const a of list)if(a!==hero&&!a.hem&&a.x!=null)near=min(near,abs(a.x-q));
    if(near>room){room=near;x=q}
   }
   if(x==null)return;
   pair={x,t:-1,text:TALK()[book.feat.id](book.feat.n),a:24+(book.feat.n*7)%18,b:2+(book.feat.n*5)%15};
  }
  const p=pair,at=o.project(p.x,-196),seen=at.x>50&&at.x<o.W-50&&abs(hero.x-p.x)<330;
  if(!seen&&p.t<0){pair=null;return}
  if(seen||p.t>=0)p.t+=o.dt;
  if(p.t>7.4&&!book.feat.told){book.feat.told=true;save()}
  if(p.t>9&&(at.x<-90||at.x>o.W+90)||g.cut){pair=null;return}
  list.push({x:p.x,z:-196,hem(c,_,t){
   const q=o.project(p.x,-196),k=q.k,talk=p.t;
   if(q.x<-120||q.x>o.W+120)return;
   G.V10Residents.draw(c,q.x-23*k,q.y,100*k,p.a,t,false,1,talk>0&&talk<3.4?'talk':'idle');
   G.V10Residents.draw(c,q.x+23*k,q.y,100*k,p.b,t,false,-1,talk>=3.4&&talk<7?'talk':'idle');
   if(talk>.2&&talk<3.4)bubble(c,q.x-24*k,q.y-112*k,p.text[0],o.W);
   else if(talk>=3.5&&talk<7.2)bubble(c,q.x+24*k,q.y-112*k,p.text[1],o.W);
  }});
 }
 // ---- Sổ mẹo trong Lối về (đường thám hiểm).
 const page=()=>'<details class="group1473 hem1480"><summary><span>Mẹo hẻm</span><i class="bar1473" aria-hidden="true"><i style="width:'+round(100*book.tips.length/TIPS.length)+'%"></i></i><strong>'+book.tips.length+'/'+TIPS.length+'</strong></summary><p>Đập đồ trong hẻm, ghép thử hai món.</p><ul>'+
  TIPS.map(([id,name,how])=>{const on=book.tips.includes(id);return '<li data-on="'+on+'"><b>'+(on?name:'? ? ?')+'</b><small>'+how+'</small></li>'}).join('')+'</ul></details>';
 const receipt=()=>{const b=best;if(!b)return '';const t=TIPS.find(x=>x[0]===b.id);return t[1]+(b.n>1?' ×'+b.n:'')};
 Q4.onEnter.push(enter);
 G.QHem1480=Object.freeze({ink,cut,el,draw,street,page,receipt,settle,enter,trigger:(k,by='ta')=>trigger(things.find(o=>o.kind===k&&o.state==='yen'),by,player),
  get things(){return things},get pools(){return pools},get tips(){return book.tips.slice()},get feat(){return book.feat},get booms(){return blasts},get best(){return best},KEY,total:TIPS.length});
})();
