(()=>{
let c,seed;
const ink='#1b1515',coal='#292120',ash='#423a3c',taupe='#827166',chin='#86767a',tan='#702031',gold='#efb94e',sin=Math.sin,cos=Math.cos;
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
 line('M'+u+' '+v+'l'+l+' '+l*(angle+rand()*.6),j%3?'#140f1244':'#e7b2ab55',rand()*1.25+.25)}
 c.restore()
}
const moss='#859040',teal='#467b72',paper='#c2a8a1',rust='#580f22',iron='#403139',ice='#aad8bd',coral='#e17538';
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
const black='#08090a',neon='#83e65e',oxideBolt='#50251e',rim='#671525',lead='#111116',ironGray='#302d36';
function hub(x,y,r,col=ironGray){
 oval(x,y,r,r,col,black,3);oval(x,y,r*.61,r*.61,lead,rim,1.5);line('M'+(x-r*.3)+' '+(y+r*.31)+'l'+r*.6+' '+(-r*.62),paper,1.4)
}
function tube(d,w,f=ironGray){
 line(d,black,w+6);line(d,f,w);line(d,'#e5b3ab40',w*.31)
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
const ox='#76182a',edge='#a23b44',slate='#333436',acid='#75ff84';
function wheel(x,roll,angle){
 const s=sin(angle),k=cos(angle);
 at(k*x,.28*s*x-99,0,()=>{
 for(let d=angle?-36:36;d<=36;d+=6)at(-s*d/k,0,roll,()=>{
 oval(0,0,96,96,d===36?'#151518':lead,black,6);
 for(let j=0;j<26;j++)at(0,0,j*Math.PI/13,()=>{
 path('M-10 -96L5 -96L11 -87L6 -70L-7 -67L-2 -85Z',j%3?'#282728':slate,black,2);
 line('M-8 -94L3 -94L6 -90','#48444f',1.6)
 })
 if(d!==36)return;
 oval(0,0,64,64,lead,black,6);oval(0,0,55,55,black,ox,4);
 for(let j=0;j<8;j++)at(0,0,j*Math.PI/4,()=>{
 path('M-12 -54L6 -56L17 -23L3 -13Z',ironGray,black,3);line('M-9 -52L4 -25',chin,2);hub(0,-59,3)
 })
 oval(0,0,34,34,ash,black,4);hub(0,0,24,ox)
 },1)
 },k,1)
}
function mufflers(){
 tube('M-53 -103Q-73 -56 -170 -87L-246 -104',14,'#36121e');
 tube('M-22 -82Q-45 -31 -172 -50L-242 -69',13,'#4d1720');
 for(let j of [1,0])at(-352+j*29,-123+j*42,.19,()=>{
 print('M-2 -12L21 -16L152 -18L188 -11L210 -7L209 8L167 15L30 18L1 11Z',grad(0,-16,0,17,'#554447','#101013','#322326'),0,-16,205,35,160,4);
 path('M27 -12L139 -14L168 -8L146 9L44 11L25 5Z',ox,ink,2);
 line('M27 -10L130 -12','#aa5358',2);
 for(let x=52;x<136;x+=14)path('M'+x+' -6l9 0 -10 11 -8 0Z',black,null);
 for(let x of [20,156]){path('M'+x+' -17l9 -1 4 33 -10 1Z',ironGray,black,2);hub(x+6,-2,4,ox)}
 oval(0,0,9,14,'#654747',black,3);oval(-1,1,5,10,black,null);
 line('M-5 -10Q1 -16 7 -5','#ac8277',2)
 })
}
function cockpit(angle){
 // Each point is [forward, height, lateral]. Both clamps belong to the same bar.
 const P=(x,h,z)=>[x*cos(angle)-z*sin(angle),-h+.28*x*sin(angle)+z*.25*sin(angle)];
 function pipe(list,w,color){tube('M'+list.map(p=>P(...p).join(' ')).join('L'),w,color)}
 pipe([[124,243,0],[67,287,0],[38,295,0]],12,ironGray);
 for(let s of [-1,1]){
 if(!angle&&s<0)continue;
 pipe([[38,295,0],[28,295,75*s],[18,295,113*s]],9,lead)
 pipe([[26,295,81*s],[17,295,115*s]],14,black)
 for(let z=84;z<115;z+=7)oval(...P(26-(z-81)*.26,295,z*s),2.2,6,ironGray,black,1);
 pipe([[28,295,75*s],[36,313,81*s],[54,331,112*s],[58,344,130*s]],4.3,ironGray)
 hub(...P(28,295,75*s),7,ox)
 const [x,y]=P(60,352,130*s);
 at(x,y,s*.12,()=>{
 path('M-12 -15Q6 -20 17 -6L12 9Q2 16 -11 12L-18 1Z',grad(0,-14,0,14,'#51414a',lead,black),black,3)
 path('M-11 -12Q7 -17 15 -5L9 1L-10 -5Z',ox,null);
 line('M-7 -12Q4 -14 12 -7','#ae7372',1.5);
 if(!angle||s<0){
 path('M-12 -12Q-6 -11 -5 4L-10 10L-16 1Z',grad(-14,-10,-8,9,'#eadac1','#62656a','#28232a'),black,1.5)
 line('M-12 -7L-12 1','#f1dec1',1.4)
 }
 },angle?(s>0?1.54:1.18):.77,1)
 }
}
function chassis(){
 tube('M-255 -99L-130 -66Q-74 -37 79 -58L146 -195L120 -242',24,lead);
 tube('M-236 -103L-85 -156L38 -133L88 -235',17,ash);
 tube('M136 -246L253 -99',28,lead);
 tube('M162 -239L255 -109',9,chin);
 print('M-167 -205Q-97 -146 47 -221L64 -140L-58 -87L-160 -116Z',lead,-165,-211,230,124);
 for(let j=0;j<3;j++)tube('M-135 '+(-116+12*j)+'Q-7 '+(-16+12*j)+' 92 -106',6,j===1?rust:ash);
 print('M-73 -137L-9 -194L117 -217L159 -164L97 -71L-53 -75Z',black,-75,-210,230,150);
 for(let i=0;i<6;i++)at(4+22*i,-187-i*3,.05*i,()=>{
 path('M0 0L19 -5Q40 41 -2 89L-12 90Q17 42 0 0Z',grad(0,0,12,83,ash,chin,lead),black,4);
 line('M5 5Q18 37 0 69',paper,1.7);line('M10 15L20 11M12 21L20 19M13 27L22 25',ink,2)
 });
 for(let [x,y,r] of [[-77,-110,40],[-7,-98,35],[63,-90,26],[-252,-99,18]]){
 oval(x,y,r,r,lead,black,5);hub(x,y,r*.8,ash);
 for(let j=0;j<8;j++)hub(x+r*.85*cos(j*.785),y+r*.85*sin(j*.785),3)
 }
 print('M-343 -172Q-305 -243 -182 -244L-130 -202Q-241 -229 -329 -159L-370 -155Z',ox,-368,-250,242,98);
 print('M-371 -175Q-321 -227 -263 -238L-212 -262L-146 -236L-124 -202L-190 -220L-250 -216Z',grad(-242,-257,-228,-182,ironGray,lead,black),-370,-262,245,98);
 line('M-350 -185L-269 -221L-211 -246L-164 -229',rim,3);
 path('M-356 -177L-303 -194L-322 -176L-363 -167Z','#791932');
 print('M-174 -230Q-105 -159 24 -216L-5 -175Q-85 -140 -154 -184Z','#331d1e',-172,-227,192,73);
 line('M-159 -212Q-99 -166 -4 -200',tan,3)
 print('M-317 -176L-229 -211L-151 -201L-128 -149L-157 -110L-260 -122L-302 -142Z',grad(-230,-202,-215,-117,'#431522','#282021',black),-318,-208,193,98);
 print('M-321 -172L-230 -217L-139 -205L-155 -169L-216 -145L-297 -154Z',ox,-318,-215,190,74);
 path('M-286 -171L-227 -201L-158 -193L-215 -160Z',lead);
 for(let x of [-266,-181]){path('M'+x+' -203l17 -4 19 87 -19 -1Z',lead);hub(x+10,-163,7)}
 line('M-310 -173L-229 -212L-148 -202',edge,3);
 for(let j=0;j<3;j++)line('M'+(-233+j*11)+' -172l8 -13',rim,3);
 
 tube('M27 -286Q100 -200 183 -236',4,lead)
 print('M-46 -181Q45 -218 74 -254L150 -270L208 -232L139 -213L65 -184L-18 -158Z',grad(60,-253,91,-173,ox,'#430c1b',black),-37,-269,240,117);
 line('M2 -198L89 -246L147 -255',edge,3);
 for(let j=0;j<5;j++)at(48+j*19,-211-j*6,-.28,()=>path('M0 0l12 -4 -8 19 -12 2Z',black));
 tube('M144 -204L254 -99',16,ox);hub(254,-99,17);
 tube('M-13 -56L73 -56',9,ironGray)
}
function mask(){
 print('M120 -221Q236 -262 326 -191L348 -157L306 -184Q234 -226 155 -170Z',lead,119,-257,232,90);
 print('M103 -254L151 -307L233 -296Q307 -287 366 -229L346 -199L321 -179L224 -192L161 -187Z',black,108,-305,256,130);
 print('M151 -231L223 -211L311 -199L360 -222L331 -178L283 -171L218 -183L171 -168Z',ox,150,-232,214,67);
 path('M169 -245L352 -239L321 -198L246 -193L201 -205Z',black);
 for(let j=0;j<7;j++)at(199+j*22,-238+Math.sin(j*.5)*7,0,()=>{
 path('M0 0L21 -1L9 '+(j%2?25:35)+'Z',chin,ink,2.5);line('M3 2L9 18',paper,2)
 path('M9 40L23 19L28 38Z',ash,ink,2)
 });
 print('M91 -249L131 -291L116 -322L191 -299L215 -311L289 -285L349 -255L370 -227L301 -219L208 -229L148 -209Z',grad(204,-302,204,-223,'#490d1a',ox,'#130a11'),92,-321,280,118,890);
 path('M125 -302L210 -286L281 -281L359 -243L285 -258L186 -263Z',lead);
 line('M148 -291L232 -284L292 -269L352 -244',edge,3);
 const lens='M169 -283Q264 -297 361 -236Q338 -216 254 -232Q200 -241 169 -283Z';
 c.save();
 path(lens,'#00170e','#090c0b',10);
 c.shadowColor='#91ff14';c.shadowBlur=13;
 const glass=c.createLinearGradient(258,-289,242,-222);
 ['#031d18','#285509','#5fc611','#aaff19','#39810b','#032c20'].forEach((v,i)=>glass.addColorStop(i/5,v));
 path(lens,glass,'#28654c',2);
 c.clip(new Path2D(lens));
 path('M171 -284Q250 -283 337 -245L290 -254Q227 -282 199 -265Z','#dbffe45c',null);
 path('M231 -293L257 -287L222 -231L207 -246Z M269 -283L275 -280L237 -230L231 -232Z','#c1ffe339',null);
 line('M187 -273Q245 -227 337 -237','#bcff42',6);
 line('M211 -258Q254 -232 306 -237','#edffb7',2.7);
 line('M229 -278Q269 -275 308 -256','#caffde',1.7);
 c.restore();
 print('M84 -265L153 -281L208 -233L185 -189L142 -161L149 -205Z',lead,83,-282,127,125);
 line('M95 -264L149 -274L195 -233L163 -192',ash,4);
 hub(153,-235,26,rust);hub(153,-235,13,oxideBolt);
 for(let i=0;i<3;i++)line('M'+(107+i*9)+' -258l11 14',chin,2);
}
const artCache=new Map();
function bike(ctx,images,{form='quai',face=1,roll=0,t=0,steer=0,speed=0,still=false,angle=0}={}){
 c=ctx;seed=45;c.save();c.translate(460,590);c.scale(face,1);c.lineCap=c.lineJoin='round';
 if(still)t=steer=roll=0;
 const r=forms[+(form==='quai')],rider=form!=='empty';r.im=images[form];
 if(rider)angle=0;
 for(let x of [-253,253])wheel(x,roll,angle)
 c.transform(1,0,-.035*steer,1,0,0)
 let h=-184+2*sin(t*4),tilt=.36+.065*speed+.012*sin(4*t),pivot=[-90,h];
 if(rider){
 limb(r,[-67,h+15],[7,-164],[43,-113],false,1);
 limb(r,[-39,h-110],[-4,-256],[-3,-295],true)
 }
 function layer(d,fn){c.save();c.transform(cos(angle),.28*sin(angle),0,1,-sin(angle)*d,.25*sin(angle)*d);fn();c.restore()}
 const cacheKey=angle?null:1;
 if(cacheKey&&artCache.has(cacheKey))c.drawImage(artCache.get(cacheKey),-460,-590);else{
 const original=c;let panel=document.createElement("canvas");panel.width=920;panel.height=660;c=panel.getContext("2d");c.translate(460,590);c.lineCap=c.lineJoin="round";
 if(angle){
 layer(-42,()=>{chassis()});
 for(let i=-38;i<=38;i+=4)layer(i,()=>{
 path('M-368 -175L-264 -238L-212 -262L-146 -236L-112 -191L14 -210L136 -276L239 -292L364 -231L331 -178L210 -204L106 -163L-92 -125L-227 -210Z',i%12===2?ash:lead,black,1)
 path('M212 -310L290 -284L349 -255L369 -227L330 -179L289 -248Z',ox,ink,1)
 path('M347 -247L364 -234L356 -228L329 -240Z',acid,null);
 path('M357 -221L331 -185L316 -191Z',black,null)
 if(i%12===2)path('M354 -219l-17 22 3 -17Z',chin)
 })
 }
 layer(angle?42:0,()=>{chassis();mufflers();mask()})
 if(angle){
 print('M228 -173L249 -157L305 -165L279 -185L247 -193Z',lead,225,-200,80,55,110,3);
 path('M232 -173L254 -157L304 -166L287 -151L244 -137L219 -158Z',black);
 for(let i=0;i<4;i++)at(244+i*13,-159-i*2,-.19,()=>path('M0 0L11 0L3 14Z',chin,ink,1.7));
 line('M241 -137L282 -146L297 -158',ox,6);
 path('M232 -173L251 -165L300 -172L274 -195L238 -210L222 -194Z',ox);
 c.save();c.shadowColor='#91ff14';c.shadowBlur=9;
 path('M232 -168L251 -188Q279 -193 297 -180L274 -168Z',grad(261,-193,264,-164,'#00321f','#99ff16','#006133'),black,3);
 line('M237 -171L269 -173L289 -180','#d9ff76',2);c.restore();
 line('M228 -210L268 -197L288 -184',edge,2)
 }
 cockpit(angle);c=original;c.drawImage(panel,-460,-590);if(cacheKey)artCache.set(cacheKey,panel)
 }
 if(rider){
 let a=[pivot[0]+(r.shoulder[0]-r.bx)*cos(tilt)-(r.shoulder[1]-r.by)*sin(tilt),h+(r.shoulder[0]-r.bx)*sin(tilt)+(r.shoulder[1]-r.by)*cos(tilt)];
 at(...pivot,tilt,()=>{
 c.translate(-r.bx,-r.by);
 at(r.bx-54,184,.3*speed+.06*sin(t*8),()=>{c.translate(54-r.bx,-184);part(r,r.flap)});
 part(r,r.collar);
 at(...r.neck,-tilt*.7+.012*sin(t*4),()=>{c.translate(-r.neck[0],-r.neck[1]);part(r,r.head)})
 });
 const down=Math.max(0,1-3*speed);
 limb(r,[-104,h+17],[-30-30*down,-159+59*down],[16-88*down,-113+56*down],false);
 if(form==='duy'){
 print('M-123 -195L-78 -194L-83 -151L-112 -146L-126 -155Z','#513a2c',-126,-195,50,53,120,3);
 path('M-124 -195L-78 -194L-81 -180L-109 -172L-123 -176Z','#805835',ink,2);hub(-101,-181,4)
 }
 
 limb(r,a,[a[0]+57,-274],[-3,-295],true)
 }
 c.restore()
}
window.QBikeV34=Object.freeze({bike});

})();
