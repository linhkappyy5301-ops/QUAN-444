// Original human Duy. Art coordinates use the 383 × 482 human-run canvas.
(()=>{
 'use strict';
 // Every hinge overlaps its neighbour inside the coat or trousers.
 const coat=[154,136,155,95,176,0,383,0,383,164,316,181,304,183,303,204,289,215,282,241,258,264,253,279,216,283,194,296,176,283,110,279,108,220,149,210,157,184];
 const sleeve=[54,183,98,131,150,138,198,146,215,164,210,195,190,206,158,204,131,199,112,214,84,202];
 const cuff=[38,235,86,162,116,171,128,195,109,220,109,264,54,264];
 const fist=[292,228,318,213,330,178,383,178,383,253,331,278,303,269];
 const hips=[141,294,167,249,213,252,252,263,237,281,227,305,209,324,184,333,144,313];
 const thigh=[142,302,171,282,193,298,218,278,251,283,264,279,304,317,281,353,249,361,222,355,180,339,155,329];
 const shin=[217,332,254,307,290,324,309,383,295,398,253,425,222,412,227,390,209,367];
 const shoe=[250,414,262,391,293,381,311,403,364,401,368,458,255,490,244,446];
 const clip=(c,im,path,x,y,a,u,v)=>{
  c.save();c.translate(x,y);c.rotate(a);c.translate(-u,-v);c.beginPath();c.moveTo(path[0],path[1]);
  for(let j=2;j<path.length;j+=2)c.lineTo(path[j],path[j+1]);
  c.closePath();c.clip();c.drawImage(im,0,0);c.restore();
 };
 // The ankle sweeps back at contact, lifts behind the hip, then drives forward.
 // Separate boot pitch rolls from heel to toe before releasing the ground.
 const path=[
  [81,112,.21], [48,118,.37], [13,118,.38], [-21,118,.39],
  [-54,110,.50], [-85,98,.75], [-114,79,1.04], [-132,56,1.32],
  [-143,34,1.62], [-112,17,1.75], [-79,18,1.64], [-34,30,1.38],
  [15,45,1.04], [60,62,.63], [91,82,.26], [99,97,.10]
 ];
 function leg(c,im,p,sprint,far){
  const f=p*path.length,i=Math.floor(f),t=f-i,m=path[i%16],n=path[(i+1)%16];
  const ax=(m[0]+(n[0]-m[0])*t)*(.53+.49*sprint),ay=118+((m[1]+(n[1]-m[1])*t)-118)*(.46+.54*sprint);
  const foot=m[2]+(n[2]-m[2])*t;
  const x=far?199:177,y=301,a=85,b=74,d=Math.min(a+b,Math.hypot(ax,ay));
  const upper=Math.atan2(ay,ax)-Math.acos((a*a+d*d-b*b)/(2*a*d));
  const kx=a*Math.cos(upper),ky=a*Math.sin(upper);
  const lower=Math.atan2(ay-ky,ax-kx);
  clip(c,im,shoe,x+ax,y+ay,foot,276,410);
  clip(c,im,shin,x+kx,y+ky,lower-1.268,254,339);
  clip(c,im,thigh,x,y,upper-.49,179,299);
 }
 function arm(c,im,p,far,sprint){
  const x=far?263:176,y=far?194:171;
  const swing=Math.cos(2*Math.PI*(p+.023)),a=1.86+(.43+.58*sprint)*swing;
  const wrist=.58+(.65+.78*sprint)*Math.cos(2*Math.PI*(p-.032));
  clip(c,im,sleeve,x,y,a-2.93,176,171);
  const ex=x+69*Math.cos(a),ey=y+69*Math.sin(a);
  if(far)clip(c,im,fist,ex,ey,wrist+.77,311,245);
  else clip(c,im,cuff,ex,ey,wrist-2.10,106,185);
 }
 globalThis.duyHumanRun24=function(c,im,phase,sprint=0,dash=false){
  const p=dash ? .96 : (phase%1+1)%1,other=(p+.5)%1;
  c.save();c.fillStyle='#32231e';c.strokeStyle='#170f0e';c.lineWidth=6;
  arm(c,im,other,true,sprint);
  leg(c,im,other,sprint,true);
  c.beginPath();c.ellipse(183,296,47,33,-.15,0,Math.PI*2);c.fill();c.stroke();
  clip(c,im,hips,188,297,0,188,297);
  leg(c,im,p,sprint,false);
  clip(c,im,coat,185,289,0,185,289);
  arm(c,im,p,false,sprint);
  c.restore();
 };
})();
