// Phường Rỉ Sét · Hẻm trên cao. The island and its mechanisms share the exact
// 1600 × 900 camera plate used on the title screen. Actors walk on the near
// gantry, in front of the safety rail, never on the district itself.
(()=>{
 'use strict';
 const G=globalThis,D=document,W=960,B=12, {sin,cos,min,max,ceil}=Math;
 const small=matchMedia('(pointer: coarse),(max-width:850px)').matches;
 let film,promise,cache;
 function load(){
   if(!promise)promise=G.V10Island?.reel()?.then(a=>{film=a;return true}).catch(()=>false);
   return promise;
 }
 const ready=()=>!!film;
 D.addEventListener('click',e=>{if(e.target.closest?.('.mission72,#go104'))load()},{capture:true});
 function sheet(h,k){
   const m=D.createElement('canvas');
   m.width=ceil((W+B*2)*k);m.height=ceil((h+B*2)*k);
   const c=m.getContext('2d');
   c.scale(m.width/(W+B*2),m.height/(h+B*2));c.translate(B,B);
   return c;
 }
 function wash(c,x,y,x1,y1,keys){
   const g=c.createLinearGradient(x,y,x1,y1);
   for(const [p,k] of keys)g.addColorStop(p,k);
   return g;
 }
 function haze(c,x,y,w,h,tint){
   c.save();c.translate(x,y);c.scale(w,h);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 // A single perspective deck, with reflections and hand-scored plate edges.
 function build(H,k){
   const c=sheet(H,k),g=sheet(.67*H,k),s=max(.638,H/766),y=.406*H;
   const unit=min(1.28,H/540),edge=H*.641,lip=H*.838;
   let seed=444;
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const ink='#100e09',iron='#463022',wear='#8a5432',brass='#bd874a',ivory='#ffdf89';
   const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
   const path=(a,w,f,fill=false)=>{
     c.beginPath();c.moveTo(a[0],a[1]);
     for(let j=2;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);
     if(fill){c.fillStyle=f;c.fill()}else{c.strokeStyle=f;c.lineWidth=w;c.stroke()}
   };
   function bolt(x,y,r){
     rect(x-r,y-r+1,r*2+.6,r*2,ink);rect(x-.8*r,y-r,r*1.5,r,wear);
     rect(x-r*.7,y-r,r,.75,ivory)
   }
   function cable(x,y,a,b,z,t,w,f=ink){
     c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,z,t);
     c.lineWidth=w;c.strokeStyle=f;c.stroke()
   }
   // Atmospheric perspective on the chimneys. Leave the eye and its moon
   // of ribs warm and crisp, use the rising green vapour to separate planes.
   rect(-14,-14,990,edge+17,wash(c,0,0,0,edge,[
     [0,'#090704cf'],[.22,'#160d0922'],[.58,'#100e0914'],[.76,'#17241bab'],[1,'#070e0dc7']]));
   for(const x of [142,807])haze(c,x,H*.49,256,H*.42,'#06100f91');
   haze(c,470,H*.624,558,H*.16,'#83c7666e');
   // Shallow layers of steam move independently under the deck.
   const steam=D.createElement('canvas');steam.width=360;steam.height=70;
   const fog=steam.getContext('2d');
   for(let j=0;j<34;j++){
     const u=rand(),v=rand();
     haze(fog,51+253*u,29+27*v,14+47*v,7+18*v,'#99cc5b22')
   }
   // The cut cable hangs over the missing left-hand rail. The taller
   // brace on the right still carries its inspection lamp.
   for(const sign of [1,-1]){
     c.save();c.translate(sign===1?0:960,0);c.scale(sign,1);
     const a=sign===1?19:12,cap=H*(sign===1?.243:.203);
     for(let n=0;n<6;n++){
       const z=298+rand()*103,slack=(.31+rand()*.13)*H;
       cable(-19,cap-34+n*6,z*.46,slack,z,-18,n===0?4:n<3?1.7:.7,'#0b0b08');
     }
     cable(-20,cap-15,100,cap+74,147,cap+3,2.2);
     cable(147,cap+3,159,cap-17,162,cap+3,.95);
     cable(40,cap-28,76,cap+48,40,edge,3.8);
     cable(46,cap-28,84,cap+62,29,edge+5,1.2);
     rect(-15,-16,46,edge+20,'#100f0c');rect(a,-15,10,edge+18,iron);
     rect(a+1,-15,1.4,edge+19,wear);rect(a+9,-15,2,edge+18,'#080706');
     for(let v=0;v<edge;v+=58){
       rect(-15,v,51,8,ink);rect(0,v+2,34,3,'#37291d');bolt(a+6,v+4,2)
     }
     path([17,cap+77,81,cap+7,75,cap+7,16,cap+63],0,ink,true);
     rect(0,cap,98,8,ink);rect(0,cap,98,1,wear);
     rect(87,cap-6,4,28,ink);
     const py=cap+29;
     haze(c,89,py,89,71,'#f4842a53');
     path([68,py-3,81,py-13,97,py-13,110,py-3],0,'#140e08',true);
     rect(69,py-4,40,2,brass);rect(73,py-2,31,2,ink);
     rect(72,py-3,12,1,ivory);
     rect(79,py,19,8,'#e08235');rect(81,py,15,5,'#fff4b8');
     rect(77,py+8,24,2,ink);rect(81,py+10,16,1,wear);
     for(const xx of [78,83,94,99])path([xx,py,xx+(xx<89?1:-1),py+8],1.5,ink);
     for(let j=0;j<4;j++)rect(85,cap-2+4*j,9,1.2,wear);
     haze(c,89,py,36,23,'#ffaf3759');
     c.restore()
   }
   // The pit below the catwalk, with its diagonal trusses and feed lines.
   rect(-14,lip-1,990,H-lip+16,'#0a0e09');
   haze(c,475,lip+34,510,104,'#354627ca');
   for(let x=-140;x<W+130;x+=155){
     path([x,lip+4,x+78,lip+90,x+155,lip+4],17,ink);
     path([x,lip+4,x+78,lip+90,x+155,lip+4],7,'#382719');
     path([x+4,lip+3,x+78,lip+85,x+153,lip+3],1.2,'#81532d');
     rect(x-7,lip,16,H-lip+13,'#070a06');rect(x-3,lip,4,84,iron);
     cable(x-18,lip+14,x+77,lip+94,x+183,lip+3,4,'#090705')
   }
   // Damp oxidised panels and overlapping seams in two rows.
   rect(-14,edge,990,lip-edge+1,wash(c,0,edge,0,lip,[
    [0,'#544232'],[.08,'#28281c'],[.38,'#353323'],[.64,'#26231a'],[1,'#181812']]));
   for(const x of [88,870,460]){
     haze(c,x,(lip+edge)*.5,110,54,x===460?'#a6bc4c44':'#de893c48');
     for(let j=0;j<70;j++){
       const v=rand(),w=rand()*35;
       rect(x+((rand()-.5)*2)*v*82-w*.5,edge+v*(lip-edge-3),w,.3+rand()*1.6,
         rand()<.39?'#0c0a0656':x===460?'#b9dd6634':'#eda05234')
     }
   }
   for(let j=0;j<1500;j++){
     const xx=rand()*990-15,yy=edge+rand()*(lip-edge),d=rand()**4*12;
     path([xx,yy,xx+d+.3,yy+rand()-.5],rand()*1.6,rand()<.49?'#00000074':'#f3b96a25')
   }
   const project=(x,v)=>480+(x-480)*(1+.33*v);
   for(const [a,b,shift] of [[0,.37,0],[.37,1,68]]){
     const top=edge+a*(lip-edge),bot=edge+b*(lip-edge);
     rect(-15,top,990,2.8,ink);rect(-15,top+3,990,.65,'#aa895372');
     for(let x=-100+shift;x<1130;x+=133){
       const x0=project(x,a),x1=project(x,b);
       path([x0,top,x1,bot],2.4,ink);path([x0+2,top+3,x1+2,bot],.72,'#dab96c77');
       for(const offset of [-7,7]){
         bolt(x0+offset,top+8,1.8);bolt(x1+offset,bot-6,1.9)
       }
     }
   }
   rect(-15,lip-1,990,19,ink);rect(-15,lip,990,4,iron);rect(-15,lip,990,.8,brass);
   for(let x=-15;x<W+15;x+=56){
     rect(x,lip+6,54,9,'#322317');rect(x,lip+6,54,1,wear);
     bolt(x+6,lip+10,2.2);bolt(x+49,lip+10,2.2);
   }
   // Bent stanchions with a missing length of rail left of centre.
   const rail=edge-56*unit;
   for(let j=0;j<6;j++){
     const x=12+156*j,r=x+156;
     if(j!==1){
       for(let t=1;t<9;t++){
         const px=x+t*17.3,off=j===0&&t>=6?(t-5)*6:j===2&&t<3?(t-3)*5:rand()*1.5;
         path([px,edge,px+off,rail+18,px+off,rail],4,'#090907');
         path([px+1,edge,px+off+1,rail+18,px+off+1,rail],.84,wear)
       }
       for(const d of [0,11*unit]){
         rect(x,rail+d,157,d?3:6.5,'#0b0a06');rect(x,rail+d,157,d?.7:1.5,d?wear:brass);
         if(!d)rect(x,rail+d+2,157,2,iron);
       }
     }else{
       path([x,rail,x+29,rail+5,x+44,rail+28],6,ink);
       path([x,rail-2,x+29,rail+3,x+44,rail+26],1.3,brass);
       path([r,rail,r-35,rail-4,r-44,rail-13],6,ink);
       path([r,rail-2,r-35,rail-6,r-44,rail-15],1.4,brass);
       cable(x,rail+12,x+65,edge+6,r,rail+2,2.2);
       cable(x+4,rail+5,x+43,edge+21,r-3,rail+1,1.5);
     }
   }
   for(let x=12;x<970;x+=156){
     rect(x-6,rail-5,12,edge-rail+8,ink);rect(x-3,rail-4,6,edge-rail+3,iron);
     rect(x-4,rail+3,1.5,edge-rail-2,wear);rect(x-8,rail-7,16,9,ink);
     rect(x-7,rail-6,13,1.8,brass);rect(x-10,edge-6,20,9,ink);
     for(const d of [4,10,edge-rail-12]){
       rect(x-7,rail+d,14,4,ink);rect(x-5,rail+d,9,1,wear);
     }
     rect(x-9,edge-5,18,1.2,wear);bolt(x,edge-2,2.4);
   }
   // Scuffed enamel and dry ink on the nearest metal, at native resolution.
   const tile=D.createElement('canvas');tile.width=tile.height=127;
   const press=tile.getContext('2d'),noise=press.createImageData(127,127);
   for(let p=0;p<noise.data.length;p+=4){
     const light=rand()>.65;
     noise.data[p]=light?201:0;noise.data[p+1]=light?146:0;
     noise.data[p+2]=light?73:0;noise.data[p+3]=rand()*(light?28:64);
   }
   press.putImageData(noise,0,0);
   c.save();c.globalCompositeOperation='source-atop';
   c.scale(1/k,1/k);
   rect(-14*k,(rail-7)*k,990*k,(H-rail+20)*k,c.createPattern(tile,'repeat'));
   c.restore();
   rect(-14,.804*H,990,.2*H+14,wash(c,0,.804*H,0,H,[[0,'#07070300'],[1,'#060606e7']]));
   rect(-14,-14,990,H+28,wash(c,0,0,960,0,[[0,'#060704bb'],[.12,'#06070400'],[.88,'#06070400'],[1,'#060704bb']]));
   return {c,g,H,k,s,y,steam,last:-1,delay:small?.059:.043};
 }
 function draw(c,H,round,quiet){
   if(!film){load();return}
   const k=min(small?1:1.57,max(1,c.canvas.width/W));
   if(!cache||cache.H!==H||cache.k!==k)cache=build(H,k);
   const v=cache,{g,s,y}=v,t=quiet?0:round.clock;
   if(v.last<0||t<v.last||t-v.last>=v.delay){
     const began=performance.now();
     g.clearRect(-B,-B,W+2*B,v.H+2*B);
     g.save();g.translate(480-s*826,y-s*356);g.scale(s,s);
     // The original renderer applies a destination-out mask to its gears
     // before compositing the plate underneath.
     film.paint(g,3.19+t,film);
     g.globalCompositeOperation='destination-over';
     g.drawImage(film.paper,0,0,1600,900);g.restore();
     g.drawImage(v.steam,-175+110*sin(t*.35),H*(.43+.025*sin(t*.41)),866,H*.24);
     g.drawImage(v.steam,278+146*cos(t*.25),H*(.43+.015*cos(t*.57)),834,H*.21);
     v.last=t;
     if(performance.now()-began>17)v.delay=.09;
   }
   c.save();
   c.drawImage(g.canvas,-B,-B,W+2*B,H*.67+2*B);
   c.drawImage(v.c.canvas,-B,-B,W+2*B,H+2*B);
   c.restore();
 }
 G.Q444Sky=Object.freeze({load,ready,draw});
})();
