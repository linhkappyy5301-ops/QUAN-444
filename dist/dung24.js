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
 globalThis.dungCast24=function(c,{kind,progress,evo,height,face=1,alpha=1}){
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
