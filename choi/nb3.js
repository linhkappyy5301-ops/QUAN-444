/* QUẬN 444 · pose math adapted for Canvas from
https://github.com/cayden970207/nb3-pixel-character-craft/blob/main/tools/build_mannequin_library.py
CC0-1.0 reference sheets, MIT motion implementation.
MIT License

Copyright (c) 2026 nb3-pixel-character-craft contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
// The camera always sees the same three-quarter profile. Solve a single
// periodic leg once per gait, then sample opposite halves of that curve.
// Neither geometry nor the pose clock depends on world heading or frame rate.
(()=>{
 const N=64,rad=Math.PI/180,tilt=.4472,up=.894433273349;
 const walkBob=[-.15,-1,.12,.95,-.15,-1,.12,.95];
 const step=[.96,.44,-.08,-.66,-.96,-.54,.08,.66];
 const lift=[0,0,0,.04,.14,.64,.88,.34],pitch=[12,0,0,-18,-26,-16,-6,6];
 const mix=(a,b,k)=>a+(b-a)*k;
 function solve(run,n){
  const f=n*8/N,i=f|0,a=f*Math.PI/4,s=Math.cos(a),recovery=Math.max(0,-Math.sin(a));
  const wave=arr=>mix(arr[i],arr[(i+1)%8],f-i);
  const bob=run?.35-1.05*Math.sin(2*a):wave(walkBob);
  const lean=rad*(run?13.5+2.5*Math.cos(2*a):3.2+Math.cos(2*a));
  const hip=4.05*Math.sin(.45*rad*s*(run?16:5.5));
  const forward=run?10*s:8.4*wave(step);
  const rise=run?5.4*(Math.max(recovery**.78,-.52*s)+.22*Math.max(0,-Math.sin(2*a))):3.8*wave(lift);
  const angle=rad*(run?-22*recovery+10*Math.max(0,s):wave(pitch));
  const swing=run?-36*s:-14.5*s*(s>0?.72:1);
  const curl=run?62+14*Math.max(0,-s):27-11*Math.cos(a-.45*Math.PI/4);
  const arm=swing*rad+.3*lean,level=20.8+bob;
  const down=level-3.1-rise,reach=forward-hip,len=Math.hypot(down,reach);
  const thigh=17.7*.535,shin=17.7*.495,span=Math.min(len,.996*(thigh+shin));
  const c=down/len,t=reach/len,along=(span*span+thigh*thigh-shin*shin)/(2*span);
  const bend=Math.sqrt(Math.max(0,thigh*thigh-along*along)),ankle=level-c*span;
  return {bob,hip,kx:hip+along*t+bend*c,ky:-(level-along*c+bend*t)*up,
   ax:hip+t*span,ay:-ankle*up,toe:Math.max(2.75,ankle-.35+3.1*Math.sin(angle)),
   upper:7.45*Math.sin(arm),lower:6.9*Math.sin(arm+curl*rad)};
 }
 const cache={};
 function sample(table,n,k,side){
  const a=table[n],b=table[(n+1)%N],lane=side*2.997*tilt;
  return {hip:[mix(a.hip,b.hip,k)],
   knee:[mix(a.kx,b.kx,k),mix(a.ky,b.ky,k)+side*3.52*tilt],
   ankle:[mix(a.ax,b.ax,k),mix(a.ay,b.ay,k)+lane],
   toe:[0,lane-up*mix(a.toe,b.toe,k)],
   upper:mix(a.upper,b.upper,k),lower:mix(a.lower,b.lower,k)};
 }
 globalThis.nb3Pose=function(kind,frame){
  const u=((frame%8+8)%8)*N/8,n=u|0,k=u-n;
  if(kind==='idle')return {bob:.525*(1-Math.cos(u*Math.PI*2/N))};
  const mode=kind==='run'?'run':'walk';
  const table=cache[mode]??=Array.from({length:N},(_,i)=>solve(mode==='run',i));
  return {bob:mix(table[n].bob,table[(n+1)%N].bob,k),
   r:sample(table,n,k,1),l:sample(table,(n+N/2)%N,k,-1)};
 };
})();
