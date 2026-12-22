// Trăng Non • a moon maiden in three-quarter profile.
// The face, sleeves, hair, hands, silk and two pairs of wings have separate arcs.
// Only the local cel is cached. Facing and position always follow the archer.
(()=>{
 'use strict';
 const G=globalThis,TAU=Math.PI*2,{sin,cos,PI}=Math;
 const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
 const ink='#241d5e',shade='#45438e',plum='#684cad',lav='#a090ed',sky='#afeefc',pearl='#fffcec',gold='#ffdc8d',ice='#f3faff',coral='#f7add5';
 const paths=new Map(),cache=new Map();
 function path(c,d,fill,edge,w=1){
  let p=paths.get(d);
  if(!p){p=new Path2D(d);paths.set(d,p)}
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}
 }
 function spot(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
 }
 function glow(c,x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
 }
 function star(c,x,y,r,color=pearl){
  c.save();c.translate(x,y);c.scale(r,r);
  path(c,'M0 -1 L.19 -.2 .74 0 .17 .15 0 1 -.15 .19 -.77 0 -.16 -.16Z',color);
  c.restore();
 }
 function crescent(c,x,y,r,a,bright=false){
  c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);
  path(c,'M.53 -.84 C-.38 -1.41 -1.34 -.32 -.87 .5 Q-.47 1.31 .55 .84 C-.56 .95 -.74 -.74 .53 -.84Z',bright?gold:'#8c8bffc9',bright?pearl:sky,.033);
  path(c,'M-.9 .23 Q-.73 .84 .14 .91 Q-.58 .68 -.66 .16Z',bright?pearl:'#e6eaffbd');c.restore();
 }
 function wings(c,p,far){
  const sweep=sin((p-.14)*TAU),breathe=cos(p*PI*3);
  c.save();c.translate(far?0:-6,22);
  c.scale((far?-1:1)*(.76+.22*sin(PI*p)+.05*breathe),1);
  c.rotate(.11*sweep+.26*clamp(1-p*5));
  c.globalAlpha*=far?.68:.95;
  const grad=c.createLinearGradient(-56,-39,1,18);
  grad.addColorStop(0,'#f5fffb');grad.addColorStop(.23,'#67dcff');grad.addColorStop(.55,'#858cffb0');grad.addColorStop(1,'#8034c136');
  path(c,'M0 1 Q-6 -25 -26 -34 Q-46 -43 -54 -55 Q-57 -35 -43 -22 L-49 -24 Q-49 -15 -37 -9 L-41 -8 Q-34 5 -18 2 L-19 6 Q-11 9 0 1Z',grad,'#baf9ff',1.4);
  path(c,'M-54 -54 Q-52 -26 -26 -16 L-37 -17 Q-32 -8 -19 -6 L-25 -5 -12 0 -31 -3 -39 -9 -33 -9 Q-43 -14 -47 -22 L-40 -20 Q-55 -34 -54 -54Z','#f1faffbb');
  path(c,'M-50 -46 Q-42 -31 -22 -23 L-15 -13 -36 -29Z M-43 -32 L-33 -27 -34 -24Z M-24 -31 L-14 -22 -20 -25Z M-4 0 Q-24 -10 -46 -36 Q-19 -11 -4 -3Z',pearl);
  path(c,'M-4 4 Q-33 -7 -54 7 Q-48 17 -38 16 L-41 20 Q-31 24 -28 21 Q-32 34 -42 43 Q-13 37 -4 4Z',grad,sky,1.4);
  path(c,'M-50 7 L-32 4 -13 7 -36 7 -41 10Z M-44 14 Q-31 16 -16 10 L-28 15 -23 17Z M-37 38 L-25 25 -27 30Z',sky);
  path(c,'M-9 7 Q-29 11 -30 26 M-5 7 Q-24 21 -21 32',null,pearl,.91);
  star(c,-28,-19,3.3,pearl);star(c,-44,9,2.7,gold);star(c,-21,24,2.3,sky);
  c.restore();
 }
 function veil(c,p){
  c.save();c.translate(-5,-2);c.rotate(.1*sin(7*p)+.19*smooth((p-.13)/.55));
  path(c,'M1 -12 Q-22 -12 -21 3 Q-26 22 -47 13 Q-43 23 -31 24 Q-44 24 -45 36 Q-40 29 -34 31 Q-41 39 -51 37 Q-44 48 -29 42 L-34 47 Q-14 45 0 28 L6 5Z',lav,ink,1.55);
  path(c,'M-9 -4 C-28 2 -15 29 -43 18 Q-28 29 -21 19 Q-23 27 -33 28 Q-10 27 -9 -4Z M-14 21 Q-23 42 -46 39 Q-30 46 -18 34Z',sky);
  path(c,'M-10 -8 Q-18 -2 -18 10 Q-16 -1 -7 -3Z M-19 7 Q-20 25 -41 21 Q-19 31 -19 7Z',ice);
  path(c,'M-27 38 Q-11 32 -14 1 Q-2 5 -6 21 Q-9 39 -27 38Z',shade);
  c.restore();
 }
 function skirt(c,p){
  c.save();c.translate(-2,37);c.rotate(.19+.2*sin(PI*(p-.1)));
  // Back panels trail the rotation of the hips.
  path(c,'M-7 -5 C-28 20 -6 35 -41 58 Q-29 56 -16 48 L-22 56 Q0 41 5 6 L0 -6Z',plum,ink,1.45);
  path(c,'M-5 -3 Q-15 12 -16 28 Q-14 43 -35 55 Q-15 50 -13 29 L-3 7Z',coral);
  path(c,'M-6 -4 Q11 -6 14 22 Q18 37 40 42 Q20 46 9 35 L18 51 Q9 45 4 39 Q10 52 1 64 Q-1 48 -12 36 L-15 42 Q-16 24 -6 -4Z',lav,sky,1.5);
  path(c,'M0 -2 Q12 4 13 24 Q18 37 30 39 Q9 36 6 19 L7 34 Q3 21 0 21Z',ice);
  path(c,'M-3 1 Q-14 21 -9 31 Q-7 42 0 47 L1 56 Q7 47 -2 29 L1 34Z',sky);
  path(c,'M-6 -3 Q-10 17 -6 37 L-2 33 3 46 Q-2 24 3 7 L3 -3Z',shade,gold,1);
  star(c,-3,20,5);star(c,12,30,3);c.restore();
 }
 function head(c,p){
  c.save();c.translate(1,-1);c.rotate(.07+.15*cos(p*PI)+.04*sin(p*7));
  // Silver knot, diadem and large amber pin.
  path(c,'M-10 -10 C-22 -9 -24 -23 -15 -25 C-9 -29 -1 -22 -4 -13Z',lav,ink,1.5);
  path(c,'M-18 -16 Q-21 -24 -12 -24 Q-17 -22 -18 -16Z M-13 -18 L-12 -23 -8 -20Z',pearl);
  path(c,'M-14 -9 Q-5 -22 9 -14 Q18 -9 16 1 L11 9 -10 13 Q-18 4 -14 -9Z',sky,ink,1.7);
  path(c,'M-11 1 L-7 1 -7 -7 9 -9 Q15 -6 14 1 L16 4 13 5 Q13 11 7 12 L-1 12 -4 6 -8 8 -16 0Z','#ffead9',ink,1.3);
  path(c,'M-7 1 L-4 -9 9 -8 12 -3 9 -5 8 -1 5 -4 1 0 -2 -1 -4 8 -6 8Z M-3 7 L3 10 9 11 2 14 -3 12Z M-13 2 L-6 4 -7 6Z','#e7a0c2');
  const gaze=smooth((p-.13)/.19)*(1-smooth((p-.66)/.24));
  if(gaze>.42){
   path(c,'M2 1 Q7 0 9 1 L8 5 Q3 6 2 1Z M12 1 L14 1 13 4 12 4Z',ink);
   spot(c,6.5,3,1.1,sky);spot(c,6,1.8,.63,pearl);
  }
  path(c,'M0 0 Q3 2 9 1 Q6 5 2 3 L-1 0Z M12 1 L15 0 13 3Z M4 -1 L8 -2 9 -1Z',ink);
  path(c,'M7 7 L11 7 9 8Z','#a45789');path(c,'M0 5 L3 6 1 7Z M11 4 L13 4 12 5Z',coral);
  path(c,'M-12 3 Q-20 -14 -4 -17 Q12 -20 17 -6 L14 -7 17 -1 Q11 -3 8 -9 Q7 -2 2 0 L4 -5 Q-1 1 -7 1 Q-2 8 -4 16 L-9 12 -8 20 Q-16 13 -12 3Z',ice,ink,1.25);
  path(c,'M-11 0 Q-15 -8 -5 -13 Q-7 -9 -1 -12 Q-2 -6 -8 -1 L2 -6 Q-2 1 -8 0 Q-4 7 -6 11 L-10 6 -10 15 Q-13 11 -11 0Z M10 -12 L14 -6 11 -8Z','#a5baff');
  path(c,'M-7 -7 Q-4 -13 6 -14 L2 -11 9 -11 Q0 -9 -7 -7Z',pearl);
  path(c,'M-17 -7 L-24 -21 -12 -15 -13 -21 -4 -13 -7 -9Z',gold,ink,1);
  path(c,'M-9 -10 L-2 -24 2 -14 10 -21 9 -11 14 -14 10 -9 6 -13 2 -10 -2 -13Z',gold,ink,1);
  path(c,'M2 -12 L6 -18 7 -13 5 -9Z M-17 -14 L-20 -18 -14 -15Z',sky);
  crescent(c,-13,-5,7,-.6,true);star(c,-11,-5,4,ice);
  path(c,'M-14 1 L-14 10 -12 13 M-11 0 L-10 6',null,gold,1.3);
  star(c,-12,13,3.6,pearl);spot(c,-10,6,1.5,gold);
  c.restore();
 }
 function sleeve(c,p,near){
  c.save();c.translate(near?-7:6,18);
  if(near){c.scale(-1,1);c.rotate(.63-.56*sin(PI*p))}
  else c.rotate(.35-.79*smooth((p-.04)/.27)+.29*smooth((p-.57)/.38));
  path(c,'M3 -4 L18 0 29 -4 34 -2 26 7 13 10 1 6Z',pearl,ink,1.65);
  path(c,'M3 1 L21 6 28 1 24 8 13 9Z',coral);
  path(c,'M22 -3 L31 -5 30 -12 35 -8 42 -14 45 -14 41 -9 48 -11 44 -6 38 -2 30 -1 26 1Z','#fff5e6',ink,1.1);
  path(c,'M0 -4 L12 1 26 -6 Q24 17 41 29 L28 27 35 35 Q11 30 10 18 L0 5Z',lav,ink,1.45);
  path(c,'M1 -4 L12 1 25 -6 Q23 11 34 24 Q21 21 19 10 L22 19 Q12 16 10 7Z',ice);
  path(c,'M6 7 Q23 22 29 31 Q13 26 10 16Z',shade);
  path(c,'M23 -4 Q23 17 39 28 L30 26 M27 -6 L28 1 M9 3 L12 5 20 1',null,gold,1.75);
  star(c,18,13,3.6);if(!near)star(c,42,-17,4+sin(p*11)*1.5,gold);
  c.restore();
 }
 function lady(c,p){
  c.lineJoin='round';c.lineCap='round';
  wings(c,p,true);wings(c,p,false);
  veil(c,p);skirt(c,p);sleeve(c,p,false);
  path(c,'M-4 7 L4 8 4 13 Q17 16 10 27 L6 32 6 40 -10 37 -8 29 Q-20 16 -5 14Z',ice,ink,1.65);
  path(c,'M-4 9 L3 11 4 13 8 15 3 20 -5 14Z','#efb5c7');
  path(c,'M-11 15 L3 23 11 18 10 25 5 34 -8 33 -10 25Z',shade);
  path(c,'M-8 22 L1 27 8 24 2 34 -4 32Z',plum);
  path(c,'M-8 17 L3 24 10 19 M-10 32 L6 34 M-10 35 L7 37',null,gold,2);
  star(c,2,25,4.3);sleeve(c,p,true);
  path(c,'M-6 33 L-13 38 -24 54 -21 46 -27 48 -14 34 -28 32Z',coral,gold,1);
  star(c,-6,35,4.5);head(c,p);
 }
 function cel(p){
  const frame=Math.round(p*29);
  if(cache.has(frame))return cache.get(frame);
  const a=document.createElement('canvas');a.width=264;a.height=290;
  const c=a.getContext('2d');c.translate(132,80);c.scale(2,2);
  lady(c,frame/29);cache.set(frame,a);return a;
 }
 function sparkles(c,t,side,low){
  for(let i=0;i<(low?5:11);i++){
   const k=(i*.618+t*.37)%1,x=((i*37)%81)-41,y=-6-85*k;
   if((x>0)!==side)continue;
   const r=sin(PI*k)*(i%3===0?3:1.65);
   star(c,x+3*sin(k*9+i),y,r,i%2?gold:sky);
  }
 }
 function draw(c,part,o){
  const {still,action,evo,preview,compact,move}=o,t=still?.36:o.time,p=clamp(o.p);
  const front=part==='front',hit=action==='hit';
  const spell=action==='evolve'||action==='crystal'||action==='sample';
  if(!front&&move!=='jump'){
   glow(c,0,-6,40,'#8076fd42');
   c.save();c.scale(1,.18);c.lineWidth=1.5;c.strokeStyle='#9ce6ff8c';c.beginPath();c.ellipse(0,-6,31,31,0,.13,3.07);c.stroke();
   c.restore();
  }
  sparkles(c,t,front,compact||still);
  if(!spell&&!hit){
   if(!front){
    const f=.5*sin(t*2.7);
    crescent(c,-31+f*3,-83+f*6,8,-.55,true);star(c,-26,-89+f*3,2.7,ice);
   }
   return;
  }
  if(hit||front){
   if(!front||(!hit&&action!=='crystal'))return;
   const v=clamp((p-.2)/.49),a=sin(v*PI);if(a<.05)return;
   c.save();c.globalAlpha*=a*(hit?.73:.95);c.translate(46+v*(preview?13:48),-52-4*v);
   glow(c,0,0,12,'#aab5fff0');
   path(c,'M-27 -1 L-6 -2 -8 -5 7 0 -9 5 -6 2Z',ice,sky,1);
   star(c,1,0,6,gold);c.restore();return;
  }
  const rise=smooth(p/.24),fade=1-smooth((p-.63)/.37),a=rise*fade;
  if(!a)return;
  const z=preview?.76:o.reel?(evo?1:.96):action==='evolve'?1.12:evo?1.02:.95;
  const x=preview?-25:-37,y=(preview?-114:o.reel?-123:-129)+24*(1-rise)-(o.reel?5:14)*(1-fade)+2*sin(TAU*p);
  c.save();c.translate(x,y);c.scale(z,z);
  c.globalAlpha*=a;
  glow(c,0,7,55,'#8b68f7a8');
  // Three shooting stars trace the opening of the veil.
  if(!still){
   c.save();
   c.globalAlpha*=.74;
   for(let j=0;j<3;j++){
    const u=clamp((p-.04*j)/.57),v=sin(PI*u);
    const dx=(j===0?-48:j===1?38:-27),dy=(1-u)*(j===2?62:88)-26;
    c.fillStyle=j===1?gold:sky;c.fillRect(dx-.41,dy,.82,18*v);
    star(c,dx,dy,4*v,j===1?gold:pearl);
   }
   c.restore();
  }
  crescent(c,0,1,32,-.52+(.46-p)*.53,true);
  star(c,10,-29,4,ice);star(c,-31,8,4.5,gold);
  const im=cel(p);
  c.imageSmoothingEnabled=true;
  c.drawImage(im,-66,-40,132,145);
  for(let i=0;i<(compact?8:19);i++){
   const u=(p*1.22+i*.317)%1,b=i*2.4+p*2.5;
   star(c,cos(b)*(39+u*15),34-u*68+sin(b)*11,sin(PI*u)*(i%4===1?4:2.2),i%3===0?gold:ice);
  }
  if(!still&&p>.61){
   c.globalAlpha=fade;
   for(let i=0;i<28;i++){
    const u=(1-fade)*((i%7)+2)*7;
    c.fillStyle=i%3?sky:gold;c.fillRect(((i*23)%60)-32-u*.29,(i*31)%98-u-10,1.8,i%3+1);
   }
  }
  c.restore();
 }
 G.Q83Maiden=Object.freeze({draw});
})();
