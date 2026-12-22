/* Tư thế 24 Hz. Khuỷu, móng, vai và đuôi chuyển động độc lập.
   Mắt lấy gốc từ ảnh động tác, không trượt trên thân khi đổi thế. */
(()=>{
'use strict'
const {sin,cos,PI,abs,max,min,floor,atan2,hypot}=Math,T=PI*2,cap=x=>min(1,max(0,x))
const ink='#120e0c',iv='#f8d9a2',green='#c1fb55',brass='#ab713b'
function painter(c,img){
const path=(pts,fill,col,w=1,close=false)=>{
 c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);if(close)c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}if(col){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
}
const circ=(x,y,r,col,fill,w=1,b=r)=>{c.beginPath();c.ellipse(x,y,r,b,0,0,T);if(fill){c.fillStyle=fill;c.fill()}if(col){c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
const halo=(x,y,r,rgb,a)=>{
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function rod(x,y,u,v,w,far){
 c.save();c.translate(x,y);c.rotate(atan2(v-y,u-x));let z=hypot(v-y,u-x)
 c.fillStyle=ink;c.fillRect(0,-w*.54,z,w*1.08)
 for(let s of [-1,1]){
   path([0,s*w*.25,z,s*w*.25],null,far?'#683b22':brass,w*.25)
   path([0,s*w*.27-1,z,s*w*.27-1],null,far?'#ac7247':'#eac28b',w*.075)
 }
 for(let i=0;i<5;i++)path([z*i/5,(i%2?1:-1)*w*.3,(i+1)*z/5,(i%2?-1:1)*w*.3],null,'#91633c',w*.1)
 for(let i of [0,z]){circ(i,0,w*.66,ink,far?'#643623':'#b4773d',w*.19);circ(i,0,w*.37,'#f2c280','#291712',w*.08);path([i-3,2,i+3,-2],null,iv,1)}
 c.restore()
}
function arm(x,y,a,b,u,v,w,far){
 rod(x,y,a,b,w,far);rod(a,b,u,v,w*.84,far)
 c.save();c.translate(u,v);c.rotate(atan2(v-b,u-a));c.scale(w/12,w/12)
 path([0,-8,12,-12,23,-5,21,9,6,11,-1,6],far?'#80552d':'#b68049',ink,3,true)
 for(let j=-1;j<=1;j++){
   const s=j===0?1:j, l=34-abs(j)*6
   const pts=[16,7*j,l,12*j,l+7,9*j-3*s,l+2,7*j-7*s]
   path(pts,null,ink,6);path(pts,null,far?'#aa7650':iv,3)
 }
 c.restore()
}
function chain(x,y,x2,y2,droop,w=1,hook=false){
 let len=hypot(x2-x,y2-y,droop*2),n=Math.max(3,Math.ceil(len/(11*w)))
 // A narrow cable stops the curved tail looking detached at thumbnail size.
 c.beginPath();c.moveTo(x,y)
 for(let j=1;j<=n;j++){let p=j/n;c.lineTo(x+(x2-x)*p,y+(y2-y)*p+sin(p*PI)*droop)}
 for(const [weight,color] of [[8,ink],[3.3,'#8f532f']]){
   c.strokeStyle=color;c.lineWidth=weight*w;c.stroke()
 }
 for(let i=0;i<=n;i++){let p=i/n,u=x+(x2-x)*p,v=y+(y2-y)*p+sin(p*PI)*droop
 c.save();c.translate(u,v);c.rotate(atan2((y2-y)+PI*cos(p*PI)*droop,x2-x));c.scale(w,w)
 circ(0,0,7,ink,null,6,i%2?4:1);circ(0,0,7,i%2?'#bd8045':'#855338',null,2.6,i%2?4:1)
 path([-4,-3,1,-4],null,iv,.9)
 if(i===n&&hook){path([0,0,13,0,20,9,21,16,19,24,7,32,-5,27,-10,17,-14,18,-9,5,1,19,-4,18,4,23,11,19,12,12,6,8,-1,7],brass,ink,2,true);path([5,2,15,6,18,15],null,iv,1.8)}
 c.restore()}
}
function gate(x,y,w,h,angle,p=1,col=green){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(max(.025,p),1)
 c.fillStyle='#0a0807';c.fillRect(-w*.5,-h*.5,w,h)
 for(let i of [0,1,2,3]){c.lineWidth=[9,6,1.2,1][i];c.strokeStyle=[ink,brass,iv,col][i];c.strokeRect(-w*.5+2*i-1,-h*.5+2*i-1,w-4*i+2,h-4*i+2)}
 for(let i of [-1,1])for(let j of [-1,1])circ(i*(w/2),j*(h/2),2.8,ink,iv,1.4)
 c.restore()
}
const parts={
 dome:[121,29,527,34,536,293,464,308,432,359,402,377,348,373,319,364,288,348,264,328,241,309,233,304,206,288,120,250],
 left:[0,250,172,265,207,309,201,326,191,343,237,361,225,425,213,449,179,438,193,476,190,536,170,598,166,820,160,846,145,859,142,921,143,957,0,957],
 right:[430,363,559,356,607,578,612,912,542,912,509,880,493,862,495,846,450,842,450,737,471,707,468,667,456,623,456,544,448,513,455,503,437,464,442,438,432,402,425,391],
 a:[144,955,144,881,165,851,175,815,163,725,155,648,198,558,230,552,265,583,290,606,308,642,291,712,302,942],
 b:[303,955,300,873,323,727,358,689,352,648,381,641,380,581,414,551,465,586,471,702,445,742,447,789,449,840,475,844,541,918,530,956]
}
const makeCanvas=()=>{let a=document.createElement('canvas');a.width=620;a.height=956;return a}
const layers={core:makeCanvas()}
let core=layers.core.getContext('2d');core.drawImage(img.mx,0,0)
for(let [key,points] of Object.entries(parts)){
 const layer=layers[key]=makeCanvas(),l=layer.getContext('2d'),p=new Path2D()
 for(let i=0;i<points.length;i+=2)p.lineTo(points[i],points[i+1]);p.closePath()
 l.clip(p);l.drawImage(img.mx,0,0)
 core.globalCompositeOperation='destination-out';core.fill(p)
}
core.clearRect(0,675,620,281);core.clearRect(407,300,65,58)
core.clearRect(0,527,150,159)
core.clearRect(468,506,150,180)
function layer(name,x,y,r=0,dx=0,dy=0){
 c.save();c.translate(x+dx,y+dy);c.rotate(r);c.drawImage(layers[name],-x,-y);c.restore()
}
// Four telescoping arms. The first casting uses the spare claw on the attack cel.
// Its wrist pivot is the hinge at (1324, 515). Cut once, not at every frame.
const tool=document.createElement('canvas')
tool.width=245;tool.height=237
{
 const u=tool.getContext('2d'),contour=[1298,486,1298,407,1407,342,1487,347,1533,460,1522,570,1308,573,1286,546]
 u.translate(-1283,-340);u.beginPath()
 for(let i=0;i<contour.length;i+=2)u.lineTo(contour[i],contour[i+1])
 u.closePath();u.clip();u.drawImage(img.mx,0,0)
}
const ease=z=>{const t=cap(z);return t*t*(3-2*t)}
const rise=(t,a,b)=>ease((t-a)/(b-a))
const stroke=(t,a,b,d,e)=>rise(t,a,b)*(1-rise(t,d,e))
const phase=v=>Number.isFinite(v)&&v>=0&&v<=1?min(21,floor(v*.88*24+.0001))/21:0
let focus=null
// Piston, heel of the track and an insulated return line.
function piston(x,y,u,v,back,open){
 const len=hypot(u-x,v-y),R=back?21:24
 c.save();c.translate(x,y);c.rotate(atan2(v-y,u-x))
 c.lineCap='round';c.lineJoin='round'
 const offset=back?1:-1
 c.beginPath();c.moveTo(0,0)
 c.quadraticCurveTo(len*.49,offset*90,len-8,0)
 for(const [w,col] of [[19,ink],[10,'#863318'],[3,'#dc764a']]){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 path([0,0,len,0],null,ink,37)
 path([0,-1,len,-1],null,'#80664a',18)
 path([0,-5,len,-5],null,'#e4c697',6)
 const d=len*.62
 path([0,-19,16,-31,d-13,-21,d,-14,d,14,d-20,20,13,27,0,18],back?'#795335':'#9f693d',ink,9,true)
 path([4,-15,19,-24,d-13,-16,d-3,-10,d*.51,-11,5,-6],back?'#c0915b':'#ebc181')
 path([6,4,20,12,d-14,5,d-2,12,22,20,4,16],'#392920')
 if(d>43){
   for(let i=0;i<3;i++)path([17+i*11,6,25+i*11,-10],null,ink,4)
   for(let j=0;j<29;j++){
     const px=(23+j*37%(d-31)),py=-14+(11*j)%26
     path([px,py,px+1+j%5,py-1-j%3],null,j%3===2?'#e2b57c':'#402d23',1.7)
   }
   circ(d-14,-2,5,ink,'#dfb77e',3)
 }
 path([d-3,-16,d-3,14],null,ink,10)
 path([d-2,-12,d-2,-2],null,iv,5)
 circ(0,0,R+4,ink,'#643923',8)
 circ(0,0,R-3,'#d7a36b','#211812',4)
 circ(0,0,R*.36,ink,open>.84?green:iv,3)
 c.restore()
}
function unfold(t,reduce,shift,dy){
 c.save();c.translate(shift,dy)
 for(let i=3;i>=0;i--){
   const side=i%2?1:-1,lower=i>1
   const delay=(lower?.062:0)+(side<0?.024:0)
   const k=stroke(t,.014+delay,.247+delay,.53+delay,.89+delay)
   if(k<=0)continue
   const a=reduce?.68+.14*k:k,punch=reduce?0:stroke(t,.235+delay,.34+delay,.34+delay,.53+delay)
   const reach=a*(1+.07*punch)
   // Forearm travels outwards while elbow climbs into a high pinion.
   const x0=76,y0=lower?-403:-486
   const x1=130+(lower?221:157)*a,y1=y0+(lower?8:-293)*a
   const x2=105+(lower?370:345)*reach,y2=y0+(lower?245:-228)*a-(lower?40:54)*punch
   c.save();c.scale(side,1);c.globalAlpha*=rise(k,0,.37)
   rod(x0,y0,x1,y1,lower?42:48,lower)
   piston(x1,y1,x2,y2,lower,k)
   c.translate(x2,y2);c.rotate((lower?.96:.04)-(lower?.42:.78)*a+(lower?-.16:.33)*punch)
   const size=lower?.60:.72;c.scale(size,size)
   c.drawImage(tool,-41,-175)
   c.restore()
 }
 c.restore()
}
function pupil(x,y,p,open,reduce){
 c.save();c.translate(x,y)
 const beat=reduce?0:stroke(p,.12,.24,.24,.37)+.47*stroke(p,.32,.42,.42,.58)
 const r=1+.19*open
 c.globalAlpha*=cap(open*4)
 c.scale(r,r)
 halo(0,0,157,'174,239,31',.34+.29*beat)
 // The opening repeats the mechanical eyelid of the island.
 for(const sign of [-1,1]){
   c.save();c.scale(1,sign)
   const arch=[-58,1,-37,-22,-10,-32,17,-32,37,-21,58,0]
   path(arch,null,ink,12);path(arch,null,'#b88b4e',6)
   path([-52,-3,-34,-21,-10,-29,17,-29,32,-21],null,'#ffe1a4',3)
   c.restore()
 }
 circ(0,0,27,'#28310c','#94c90d',4)
 for(let j=0;j<16;j++){
   const u=cos(j*PI/8),v=sin(j*PI/8)
   path([14*u,14*v,24*u,24*v],null,j%3?'#d6ff54':'#70810b',3)
 }
 circ(0,0,12.5,green,ink,3,26)
 c.scale(.75+.43*beat,.75+.43*beat)
 path([0,-7,-5,-13,-10,-12,-12,-4,0,13,12,-4,11,-11,6,-13],'#ed5027','#491915',2,true)
 path([1,-3,6,-9,8,-7,2,5],'#ffe7a4')
 c.restore()
}
// The filament begins at the actual chest of the sampled cel. Local coordinates
// permit an existing camera or desktop/mobile projection outside the painter.
function printBeam(x,y,h,dir,tx,ty,p,reduce=false){
 const t=phase(p)
 if(!t||t>.75||h<=0)return
 const lock=focus&&focus.x===x&&focus.y===y&&focus.h===h&&focus.dir===dir&&focus.p===t
 const cx=lock?focus.cx:x+dir*h*.065,cy=lock?focus.cy:y-h*.53
 const dx=tx-cx,dy=ty-cy,len=hypot(dx,dy)
 if(len<2)return
 const strength=stroke(t,.03,.15,.41,.70)
 if(strength<=0)return
 const k=max(.48,min(1.54,h/145)),r=max(8,h*.083)
 c.save();c.translate(cx,cy);c.rotate(atan2(dy,dx));c.globalAlpha*=strength
 const travel=reduce?1:rise(t,.055,.226)
 const beamEnd=len*travel, start=min(r,len*.43)
 c.lineJoin='round'
 if(beamEnd>start){
   const width=reduce?1.4:k*(1.4+2.8*stroke(t,.14,.24,.29,.42))
   for(let z of [-1,1]){
     const s=width*z
     path([start,0,beamEnd,s*4,beamEnd,s*1.3],z<0?'#c6ed5436':'#e8a83f38')
     path([start,0,start+(beamEnd-start)*.52,s*1.64,beamEnd,s*.93],null,z<0?'#e3f575':'#f8b760',k*.91)
   }
   path([start,0,beamEnd,0],null,'#241718',width*1.38+1.3)
   path([start,0,beamEnd,0],null,'#cfff4b',width)
   path([start,0,beamEnd,0],null,'#fff6bd',width*.44)
   if(!reduce){
     for(let i=0;i<5;i++){
       const u=(t*3.46+.20*i)%1
       if(u>travel||u*len<start+5)continue
       const xx=u*len,w=k*(3.7+sin(u*PI)*2),a=(10+i%3*3)*k
       for(let z of [-1,1]){
         const y=z*(width*1.3+u*a)
         path([xx-a,y-w*.28,xx,y-w,xx+w,y,xx-w,y+w*.22],z>0?iv:green)
       }
     }
   }
 }
 if(travel>.7){
   // A set of offset brass jaws stamps the new body instead of a UI reticle.
   c.save();c.translate(len,0);c.rotate(-atan2(dy,dx))
   c.globalAlpha*=rise(travel,.7,1)*(1-rise(t,.39,.64))
   const stamp=(reduce?1:rise(t,.16,.38))*k
   halo(0,0,42*k,'196,245,73',.48)
   for(let z of [-1,1]){
     c.save();c.scale(z*stamp,stamp)
     path([8,-17,14,-16,19,-10,19,10,13,16,6,16,12,10,12,-11],brass,ink,1.5,true)
     path([8,-16,13,-15,18,-10,18,6],null,iv,1.2)
     path([8,-7,8,6],null,green,1.5)
     c.restore()
   }
   c.restore()
 }
 if(!reduce&&t<.52){
    const q=sin(PI*rise(t,.12,.5))*k
    for(const z of [-1,1])path([0,z*r*.4,-2*q,z*r*.72,0,z*(r+11*q),2*q,z*r*.76],iv)
 }
 c.restore()
}

function sprite(x,y,h,dir,t,act='idle',p=0,o={}){
 let {reduce=false,boss=false,held=0,evolve=false,signal=0}=o
 t=floor(t*24)/24;p=floor(p*24)/24
 const hit=['attack','strike','heavy'].includes(act),s=reduce?0:sin(3*t),run=act==='run',stride=run?sin(t*15):0
 const attack=hit&&p>.21&&p<.81,dead=act==='dead',power=act==='wind'?cap(p):0
 const scl=h/876;let bx=x+dir*scl*(attack?35:0),by=y-h*(attack?.46:.54)
 if(boss&&held){
   for(let i=0;i<held;i++){
     let u=[746,876,746,876][i],v=[197,197,281,281][i],sg=i%2?1:-1
     const elbow=(x+u)/2+sg*(i>1?83:58),elY=min(v,by)-(i>1?9:65)+4*sin(t*2+i)
     arm(x,by,elbow,elY,u,v,9,i>1)
   }
 }
 c.save();c.translate(x,y);c.scale(scl*dir,scl)
 const bend=dead?cap(p*2):0
 c.rotate((dead?-.8*bend:act==='hurt'?-.065*(1-p):act==='dash'?.22:0))
 if(dead)c.translate(0,170*bend)
 if(!reduce&&hit)c.translate(p<.22?-70*sin(PI*p/.22):60*sin(PI*(p-.22)/.78),0)
 const g=dead?0:phase(o.gen)
 const glow=stroke(g,.0,.16,.57,.91),pull=stroke(g,0,.097,.10,.22),brace=stroke(g,.09,.29,.51,.85)
 const scaleMotion=reduce?.08:1
 const coil=(pull*31-brace*19+stroke(g,.51,.70,.70,.95)*18)*scaleMotion
 const slide=(-16*pull+21*brace)*scaleMotion
 if(!dead){
   chain(-39,-292,-335+26*s-66*brace*scaleMotion,-455+24*cos(t*2.1)-56*brace*scaleMotion,159+49*brace*scaleMotion,2.06,true)
   if(g)unfold(g,reduce,slide,coil)
   if(evolve){
     c.save();c.globalAlpha*=1-stroke(g,.00,.19,.68,.97)
     for(const i of [0,1,2,3]){
       let z=i%2?1:-1,r=i>1?1:0,off=sin(t*3+i)*19
       const u=z*(r?464:425),v=(r?-315:-695)+off
       gate(u*.72,v+58,86,105,z*.18,1)
       arm(z*76,-450,z*(r?334:295),v+62,u,v,40,!!r)
     }c.restore()
   }
 }
 c.translate(-304,-933)
 let eyeX=361,eyeY=471
 if(attack){
   c.drawImage(img.mx,625,180,911,783,-65,180,911,783)
   eyeX=323;eyeY=621
 }else{
   // Bốn phách 120 bpm. Khóa tay, đổi gót, khựng rồi trả về thế đứng.
   const dance=act==='dance',beat=p*4,amp=dance?(reduce?.16:1)*sin(PI*min(1,p*1.36))*1:0
   const w=dance?(reduce?.18:1)*min(1,p*15,(1-p)*12):0
   const swing=sin(PI*beat)*w,bounce=abs(sin(PI*beat))*w
   const shift=52*swing, dip=47*bounce, left=w*(.61+.59*sin(beat*PI+.15)),right=w*(.61-.59*sin(beat*PI+.15))
   const bob=coil+(reduce?0:s*6+(run?-abs(stride)*21:0)+power*20)
   const idle=reduce?0:sin(t*2.2)
   const forward=slide+(run?18:0)
   for(let i of [-1,1]){
     const k=i===1?'b':'a',px=i===1?378:245,off=max(0,-i*cos(t*15))*(run?47:0)
     const lift= max(0,-i*swing)
     layer(k,px,626,-i*stride*.225-i*lift*.38,shift*.44,-off-lift*92)
   }
   c.save();c.translate(forward+shift,bob+dip)
   circ(315,373,64,ink,'#2b1d19',7,41)
   circ(420,415,39,ink,'#24180f',9,38)
   if(w||glow||run){
     c.save()
     c.globalAlpha*=run?1:max(w,glow)
     circ(199,395,69,ink,'#2f201b',10,68)
     circ(423,421,46,ink,'#2f201b',10,47)
     rod(267,566,260-shift*.56,625-dip,42,true)
     rod(376,565,386-shift*.56,626-dip,37,true)
     circ(310,394,146,ink,'#211912',8,105);c.restore()
     
   }
   layer('right',448,430,-stride*.25+idle*.031-.31*power-right*1.28-(.39*brace-.10*pull)*scaleMotion)
   layer('core',300,534)
   layer('left',135,360,stride*.21-idle*.028+.31*power+left*1.12+(.26*brace-.06*pull)*scaleMotion)
   layer('dome',323,338,idle*.028+power*.113+swing*.31+(.122*pull-.147*brace)*scaleMotion,-power*9,5+idle*4+power*12-dip*.38+coil*.33)
   c.restore()
   eyeX+=forward+shift;eyeY+=bob+dip
 }
 if(g){
   const angle=act==='hurt'?-.065*(1-p):act==='dash'?.22:0
   const kick=!reduce&&hit?(p<.22?-70*sin(PI*p/.22):60*sin(PI*(p-.22)/.78)):0
   const u=eyeX-304+kick,v=eyeY-933
   focus={x,y,h,dir,p:g,cx:x+dir*scl*(u*cos(angle)-v*sin(angle)),cy:y+scl*(u*sin(angle)+v*cos(angle))}
 }
 let pulse=reduce?.8:Math.pow(max(0,sin(6*t)),6),lit=signal||power||evolve
 if(!dead){
   halo(eyeX,eyeY,lit?156:94,'152,253,23',lit?.29:.09+pulse*.06)
   circ(eyeX,eyeY,6+3*pulse,null,'#fb4119',1,10+2*pulse)
   if(glow)pupil(eyeX,eyeY,g,glow,reduce);else if(lit){circ(eyeX,eyeY,61+6*pulse,green,null,4,39);circ(eyeX,eyeY,78+9*pulse,'#efd594',null,2,52)}
 }
 c.restore()
}
function shadow(x,y,h){circ(x,y,h*.37,null,'rgba(6,3,3,.64)',1,h*.063);circ(x,y,h*.51,null,'rgba(7,4,3,.33)',1,h*.094)}
function actor(a,t,reduce,o){
 let p=a.len?cap(a.at/a.len):0
 if(a.act==='run')p=a.move%1
 c.save()
 if(a.blink&&!reduce)c.filter='brightness(1.7) sepia(.52)'
 if(a.id==='mx'||a.id==='boss')sprite(a.x,a.y,a.h,a.dir,t,a.act,p,{reduce,...o})
 else (a.id.startsWith('mob')?MXSwarm:MXCast).draw(c,img,a.id,a.x,a.y,a.h,a.dir,t,a.act,p,reduce)
 c.restore()
}
function beam(x,y,u,v,col,w){path([x,y,u,v],null,ink,w+3);path([x,y,u,v],null,col,w);path([x,y,u,v],null,'#fffae1',w*.24)}
function note(x,y,s,angle,col){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s)
 path([0,0,0,-20,10,-15,4,-12,1,-16,1,0],col,ink,4,true)
 path([0,0,0,-20,10,-15,4,-12,1,-16,1,0],col,col,1,true)
 circ(-3,1,5.7,ink,col,1.5,3.6);c.restore()
}
function dance(a,x,y,h,reduce){
 let t=a.age,s=sin(t*PI*2),b=t*2%1
 c.save();c.globalAlpha=cap((2-t)*6)
 for(let i=0;i<3;i++){
   const u=(t+i*.17)*2%1,r=42+u*(reduce?39:99)
   c.globalAlpha=(1-u)*.8;circ(x,y-3,r,i%2?green:'#ffc760',null,2.4,r*.28)
 }
 c.globalAlpha=1
 for(let i=0;i<6;i++)note(x+cos(t*2+i)*h*.65,y-h*(.81+(i*.23+t*.81)%1*.62),.55+i%3*.15,s*.26,i%2?green:iv)
 for(let {m} of a.marks){
   if(!m.hp)continue
   if(t<.93){
     c.globalAlpha=.64
     for(let i of [0,5,10]){
       c.beginPath();c.moveTo(x,y-h*.53+i);c.quadraticCurveTo(.5*(x+m.x),208+55*s+i,m.x,m.y-m.h*.53+i)
       c.lineWidth=1;c.strokeStyle=i===5?green:'#efce77';c.stroke()
     }
     c.globalAlpha=1
   }
   note(m.x-6,m.y-m.h-20+6*s,.9,s*.23,green)
 }
 c.restore()
}

function effect(f,t,reduce){
 const p=cap(f.age/f.dur),a=sin(PI*p),s=f.dir||1,X=f.ex-f.x,Y=f.ey-f.y
 c.save();c.translate(f.x,f.y);c.globalAlpha*=cap((1-p)*3)
 const col=f.c||green
 switch(f.type){
 case 'burst':{
    const colors=['#cbff68','#ff9747','#ffe19c'];const cc=colors[f.i%3]
    halo(0,0,147,'232,166,27',.49*(1-p))
    for(let i=0;i<13;i++){
      c.rotate(2.4)
      let l=(reduce?61:115)*(1+i%3*.27),r=cap(p*2.4)*l
      path([r*.39,0,r+14,-4,r*.73,6,r*.52,11],i%3===0?iv:cc)
      if(i%3===0)note(r,0,1.1,i,cc)
    }
    circ(0,0,Math.max(1,88*cap(p*2)),cc,null,(1-p)*6)
    if(p<.31)circ(0,0,33,ink,iv,3)
    break}
 case 'num':c.textAlign='center';c.fillStyle=col;c.font='26px de,serif';c.shadowColor=ink;c.shadowOffsetY=2;c.fillText(f.num,0,-(reduce?19:12+p*44));break
 case 'dust': case 'spark': case 'break':case 'heart':case 'record':
   if(f.type==='record'||f.type==='heart'){for(let i=0;i<3;i++)circ(0,0,19+p*(i+1)*33,col,null,2.4-2*p);halo(0,0,109,'146,223,24',a*.27)}
   if(!reduce)for(let i=0;i<12;i++){c.rotate(2.41);const r=p*(44+i*4);path([r,0,r+11+13*a,0,r+5,2.4],i%2?iv:col)}
   break
 case 'portal':gate(0,-f.h*.52,f.h*.57,f.h*1.04,-.06,a,col);break
 case 'hook':chain(0,0,X*cap(4*p),Y*cap(4*p),17*sin(p*T),1.4,true);break
 case 'rush':for(let i=0;i<6;i++){
     let v=-25-i*13;path([f.origin-f.x,v,0,v-6,0,v+2],i%2?col:iv)
   }break
 case 'ice': case 'cam':case 'intercept':
   if(f.type==='ice'){beam(0,0,X,Y,'#72d5fd',5);for(let i=-2;i<=2;i++)path([X+i*15,Y+72,X+i*31,Y-12-52*a+abs(i)*22,X+i*21+8,Y+60],'#9cdbe9','#e3ffff',2,true)}
   if(f.type==='cam'){path([0,0,X,Y-66,X,Y+50],'#ffffce5b');for(let i of [-1,1])for(let j of [-1,1])path([X+i*41,Y+j*61,X+i*59,Y+j*61,X+i*59,Y+j*41],null,iv,4)}
   if(f.type==='intercept'){gate(X,Y,84,145,.08,a);beam(0,0,X,Y,green,5)}
   break
 case 'shadow':
   c.globalAlpha*=.65*a;gate(0,-73,91,125,-.05,floor(10*a)/10)
   if(f.who==='mx')sprite(0,0,139,s,t,'attack',.45,{reduce,signal:1})
   else MXCast.draw(c,img,'duy',0,0,128,s,t,'attack',.45,reduce)
   break
 case 'quake':
   for(let i of [-1,1])for(let j=0;j<5;j++){let u=i*(j*38)*(.75+p*.35)
      path([u-20,3,u+14,-a*(66-j*9),u+20,3],'#38271a',col,2,true)
      path([u-6,0,u+14,-a*(56-j*9),u+12,0],iv)}
   break
 case 'close':
   for(let i=0;i<6;i++){c.rotate(T/6);let z=28+126*(1-p)**3;arm(z+91,-24,z+60,-31,z,0,13,i%2)}
   halo(0,0,100,'236,193,78',a*.37);break
 case 'bite':
   c.scale(s,1);for(let i of [1,-1])for(let j=0;j<6;j++){
      let x=j*18-31,y=-69+i*(52-29*a)
      path([x,y,x+5,y-22*i,x+17,y-21*i,x+16,y],iv,ink,2,true)
   }break
 default:
   c.scale(s,1);c.translate(-47,-62);c.rotate(-1.15+p*1.9)
   for(let i=0;i<(f.type==='claw'||f.kind==='claw'?3:1);i++){
    let r=(f.wide?164:92)-i*13
    c.beginPath();c.arc(0,0,r,-1.63,1);c.arc(-7,0,r-3,1,-1.63,true);c.fillStyle=i%2?iv:col;c.fill()
   }
 }
 c.restore()
}
function warn(w,d,reduce){
 const p=1-w.left/w.len,red=w.read?'#ffd774':'#fc7649'
 c.save();c.translate(w.x,w.y)
 if(w.read){c.save();c.globalAlpha=.28;MXCast.draw(c,img,'duy',0,0,120,d.P.dir,d.t,'attack',.45,true);c.restore()}
 if(w.kind==='rush'){
   const x=w.ox-w.x;c.fillStyle='#df3e283b';c.fillRect(min(x,0),-w.lan,abs(x),w.lan*2)
   for(let i of [-1,1])path([x,i*w.lan,0,i*w.lan],null,red,1.5)
 }
 circ(0,0,w.r,red,'#d3412140',2,w.lan*.64)
 circ(0,0,w.r*cap(p),null,'#ff5a2161',0,w.lan*.64*p)
 for(let i of [1,-1])path([i*(w.r-14),-32,i*w.r,-12,i*w.r,15,i*(w.r-14),29],null,red,3)
 c.restore()
}
return {printBeam,dance,sprite,actor,effect,shadow,warn,gate,halo,chain}
}
window.MXPaint=painter
})()
