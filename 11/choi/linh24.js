// Linh · register all approved bow cels to an ankle-relative 230-unit rig.
// Landmarks for each form: nock, shaft height, grip, tip, upper/lower string eyes.
(()=>{
 'use strict';
 const rigs={
  original:[[111,139,194,231,153,68,157,218],[135,138,226,272,176,77,184,203]],
 };
 const colour=['#c5f6ff','#d28bff','#44daff'],edge=['#2394ce','#7527c2','#1761c7'];
 // Fire, thunder, gold and moon outfits tint their own arrowheads and orbiting gems.
 let dress=null;
 const s=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)};
 function mask(c,source,points){
  c.save();c.beginPath();c.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.closePath();c.clip();source();c.restore();
 }
 function line(c,x,y,a,b,t,w){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=t;c.lineWidth=w;c.stroke();
 }
 function jewel(c,x,y,r,idx,angle){
  const own=dress;
  c.save();c.translate(x,y);c.rotate(angle);
  c.beginPath();c.moveTo(-r,0);c.lineTo(0,-r*1.65);c.lineTo(r,0);c.lineTo(0,r*1.65);c.closePath();
  c.fillStyle=own?own[1]:edge[idx];c.fill();c.lineWidth=1.6;c.strokeStyle=own?own[0]:colour[idx];c.stroke();
  c.beginPath();c.moveTo(-r*.9,0);c.lineTo(0,-r*1.61);c.lineTo(.42*r,0);c.lineTo(0,.68*r);c.closePath();
  c.fillStyle=own?own[2]:'#f5ffff';c.fill();c.restore();
 }
 function pivot(c,x,y,a){c.translate(x,y);c.rotate(a);c.translate(-x,-y)}
 function release(c,k,rig,src,id){
  const [n,y,b,tip,xt,yt,xb,yb]=rig,elbow=n+.46*(b-n);
  const draw=s(k/.31),snap=s((k-.31)/.12),ease=s((k-.44)/.56);
  const pull=draw-snap,rise=s((k-.28)/.34)-ease,rest=1-draw+ease;
  const waist=y+53;
  // Boots stay planted. Rotate torso at belt, fingers at elbow and bow around grip.
  mask(c,src,[-40,waist-8,b-40,waist-8,xb-12,yb+23,xb+17,yb+28,300,yb+28,300,290,-40,290]);
  pivot(c,130,waist,-.067*pull+.073*rise);
  mask(c,src,[-40,0,xt-19,0,xt-15,yt+10,elbow,y-3,elbow,y+24,b-44,waist+2,-40,waist+2]);
  const pitch=.22*rest-.083*pull-.18*rise;
  c.save();pivot(c,elbow,y+11,pitch);
  mask(c,src,[xt-18,0,300,0,300,y-21,b+10,y-13,b+10,y+6,300,y+18,300,yb+20,xb-9,yb+20,xb-5,y+28,elbow-6,y+24,elbow-6,y-5,xt-9,yt+6]);
  // The string springs back to the centre of the bow in two frames.
  const stringX=n+9*rest-9*pull+((xt+xb)*.5-n)*(snap-ease);
  const tension=1-ease;
  c.save();c.globalAlpha*=.25+.42*tension;
  line(c,xt,yt,stringX+(xt-stringX)*.27,y+(yt-y)*.27,colour[id],1.6);
  line(c,xb,yb,stringX,y,colour[id],1.9);
  c.restore();
  c.save();c.globalAlpha*=1-s((k-.5)/.35);
  const out=tip+(k>.33?Math.min(130,(k-.33)*430):0);
  line(c,stringX+Math.max(0,k-.48)*310,y,out-5,y-4,edge[id],5+2*pull);
  line(c,stringX+Math.max(0,k-.48)*310,y,out-5,y-4,'#f5ffff',2+pull);
  jewel(c,out-7,y-4,5+4*pull,id,Math.PI/2);
  if(k>.32&&k<.65)for(let j=0;j<3;j++){
   const h=(k-.32)*130,a=j*2.094+.2;
   jewel(c,b+13+h*Math.cos(a),y+h*Math.sin(a),5*(1-s((k-.32)/.33)),id,a);
  }
  c.restore();c.restore();
  // Back hand draws to the cheek and slips clear of the released string.
  c.save();c.translate(-8*pull-10*rise,-3*pull+3*rise);
  pivot(c,n-36,y+8,-.13*pull+.18*rise);
  mask(c,src,[n-47,y-7,n-11,y-7,n+1,y-4,n+1,y+10,n-8,y+16,n-48,y+16]);
  c.restore();
 }
 globalThis.linhCast24=function(c,{kind,progress,evo=false,height=72,face=1,alpha=1,time=0,crystal=0,skin='original'}){
  const G=globalThis,api=G.Q444Skins,form=+!!evo;
  const id=kind==='support'?0:[0,1,2].includes(crystal)?crystal:0;
  const change=kind==='ult',k=Math.max(0,Math.min(1,progress)),h=height/230;
  // New hairstyles, bows and wing silhouettes cross the original mask seams.
  // Preserve each silhouette and let its own arrowhead drive the release trail.
  if(skin!=='original'){
   const cell=G.Q444_LINH_SKIN_DATA?.[skin]?.[evo?'elf':'human']?.[change?0:3];
   if(!cell||!api?.linInk)return false;
   const draw=s(k/.30)-s((k-.31)/.14),snap=s((k-.32)/.10)-s((k-.44)/.47);
   const rise=Math.sin(k*Math.PI);
   c.save();dress=G.Q30He?.palette(skin)||null;
   try{
    c.globalAlpha=alpha;c.scale(face*h,h);
    c.translate(-5*draw-8*snap,-(evo?11+8*rise:0));
    c.rotate(change?-.06*rise:-.058*draw+.073*snap);
    if(!api.linInk(c,skin,evo,change?0:3,0,0,230,1,alpha))return false;
    if(change){
     c.globalAlpha*=rise;
     for(let j=0;j<3;j++){
      const a=(j-id)*Math.PI*2/3+k*4.2-2.1;
      jewel(c,Math.cos(a)*99,-138+Math.sin(a)*58-15*rise,j===id?14:7,j,a*.32+time*.09);
     }
    }else if(k<.68){
     const travel=s((k-.31)/.37),tip=.53*230*cell[2]/cell[3]+72*travel;
     c.globalAlpha*=1-travel;
     line(c,tip-13-65*travel,-122,tip,-122,api.linNames[skin][2],4);
     jewel(c,tip,-122,5+4*draw,id,Math.PI/2);
    }
    return true;
   }finally{dress=null;c.restore()}
  }
  const rig=rigs[skin]?.[form];
  if(!rig)return false;
  const im=change&&!evo&&typeof atlases57!=='undefined'&&atlases57[2]?.rest?.naturalWidth?atlases57[2].rest:typeof assets!=='undefined'&&assets[evo?'linh-evo':'linh-new'];
  if(!im?.naturalWidth||im.complete===false)return false;
  const src=()=>{
   const w=230*im.naturalWidth/im.naturalHeight;
   c.drawImage(im,132-w/2,50,w,230);
  };
  c.save();
  try{
   const pulse=Math.sin(Math.PI*k);
   c.globalAlpha=alpha;c.scale(face*h,h);c.translate(-132,-280-(evo?11+11*pulse:0));
   if(change){
    pivot(c,132,280,-.044*pulse);
    src();
    c.globalAlpha=alpha*pulse;
    for(let j=0;j<3;j++){
     const a=(j-id)*Math.PI*2/3+k*4.2-2.1;
     jewel(c,139+Math.cos(a)*99,142+Math.sin(a)*58-15*pulse,j===id?14:7,j,a*.32+time*.09);
    }
   }else release(c,k,rig,src,id);
   return true;
  }finally{c.restore()}
 };
})();
