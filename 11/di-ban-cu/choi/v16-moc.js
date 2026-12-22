// Bảy Móc · sáu thế độc lập trên sân cầu.
// Each print stores the fractional foot anchor and height relative to idle.
(()=>{
 'use strict';
 const {sin,cos,min,max,PI}=Math;
 const frames={
   idle:[.433,.993,1],run:[.44,.993,.94],wind:[.408,.994,1.067],
   attack:[.308,.991,.902],hit:[.518,.994,1.042],down:[.425,.975,.841]
 };
 const dir='v10-private/moc17/';
 let pending,ready=false;
 function load(){
  if(!pending){
   pending=Promise.all(Object.keys(frames).map(id=>new Promise(resolve=>{
    const im=new Image();
    im.onload=()=>{frames[id].im=im;resolve(true)};
    im.onerror=()=>resolve(false);
    im.src=dir+id+'.webp';
   }))).then(ok=>{
    ready=ok.every(Boolean);
    if(!ready)pending=null;
    return ready;
   });
  }
  return pending;
 }
 // Links rotate with the tangent of the drooping cable. Their spacing stays
 // constant as the gate pulley takes up the slack.
 function chain(c,x0,y0,x1,y1,slack,flow=0,size=1){
   const dx=x1-x0,dy=y1-y0;
   const n=max(1,Math.round(Math.hypot(dx,dy,slack)/(8.5*size)));
   c.save();c.lineCap='round';
   c.beginPath();c.moveTo(x0,y0);
   c.quadraticCurveTo(x0+dx*.5,y0+dy*.5+slack,x1,y1);
   c.lineWidth=4.3*size;c.strokeStyle='#100c0a';c.stroke();
   for(let j=0;j<n;j++){
     const k=(j+(flow%1+1)%1)/n;
     c.save();c.translate(x0+dx*k,y0+dy*k+2*k*(1-k)*slack);
     c.rotate(Math.atan2(dy+(2-4*k)*slack,dx));c.scale(size,size);
     c.beginPath();c.ellipse(0,0,5.9,(j-Math.floor(flow))%2?1.35:3.35,0,0,PI*2);
     c.strokeStyle='#0c0806';c.lineWidth=3.65;c.stroke();
     c.strokeStyle='#926337';c.lineWidth=1.85;c.stroke();
     c.beginPath();c.moveTo(-3.7,-1.9);c.lineTo(-1,-2.55);
     c.strokeStyle='#edbf78';c.lineWidth=1.2;c.stroke();
     c.restore();
   }
   c.restore();
 }
 // The guard is a seven-taloned animal. Each expression is drawn as a
 // separate cel. Cut joints from those cels just once at natural resolution.
 function strip(image,points){
   const cv=document.createElement('canvas');
   cv.width=image.naturalWidth||image.width;cv.height=image.naturalHeight||image.height;cv.v10Inked=true;
   const c=cv.getContext('2d');
   c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
   c.closePath();c.clip();c.drawImage(image,0,0);return cv;
 }
 function separate(src,outline){
   const limb=strip(src,outline),body=document.createElement('canvas');
   body.width=src.width;body.height=src.height;body.v10Inked=true;
   const g=body.getContext('2d');g.drawImage(src,0,0);
   g.globalCompositeOperation='destination-out';g.drawImage(limb,0,0);
   return {limb,body};
 }
 function pivot(c,im,x,y,angle,X=x,Y=y){
   c.save();c.translate(X,Y);c.rotate(angle);c.drawImage(im,-x,-y);c.restore()
 }
 let gait,head,swipe,lift,rest;
 function parts(){
   const im=frames.run.im;
   const sprint=strip(im,[0,0,541,0,541,321,398,321,363,282,353,257,315,245,292,250,286,238,275,238,258,269,237,273,183,315,125,319,102,300,0,300]);
   return {
    ...separate(sprint,[0,53,104,51,148,66,151,126,132,154,120,232,0,241]),
    thigh:strip(im,[223,257,290,232,323,239,371,266,368,287,328,326,272,307,269,289,223,278]),
    shin:strip(im,[282,280,313,277,360,290,357,346,327,363,284,358,279,328]),
    foot:strip(im,[280,344,326,330,348,339,410,339,410,388,270,388]),
   };
 }
 function joint(c,x,y,X,Y,r){
   c.save();c.strokeStyle='#100e0c';c.lineWidth=r;c.lineCap='round';
   c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.restore()
 }
 function run(c,cycle){
   gait??=parts();
   const phase=cycle%1,hop=6*cos(phase*4*PI);
   // Two-link solve. Movement is driven by distance covered, so a planted
   // claw stays on its patch of floor as the guard changes speed.
   function leg(near){
     const p=(phase+(near?.5:0))%1,air=p<.5?0:sin((p-.5)*2*PI);
     const hip=near?217:255,base=255+hop;
     const dx=(p<.5?1-4*p:-cos((p-.5)*2*PI))*83,dy=381-air*68-base;
     const reach=min(161,Math.hypot(dx,dy)),axis=Math.atan2(dx,dy);
     const bend=Math.acos(reach/162),top=axis+bend,bottom=axis-bend;
     const kx=hip+81*sin(top),ky=base+81*cos(top);
     const ax=kx+81*sin(bottom),ay=ky+81*cos(bottom);
     c.save();
     joint(c,hip,base,kx,ky,56);joint(c,kx,ky,ax,ay,48);
     pivot(c,gait.thigh,260,255,1.14-top,hip,base);
     pivot(c,gait.shin,326,288,-.32-bottom,kx,ky);
     pivot(c,gait.foot,310,346,.10+.45*air*cos((p-.5)*2*PI),ax,ay);
     c.restore()
   }
   leg(false);leg(true);
   c.save();c.translate(0,hop);
   c.drawImage(gait.body,0,0);
   joint(c,150,99,123,108,48);
   pivot(c,gait.limb,141,103,-.12*sin(phase*PI*2));
   c.restore()
 }
 // Eyes remain part of the print. The little brass slit brightens only as
 // the claw starts to lift. No wash over the arena or HUD.
 function eye(c,x,y,angle,a){
   if(a<.01)return;
   c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(angle);
   c.strokeStyle='#ffdb62';c.lineWidth=3;c.lineCap='round';
   c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.stroke();
   c.fillStyle='#fff7bc';c.fillRect(-2,-2,4,4);c.restore();
 }
 function draw(c,{height=245,face=1,move='idle',time=0,progress=0,still=false,cycle=time*1.9,rage=false}={}){
   const frame=frames[move]||frames.idle;
   const [ox,oy,ratio]=frame,im=frame.im;
   if(!im){load();return false}
   const k=max(0,min(1,progress)),t=still?0:time,unit=height*ratio/im.naturalHeight;
   const x=ox*im.naturalWidth,y=oy*im.naturalHeight;
   c.save();c.scale(face*unit,unit);c.translate(-x,-y);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
   if(still)c.drawImage(im,0,0);
   else if(move==='run'){run(c,cycle)}
   else if(move==='idle'){
     head??=separate(im,[202,34,245,20,356,21,368,147,336,191,296,197,245,169,238,134,228,111]);
     const breath=sin(t*(rage?4.4:2.45));
     rest??=separate(head.body,[0,110,50,107,96,134,71,178,117,229,166,247,167,365,155,402,111,391,60,352,37,298,26,255,0,232]);
     c.drawImage(rest.body,0,0);joint(c,71,158,58,185,47);
     pivot(c,rest.limb,71,143,.025*sin(t*2.2-.49));
     joint(c,231,94,247,112,53);
     pivot(c,head.limb,232,115,.032*breath,232+1.4*breath,115+3.1*breath);
   }else if(move==='wind'){
     lift??=separate(im,[0,0,320,0,320,97,166,93,172,141,164,174,127,187,81,151,0,121]);
     c.drawImage(lift.body,0,0);joint(c,134,172,122,147,55);
     pivot(c,lift.limb,126,152,-.16*(1-k)**2+.031*sin(PI*k));
     eye(c,289,171,.6,.34+.65*k);
   }else if(move==='attack'){
     swipe??=separate(im,[375,101,589,88,589,244,384,213,348,181,365,165,376,140]);
     c.drawImage(swipe.body,0,0);
     joint(c,366,150,396,143,38);
     pivot(c,swipe.limb,378,142,-.64*(1-min(k*4,1))**2+.38*max(0,(k-.32)/.68)**2);
   }else if(move==='hit')pivot(c,im,x,y,-.062*sin(k*PI));
   else c.drawImage(im,0,0);
   c.restore();return true;
 }
 window.Q16Moc=Object.freeze({draw,load,chain,get ready(){return ready}});
})();
