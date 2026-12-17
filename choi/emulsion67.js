// Local transformation light, drawn in the actor's depth pass. Use the same
// committed event, clock and world projection as the combat cels in vfx59.
(()=>{
 'use strict';
 const G=globalThis,ink=G.Q60Ink,fx=G.Q59FX,juice=G.Q4J?.state;
 if(!ink||!fx||!juice||typeof actor57!=='function')return;
 const tau=Math.PI*2,cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-(1-cl(x))**3;
 const fall=(t,a,b)=>1-cl((t-a)/(b-a));
 const poly=(c,col,...p)=>{
  c.beginPath();c.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.closePath();c.fillStyle=col;c.fill();
 };
 function halo(c,x,y,w,h,rgb,alpha){
  if(alpha<.01||w<=0||h<=0)return;
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=alpha;
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,rgb);g.addColorStop(.43,rgb+'75');g.addColorStop(1,rgb+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 function ray(c,x,y,r,ink){
  poly(c,ink,x-r,y,x-.12*r,y-1,x,y-.44*r,x+.12*r,y-1,x+r,y,x+.1*r,y+1,x,y+.44*r,x-.12*r,y+1);
 }
 function disc(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill();
 }
 function moon(c,t){
  const grow=out(t/.22),wane=out((t-.41)/.60),r=30+23*grow;
  c.save();c.translate(-9*grow,-38-32*grow-13*wane);
  halo(c,0,0,r*1.96,r*1.96,'#f73217',.95);
  const face=c.createLinearGradient(-20,-r,11,r);
  face.addColorStop(0,'#ffb359');face.addColorStop(.27,'#ff4d25');
  face.addColorStop(.72,'#ad1222');face.addColorStop(1,'#410d23');
  disc(c,0,0,r+1.3,'#ffad63');disc(c,0,0,r,face);
  c.save();c.clip();
  // Thin cloud bands slide beneath the red rim. The face and hooked lamp
  // in silhouette come from the actual character sprite painted over it.
  for(let i=0;i<8;i++){
   const x=(i*43%99)-60+t*(6+i),y=i*12-39;
   poly(c,i%2?'#73172c47':'#ffdb8542',x-48,y+3,x-4,y-2,x+38,y,x+9,y+2);
  }
  const cover=-r*(2.13-1.98*wane);
  disc(c,cover,6,r*1.04,'#170e22de');c.restore();
  c.save();c.rotate(-.43);
  for(let i=0;i<3;i++){
   const s=(i+1)*.4,rot=out((t-i*.034)/.46);
   c.lineWidth=i===0?1.75:.8;c.strokeStyle=i===0?'#ffcd87':'#ff6938';
   c.beginPath();c.arc(0,0,r+4+i*4,3.01+s+rot,3.18+s+rot*2.35);c.stroke();
  }
  c.restore();c.restore();
  for(let i=0;i<15;i++){
   const u=cl((t-.018*i)*1.41);
   if(!u||u>=1)continue;
   const x=(i%2?1:-1)*(18+i*31%37+u*26),y=-4-(54+i*17%92)*u+19*u*u;
   const h=(1-u)*(3+i%6);
   poly(c,i%3?'#ff7f32':'#ffdd91',x-1,y+h,x+.5,y,x+2,y-h,x+1,y+h*.3);
  }
 }
 function exposure(c,t,side,key){
  if(t<0)return;
  const u=out(t/.31),dim=fall(t,.29,.78),bright=fall(t,0,.13);
  if(dim<=0)return;
  c.save();c.translate(side*(12+50*u),-34-38*u+42*t*t);
  c.rotate(side*(.05+.30*u+.28*t));c.globalAlpha*=dim*(.44+.46*u);
  const page=c.createLinearGradient(-19,-26,19,27);
  page.addColorStop(0,'#fffce1');page.addColorStop(1,'#bc7533');
  c.fillStyle='#1c1420';c.fillRect(-21,-27,42,55);
  c.fillStyle=page;c.fillRect(-20,-26,40,52);
  c.fillStyle='#262031';c.fillRect(-17,-23,34,40);
  c.save();c.beginPath();c.rect(-17,-23,34,40);c.clip();
  if(loaded(key)){
   const im=assets[key],w=46*im.naturalWidth/im.naturalHeight;
   c.drawImage(im,-w*.5,-23,w,46);
  }
  c.fillStyle='#ffb95b40';c.fillRect(-17,-23,34,40);
  c.globalAlpha*=bright;c.fillStyle='#fffcd6';c.fillRect(-17,-23,34,40);
  c.restore();
  c.fillStyle='#6b3f23';for(let i=0;i<3;i++)c.fillRect(-16+3*i,20,1.5,3);
  c.restore();
 }
 function camera(c,t){
  // Mechanical stops coincide with the slaps in foley59 (0 and 214 ms).
  const hit=Math.max(fall(t,0,.105),t>=.214?fall(t,.214,.325):0);
  const a=.17+out(t/.4)*.52,r=42+12*out(t/.16),hole=35-23*hit;
  c.save();c.translate(0,-43);halo(c,0,0,92,79,'#ffb638',.54+hit*.4);
  c.rotate(a);
  for(let j=0;j<8;j++){
   c.rotate(tau/8);
   poly(c,'#211a24e0',hole,0,r,-18,r,18,hole*.707,hole*.707);
   poly(c,'#9b582e',hole,0,r,-18,r,12,r-5,10);
   poly(c,'#ffe293',hole,0,r,-18,r,-16);
   c.beginPath();c.arc(0,0,r+6,.04,.72);c.strokeStyle='#ffc358';c.lineWidth=1.2;c.stroke();
  }
  c.restore();
  exposure(c,t,-1,'dung-new');exposure(c,t-.214,1,'dung-evo');
  if(hit>0){halo(c,28,-49,56,26,'#ffdf87',hit);ray(c,28,-49,51*hit,'#fff8db')}
 }
 function shard(c,t,x,y,h,w,angle){
  if(t<=0||t>=.88)return;
  const u=out(t/.23),f=out((t-.38)/.50),z=h*(u-.43*f);
  c.save();c.translate(x,y-34*f);c.rotate(angle*(.64+.36*u)+f*.15);c.globalAlpha*=fall(t,.47,.88);
  const g=c.createLinearGradient(-w,0,w,-z);
  g.addColorStop(0,'#123b74e6');g.addColorStop(.57,'#4da9d7e3');g.addColorStop(1,'#d8ffff');
  poly(c,g,0,0,-w,-z*.57,-w*.68,-z*.83,0,-z,w,-z*.65,w*.72,-z*.33);
  poly(c,'#c7ffff8c',0,0,-w,-z*.57,-w*.68,-z*.83,-w*.23,-z*.59);
  poly(c,'#2553b6a4',0,0,-w*.23,-z*.59,w,-z*.65,w*.72,-z*.33);
  poly(c,'#b5caffd0',0,0,w*.72,-z*.33,w,-z*.65);
  poly(c,'#a2efff',-w*.68,-z*.83,0,-z,w,-z*.65,-w*.23,-z*.59);
  poly(c,'#edffff',-w*.68,-z*.83,0,-z,-w*.23,-z*.59);
  poly(c,'#ddfffa',-w,-z*.57,-w*.68,-z*.83,-w*.81,-z*.57,0,0);
  const shine=cl(1-Math.abs(t-.23)/.21);
  halo(c,0,-z,w*2,w*2,'#93eeff',shine);
  if(shine>.1)ray(c,0,-z,12*shine,'#f7ffff');
  c.restore();
 }
 function quartz(c,t){
  halo(c,-19,-52,84,82,'#46baff',.68*fall(t,.38,.79));
  // One group for each of the three glass transients. Unequal depths
  // and lengths keep the upper edge of Linh's bow unobstructed.
  shard(c,t,-9,-7,118,14,-.30);
  shard(c,t-.09,-14,-3,98,11,-.75);
  shard(c,t-.09,12,-5,88,10,.44);
  shard(c,t-.21,-19,-2,71,9,-1.05);
  shard(c,t-.21,22,1,60,8,.86);
 }
 const motifs=[moon,camera,quartz],colors=['#fe4a23','#ffc45d','#73d5ff'];
 const drawActor=actor57,other=ink.paint;
 let live=null;
 // Use the existing evolve event in place of its generic particle fan. Its
 // age freezes during pause/hit-stop and expires on the original timeline.
 ink.paint=function(c,e,k){
  if(e.kind!=='evolve')return other.apply(this,arguments);
  live={event:e,owner:player,room:Q4.spec};
  return true;
 };
 actor57=function(i,o,t,q,pose,h,moving,alpha,isPlayer){
  if(isPlayer&&mode==='play'&&over>0&&!juice.reduce&&motifs[i]){
   const first=fx.pose(i),e=live?.owner===o&&live.room===Q4.spec&&live.event.i===i&&
    live.event.age<live.event.duration?live.event:first?.kind==='evolve'?first:null;
   if(e){
    const age=Math.floor(e.age*24+1e-6)/24;
    const opacity=fall(age,.58,.99);
    if(opacity>0){
     const [x,y]=pr(o.x,o.y);
     ctx.save();
     try{
      ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=opacity;
      halo(ctx,x,y+1,82,23,colors[i],.64);
      ctx.translate(q[0],q[1]);ctx.scale(e.dir||1,1);
      motifs[i](ctx,age);
     }finally{ctx.restore()}
    }
   }
  }else if(isPlayer&&(!over||juice.reduce))live=null;
  return drawActor.apply(this,arguments);
 };
})();
