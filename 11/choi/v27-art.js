// TWO GUESTS / Chợ Mù and Phỉ Thúy • sprite rig for the 24 fps exposure clock.
// Measurements are in each pose's native atlas coordinates. All y anchors are soles.
(()=>{
'use strict';
const G=globalThis,PI=Math.PI,{sin,cos,max,min,abs}=Math,calm=matchMedia('(prefers-reduced-motion:reduce)');
const lowMotion=()=>calm.matches||G.Q4J?.state?.reduce||document.body.classList.contains("ui57-still");
const img=(k,f)=>{const a=new Image;a.src='v27/'+k+'/'+f+'.webp';a.decoding='async';a.v10Inked=true;return a};
function sheet(k,extra){const names=['stand','evolve','portrait',...extra];return Object.fromEntries(names.map((f,n)=>[f,n<3?assets[k+['.idle','.evolve','.face'][n]]||img(k,f):img(k,f)]))}
const H=sheet('hong',['run','ascend','jaw']),K=sheet('khoi',['ascend','punch']);
const decode=im=>im.decode().catch(()=>false);
const sets=[H,K].map(sheet=>Object.values(sheet).map(decode));
const ready=Promise.all(sets.flat());
const readyFor=i=>Promise.all(sets[i-6].slice(0,2)); // Chỉ cần dáng đứng và tiến hóa để vào sân.
// A missing optional frame must not erase a fighter mid-jump or mid-attack.
const loaded=im=>!!(im?.complete&&im.naturalWidth&&im.naturalHeight);
function canAnimate(i,evo){
 const sheet=i===6?H:K;
 return loaded(sheet.stand)&&(!evo||loaded(sheet.evolve));
}
const TAU=2*PI,ink='#171011',bone='#fff4d8',jade='#adf9d7',metal='#d6a05c';
const unit=n=>n-Math.floor(n),cl=v=>min(1,max(0,v));
function polygon(c,a,f,s,l=1){
 c.beginPath();c.moveTo(a[0],a[1]);for(let j=2;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);
 if(f){c.closePath();c.fillStyle=f;c.fill()}if(s){c.lineWidth=l;c.strokeStyle=s;c.stroke()}
}
function sparkle(c,x,y,r,color){
 if(r<.25)return;
 c.save();c.translate(x,y);c.scale(r,r);
 polygon(c,[0,-1.52,.21,-.16,1,0,.23,.21,0,1.55,-.19,.23,-1,0,-.2,-.22],color);
 polygon(c,[0,-.82,.25,0,0,.84,-.22,0],bone);c.restore()
}
function pose(c,im,x,y,h,ax=.5){
 if(!im.naturalWidth)return;
 let w=h*im.naturalWidth/im.naturalHeight;
 c.drawImage(im,x-w*ax,y-h,w,h);
}
function pivot(c,x,y,a){c.translate(x,y);c.rotate(a);c.translate(-x,-y)}
function cut(c,im,x,y,w,h){c.drawImage(im,x,y,w,h,x,y,w,h)}
// The shoulder carries a small fan of piano hammers. The octave closes on landing.
function wings(c,t,b,span,power,motion){
 if(span<.015)return;
 let down=cos(b*PI-.5),glow=cl(1-unit(b)*3);
 c.save();c.translate(0,-44);c.scale(span,span);c.lineJoin='round';
 for(let d of [-1,1]){
  c.save();c.scale(d,1);c.translate(6,0);
  c.rotate((1-span)*.95+(motion?.18*down+.04*sin(7*t):0));
  for(let j=0;j<8;j++){
   const q=j/7,w=4.2+q*1.85,L=(29+q*45)+(j>5?8:0);
   c.save();c.rotate(.62-q*(1.48+.18*span)+.06*sin(t*8+q*3)*motion);
   c.translate(0,-q*7);
   let light=(j+Math.floor(b*2))%8===0;
   polygon(c,[1,0,L*.5,-w*.95,L-6,-w*1.22,L+2,-w*.24,L-2,w*.72,L-13,w,4,2],light?jade:power?'#fedf94':'#d9b883',ink,2.15);
   polygon(c,[10,0,L-6,-w*.98,L+.3,-w*.19,L-15,1],light?'#fffde3':bone);
   polygon(c,[12,1,L-5,-.3,L-13,w-1],light?'#53967a':'#a57845');
   polygon(c,[L-10,-w*.9,L-13,1.8,L-16,3],null,'#906342',.68);
   for(let g=0;g<3;g++)polygon(c,[L-16-g*2,1+g,L-21-g*3,2+g],null,"#755238",.56);
   if(j!==2&&j!==6){
    polygon(c,[5,-2,L*.56,-w-2,L*.64,-w*.83,L*.59,-.2,9,2],ink);
    polygon(c,[11,-2,L*.54,-w-.35],null,'#74533a',1.12)
   }
   if(light)sparkle(c,L+3,0,2.5+glow*2.7,jade);
   c.restore()
  }
  for(let j=0;j<3;j++){
   c.beginPath();c.arc(-2,-3,17+j*2.3,-1.36,.55);c.strokeStyle=j===0?ink:metal;c.lineWidth=j===0?2.5:1;c.stroke()
  }
  polygon(c,[0,-12,12,-14,23,-12,15,-6,20,-5,15,-2,18,2,7,7,-1,3],ink,metal,1.6);
  sparkle(c,10,-4,4,jade);
  if(motion)for(let j=0;j<4;j++){
   let p=unit(t*1.22+j*.26);sparkle(c,28+30*sin(1.5+j*5)+8*p,-20+54*p,2.1*sin(PI*p),j%2?bone:jade);
  }
  c.restore()
 }
 c.restore()
}
// Each leg has a thigh/heel pivot under the oversized hem. The foot on the
// ground moves back while its partner folds at the knee. No scale pulsing.
function stride(c,im,mask,b,run,h,f) {
 const sw=sin(b),wave=cos(b),land=abs(sw);
 const cx=mask?150:170,base=621,k=mask?149:177,hy=mask?445:449,cy=hy+72;
 c.save();c.scale(h/base,h/base);c.translate(-cx,-base);
 const dy=run*(-21*land+2*wave);
 c.translate(0,dy);
 for(let j of [1,-1]){
   const px=k+52*j,side=j*wave,up=max(0,j*sw);
   const start=j===1?k:0,end=j===1?im.naturalWidth:k;
   c.save();pivot(c,px,hy,-.54*side*run-.04*run);
   cut(c,im,start,hy,end-start,cy-hy+15);
   pivot(c,px,cy,.78*up*run+.08*side*run);
   cut(c,im,start,cy,end-start,im.naturalHeight-cy);
   c.restore()
 }
 pivot(c,cx,hy,run*(.097-.027*wave)+f*.11);
 cut(c,im,0,0,im.naturalWidth,hy+26);
 c.restore()
}
function khoi(c,t,phase,moving,s,air){
 const on=s.power>0,fly=s.flight>0,b=s.beat??t*1.6,a=s.flash||0;
 const rush=s.dash||0,motion=!lowMotion(),pulse=motion?cl(1-unit(b)*2.4):0;
 const size=on?G.Q27Scale.mask:G.Q27Scale.normal;
 if(fly||on){
  const w=fly?max(on?.40:0,s.wings??1):max(.34,s.wings||.55)+.048*pulse;
  c.save();c.translate(0,on?-5:-2);wings(c,t,b,w*G.Q27Scale.ratio,on,motion?1:0);c.restore();
 }
 if(rush>0&&motion)for(let j=3;j>0;j--){
  c.save();c.globalAlpha*=.095*(4-j);pose(c,on?K.evolve:K.stand,-9*j,0,size);c.restore()
 }
 if(fly&&on&&loaded(K.ascend)){
   c.save();c.rotate(.08*cos(b*PI));pose(c,K.ascend,0,-2.6*pulse,size*.935,.5);c.restore()
 }else if(!on&&a>.07&&s.action==='j'&&loaded(K.punch)){
   c.save();pivot(c,0,-21,-.08*(1-a));pose(c,K.punch,4+a*4,0,size*.985,.43);c.restore()
 }else if(!on&&fly){
   const punch=a>.2&&loaded(K.punch);
   c.save();c.rotate(-.09+.035*sin(t*6));pose(c,punch?K.punch:K.stand,0,-2*pulse,size,punch?.43:.55);c.restore()
 }else if(on&&a>.07&&s.action!=='k'&&loaded(K.ascend)){
   c.save();pivot(c,0,-39,.095*a);pose(c,K.ascend,0,-2*a,size*.935,.5);c.restore()
 }else if(moving&&!air){
   stride(c,on?K.evolve:K.stand,on,phase,1,size,a)
 }else{
   c.save();pivot(c,0,-8,(s.dash?.25:0)+.022*pulse+.1*a);
   pose(c,on?K.evolve:K.stand,0,-.95*pulse+size*(on?5:3)/626,size,on?.53:.55);c.restore()
 }
 if(motion&&!fly)sparkle(c,-11,-(on?65:58)-pulse,2.3*pulse,jade);
}

// Rose teeth pivot inside the back seam. The child remains visible throughout.
function jaws(c,t,bite,powered,motion){
 if(!H.jaw.naturalWidth)return;
 const sz=powered?55+18*bite:31+35*bite;
 const a=.37*(1-cl(.38*+powered+.66*bite))+.05*sin(10*t)*motion;
 c.save();c.translate(-14,-17-1.1*sin(t*5)*motion);c.rotate(-.13);
 c.scale(sz/585,sz/585);c.translate(0,-455);
 for(let up of [false,true]){
  c.save();pivot(c,205,316,up?a:-a);
  polygon(c,up?[0,0,655,0,655,300,575,305,380,298,222,343,155,353,0,357]:[0,353,155,349,222,338,380,293,575,301,655,295,655,594,0,594],null);
  c.clip();c.drawImage(H.jaw,0,0);c.restore()
 }
 if(motion)for(let i=0;i<3;i++){
  const r=24*max(0,sin(t*6.5+i*2.1))**3;
  sparkle(c,[294,438,576][i],[119,55,136][i]+a*206,r,'#fc2888')
 }
 c.restore()
}
function cape(c,im,x,y,h,sc,t,seam,lip,lim,clipH=im.naturalHeight){
 let a=im.naturalWidth*sc;
 if(!a)return;
 c.save();c.translate(x-a*.5,y-h);c.scale(sc,sc);
 // Hood and shoulders are one contiguous rigid painting. Separate horizontal
 // rotation split the rear half of the head. Body lean and articulated boots
 // already provide motion; preserve the original cel as a single layer.
 cut(c,im,0,0,im.naturalWidth,clipH);
 if(lim>0)for(let j=0;j<3;j++)sparkle(c,seam*(.21+.28*j),im.naturalHeight*(.46+.11*sin(4*j+t)),23*max(0,sin(t*5.6-j*2.2))**3,'#ff2487');
 c.restore()
}
// The mouth is a separate creature attached to the raincoat. The boots stay
// on the same plane in every pose. One scale for a full-size world and the UI.
function hong(c,t,phase,moving,s,air){
 const motion=lowMotion()?0:1,a=s.flash||0,mouth=s.bite||0,pow=s.power>0,bob=sin(3.9*t)*motion;
 if(pow||mouth>.05)jaws(c,t,mouth,pow,motion);
 const unit=G.Q27Scale.hong/33;
 c.save();c.scale(unit,unit);
 if((s.dash>0||air)&&loaded(H.run)){
   c.rotate(-.07);cape(c,H.run,-5,-1,29.7,29.7/468,t,212,19,.085*motion);
 }else if(!moving&&s.action==='u'&&a>.03&&loaded(H.ascend)){
   cape(c,H.ascend,4,1,34.8,34.8/540,t,155,11,.055*motion)
 }else{
   // Short steps. Use opposite boots, with independent toe and ankle motion.
   const wave=moving?sin(phase):0,hop=abs(wave)*1.22;
   if(moving)for(let n of [1,-1]){
     const u=wave*n,v=cos(phase)*n,lift=max(0,u);
     c.save();c.translate(4*v+n*1.62,-lift*2.9);c.rotate(-.18*v+.1*lift);
     c.drawImage(H.stand,n<0?126:213,422,n<0?89:94,83,-3.1,-5.45,6.1,5.6);c.restore()
   }
   // Keep the hood round. The short coat gathers at the shins below it.
   const ankle= .45-hop+min(0,bob*.36),lean=(moving?.077+.042*wave:.018*bob)+a*.06;
   pivot(c,0,-5,lean);
   const h=34,sc=h/512;
   cape(c,H.stand,-2.2,ankle,h,sc,t,116,moving?13:8,(moving?.091:.052)*motion,moving?436:512);
 }
 c.restore()
}
function puppet(c,i,x,y,scale,dir,moving,air,alpha,s={}){
 if(!c||!canAnimate(i,false))return;
 if(i===7&&s.power>0&&!loaded(K.evolve))s={...s,power:0};
 const t=Math.floor((s.t||0)*24+1e-5)/24,phase=(s.phase??t*(i===6?2.55:1.48))*TAU;
 c.save();c.globalAlpha*=alpha??1;c.translate(x,y);c.scale((dir<0?-1:1)*scale,scale);
 c.imageSmoothingEnabled=true;
 if(s.hurt)c.rotate(-.075);
 if(i===6)hong(c,t,phase,moving,s,air);else khoi(c,t,phase,moving,s,air);
 c.restore()
}
function draw(i,o,t,q,poseName,h,moving,alpha,isPlayer){
 let state=isPlayer?G.Q27Fight?.state:null;
 if(state?.id!==(i===6?'hong':'khoi'))state=null;
 const s={t:state?.t??t,power:state?.power??+(poseName===chars[i].evo),flight:state?.flight??0,
  wings:state?.wings??0,action:state?.action??'j',flash:state?.flash??cl((o.attack||0)*4),hurt:!!o.hurt,
  dash:o.dash||0,bite:state?.bite||0,beat:state?.beat};
 const walk=isPlayer?moving:moving&&Math.hypot(o.vx||0,o.vy||0)>6;
 puppet(ctx,i,q[0],q[1],1,o.face||1,walk,o.z>4,alpha,s);
 return true;
}
G.Q27Art=Object.freeze({draw,puppet,ready,readyFor,canAnimate});
})();
