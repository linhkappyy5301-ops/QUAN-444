(()=>{
let c,seed;
const ink='#1b1515',coal='#292120',ash='#67574e',taupe='#827166',chin='#b09a80',tan='#997d5d',gold='#efb94e',sin=Math.sin,cos=Math.cos;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function path(d,f,s=ink,w=3){
 const p=typeof d==='string'?new Path2D(d):d;
 if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}return p
}
function line(d,s=ink,w=1){path(d,null,s,w)}
function oval(x,y,a,b,f,s=ink,w=2){const p=new Path2D();p.ellipse(x,y,a,b,0,0,Math.PI*2);return path(p,f,s,w)}
function at(x,y,r,fn,k=1,l=k){c.save();c.translate(x,y);c.rotate(r);c.scale(k,l);fn();c.restore()}
function grad(x,y,X,Y,a,b,d){let g=c.createLinearGradient(x,y,X,Y);[a,b,d].forEach((v,i)=>g.addColorStop(i/2,v));return g}
function hatch(p,x,y,W,H,n=400,angle=.65){
 c.save();c.clip(p);
 for(let j=0;j<n;j++){let u=x+rand()*W,v=y+rand()*H,l=1+rand()*6;
 line('M'+u+' '+v+'l'+l+' '+l*(angle+rand()*.6),j%3?'#140f1244':'#efcca755',rand()*1.25+.25)}
 c.restore()
}
const moss='#859040',teal='#467b72',paper='#ffe4a5',rust='#aa4827',iron='#403139',ice='#aad8bd',coral='#e17538';
function print(d,f,x,y,w,h,n=450,l=4){let p=path(d,f,ink,l);hatch(p,x,y,w,h,n);return p}
const forms=[
 {name:'duy',x:27,y:15,bx:159,by:327,neck:[155,151],trouser:'#574234',lining:'#4d472c',
  legs:[[136,344,116,417,117,462,73,154],[181,344,188,418,184,462,154,252]],
  head:[26,0,247,0,246,163,210,163,191,167,156,161,122,148,83,145,60,146],
  collar:[63,138,103,146,161,160,190,165,201,151,234,196,226,259,237,288,222,335,183,348,132,343,135,320,126,277,118,261,100,205,47,192],
  flap:[19,195,85,172,84,196,63,222,49,253,25,271],
  shoulder:[95,222],elbow:[86,276],wrist:[101,331],
  upper:[65,210,86,193,111,194,129,213,120,256,115,277,79,281,50,265],
  lower:[47,261,65,256,109,266,120,280,117,301,126,318,88,341,52,317],
  fist:[78,338,101,328,119,324,135,344,129,365,113,375,82,363],
  thigh:[[133,344,165,340,155,384,138,432,110,439,84,430,71,406,90,372,127,372],[166,342,214,329,219,361,222,404,210,432,179,436,156,426,150,413]],
  shins:[[85,396,151,404,155,438,141,470,93,472,74,430],[164,413,180,404,202,405,215,413,218,449,206,473,156,470,152,435]],
  shoe:[[92,442,141,445,141,471,155,486,155,519,71,519,70,474,88,463],[158,443,209,442,212,465,255,478,253,519,154,519,154,487]]},
 {name:'quai',x:304,y:11,bx:455,by:319,neck:[451,149],trouser:'#392d28',lining:'#48332d',
  legs:[[423,336,410,406,401,460,351,435],[482,334,485,405,471,460,435,544]],
  head:[302,0,556,0,560,164,510,167,481,167,447,158,401,144,380,142,340,151,293,144],
  collar:[362,141,399,140,457,157,492,165,520,194,512,237,518,277,499,317,481,338,404,332,390,281,394,222,352,207],
  flap:[290,162,375,145,400,159,361,204,351,223,329,291,293,291],
  shoulder:[388,205],elbow:[378,270],wrist:[388,320],
  upper:[336,221,354,185,385,173,409,177,434,195,417,252,404,271,391,278,354,261],
  lower:[343,264,365,250,388,254,405,274,407,308,396,326,354,337],
  fist:[349,332,383,316,404,320,418,341,413,361,392,373,357,362],
  thigh:[[399,348,417,322,467,325,436,421,376,422,364,382],[466,326,510,318,505,372,516,407,497,432,448,430,436,404]],
  shins:[[363,398,391,383,436,395,430,436,418,472,371,470,356,432],[448,384,509,380,508,424,495,471,447,467,434,423]],
  shoe:[[368,439,420,441,422,471,435,488,435,520,349,520,347,471],[443,443,492,439,501,466,546,480,548,520,435,519,436,466]]},
];
const black='#151319',neon='#83e65e',olive='#666733',rim='#cc8a4b',lead='#353037',ironGray='#75665a';
function hub(x,y,r,col=ironGray){
 oval(x,y,r,r,col,black,3);oval(x,y,r*.61,r*.61,lead,rim,1.5);line('M'+(x-r*.3)+' '+(y+r*.31)+'l'+r*.6+' '+(-r*.62),paper,1.4)
}
function tube(d,w,f=ironGray){
 line(d,black,w+6);line(d,f,w);line(d,'#efcb873f',w*.31)
}
function tire(x,y,spin,k=1){
 at(x,y,spin,()=>{
 oval(0,0,78,78,'#282225',black,6);oval(0,0,58,58,'#524747',black,4);oval(0,0,51,51,'#1a171d',rim,2.4);
 for(let j=0;j<36;j++)at(0,0,j*Math.PI/18,()=>{
 line('M-5 -77L2 -69L-1 -64',j%3?black:'#705952',2.4);
 if(j%3===0)line('M0 -50L-7 -18',ironGray,3.2)
 });
 oval(0,0,36,36,'#6b584b',black,3);for(let i=0;i<7;i++)at(0,0,i*Math.PI*2/7,()=>oval(0,-29,3,3,black,null));
 line('M-33 -46L-11 -56',gold,3);
 hub(0,0,19)
 },k)
}
function frame(civil){
 let f=civil?'#44726a':olive,t=civil?'#266264':rust;
 tube('M-241 -222L-95 -208L-20 -106L79 -107L141 -296',19,f);
 tube('M-182 -81L-79 -183L-13 -110',13);
 print('M-287 -112Q-270 -177 -195 -181L-104 -160L-78 -129L-90 -111L-115 -126Q-215 -193 -271 -99Z',f,-288,-181,215,85,380);
 path('M-278 -126L-301 -132L-297 -158L-265 -161Z',rust);line('M-294 -145l15 -2','#f18a45',6);
 tube('M-181 -81L-126 -194',12);
 for(let j=0;j<7;j++)line('M'+(-178+5*j)+' '+(-110-10*j)+'l24 6',rim,4);
 tube('M-184 -80L-33 -91',25,ironGray);
 print('M-231 -77L-209 -97L-63 -118L-22 -91L-41 -61L-193 -54Z',grad(-87,-116,-85,-59,'#745647',lead,black),-230,-119,211,66);
 line('M-194 -88L-91 -102',rim,2);hub(-183,-81,13);
 print('M-207 -205L-40 -220Q-12 -215 -10 -176L-51 -111L-135 -119L-121 -154L-172 -167Z',grad(-98,-209,-118,-110,'#ad8a46',f,lead),-202,-222,197,117,770);
 path('M-182 -192L-49 -202L-34 -172L-139 -169Z',t,black,3);
 for(let i=0;i<5;i++)line('M'+(-156+i*16)+' -187l-6 12',black,5);
 for(let i=0;i<4;i++)line('M'+(-83+i*7)+' '+(-144+11*i)+'l53 -10',ironGray,6);
 hub(-48,-101,32,ironGray);
 print('M-183 -224Q-174 -245 -129 -241L-40 -231Q-4 -236 5 -222L-6 -205L-178 -202Z','#442e29',-182,-246,190,45,375);
 line('M-171 -221Q-142 -232 -87 -223L-9 -217','#c5865a',2.3);
 tube('M-295 -218L-152 -220M-259 -215L-202 -174L-157 -213',9);
 if(!civil){
 print('M-296 -229L-306 -323L-293 -344L-180 -349L-155 -332L-155 -229Z',grad(-305,-295,-148,-302,'#343028','#766735','#4f472f'),-309,-351,156,127,1450);
 path('M-307 -322L-286 -346L-175 -349L-153 -331L-151 -311L-307 -305Z',rust,black,5);
 path('M-296 -301L-268 -307L-261 -229L-292 -231Z',lead);
 for(let x of [-272,-188]){
 tube('M'+x+' -341l5 106',9,'#603521');hub(x+2,-296,8)
 }
 line('M-258 -308L-193 -240M-251 -240L-197 -312','#d69c58',4);
 path('M-242 -289h27v21h-27Z',black);line('M-237 -275l8 -9l8 9',neon,2)
 }
 tube('M-46 -84H65L107 -143',16,lead);
 for(let i=0;i<7;i++)line('M'+(-29+i*13)+' -91l-3 7',ironGray,2);
 if(!civil){
  tube('M-212 -106Q-204 -134 -144 -133L-94 -117',6,'#a25432');
  print('M-251 -86L-147 -83L-114 -57L-217 -49L-248 -58Z',grad(-202,-84,-199,-47,ironGray,lead,black),-250,-87,138,39,225,3);
  oval(-247,-72,8,15,black,rim,3);
  for(let i=0;i<5;i++)line('M'+(-228+i*13)+' -78l11 18',rim,2.5);
  for(let i=0;i<3;i++)line('M'+(-143+i*16)+' -183l-4 8',neon,2)
 }
 print('M58 -114Q92 -201 83 -249L139 -300L182 -268L160 -194L93 -111L95 -91L57 -85Z',grad(78,-220,159,-175,lead,f,'#9e904e'),55,-300,130,218,880);
 path('M90 -171L99 -243L135 -276L147 -244L130 -199Z',t);
 for(let j=0;j<4;j++)line('M105 '+(-227+10*j)+'l24 -15',black,4);
 tube('M134 -285L183 -81',17);
 tube('M171 -145L183 -81',24,'#4a4141');
 print('M97 -111Q104 -176 177 -183Q258 -187 276 -119L257 -118Q239 -156 181 -155Q131 -152 117 -105Z',grad(148,-184,152,-114,coral,t,lead),96,-185,185,80,540);
 line('M113 -141Q174 -217 255 -148',rim,2);
 hub(183,-81,14);
 tube('M136 -298L116 -335L55 -335',11);
 tube('M136 -298L150 -353L99 -359',9);
 tube('M97 -333L69 -381L74 -399',5);
 oval(67,-394,22,12,'#433834',black,4);line('M55 -396l20 -3',rim,2);
 if(civil){oval(161,-299,38,32,t,black,4);oval(181,-299,21,28,paper,black,4);return}
 print('M111 -324L147 -347L191 -340L228 -301L203 -267L142 -257L109 -280Z',grad(170,-351,174,-261,coral,rust,lead),108,-350,126,96,600);
 path('M136 -313L171 -334L211 -320L226 -300L202 -275L167 -272Z',black,black,5);
 path('M160 -311L187 -324L215 -306L198 -285L174 -280Z',grad(161,-318,208,-284,'#305441',neon,'#477038'),olive,3);
 line('M176 -312L191 -315L201 -308','#d5ff93',4);
 for(let j=0;j<3;j++)line('M'+(159+j*15)+' '+(-318-j*5)+'l18 38',black,3.5);
 tube('M126 -303Q135 -391 202 -370L224 -357',5,brassTone);
 oval(226,-352,9,12,neon,ink,3);hub(131,-294,11);
 for(let j=0;j<3;j++)line('M'+(134+j*10)+' -273l8 -6',rim,2.6)
}
const brassTone='#9c6b45';
function part(r,p){
 c.save();c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.clip();c.drawImage(r.im,r.x,r.y);c.restore()
}
function link(r,p,u,v,a,b){
 let delta=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 at(...a,delta(a,b)-delta(u,v),()=>{c.translate(-u[0],-u[1]);part(r,p)},1,len(a,b)/len(u,v))
}
function limb(r,a,b,d,fore,j=0){
 let u=fore?r.shoulder:r.legs[j].slice(0,2),v=fore?r.elbow:r.legs[j].slice(2,4),w=fore?r.wrist:r.legs[j].slice(4,6);
 tube('M'+a+'L'+b+'L'+d,fore?32:40,r.trouser);
 link(r,fore?r.upper:r.thigh[j],u,v,a,b);
 link(r,fore?r.lower:r.shins[j],v,w,b,d);
 if(fore)at(...d,-1.31,()=>{c.translate(-w[0],-w[1]);part(r,r.fist)});
 else at(...d,0,()=>{c.translate(-w[0],-w[1]);part(r,r.shoe[j])})
}
const panels=[];
function bike(ctx,images,{form='quai',face=1,roll=0,t=0,steer=0,speed=0,still=false}={}){
 c=ctx;seed=45;c.save();c.translate(384,600);c.scale(face,1);c.lineCap=c.lineJoin='round';
 if(still)t=steer=roll=0;
 const r=forms[form==='quai'?1:0];r.im=images[form];
 let civil=form==='civil',rider=!!r.im;
 tire(-183,-81,roll);tire(183,-81,roll);
 c.transform(1,0,-.065*steer,1,0,0);
 let h=-230,tilt=.19+.055*speed+.012*sin(4*t);
 if(rider)limb(r,[-23,h+9],[57,-194],[38,-155],false,1);
 if(!panels[+civil]){const v=document.createElement("canvas"),save=c;v.width=768;v.height=656;c=v.getContext("2d");c.lineJoin=c.lineCap="round";c.translate(384,600);frame(civil);c=save;panels[+civil]=v}
 c.drawImage(panels[+civil],-384,-600);
 if(rider){
 const pivot=[-43,h];
 let point=([x,y])=>[pivot[0]+(x-r.bx)*cos(tilt)-(y-r.by)*sin(tilt),h+(x-r.bx)*sin(tilt)+(y-r.by)*cos(tilt)];
 let a=point(r.shoulder);
 limb(r,[a[0]+84,a[1]-4],[64,-310],[94,-359],true);
 at(...pivot,tilt,()=>{
 c.translate(-r.bx,-r.by);
 at(r.bx-54,184,.3*speed+.06*sin(t*6),()=>{c.translate(54-r.bx,-184);part(r,r.flap)});
 part(r,r.collar);
 at(...r.neck,-tilt*.7+.012*sin(t*4),()=>{c.translate(-r.neck[0],-r.neck[1]);part(r,r.head)})
 });
 const down=Math.max(0,1-3*speed);
 limb(r,[-59,-220],[26-48*down,-214+73*down],[9-76*down,-146+89*down],false);
 if(r.name==='duy'){
  print('M-79 -240L-36 -238L-39 -197L-66 -190L-81 -200Z','#513a2c',-80,-240,45,52,133,3);
  path('M-81 -239L-36 -240L-37 -227L-65 -218L-80 -222Z','#805835',ink,2);hub(-60,-227,4)
 }
 tube('M56 -335L86 -335',13,black);
 limb(r,a,[a[0]+54,-301],[41,-335],true);
 }
 c.restore()
}
// D • Đèn Lươn. The two wheels share a ground contact ordinate of 600.
const atlas={},cache=new Map()
// A phone can report a size before the picture is really decoded; a pose cut at
// that moment was cached without its rider. Copy the decoded sheet to a canvas,
// check it holds ink, and only then let poses be built from it.
const plates={}
function load(){
 for(const key of ['quai','duy'])if(!atlas[key]){
  const im=atlas[key]=new Image()
  im.src='assets/den-luon/'+key+'.webp'
  let tries=0
  const settle=()=>{
   if(plates[key]||!im.naturalWidth)return
   const cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight
   const g=cv.getContext('2d');g.drawImage(im,0,0)
   const d=g.getImageData(cv.width>>2,cv.height>>2,cv.width>>1,cv.height>>1).data
   let ink=0;for(let i=3;i<d.length;i+=4*97)if(d[i]>40)ink++
   if(ink<20){if(++tries<12)setTimeout(settle,120*tries);return}
   cv.naturalWidth=cv.width;cv.naturalHeight=cv.height;plates[key]=cv
  }
  im.decode().then(settle,()=>{im.onload=settle;settle()})
 }
}
function pose(form,t,moving,phase=t*8,steer=0){
 const n=moving?1+Math.floor(phase*4/Math.PI)%8:0,key=form+n+":"+steer
 if(cache.has(key))return cache.get(key)
 const cv=document.createElement('canvas')
 cv.width=384;cv.height=328
 const ctx=cv.getContext('2d')
 ctx.scale(.5,.5)
 bike(ctx,atlas,{form,t:n/10,steer,roll:(n-1)*Math.PI/4,speed:+moving,still:!moving})
 cache.set(key,cv)
 return cv
}
// V3.4 art candidate is isolated behind the same game geometry contract; keep civilian art unchanged.
const v34Cache=new Map();
// Sixteen wheel positions; the rider's sway completes whole cycles over one
// turn, so the last picture meets the first without a jump.
function v34(form,t,moving,phase=t*8){
 const n=moving?1+Math.floor(phase*8/Math.PI)%16:0,key=form+n;
 if(v34Cache.has(key))return v34Cache.get(key);
 const cv=document.createElement('canvas');cv.width=460;cv.height=330;const ctx=cv.getContext('2d');ctx.scale(.5,.5);
 window.QBikeV34.bike(ctx,plates,{form,t:(n-1)*Math.PI/32,steer:0,roll:(n-1)*Math.PI/8,speed:+moving,still:!moving});v34Cache.set(key,cv);return cv;
}
let lean=0,leanAt=0;
window.QBikeArt444={
 prepareQuai(){load();return atlas.quai.decode()},
 preview(img,form){
  load()
  img.src=v34('empty',0,false).toDataURL()
  const show=n=>{if(!img.isConnected)return;if(plates[form])img.src=v34(form,0,false).toDataURL();else if(n)setTimeout(show,150,n-1)};show(40)
 },
 rider(ctx,{x,y,height,hero,face,speed,t,passenger,reduce,wheel,turnBike,delivery=false}){
  load()
  if(hero!==0)return false
  const form=delivery?'quai':(LD.bike99?.form==='duy'?'duy':'quai')
  if(!plates[form]||!plates.quai)return false
  const geo=window.QBike99.geometry,k=height/geo.referenceHeight
  ctx.save();ctx.translate(x,y);ctx.scale(face*k,k)
  if(passenger!=null)window.V10Residents.draw(ctx,-204,-154,389,passenger,t,false,1,'ngoi')
  // Lean eases in and out about the tyres instead of snapping between three poses.
  const gone=t-leanAt;leanAt=t;
  lean=reduce||gone<0||gone>.5?0:lean+((turnBike||0)-lean)*(1-Math.exp(-gone*7));
  ctx.transform(1,0,-.065*lean,1,0,0);
  ctx.drawImage(v34(form,t,!!speed&&!reduce,wheel),-geo.anchor[0],-geo.anchor[1],920,660)
  ctx.restore();return true
 },
 civilian(ctx,{index,t}){
  window.V10Residents?.draw(ctx,-4,-22,89,21+index,t,false,1,'ngoi')
  ctx.drawImage(pose('civil',t,true),-62,-97,124,106)
  return true
 }
}
})()
