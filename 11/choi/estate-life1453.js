/* Q444 • Living Estate (1453). Every moving mechanical pixel comes from the approved 1452 scene.
   The simulation is visual only; no new RNG, rewards, clock, collision, save or combat mutations. */
(()=>{'use strict';
const G=globalThis,{sin,cos,PI,abs}=Math,tau=2*PI,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),fract=x=>x-Math.floor(x),smooth=x=>(x=clamp(x),x*x*(3-2*x));
const geometry={
 rear:[[406,79,16,.36],[471,97,12,-.62],[555,90,28,.23]],
 pumps:{0:[178,307,13],3:[165,520,15]},
 beds:{1:[379,314,9],2:[648,314,9],7:[379,415,9],8:[654,414,10],9:[374,519,10],10:[666,519,10],11:[377,622,10],12:[686,623,9]},
 waters:{
  left:[[9,379],[49,356],[57,463],[18,492]],right:[[1584,181],[1622,178],[1643,253],[1638,301],[1603,289]],right2:[[1625,337],[1668,332],[1671,430],[1647,449]],
  bottomL:[[115,880],[272,883],[421,894],[593,888],[612,941],[91,941]],bottomR:[[1025,884],[1164,890],[1295,877],[1361,880],[1372,941],[1006,941]],
  pen:[[1108,376],[1341,371],[1359,422],[1322,433],[1133,428],[1100,411]],pond:[[1202,705],[1282,702],[1309,713],[1317,733],[1205,733]]
 },
 lamps:[[107,181,14],[208,287,14],[201,487,15],[590,142,14],[829,105,12],[1097,235,16],[1135,370,15],[1164,510,14],[1483,218,15],[1532,365,15],[1579,526,14],[647,665,16],[961,654,13],[701,812,18],[962,812,18]],
 reflections:[[820,431,20,62],[610,789,24,36],[900,700,24,54],[1466,460,17,30],[195,403,15,45],[195,620,18,47],[1120,448,17,26],[1507,560,18,37]],
 vents:[[650,79,1],[718,72,1],[1336,188,-1],[1401,306,1],[1457,457,1]]
};
function make(ctx,visible){
 const boxCache=new WeakMap();
 const box=pts=>{if(boxCache.has(pts))return boxCache.get(pts);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];boxCache.set(pts,b);return b};
 const clip=pts=>{ctx.beginPath();for(let i=0;i<pts.length;i++)i?ctx.lineTo(...pts[i]):ctx.moveTo(...pts[i]);ctx.closePath();ctx.clip()};
 const region=pts=>{const [l,t,r,b]=box(pts);return visible((l+r)/2,(t+b)/2,Math.max(r-l,b-t)*.55+8)};
 function withPlate(fn){ctx.save();ctx.translate(-1160,-700);ctx.scale(2320/1672,1310/941);try{fn()}finally{ctx.restore()}}
 function rotor(im,x,y,r,a){if(!visible(x,y,r+4)||abs(a)<.001)return;ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.clip();ctx.rotate(a);ctx.drawImage(im,x-r,y-r,r*2,r*2,-r,-r,r*2,r*2);ctx.restore()}
 function glow(x,y,rx,ry,col,amount){if(!visible(x,y,Math.max(rx,ry)))return;ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);ctx.globalCompositeOperation='screen';ctx.globalAlpha=amount;const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(.37,col+'6b');g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()}
 function water(im,pts,t,seed=0){if(!region(pts))return;const [l,top,r,bot]=box(pts),rows=Math.min(16,Math.max(5,Math.ceil((bot-top)/6))),dy=(bot-top)/rows;ctx.save();clip(pts);
  // Move the actual painted water/lily texture, not translucent copies of it.
  // Overscan each strip and pin the shoreline via a fixed polygon clip.
  for(let i=0;i<rows;i++){const yy=top+i*dy,dx=sin(t*1.6+i*.62+seed)*3.7+sin(t*.91+i*1.52)*1.8,srcX=Math.max(0,l-6),srcR=Math.min(im.naturalWidth||1672,r+6);ctx.globalAlpha=1;ctx.drawImage(im,srcX,yy,srcR-srcX,dy+.65,srcX+dx,yy,srcR-srcX,dy+.65)}
  // Short moving glints and elliptical eddies are tied to the surface direction.
  ctx.lineCap='round';for(let j=0;j<7;j++){const f=fract(t*.18+j*.137+seed*.19),yy=top+(bot-top)*f,mid=l+(r-l)*(.32+.25*sin(j*2.7+seed))+sin(t*1.2+j)*12,len=9+(r-l)*.09*(.55+.45*sin(t*1.7+j)),alpha=.14+.35*sin(f*PI);ctx.strokeStyle='rgba(175,218,174,'+alpha+')';ctx.lineWidth=.85+(j%3)*.3;ctx.beginPath();ctx.moveTo(mid,yy);ctx.quadraticCurveTo(mid+len*.55,yy-1.8,mid+len,yy);ctx.stroke()}
  ctx.restore()}
 function steam(x,y,dir,t,power=.65){if(!visible(x,y,75))return;for(let j=0;j<4;j++){const f=fract(t*(.27+power*.03)+j*.25+x*.013),fade=sin(f*PI),xx=x+dir*(8*f+7*sin(f*3+j*.7)),yy=y-43*f;ctx.save();ctx.translate(xx,yy);ctx.scale(1+.6*f,.7+.5*f);const g=ctx.createRadialGradient(0,0,1,0,0,7+10*f);g.addColorStop(0,'#bcc6a4');g.addColorStop(1,'#bcc6a400');ctx.globalAlpha=.10*power*fade;ctx.fillStyle=g;ctx.fillRect(-20,-20,40,40);ctx.restore()}}
 function trickle(x,y,endX,endY,t){if(!visible(x,y,66))return;ctx.save();ctx.lineCap='round';
  // Continuous gravity-fed stream: dark wet core, two displaced light ribbons,
  // then independent falling highlights. No floating whole-screen particles.
  const q=(u,j=0)=>[x+(endX-x)*u+sin(u*8-t*5+j)*(.6+u*.8)+j*1.4,y+(endY-y)*u*u];
  for(let j=-2;j<=2;j++){ctx.strokeStyle=j===0?'#174a42bd':j%2?'#89c9b5a6':'#c2e0bca1';ctx.lineWidth=j===0?5.6:1.45;ctx.beginPath();ctx.moveTo(...q(0,j));for(let u=.1;u<=1.01;u+=.1)ctx.lineTo(...q(Math.min(1,u),j));ctx.stroke()}
  for(let j=0;j<9;j++){const u=fract(t*2.2+j*.12),a=clamp(u-.13),b=clamp(u+.07);ctx.strokeStyle='rgba(209,241,209,'+(.25+.36*sin(u*PI))+')';ctx.lineWidth=1.0+(j%2)*.65;ctx.beginPath();ctx.moveTo(...q(a,j%3-1));ctx.lineTo(...q(b,j%3-1));ctx.stroke()}
  for(let j=0;j<3;j++){const f=fract(t*.9+j/3),r=3+f*20;ctx.strokeStyle='rgba(183,218,164,'+(.65*(1-f))+')';ctx.lineWidth=1.05;ctx.beginPath();ctx.ellipse(endX,endY,r,r*.29,0,0,tau);ctx.stroke()}
  for(let j=0;j<5;j++){const u=fract(t*1.5+j*.2),dx=sin(j*3.2)*u*10,dy=-sin(u*PI)*6;ctx.fillStyle='rgba(205,235,188,'+(.5*(1-u))+')';ctx.fillRect(endX+dx,endY+dy,1.4,1.25)}ctx.restore()}
 function flame(im,t){const pts=[[425,170],[433,154],[443,151],[454,151],[468,150],[481,151],[494,153],[506,163],[505,193],[424,193]];if(!region(pts))return;ctx.save();clip(pts);
  // A real furnace throat: staggered hot tongues breathe at different rates.
  for(let i=0;i<7;i++){const x=425+i*12,dy=sin(t*3.7+i*.9)*5.8+sin(t*6.2+i*1.7)*2;ctx.drawImage(im,x,153,12,43,x,153+Math.max(-5,dy),12,43-dy)}
  ctx.restore();glow(461,181,45,26,'#ff984d',.12+.09*sin(t*4.3))}
 function insect(x,y,t,seed,kind='fly'){if(!visible(x,y,45))return;const im=G.Q14Beasts?.frame(kind,Math.floor(t*8+seed*3)%8);if(!im)return;const width=kind==='fly'?31:36,h=width*im.height/im.width;ctx.save();ctx.translate(x,y);if(cos(t*.91+seed)<0)ctx.scale(-1,1);ctx.globalAlpha=.90;ctx.drawImage(im,-width/2,-h/2,width,h);ctx.restore()}
 function orbit(id,t){const z=id===17?[1207,258]:id===18?[1223,398]:[1280,556],a=id*.37;const x=z[0]+sin(t*.79+a)*49+sin(t*1.64+a)*9,y=z[1]-17+sin(t*1.17+a)*11+cos(t*2.41+a)*3;insect(x,y,t,id)}
 function shutter(im,id,t,e){
  const g={17:[1031,232,1073,262],18:[1051,364,1097,393],19:[1080,516,1128,550]}[id];if(!g)return;
  const [l,top,r,bot]=g,cx=(l+r)/2,w=r-l,h=bot-top;if(!visible(cx,(top+bot)/2,55))return;
  // Staggered inspection cycle with a deliberate stop at top and bottom.
  const phase=fract(t*.106+id*.27),lift=e&&['release','ranch-feed'].includes(e.op)?9:phase<.12?0:phase<.30?smooth((phase-.12)/.18)*9:phase<.54?9:phase<.73?(1-smooth((phase-.54)/.19))*9:0;
  if(lift<.6)return;
  ctx.save();ctx.beginPath();ctx.moveTo(l,bot-1);ctx.lineTo(l,top+h*.44);ctx.quadraticCurveTo(l+3,top+2,cx,top);ctx.quadraticCurveTo(r-3,top+2,r,top+h*.44);ctx.lineTo(r,bot-1);ctx.closePath();ctx.clip();
  // Exposed warm interior remains behind the moving native metal mesh.
  ctx.drawImage(im,l,bot-3,w,7,l,bot-lift-1,w,lift+2);
  ctx.drawImage(im,l,top,w,h,l,top-lift,w,h);ctx.restore()
 }
 function curtain(im,pts,t,seed){if(!region(pts))return;const [l,top,r,bot]=box(pts),rows=7,h=(bot-top)/rows;ctx.save();clip(pts);for(let j=0;j<rows;j++){const dx=sin(t*1.15+j*.48+seed)*j*.22;ctx.globalAlpha=.8;ctx.drawImage(im,l,top+j*h,r-l,h,l+dx,top+j*h,r-l,h)}ctx.restore()}
 function base(im,t,reduced){if(reduced)return;withPlate(()=>{
  for(const [x,y,r,k] of geometry.rear)rotor(im,x,y,r,t*k*1.8);
  flame(im,t);
  for(const [j,key] of ['left','right','right2','bottomL','bottomR'].entries())water(im,geometry.waters[key],t,j+.4);
  for(const [i,[x,y,r]] of geometry.lamps.entries())glow(x,y,r*.9,r*1.25,'#ffc77b',.07+.075*(1+sin(t*1.1+i*1.77)));
  for(const [i,[x,y,rx,ry]] of geometry.reflections.entries())glow(x,y,rx,ry,i===1?'#e27c3e':i===3?'#9ebd73':'#cfa264',.055+.075*(1+sin(t*1.12+i*1.38)));
  glow(472,172,57,36,'#ff7040',.055+.04*(1+sin(t*2.2)+sin(t*3.1)*.35));
  for(const [i,[x,y,dir]] of geometry.vents.entries())if(fract(t*.11+i*.23)<.62)steam(x,y,dir,t+i,.78);
  curtain(im,[[1049,78],[1069,80],[1074,111],[1054,112]],t,4.1);curtain(im,[[1080,87],[1100,86],[1106,119],[1082,119]],t,2.5);curtain(im,[[1110,87],[1123,88],[1134,138],[1114,139]],t,.8);
  curtain(im,[[522,675],[581,678],[586,696],[571,727],[552,759],[527,760]],t,1.7);curtain(im,[[641,676],[689,673],[688,762],[663,765],[645,724]],t,4.1);
 })}
 function impulses(im,id,art,t,e,reduced){if(reduced)return;withPlate(()=>{
   const age=e?t-e.t:Infinity,live=age>=0&&age<e?.duration,q=live?clamp(age/e.duration):1;
   if(geometry.pumps[id]){const [x,y,r]=geometry.pumps[id];rotor(im,x,y,r,t*.6+(live&&e.op==='pump'?smooth(q)*tau*2:0));if(fract(t*.1+id*.35)<.72)steam(x-21,y-49,-1,t,.4);if(live)glow(x-26,y+24,15,25,'#8ce3a4',.13*(1-q))}
   if(id===18){water(im,geometry.waters.pen,t,2.1);trickle(1340,397,1328,425,t);shutter(im,id,t,e);orbit(id,t)}
   else if(id===17||id===19){shutter(im,id,t,e);orbit(id,t)}
   if(id===4){water(im,geometry.waters.pond,t,4.4);trickle(1296,696,1289,728,t+.8);if(live&&e.op==='feed'){ctx.strokeStyle='rgba(205,226,166,'+(.5*(1-q))+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(1250,721,3+q*31,1+q*9,0,0,tau);ctx.stroke()}}
   if(id===20)rotor(im,1558,706,13,t*.72);
   if(geometry.beds[id]&&!live){const [x,y,r]=geometry.beds[id];rotor(im,x,y,r,Math.sin(t*.63+id)*.26)}
   if(id===25&&live&&e.op==='pet-follow')glow(1035,731,50,30,'#e7be76',.16*(1-q));
   if(art.glass&&visible(art.center[0],art.center[1]-60,125)){const [l,top,r,bot]=art.glass,cx=(l+r)/2,cy=(top+bot)/2,press=live&&['incubate-ranch','nourish-ranch','hatch-ranch'].includes(e.op);ctx.save();ctx.beginPath();ctx.roundRect(l,top,r-l,bot-top,Math.min(12,(r-l)*.2));ctx.clip();glow(cx,cy,(r-l)*.47,(bot-top)*.45,'#b5d87b',press?.13*(1-q)+.05:.025+.015*sin(t*.8+id));for(let j=0;j<(press?15:9);j++){const f=fract(t*(press?.55:.34)+j*.137+id*.03),xx=cx+sin(j*7+t*.7)*(r-l)*.3,yy=bot-4-(bot-top-8)*f,rad=1.1+(j%4)*.65;ctx.globalAlpha=.26+.35*sin(f*PI);ctx.strokeStyle='#d7e9ae';ctx.lineWidth=.9;ctx.beginPath();ctx.arc(xx,yy,rad,0,tau);ctx.stroke()}ctx.globalAlpha=.40;ctx.strokeStyle='#b8dfa2';ctx.lineWidth=.9;for(let k=0;k<3;k++){const f=fract(t*.65+k/3);ctx.beginPath();ctx.ellipse(cx,bot-6,4+f*(r-l)*.41,1+f*3,0,0,tau);ctx.globalAlpha=.35*(1-f);ctx.stroke()}ctx.restore()}
   if(art.soil&&live){const [x,y,r]=geometry.beds[id]||[art.center[0],art.center[1],7];if(['water','help','rain','mutate'].includes(e.op)){rotor(im,x,y,r,smooth(q)*tau);const soil=art.soil;for(const [j,[px,py]] of soil.entries()){for(let k=0;k<4;k++){const f=fract(age*1.8+k*.25+j*.13),xx=px+(k-1.5)*5+sin(f*3+j)*2,yy=py-28*(1-f);ctx.strokeStyle='rgba(179,210,166,'+((.22+.30*sin(f*PI))*(1-q))+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(xx,yy-4);ctx.lineTo(xx+1,yy+1);ctx.stroke()}glow(px,py,18,8,e.op==='mutate'?'#b7bc67':'#8fb6a5',.08*(1-q))}}
    if(e.op==='pick'||e.op==='sow'){for(let k=0;k<5;k++){const a=q*24,xx=art.center[0]+cos(k*2.39)*a,yy=art.soil[1][1]-sin(q*PI)*(7+k*2);ctx.globalAlpha=1-q;ctx.fillStyle=k%2?'#a28b55':'#465d3c';ctx.beginPath();ctx.ellipse(xx,yy,1.4,2.5,k,0,tau);ctx.fill()}ctx.globalAlpha=1}}
   if(live&&e.op==='ranch-feed'&&art.interior){const [l,t0,r,b]=art.interior;glow(r-16,b-4,22,10,'#b9aa58',.13*(1-q))}
 })}
 function walkers(t,reduced){if(reduced)return [];return [[878,568,50,0,0],[1273,658,79,1.8,1]].map(([cx,cy,range,seed,i])=>{const phase=t*.48+seed,x=cx+Math.sin(phase)*range,y=cy+Math.sin(phase*.8+seed)*5;return {x,y,face:Math.cos(phase),id:i}}).filter(a=>visible(a.x,a.y,32))}
 function walker(a,t){withPlate(()=>{const im=G.Q14Beasts?.frame('cua-kim-sat',Math.floor(t*7+a.id*3)%8);if(!im)return;const w=45,h=w*im.height/im.width;ctx.save();ctx.translate(a.x,a.y);ctx.fillStyle='#10100db0';ctx.beginPath();ctx.ellipse(0,1,14,4,0,0,tau);ctx.fill();if(a.face<0)ctx.scale(-1,1);ctx.drawImage(im,-w/2,-h*.86,w,h);ctx.restore()})}
 return Object.freeze({base,impulses,walkers,walker});
}
G.QEstateLife1453=Object.freeze({make,geometry});
})();
