// Bến Rỉ Sét • wet stone, ironwork and cables on three depth planes.
// Everything here uses the existing world camera. No encounter RNG or pixel
// readbacks. Static masks are baked into the quay once per room.
(()=>{
 'use strict';
 const G=globalThis,P=G.Q90Block;
 if(!P)return;
 const {canvas,glow,pts}=P,{min,max,round,sin,PI}=Math;
 const TAU=2*PI,S=288,T=192;
 const paints=new Map();
 let plane=null,groundRoom=null;
 function material(kind){
  if(paints.has(kind))return paints.get(kind);
  const iron=kind===1,wood=kind===2,w=iron?72:wood?144:48,h=iron?48:wood?16:32;
  let seed=444+kind;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const height=new Float32Array(S*T),grain=new Float32Array(S*T);
  const albedo=canvas(S,T),g=albedo.getContext('2d'),tile=g.createImageData(S,T);
  const spec=canvas(S,T),d=spec.getContext('2d'),mask=d.createImageData(S,T);
  // Height field of the masonry: bevel, stepped chipped corners, pitting,
  // hand-set slabs, recessed rivets on the industrial plates.
  for(let j=0;j<T/h;j++)for(let i=0;i<S/w;i++){
   const base=1.12+rand()*.45,angle=(rand()-.5)*.35,shift=iron?0:j%2*w/2;
   const chip=[rand()*8,rand()*7,rand()*9,rand()*6];
   for(let y=0;y<h;y++){
    const fibre=rand();
    for(let x=0;x<w;x++){
     const k=(j*h+y)*S+(i*w+x+shift)%S;
     const dx=min(x,w-x),dy=min(y,h-y),gap=min(dx,dy);
     const corner=chip[(x>w/2?1:0)+(y>h/2?2:0)];
     const bevel=iron?gap:min(gap,dx+dy-corner*.52+(rand()-.5)*1.3);
     const pit=rand()<.025?.36:0;
     const z=base+angle*(x/w-.5)+(rand()-.5)*(iron?.05:.23)-pit;
     let b=min(1,max(0,bevel/(iron?1.3:2.6)))*z;
     if(iron&&dx<8&&dy<8){
      const r=(dx-5)**2+(dy-5)**2;
      if(r<8)b+=r<=3?.7:-.6
     }
     height[k]=b;
     grain[k]=wood?(fibre-.5)*.48+sin(x*.13+y*3)*.06:(rand()-.5)*.16
    }
   }
  }
  // Tangent-space normal from wrapped central differences. Grazing skylight
  // catches the back lip. Save a second, untinted glint mask for local lights.
  const p=tile.data,m=mask.data;
  for(let y=0;y<T;y++)for(let x=0;x<S;x++){
   const i=x+y*S,k=i*4,z=height[i];
   const nx=height[x?i-1:i+S-1]-height[x===S-1?i-S+1:i+1];
   const ny=height[y?i-S:i+S*(T-1)]-height[y===T-1?x:i+S];
   const nz=1/Math.sqrt(1+nx*nx+ny*ny);
   const diffuse=(.69-.37*nx-.62*ny)*nz;
   const edge=max(0,(.81-.27*nx-.52*ny)*nz);
   const shine=edge**22;
   const value=(diffuse-.69)*.63+(z-1.34)*.24+grain[i];
   const lit=value>0;
   p[k]=lit?179:2;p[k+1]=lit?201:8;p[k+2]=lit?200:16;
   p[k+3]=lit?min(68,91*value+34*shine):min(172,-196*value);
   m[k]=255;m[k+1]=255;m[k+2]=240;
   m[k+3]=min(255,max(0,z-.5)*(shine*320+rand()**7*110));
  }
  g.putImageData(tile,0,0);d.putImageData(mask,0,0);
  const result={albedo,spec};paints.set(kind,result);return result
 }
 function fill(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 // Dark foundry seal. Fisheye and breakwater are also on the passport stamp.
 function foundry(g,x,y,r){
  g.save();g.translate(x,y);g.scale(r/60,r/60);
  const arc=(size,col,width)=>{
   g.beginPath();g.arc(0,0,size,0,TAU);g.strokeStyle=col;g.lineWidth=width;g.stroke()
  };
  g.globalAlpha=.6;
  arc(59,'#abb19d77',2);arc(55,'#060c13',7);arc(53,'#917448',1.6);
  arc(48,'#0d191c',7);arc(43,'#a283576e',2);
  for(let j=0;j<36;j++){
   g.rotate(TAU/36);
   fill(g,-1,-51,j%3?1:3,j%3?3:6,j%3?'#aa8a5b':'#d2ad6c')
  }
  arc(39,'#080f16',3);arc(16,'#967349',3);
  for(let a of [-1,1]){
   g.beginPath();g.moveTo(-39,0);g.quadraticCurveTo(0,a*40,39,0);
   g.lineWidth=3;g.strokeStyle='#9c7c50';g.stroke();
   for(let b of [-1,1])fill(g,16*b-5,27*a,10,1.6,'#b99359')
  }
  pts(g,[[-6,0],[0,-14],[6,0],[0,14]],'#b18a52');
  fill(g,-37,-1,12,2,'#ae8855');fill(g,25,-1,12,2,'#ae8855');
  g.restore()
 }
 function relief(g,W,H,hot,fillLight,cold){
  const id=Q4.spec.theme;
  const quay=['kenh','cau','lan88','cho81','bat','kho'].includes(id);
  const metal=cold||['mai81','da88','lo81','ray','cont','phao81'].includes(id);
  const {albedo,spec}=material(metal?1:quay?2:0);
  plane=spec;groundRoom=Q4.R;
  const mid=H/2;
  g.save();
  // Keep the relief map for specular bounce, with enough transmission
  // for etched paver lips instead of a flat wall-to-wall material.
  g.globalAlpha=quay?.28:metal?.31:.22;
  g.fillStyle=g.createPattern(albedo,'repeat');g.fillRect(0,0,W,H);
  g.globalAlpha=1;
  const zone=id==='lo81'||id==='lo'?4:cold?2:quay?1:id==='cho'?3:0;
  G.Q14Paving?.wet(g,W,H,zone,false,true,id);
  if(!quay&&!Q4.spec.dem&&ldContract?.song==null){
   for(let x=265;x<W-100;x+=637)foundry(g,x,mid,metal?59:49);
  }
  // Two narrow gutters catch reflected sky at the edges of the centre lane.
  if(!metal&&!quay)for(let side of [-1,1]){
   const y=mid+side*126;
   fill(g,0,y-4,W,8,'#040e14aa');
   for(let j=0;j<W;j+=47){
    fill(g,j,y-4,45,2,'#90745091');fill(g,j,y+3,44,1.5,'#a59a7575');
    for(let t=0;t<3;t++)fill(g,j+2+t*14,y,10,2,'#6174786b')
   }
  }
  const stamp=canvas(S,T),s=stamp.getContext('2d');
  const pool=(x,y,w,h,c,power)=>{
   x=round(x);y=round(y);w=round(w);h=round(h);
   s.clearRect(0,0,S,T);s.globalCompositeOperation='source-over';
   glow(s,w/2,h*.43,w*.52,h*.62,c,1);
   s.globalCompositeOperation='destination-in';
   s.save();s.translate(-x,-y);
   s.fillStyle=s.createPattern(spec,'repeat');s.fillRect(x,y,S,T);
   s.restore();g.globalAlpha=power;
   g.drawImage(stamp,0,0,w,h,x,y,w,h)
  };
  g.globalCompositeOperation='lighter';
  for(const b of buildings){
   if(b.lw||b.sgActor||!b.h||b.kind.startsWith('wall'))continue;
   const bulb=b.kind==='lamp'||b.kind==='demLight';
   if(!bulb&&(!b.solid||b.h<43||b.cover))continue;
   const x=b.x-Q4.R.x0+(bulb?16:b.w*.47),y=b.y-Q4.R.y0+(bulb?0:b.d);
   pool(x-94,y-10,188,190,b.kind==='radio'||b.kind==='pump'?fillLight:hot,.95)
  }
  for(let x=52,j=0;x<W;x+=256,j++)pool(x-98,H-172,196,180,cold&&j%2?fillLight:hot,.77);
  g.restore()
 }
 // The glint field stays in the street while the attack travels over it.
 // Composite only a 176x148 light cookie and never copy the scene itself.
 let bounce,bumpPattern;
 function strike(){
  if(!plane||groundRoom!==Q4.R||mode!=='play'||P.still()||!P.live()||enemies.length>9)return;
  const dash=player.dash>0,attack=player.attack>0&&G.Q444LivingWorld?.attackPose(player);
  if(!dash&&!attack&&over<=0)return;
  const pulse=attack?max(0,1-Math.abs(attack.progress-.42)*2.2):0;
  const power=min(1,(dash?.52:pulse*.92)+(over>0?.34:0));
  if(power<.045)return;
  const x=round(player.x-Q4.R.x0+(attack?player.face*pulse*35:0))-88,y=round(player.y-Q4.R.y0)-74;
  if(!bounce)bounce=canvas(176,148);
  const g=bounce.getContext('2d');
  if(bumpPattern?.tile!==plane)bumpPattern={tile:plane,p:g.createPattern(plane,'repeat')};
  const color=G.Q59FX?.cosmetic?.(active)?.[0]||chars[active].color;
  const c=/^#[a-f0-9]{6}$/i.test(color)?color:'#ffaf53';
  g.clearRect(0,0,176,148);
  glow(g,88,74,88,74,c,1);
  g.save();g.globalCompositeOperation='destination-in';g.translate(-x,-y);
  g.fillStyle=bumpPattern.p;g.fillRect(x,y,176,148);g.restore();
  glow(g,88,74,85,69,c,.21);
  const R=Q4.R;
  ctx.save();ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,...pr(R.x0,R.y0));
  ctx.beginPath();ctx.rect(0,0,R.x1-R.x0,R.y1-R.y0);ctx.clip();
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=power;
  ctx.drawImage(bounce,x,y);ctx.restore()
 }
 // A pair of hanging ferry lights, viewed through a bundle of service wires.
 // Separate soft-focus plates at different distances keep the street sharp.
 let rig;
 function cables(c,industrial,side){
  const a=canvas(462,213),g=a.getContext('2d');
  const wire=(u,v,h,y,col,w)=>{
   g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(-24,u);
   g.quadraticCurveTo(h,y,464,v);g.stroke()
  };
  const black='#040910',warm=industrial?'#24656a':'#a1562e';
  wire(138,-60,177,145,black,5);wire(136,-62,177,143,warm+'8c',1.1);
  wire(87,-51,245,151,black,2.6);
  wire(81,-13,153,118,black,2);
  wire(63,-121,169,82,black,8);
  wire(59,-125,169,78,warm+'ba',1.4);
  for(let i=0;i<4;i++){
   g.save();g.translate(65+i*9,115-i*2);g.rotate(-.19);
   fill(g,0,-15,6,39,black);fill(g,0,-13,1.4,21,warm);g.restore()
  }
  const x=side?169:237,y=side?121:90;
  fill(g,x-2,y-66,4,68,black);
  // Striped glass, four ribs, and a pointed rain hood.
  g.save();g.translate(x,y);
  const k=side?1:.75;g.scale(k,k);
  fill(g,-8,-9,16,10,black);fill(g,-13,-3,26,6,black);
  pts(g,[[-12,2],[-23,15],[23,15],[12,2]],black);
  pts(g,[[3,4],[12,3],[20,14],[9,14]],warm);
  fill(g,-25,14,50,4,black);
  const light=g.createLinearGradient(-15,0,15,0);
  light.addColorStop(0,industrial?'#175457':'#a12213');light.addColorStop(.48,'#fffed3');
  light.addColorStop(1,industrial?'#236378':'#d24a12');
  fill(g,-15,18,30,27,light);
  for(let i of [-18,-8,7,16])fill(g,i,17,3,30,black);
  for(let j of [22,39,43])fill(g,-19,j,38,3,black);
  fill(g,-12,46,24,4,black);fill(g,-3,50,6,9,black);
  g.globalCompositeOperation='lighter';
  glow(g,0,28,100,88,c,.37);glow(g,0,28,44,44,c,.63);glow(g,0,28,13,17,'#fff4be',.9);
  g.restore();
  // Shallow defocus is done once on a deliberately small intermediate.
  const n=canvas(173,80);
  n.getContext('2d').drawImage(a,0,0,173,80);
  return n
 }
 function overhead(){
  if(!P.live()||!P.art()||!Q4.R||mode!=='play'||P.still()||Q4.spec.dem||ldContract?.song!=null)return;
  const R=Q4.R;
  if(rig?.room!==R){
   const blue=stage||['ong','da88','loc','nap','bom','xa','phao81'].includes(Q4.spec.theme);
   const c=blue?'#3ad9ea':Q4.spec.theme==='lo81'?'#ff5310':'#ff8122';
   rig={room:R,left:cables(c,blue,false),right:cables(blue?'#827dff':c,blue,true)}
  }
  const phone=VH>VW,span=min(1.12,VW/(phone?708:1195),VH/530);
  // Close props pass at a higher angular speed, with bounded travel so
  // neither lamp can obscure a fighter or the combat cues at centre frame.
  const pan=(ixCam-(R.x0+R.x1)/2),tilt=(iyCam-(R.y0+R.y1)/2);
  const dy=min(65,max(-14,tilt*.24));
  const [,y]=pr(player.x,player.y,player.z||0);
  const fade=min(1,max(0,(y-95)/118));
  if(fade<=0)return;
  const left=max(-200,min(122,pan*.43)),right=max(-190,min(127,pan*.56));
  ctx.save();ctx.globalAlpha*=fade*(phone?.50:.86);ctx.imageSmoothingEnabled=true;
  const top=phone?71:-30;
  ctx.drawImage(rig.left,round((-103-left)*span),round((top-dy)*span),462*span,213*span);
  ctx.translate(VW,0);ctx.scale(-1,1);
  ctx.drawImage(rig.right,round((-68+right)*span),round((top-14-dy*.82)*span),462*span,213*span);ctx.restore()
 }
 G.Q95Ben=Object.freeze({relief,strike,overhead});
})();
