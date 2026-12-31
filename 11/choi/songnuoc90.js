// Quận 444 · xóm ven kênh. The edge of a room is a quay, with a low
// connecting pier and houses behind it. Geometry stays outside the navmesh.
(()=>{
 'use strict';
 const G=globalThis,P=G.Q90Block;if(!P)return;
 const {mesh,house,tile,art,clad,canvas,glow,pts,live,still}=P;
 const TAU=2*Math.PI,A=IX*IZOOM,B=IY*IZOOM,C=IZ*IZOOM;
 const black='#090f17',rim='#996343',board='#543830',copper='#b07444',gold='#ffa447',jade='#44fbc6',aqua='#4dedfe';
 const active=()=>live()&&!!art(),special=()=>Q4.spec?.dem||ldContract?.song!=null;
 const off=()=>stage||['mai81','lo81'].includes(Q4.spec.theme);
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const visible=(x,y,r)=>x>-r&&y>-r&&x<VW+r&&y<VH+r;
 const bulb=(g,x,y,col,k=1)=>{
  g.save();g.globalCompositeOperation='lighter';glow(g,x,y,45*k,46*k,col,.48);
  glow(g,x,y,14*k,17*k,col,.92);glow(g,x,y,24*k,2*k,col,.58);g.restore();
  rect(g,x-1.7*k,y-2*k,3.4*k,5*k,'#fff5cb');
 };
 function lantern(g,x,y,c,k=1){
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(k,k);
  rect(g,-1,-18,2,9,black);
  rect(g,-6,-11,12,3,black);rect(g,-4,-12,8,1,rim);
  rect(g,-8,-7,16,13,'#922721');rect(g,-6,-9,12,17,'#e44624');
  rect(g,-4,-8,8,14,'#ff891e');rect(g,-6,7,12,3,black);rect(g,-4,8,8,1,rim);
  rect(g,-1,10,2,7,'#db571a');rect(g,-2,16,4,5,'#b83913');
  for(let j=-6;j<8;j+=3)rect(g,-8,j,16,1,'#60101e88');
  bulb(g,0,0,c,.91);g.restore()
 }
 function pier(g,at,w,d,n){
  const {v,block,panel}=mesh(g,at),side=clad(4,'#0a0f19b8','#09121af1'),plank=clad(7,'#20141d22','#0510225a');
  block(0,0,-16,w,d,16,side,side,plank);
  for(let x=0;x<w;x+=25){
   pts(g,[v(x,0,1),v(x,d,1)],'#1c101684',1.6);
   for(let a of [6,d-6])rect(g,...v(x+7,a,1),1.6,1.7,'#f1b77177')
  }
  for(let x=0;x<w;x+=43){
   block(x,d-5,-61,8,10,71,'#131a20','#32241f',rim);
   for(let z of [-12,3])block(x-1,d-6,z,10,12,4,black,'#211c1d','#6e4733');
  }
  for(let j=0;j<n;j++){
   const x=j?(w>110?57:32):8,y=j?d-37:4;
   block(x,y,0,29,27,28,board,plank,plank);
   for(const f of [0,24])block(x+f,y+26,0,4,3,28,black,board,rim);
   pts(g,[v(x+2,y+29,26),v(x+26,y+29,2)],rim,3)
  }
 }
 function post(g,x,y,c,k){
  g.save();g.translate(x,y);g.scale(k,k);
  rect(g,-5,-69,10,84,'#100f12');rect(g,-3,-67,3,78,'#79513e');
  for(let i of [-65,-58,-11,0]){rect(g,-7,i,14,4,black);rect(g,-7,i,14,1,rim)}
  rect(g,-11,-75,22,6,black);rect(g,-8,-96,16,22,'#2c1d14');
  rect(g,-6,-94,12,18,c);rect(g,-4,-93,7,15,'#ffe496');
  pts(g,[[-13,-95],[-3,-104],[3,-104],[13,-95]],black);rect(g,-13,-96,26,2,rim);rect(g,-2,-107,4,5,black);
  rect(g,-1,-95,2,18,board);bulb(g,0,-84,c,1.34);g.restore();
 }
 // Shadows, lamps and reflections all take the same origin, including
 // their perspective offset as the camera slides over the canal.
 function reflection(x,y,c,t,s=1){
  if(!visible(x,y,155))return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  glow(ctx,x,y+36,33*s,98*s,c,.22*s);
  for(let i=0;i<22;i++){
   const d=hash(i,41),sway=Math.sin(i*4.93+t*2.38);
   ctx.globalAlpha=(.2+.6*d)*(1-i/22);
   rect(ctx,x+((d-.5)*26-5+sway*(4+i*.6))*s,y+3.6*i*s,(7+8*d)*s,1.25*s,i%5?c:'#ffefd6')
  }ctx.restore();
 }
 let cached,back;
 // Dark industrial vaults in the drains, open balcony fronts in the market.
 function alley(R){
  const w=R.x1-R.x0+950,hh=420+B*w*ID,n=canvas(w+80,hh+20),g=n.getContext('2d');
  const z=stage?1:0,origin=[41,hh],{v,panel,block}=mesh(g,origin);
  const sky=Q4.spec.theme,market=Q4.zone===2||sky==='lan88';
  const metal=clad(4,'#111f2eb0','#02111bdc'),rock=clad(6,'#09162a41','#061223b0');
  block(0,-161,-12,w,158,13,black,rock,rock);
  const rs=[];
  for(let x=0,i=0;x<w;i++){
   const f=hash(i,sky.length*53+Q4.idx);
   const W=112+Math.floor(f*48),h=137+Math.floor(hash(i,148)*121),d=105;
   if(!z){
    const lot=house({x:x+2,y:-135,kind:f>.75?'shut':'house',w:W,h,d},true);
    const [u,y]=v(x,-135,0);
    g.drawImage(lot.n,u-lot.left,y-lot.top,lot.width,lot.height);
    const [a,b]=v(x+W*.5,-25,67);
    glow(g,a,b,W*.69,85,f>.75?'#3e7e9a':'#ff7015',.24);
    if(i%2)rs.push(v(x+W*.33,-19,73));
    if(i%4===2)block(x,-18,0,5,6,181,black,board,edgeColor());
   }else{
    block(x,-113,0,W,80,222,metal,rock,black);
    panel([x,-31,210],[x+W,-31,210],[x,-31,0],(c,w,h)=>{
     const y=101;
     c.beginPath();c.arc(w/2,y,w*.32,Math.PI,TAU);c.lineTo(w*.82,h);c.lineTo(.18*w,h);c.closePath();
     c.fillStyle='#010913';c.fill();c.lineWidth=11;c.strokeStyle='#231e22';c.stroke();c.lineWidth=3;c.strokeStyle='#5f5751';c.stroke();
     for(let q=0;q<4;q++){c.beginPath();c.arc(w/2,y,w*.36+2+q*4,Math.PI,TAU);c.strokeStyle=q%2?'#211c21':'#684d3d';c.stroke()}
     for(let a=-3;a<=3;a++){const s=Math.sqrt(.31**2-(a*.085)**2)*w;
      rect(c,w*(.5+a*.085),y-s,4,h-y+s,'#2a3435');rect(c,w*(.5+a*.085),y-s,1,h-y+s,'#6d6049')}
    });
    block(x,-36,0,17,16,233,metal,metal,rim);
    for(let k of [10,30,159,200,216])block(x-3,-39,k,23,23,9,black,board,copper);
    const [px,py]=v(x+8,-18,141);bulb(g,px,py,i%2?aqua:'#d854ff',1.6);
    glow(g,px,py,100,134,i%2?aqua:'#bc55ff',.33)
   }
   x+=W+(!z&&i%4===1?46:1)
  }
  g.globalCompositeOperation='source-atop';rect(g,0,0,n.width,n.height,z?'#0616233a':'#0a1c2c38');
  g.globalCompositeOperation='source-over';
  if(!z)for(let i=0,j=0;i<w-151;i+=150,j++){
   const [x,y]=v(i,-4,136),[u,b]=v(i+150,-4,136);
   g.strokeStyle=black;g.lineWidth=1.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((u+x)/2,(b+y)/2+42,u,b);g.stroke();
   for(let k=0;k<5;k++){
    const t=(k+.5)/5,a=x+(u-x)*t,q=y+(b-y)*t+84*t*(1-t);
    if(market&&k%2===0)lantern(g,a,q+12,'#ff671d',.76);
    else bulb(g,a,q,k%3?'#ff9b38':'#ef6825',.55)
   }
  }
  // A single reduced-resolution pass for the receding plane. No per-frame blur.
  const soft=canvas(n.width*.67,n.height*.67);soft.getContext('2d').drawImage(n,0,0,soft.width,soft.height);
  const nw=n.width,nh=n.height;G.Q37Nha?.(n);
  return {soft,w:nw,h:nh,origin,rs};
 }
 function edgeColor(){return stage?'#467076':'#9e6c43'}
 function yard(R){
  const decks=[],trees=[],lights=[];
  function dock(x,y,w,d,h,type,boxes=1){
   const ox=32,oy=378,wid=w*A+d*B+90,n=canvas(wid,oy+d*A*ID+86),g=n.getContext('2d');
   const anchor=[ox,oy],{v}=mesh(g,anchor);
   pier(g,anchor,w,d,boxes);
   if(type==='house'){
    const model=house({x,y,w:w-12,d:d-32,h:h,kind:'house'});
    g.drawImage(model.n,ox-model.left,oy-model.top,model.width,model.height)
   }
   if(type==='tree')trees.push([x+w*.37,y+d*.46,h,(x|0)%3?1:0]);
   const [u,l]=v(w-12,d-3,0),color=stage?aqua:gold;post(g,u,l,color,.74);
   glow(g,u-14,l-5,88,32,color,.38);
   lights.push([x+w-12,y+d-3,color]);
   decks.push([x,y,n,ox,oy]);
  }
  const R0=R.x0,z=R.y1,W=R.x1-R.x0;
  if(!off()){
   if(!G.Q13Street) dock(R0-259,R.y0-51,207,136,156,'house');
   dock(R0-183,z-148,157,104,187,'tree');
   dock(R.x1+48,R.y0+45,152,98,129,'house');
   dock(R.x1+57,z-183,177,156,195,'tree',2);
   for(let j=0;j<4;j++){
    const x=R0-95+j*306,y=z+186+(j%2?75:0);
    dock(x,y,j%2?166:188,115,j%2?175:168,j%2?'house':'tree');
   }
  }
  return {R,decks,trees,lights};
 }
 function stream(t,R){
  if(off())return;
  const [,b]=pr(R.x1,R.y1,0);
  if(b>VH)return;
  // A flight of fireflies, a few green floating leaves plus dim ripples.
  ctx.save();
  for(let j=0;j<36;j++){
   const [u,v]=pr(R.x0-371+hash(j,23)*(R.x1-R.x0+530),R.y1+121+hash(j,89)*430,0);
   if(!visible(u,v,80))continue;
   let q=Math.sin(t*1.3+j*4.88);
   ctx.fillStyle=j%3?'#3b695479':'#999f4959';ctx.beginPath();ctx.ellipse(u+q*2.5,v+q,6+hash(j,4)*11,4+hash(j,12)*4,-.22,0,5.56);ctx.fill();
   if(j%5===1){ctx.fillStyle='#dc987c';ctx.fillRect(u,v-2,3,3);glow(ctx,u,v,14,10,'#ef7841',.3)}
   const z=(t*.38+j*.21)%1;
   ctx.strokeStyle='rgba(104,183,169,'+(.28*(1-z))+')';ctx.lineWidth=1;
   ctx.beginPath();ctx.ellipse(u+13,v+4,z*32,z*12,-.1,0,Math.PI*.97);ctx.stroke()
  }ctx.restore()
 }
 // Hide the old straight wall only where the new rear elevation is present.
 const rear=()=>active()&&(!special()&&(stage||G.Q4Street?.scene()===0&&!['phao81','cho81','lo81'].includes(Q4.spec.theme)));
 const old=q4Backdrop;
 q4Backdrop=function(){if(rear())return;return old.apply(this,arguments)};
 function bank(t){
  if(!active())return;
  const R=Q4.R;if(still())t=0;
  if(cached?.R!==R){G.Q37Nha?.(back?.soft,...(cached?.decks||[]).map(d=>d[2]));cached=yard(R);back=null}
  ctx.save();ctx.imageSmoothingEnabled=true;
  if(rear()&&!G.Q94Ward?.raised()){
   if(!back)back=alley(R);
   const [ax,ay]=pr(R.x0-462,R.y0),{soft,w,h,origin}=back;
   const x=ax-origin[0],y=ay-origin[1];
   if(ay>0){
    ctx.drawImage(soft,Math.round(x),Math.round(y),w,h);
    if(!stage)for(const [dx,dy] of back.rs)if(visible(x+dx,y+dy,60))glow(ctx,x+dx,y+dy,83,102,'#ff7d27',.1+.04*Math.sin(t*1.2+dx));
   }
  }
  if(!G.Q94Ward?.raised()&&!stage&&Q4.spec.theme!=='lo81'){
   for(let j=0;j<7;j++){
    const [x,y]=pr(R.x0+8+j*232,R.y0-8,0),h=147+hash(j,11)*67;
    if(visible(x,y,h))G.Q90Tree?.paint(ctx,x,y,h,(j+Q4.idx)%3===0?1:0)
   }
  }
  stream(t,R);
  for(let [x,y,ink] of cached.lights){
   const [u,v]=pr(x,y,-61);reflection(u,v,ink,t)
  }
  for(let [x,y,n,ox,oy] of cached.decks){
   const [u,v]=pr(x,y,-54);
   if(u-ox>VW||u+n.width<0||v-oy>VH||v+200<0)continue;
   ctx.drawImage(n,Math.round(u-ox),Math.round(v-oy))
  }
  for(let [x,y,h,k] of cached.trees){
   const [u,v]=pr(x,y,-54);
   if(visible(u,v,h))G.Q90Tree?.paint(ctx,u,v,h,k)
  }
  if(stage){
   for(let j=-1;j<=7;j++){
    const [x,y]=pr(R.x0+j*174,R.y1+256,-21);
    if(!visible(x,y,210))continue;
    ctx.save();ctx.translate(x,y);ctx.transform(A,-B*ID,0,1,0,0);
    for(let k=0;k<3;k++){
     const q=31*k;
     rect(ctx,0,q,175,30,'#050d14');rect(ctx,0,q+3,175,18,'#223435');rect(ctx,0,q+4,175,3,'#52787a');
     rect(ctx,13,q,17,30,'#141c24');rect(ctx,16,q,4,29,'#814337')
    }
    ctx.restore();post(ctx,x,y,aqua,.69);reflection(x,y+83,aqua,t,.75)
   }
  }
  ctx.restore()
 }
 function backWall(t){
  if(!rear())return false;
  const R=Q4.R;
  const [x,y]=pr(R.x0,R.y0),w=R.x1-R.x0;ctx.save();
  const {block}=mesh(ctx,[x,y]),mat=clad(6,'#0b201e46','#071923ac');
  block(0,-10,0,w,10,17,black,mat,'#837461');
  for(let i=0;i<w;i+=84){
   block(i,-12,0,10,14,35,black,'#483736',rim);
   if(i%252===0)post(ctx,x+A*i+4,y-B*i*ID,stage?aqua:gold,.63)
  }
  if(stage){
   for(let u=0;u<3;u++)block(0,-10,26+14*u,w,10,9,black,'#235153','#72908a');
   for(let i=0;i<w;i+=168){block(i,-15,12,14,16,66,black,board,copper)}
  }
  ctx.restore();return true
 }
 // A railing consists of many little angled quads. Reuse one high-density
 // raster per shape instead of transforming a cladding texture per baluster.
 const rails=new Map();
 function railing(w,d,side,door){
  const id=[+!!stage,w,d,+side,+!!door].join('/');
  let frame=rails.get(id);
  if(frame)return frame;
  const ox=2,oy=49,ww=Math.ceil(w*A+d*B)+8,hh=Math.ceil(d*A*ID)+oy+6;
  const n=canvas(ww*2,hh*2),g=n.getContext('2d');
  g.scale(2,2);
  const {block}=mesh(g,[ox,oy]),edge=stage?'#40615c':'#86654c';
  const mat=clad(stage?4:6,'#0c151846','#041426cb');
  if(side){
   block(0,0,0,w,d,15,mat,black,edge);block(0,1,13,w+1,7,22,black,board,rim);
   if(!door)for(const z of [19,29])block(4,0,z,4,d,2,black,board,'#ad8764');
  }else{
   block(0,0,0,w,d,10,black,mat,edge);
   for(const z of [14,23])block(0,4,z,w,3,2,black,black,edge);
   block(0,2,9,5,6,19,black,board,edge);
  }
  if(rails.size>=36)rails.clear();
  rails.set(id,frame={n,ww,hh,ox,oy});return frame
 }
 const flow=Q4_DRAW.wallL,front=Q4_DRAW.wallF;
 for(const type of ['wallL','wallF']){
  Q4_DRAW[type]=function(b,t){
   if(!active())return (type==='wallL'?flow:front).apply(this,arguments);
   const {x,y,w,d}=b,[u,v]=pr(x,y),side=type==='wallL';
   if(u< -129||u>VW+95||v< -122||v>VH+165)return;
   const num=side?Math.round((y-Q4.R.y0)/60):Math.round((x-Q4.R.x0+10)/64);
   const {n,ww,hh,ox,oy}=railing(w,d,side,b.door);
   const smooth=ctx.imageSmoothingEnabled;
   ctx.imageSmoothingEnabled=true;ctx.drawImage(n,u-ox,v-oy,ww,hh);ctx.imageSmoothingEnabled=smooth;
   if(side){
    if(num%4===1&&!b.door)post(ctx,u+6,v,stage?aqua:gold,.7);
    if(START.y>=y&&START.y<y+d){
     
     for(const n of [-1,1]){
      const [px,py]=pr(x,START.y+n*43);post(ctx,px,py,stage?aqua:gold,.88);
      glow(ctx,px+6,py,57,25,stage?aqua:gold,.29)
     }
     label(x-5,START.y,46,'LỐI VÀO','#ffe0a0',11);
    }
   }else{
    if(num%4===1){
     const [px,py]=pr(player.x,player.y);
     if(Math.abs(px-u)<60&&py>=v-108)ctx.globalAlpha*=.19;
     post(ctx,u,v,stage?aqua:gold,.72)
    }
   }
  }
 }
 // Swaying lights and dense foliage pass in front of empty space only.
 function border(q,t){
  if(!active()||off())return;
  const R=Q4.R;if(still())t=0;
  for(let j=0;j<6;j++){
   const X=R.x0-85+j*222,Y=R.y1+171+60*(j%2),[x,y]=pr(X,Y,-48),h=j%2?163:197;
   if(!visible(x,y,h))continue;
   const near=o=>{
    if(!o||o.got||o.dead)return false;
    const [u,v]=pr(o.x,o.y,o.z||0);
    return Math.abs(u-x)<h*.74&&v>y-h-46
   };
   const fade=near(player)||near(boss)||enemies.some(near)||heals.some(near)||crystals.some(near)||specimens.some(near)||projectiles.some(near)||Q4.spawns.some(near);
   q.push({d:depth(X,Y),fn:()=>{
    ctx.save();ctx.globalAlpha*=fade?.045:VH>VW?.32:.9;
    // Portrait's foreground should live on the canal side of the rail,
    // never cover a walkable strip, collectible or active warning.
    if(VH>VW){const a=pr(R.x0,R.y1),b=pr(R.x1,R.y1),m=(b[1]-a[1])/(b[0]-a[0]);ctx.beginPath();ctx.moveTo(-4,a[1]+m*(-4-a[0])+5);ctx.lineTo(VW+4,a[1]+m*(VW+4-a[0])+5);ctx.lineTo(VW+4,VH+4);ctx.lineTo(-4,VH+4);ctx.closePath();ctx.clip()}
    // Mooring platform. Anchor the lamp or the planter at its centre.
    const {block}=mesh(ctx,[x-24*A-16*B,y-(16*A-24*B)*ID]);
    if(j%3===1)reflection(x,y+13,gold,t);
    block(0,0,-24,48,32,23,black,'#301d1c','#553c2b');
    for(const a of [1,40])block(a,26,-33,7,7,39,black,board,copper);
    if(j%3===1)post(ctx,x,y,gold,1.21)
    else G.Q90Tree?.paint(ctx,x,y,h,j%3===0?1:0);
    ctx.restore()
   }})
  }
 }
 G.Q90Canal=Object.freeze({bank,border,backWall,bulb,reflection});
})();
