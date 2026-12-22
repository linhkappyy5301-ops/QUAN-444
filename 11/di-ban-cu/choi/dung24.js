// Khứa Dũng · shoulder rig and viewfinder effects. Poses are visual only.
(()=>{
 'use strict';
 const legs=[-1,438,88,392,109,347,317,362,409,410,411,565,-1,565];
 const body=[-1,-1,400,-1,400,107,344,107,343,158,331,164,323,185,310,199,264,211,287,218,299,232,273,246,286,304,307,311,339,363,324,375,247,377,209,396,112,367,82,404,-1,395];
 const arm=[148,227,164,208,201,201,259,239,275,240,301,220,303,202,315,193,330,175,338,170,349,169,352,117,364,109,474,109,474,311,352,318,291,313,278,280,244,302,193,284];
 const boots=[98,947,247,845,428,845,462,931,486,905,521,843,722,826,839,1119,98,1119];
 const hunter=[-1,-1,1102,-1,1102,819,803,821,749,941,698,904,618,864,541,841,467,906,400,890,356,955,229,919,197,996,7,958];
 function piece(c,im,edge){
  c.save();c.beginPath();c.moveTo(edge[0],edge[1]);
  for(let i=2;i<edge.length;i+=2)c.lineTo(edge[i],edge[i+1]);
  c.closePath();c.clip();c.drawImage(im,0,0);c.restore();
 }
 function pivot(c,x,y,a){c.translate(x,y);c.rotate(a);c.translate(-x,-y)}
 function smooth(k){const t=Math.max(0,Math.min(1,k));return t*t*(3-2*t)}
 function peak(t,a,b,d){return smooth((t-a)/(b-a))*smooth((d-t)/(d-b))}
 function oval(c,x,y,w,h,fill){
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI);c.fill();
 }
 function optics(c,evo,t,light,scan,lift,kind){
  // A projecting lens hood, iris and monitor share the camera's transform.
  const x=evo?1021:445,y=evo?495:219,r=evo?62:23;
  c.save();c.translate(x,y);c.scale(r,r);
  c.save();c.translate(evo?-1.39:-1.85,evo?-3.35:-3.33);
  c.fillStyle=kind==='ult'?'#ffbd53':'#86fff3';
  c.globalAlpha*=scan;
  c.fillRect(evo?-.57:-.81,-.64+1.25*t,evo?1.14:1.62,.19);
  if(kind==='ult'){
   // Advance the negative from the viewfinder.
   c.translate(.08,-1.84*smooth((t-.14)/.61));c.rotate(.42*t-.22);
   c.fillStyle='#1c1519';c.fillRect(-.84,-1.04,1.68,2.08);
   c.fillStyle='#ffcf78';c.fillRect(-.65,-.83,1.3,1.67);
   c.fillStyle='#4a272c';c.fillRect(-.52,-.64,1.04,1.04);
  }
  c.restore();
  c.translate(.55*lift,0);
  oval(c,0,0,.57,1.26,'#18151d');
  oval(c,.04,0,.49,1.14,'#617483');
  oval(c,.06,0,.43,1.04,'#09252d');
  oval(c,.08,.11,.37,.85,'#117273');
  oval(c,.04,-.03,.37,.78,'#04222d');
  oval(c,.19,-.49,.13,.24,'#bdfdfa');
  if(kind==='skill'&&scan>.01){
   c.save();c.globalAlpha*=scan;c.translate(.32+1.9*t,0);c.scale(.51,1);
   c.rotate(t*2.4);c.strokeStyle='#77fff0';c.lineWidth=.18;c.beginPath();
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3,d=1.23+1.34*t;
    c.lineTo(Math.cos(a)*d,Math.sin(a)*d);
   }
   c.closePath();c.stroke();c.restore();
  }
  if(light>0){
   c.globalAlpha*=light;
   const hue=kind==='ult'?'#ffcd65':'#69ffe9';
   oval(c,0,0,.53,1.17,hue);oval(c,.06,0,.42,.82,'#fff');
   c.fillStyle=hue;c.beginPath();
   const size=kind==='support'?5.3:3.05;
   for(let i=0;i<8;i++){
    const a=i*Math.PI/4,d=i%2?.68:size;
    c.lineTo(Math.cos(a)*d,Math.sin(a)*d*.75);
   }
   c.closePath();c.fill();oval(c,.06,0,1,1,'#fff');
  }
  c.restore();
 }
 // One tiny companion per suit. Local coordinates are measured from the feet.
 const tints={'dung-may':'#73eeff','dung-hao':'#71ffc0','dung-long':'#ffb442'};
 globalThis.dungCharm24=function(c,skin,h,time){
  const still=globalThis.Q4J?.state?.reduce,t=still?0:Math.floor(time*24)/24;
  const a=t*3.15,glint=Math.sin(a),hue=tints[skin];
  c.save();c.scale(h/100,h/100);c.translate(-43+6*Math.cos(a),-77+8*glint);
  c.lineWidth=1.6;c.strokeStyle='#251a26';c.lineCap='round';
  if(skin==='dung-hao'){
   c.beginPath();c.moveTo(-8,2);c.quadraticCurveTo(-8,-2,-2,-5);
   c.lineTo(-3,-8);c.lineTo(0,-6);c.lineTo(3,-8);c.lineTo(2,-5);
   c.quadraticCurveTo(8,-2,8,2);c.bezierCurveTo(8,9,-8,9,-8,2);
   c.fillStyle='#fff0c8';c.fill();c.stroke();
   for(const x of [-3,3])oval(c,x,1,1,1.5,'#381a17');
   c.strokeStyle=hue;c.beginPath();
   for(const x of [-3,3]){
    c.moveTo(x,-10);c.bezierCurveTo(x+4*glint,-13,x-4*glint,-14,x,-17);
   }
   c.stroke();
  }else if(skin==='dung-may'){
   c.rotate(.4*glint);c.fillStyle='#252535';c.fillRect(-10,-3,20,6);
   c.fillStyle=hue;c.fillRect(-9,-1,18,2);
   oval(c,0,0,7,7,'#131929');oval(c,0,0,5,5,hue);oval(c,0,0,3.6,3.6,'#095883');
   oval(c,1,-1,1.4,1.4,'#fff');
  }else{
   c.rotate(.24*glint);c.strokeStyle='#ff693b';c.lineWidth=2.4;
   c.beginPath();c.moveTo(1,-1);c.quadraticCurveTo(-11,-5,-5,-14);
   c.quadraticCurveTo(-4,-9,2,-8);c.stroke();
   oval(c,0,0,7,7,'#7b2318');oval(c,0,0,5.6,5.6,hue);
   oval(c,1,-1,3,3,'#fff9c5');
  }
  c.restore();
 };
 function suit(c,{kind,progress:t,evo,height:h,face,alpha,time,skin}){
  const api=globalThis.Q444Skins;if(!api?.dungInk)return false;
  const change=kind==='ult',support=kind==='support',k=change?0:3;
  const ready=peak(t,0,.24,.40),kick=peak(t,.31,.44,.78),settle=peak(t,.52,.73,1);
  const blink=peak(t,.22,.35,support?.76:.54),hue=tints[skin];
  c.save();
  try{
   c.globalAlpha=alpha;c.scale(face,1);
   c.translate(h*(.012*ready-.028*kick),h*(.012*settle-.07*change*Math.sin(Math.PI*t)));
   c.rotate(.034*ready-.086*kick+.021*settle);
   if(!api.dungInk(c,skin,evo,k,0,0,h,1,alpha,Infinity,time))return false;
   const cell=globalThis.Q444_DUNG_SKIN_DATA[skin][evo?'elf':'human'][k];
   const lensY=skin==='dung-may'?.64:skin==='dung-hao'?(evo?.58:.61):(evo?.58:.60);
   c.translate((change?.41:.51)*h*cell[2]/cell[3],-lensY*h);
   c.scale(h/100,h/100);
   if(kind!=='attack'){
    c.save();c.globalAlpha*=Math.sin(Math.PI*t)*.88;c.rotate(2*t);
    c.strokeStyle=hue;c.lineWidth=1.5;c.beginPath();
    for(let j=0;j<6;j++){
     const a=j*Math.PI/3,d=7+19*t;c.lineTo(Math.cos(a)*d,Math.sin(a)*d);
    }
    c.closePath();c.stroke();c.restore();
   }
   if(blink>0){
    c.globalAlpha*=blink;c.fillStyle=hue;c.beginPath();
    for(let j=0;j<8;j++){
     const a=j*Math.PI/4,d=j%2?4:(support?25:17)*(.6+.4*blink);
     c.lineTo(d*Math.cos(a),d*Math.sin(a)*.78);
    }
    c.closePath();c.fill();oval(c,0,0,4,4,'#fffef5');
   }
   return true;
  }finally{c.restore()}
 }
 globalThis.dungCast24=function(c,{kind,progress,evo,height,face=1,alpha=1,time=0,skin='original'}){
  if(tints[skin])return suit(c,{kind,progress,evo,height,face,alpha,time,skin});
  if(typeof assets==='undefined'||!['skill','ult','support'].includes(kind))return false;
  const im=assets[evo?'dung-evo':'dung-new'],H=evo?1118:564;
  if(!im||!im.complete||im.naturalHeight!==H||im.naturalWidth!==(evo?1101:473))return false;
  const t=progress,swap=kind==='ult',flash=kind==='support';
  const rise=peak(t,0,.27,1),ready=peak(t,0,.27,.47),recoil=peak(t,.30,.48,.80);
  const wind=peak(t,0,.12,.26),settle=peak(t,.51,.74,1);
  const light=swap?peak(t,.33,.5,.66):peak(t,.19,.34,flash ? .76 : .57);
  const tilt=swap ? .13*rise-.1*settle:.045*wind-.045*ready-(flash ? .11:.085)*recoil+.037*settle;
  c.save();c.globalAlpha=alpha;c.scale(face*height/H,height/H);c.translate(evo?-530:-232,-H);
  piece(c,im,evo?boots:legs);
  c.translate(H*(.017*ready-.037*recoil),H*(.015*wind-.012*ready+.017*settle));
  pivot(c,evo?505:209,evo?830:371,tilt);
  if(evo){
   // The upgraded camera is mechanically linked to the goggles.
   piece(c,im,hunter);
  }else{
   piece(c,im,body);
   pivot(c,189,237,swap?.18*rise-.06*settle:.123*wind-.16*ready-.09*recoil+.067*settle);
   piece(c,im,arm);
  }
  optics(c,evo,t,light,rise,swap?settle:ready,kind);
  c.restore();return true;
 };
})();
