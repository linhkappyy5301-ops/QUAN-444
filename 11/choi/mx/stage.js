// Cổng về • 10.25 • A print of the real Đảo 08 at the instant the lid is shut.
// No island UI, timers, save data or input handlers. All movement is driven by t.
(()=>{
 'use strict';
 const files=Object.freeze({mxQuay:'stage/quay.webp',mxFloodgate:'stage/floodgate.webp'});
 const {sin,cos,min,max,floor,PI}=Math, TAU=PI*2;
 const sat=v=>max(0,min(1,Number(v)||0));
 const pins=[[746,197],[876,197],[746,281],[876,281]];
 // The doors open independently of the locks. A broken arm is not a victory.
 const halos=new Map();
 function wash(c,x,y,w,h,rgb,a=1){
   if(a<=0)return;
   let cv=halos.get(rgb);
   if(!cv){
     cv=document.createElement('canvas');
     const n=w>140?128:64;
     cv.width=cv.height=2*n;
     const p=cv.getContext('2d'),g=p.createRadialGradient(n,n,0,n,n,n);
     g.addColorStop(0,rgb);g.addColorStop(1,rgb.slice(0,7)+'00');
     p.fillStyle=g;p.fillRect(0,0,n*2,n*2);halos.set(rgb,cv);
   }
   const alpha=c.globalAlpha;c.globalAlpha*=min(a,1);
   c.drawImage(cv,x-w,y-h,w*2,h*2);c.globalAlpha=alpha;
 }
 function line(c,path,w,color){c.lineWidth=w;c.strokeStyle=color;c.stroke(path)}
 function link(c,x1,y1,x2,y2,slack,r){
   const x=x2-x1,y=y2-y1, n=max(1,Math.round(Math.hypot(x,y,slack)/(9*r)));
   c.save();c.translate(x1,y1);c.lineCap='round';c.scale(r,r);
   const wire=new Path2D();wire.moveTo(0,0);wire.quadraticCurveTo(x*.5/r,(y*.5+slack)/r,x/r,y/r);
   line(c,wire,5.2,'#100c0a');
   for(let i=0;i<n;i++){
     const k=(i+.5)/n;
     c.save();c.translate(k*x/r,(y*k+2*k*(1-k)*slack)/r);
     c.rotate(Math.atan2(y+(2-4*k)*slack,x));
     const o=new Path2D();o.ellipse(0,0,5.8,i%2?1.3:3.4,0,0,TAU);
     line(c,o,3.9,'#0d0908');line(c,o,1.9,i%2?'#84532b':'#be8547');
     line(c,new Path2D('M-4 -1.6L-1.7 -2.6'),1.12,'#ffdf8e');
     c.restore()
   }
   c.restore()
 }
 function gear(c,img,x,y,r,a){
   c.save();c.translate(x,y);c.rotate(a);
   c.drawImage(img,869,7,112,112,-r,-r,2*r,2*r);
   c.restore();
 }
 const links=[];
 function chains(i,g){
   if(links[i])return links[i];
   const cv=document.createElement('canvas');cv.width=340;cv.height=260;
   const c=cv.getContext('2d');c.scale(2,2);c.translate(-726,-178);
   const [x,y]=pins[i];
   link(c,x,y,811,218,i<2?29:11,.83);
   gear(c,g,x,y,10,1.2*i);links[i]=cv;return cv
 }
 const arch=new Path2D('M755 347L755 273Q755 221 811 182Q867 221 867 273V347Z');
 function gate(c,img,t,arms,f,signal){
   const shimmer=(sin(t*3)+sin(t*7.4)*.23)*.06;
   c.save();
   wash(c,811,349,145,13,'#060506f7');wash(c,811,353,198,41,'#09060363');
   c.drawImage(img,0,0,400,340,665,123.62,292,248.2);
   c.save();c.clip(arch);
   const veil=c.createLinearGradient(0,193,0,344);
   veil.addColorStop(0,'#2b0900dc');veil.addColorStop(.44,'#4f220998');veil.addColorStop(1,'#171409eb');
   c.globalAlpha*=1-.96*f;c.fillStyle=veil;c.fillRect(753,177,118,174);c.restore();
   c.save();c.clip(arch);
   // The resident cast belongs to the rear plane and never crosses the fighting lanes.
   const crowd=[[0,-17,337,90],[1,26,339,107],[3,-4,344,96],[2,-33,347,89]];
   for(let j=0;j<crowd.length;j++){
     const [id,x,y,h]=crowd[j],step=sat((f-.34-j*.065)*2.8);
     const k=(h*(1-.64*step)+1.4*sin(2.1*t+j*4))/140;
     c.save();c.translate(811+x*(1-step),y-step*34);
     c.globalAlpha*=(1-step)*(j<2?.89:1);
     c.drawImage(img,412+id*98.5,10+169*(floor(t*.75+.4*j)%2),92,140,-46*k,-140*k,92*k,140*k);c.restore()
   }
   // Chain drive turns the slats into two recessed pockets.
   for(let s of [-1,1]){
     c.save();c.translate(811+s*63*f,348);c.scale(s,1);
     c.fillStyle='#100b091a';c.fillRect(0,-170,60,171);
     for(let k=0;k<2;k++)c.drawImage(img,876,148,17,177,10+29*k,-171,6,173);
     for(let y of [-115,-20]){
       c.fillStyle='#100a08';c.fillRect(0,y,60,7);c.fillStyle='#754933';c.fillRect(0,y+1,60,3);c.fillStyle='#c38c51';c.fillRect(0,y+1,59,1);
     }
     c.restore();
   }
   c.restore();
   for(let i=0;i<4;i++){
     const [x,y]=pins[i],locked=i<arms&&f===0;
     if(locked)c.drawImage(chains(i,img),726,178,170,130);
     else gear(c,img,x,y,10,i*1.2+5.1*f);
     const tint=locked?'#fa681974':'#e2ca8540';
     wash(c,x,y,17,17,tint,.73+shimmer+signal*.16);
     c.fillStyle=locked?'#ffb03b':'#624e37';c.fillRect(x-2,y-2,4,4);
     if(locked){c.fillStyle='#ffecb4';c.fillRect(x-1,y-2,2,2)}
   }
   gear(c,img,811,172,24,5.93*f);
   if(arms>0&&f===0)gear(c,img,811,218,14,-.35*arms);
   wash(c,811,240,163,151,'#140e0993',.47-.42*f);
   if(f>0){
      wash(c,811,264,106,120,'#ffa72d70',f);
      wash(c,811,352,148,15,'#ffd570bc',f);
      wash(c,811,389,173,79,'#ffac3869',f);
   }
   c.restore();
 }
 function harbour(c,t,signal,still){
   const incoming=c.globalAlpha,glow=sin(3*t)*.06+sin(9*t)*.022;
   // Slag smoke coming off the ironworks. The lid is deliberately left shut.
   if(!still)for(const [x,y,k]of [[239,40,1.1],[285,51,1.6],[332,47,1.5],[519,52,1.1],[566,43,1.1]]){
     for(let j=0;j<4;j++){
       const u=(t*.22+j/4+x*.37)%1;
       wash(c,x+12*sin(4*u+t*.6)*u-22*u,y-50*u,6+24*u,7+18*u,'#b1936c63',sin(PI*u)*.56*k)
     }
   }
   for(let [x,y]of [[91,141],[906,89]]){
     wash(c,x,y,55,42,'#fca634a6',.6+glow);
     wash(c,x,y,20,14,'#ffd37090',.71+glow);
   }
   const wells=[[129,160],[154,149],[214,180],[586,160],[653,139],[737,138],[620,112],[489,242],[185,231]];
   for(let i=0;i<wells.length;i++){
      const [x,y]=wells[i], k=sat(.44+.4*sin(t*1.19+i*21.67)+.18*sin(t*7+i*89));
      wash(c,x,y,13,8,'#ffc14f6e',k);
      c.fillStyle='#fdd17f';c.globalAlpha=incoming*k*.85;c.fillRect(x,y,2,2);c.globalAlpha=incoming
   }
   wash(c,411,172,497,183,'#0d0e0cb3',.39);
   const mist=sin(t*.8);
   wash(c,408+47*mist,315,507,68,'#839a5b5c',.7+signal*.2);
   wash(c,243+12*cos(t*.7),338,173,64,'#9dcd697e',.71+signal*.35);
   // Broken rail at x=255. Spray moves through this gap and stops at the deck.
   for(let j=0;j<7;j++){
     let a=(j/7+t*.09)%1;
     wash(c,170+182*a+8*sin(j+t*.45),343-46*a,45+19*a,16+12*a,'#9cca7338',.6*sin(a*PI))
   }
 }
 function deck(c,t,energy,open){
   const alpha=c.globalAlpha,d=c.createLinearGradient(0,0,0,540);
   d.addColorStop(0,'#08050383');d.addColorStop(.23,'#1309010a');d.addColorStop(.55,'#10160e30');
   d.addColorStop(.72,'#16181002');d.addColorStop(.87,'#150f0712');d.addColorStop(1,'#07070594');
   c.fillStyle=d;c.fillRect(0,0,1000,540);
   wash(c,470,427,486,53,'#ac975133',.74);
   wash(c,809,380,71,38,'#db853150',.3+open*.6);
   // Sparse horizontal highlights at the foot of the lamps, broken at the steel seams.
   c.save();
   for(let i=0;i<51;i++){
      const u=(i*37%53)/53, q=sin(t*1.52+17*i), x=[86,439,814][i%3]+(8+u*68)*cos(i*72+u*.2);
      c.globalAlpha=alpha*(.09+.042*q)*(1-u*.63);
      c.fillStyle=i%3===1?'#dfed77':'#ffd474';
      c.fillRect(x+q*2,358+u*108,5+21*absSin(i),.5+.86*absSin(3*i));
   }
   for(let i=0;i<36;i++){
      const d=(i*61.15+t*(6+4*(i%4)))%352;
      const x=(i*473+14*cos(2*i+.41*t)+1025-d*.13)%989, y=392-d;
      c.globalAlpha=alpha*(.41+energy*.22)*(.64+.31*cos(i+3*t))*sin(PI*d/352);
      c.fillStyle=i%4?'#ffd579':'#d3ed8a';
      c.fillRect(x,y,1.35+i%2*.89,1.6+i%2*.91);
   }
   c.restore()
 }
 function absSin(t){return Math.abs(sin(t))}
 function draw(c,images,t=0,options={}){
   const {mxQuay:bg,mxFloodgate:g}=images;
   const {arms=4,open=0,energy=0,reduce=false,focus=0}=options;
   t=reduce?0:floor(24*max(0,t))/24;
   const f=sat(open), signal=sat(energy);
   c.save();c.imageSmoothingEnabled=true;c.drawImage(bg,0,0,1000,540);
   harbour(c,t,signal,reduce);
   gate(c,g,t,arms,f,signal);deck(c,t,signal,f);
   if(focus>0){
     c.fillStyle='#130f0b';c.globalAlpha*=.53*sat(focus);c.fillRect(0,0,1000,540)
   }
   c.restore()
 }
 window.MXStage=Object.freeze({files,draw});
})();
