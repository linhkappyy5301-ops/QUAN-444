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
function nb3Pose(kind,frame,dx,dy){
  const len=Math.hypot(dx,dy);
  if(len>1e-7){dx/=len;dy/=len}else{dx=0;dy=1}
  const f=((frame%8)+8)%8, a=f*Math.PI/4, rad=Math.PI/180;
  const {sin,cos,max,min,hypot}=Math, s=cos(a), b=(1-s)/2;
  const walk=kind==='walk', run=kind==='run', front=Math.abs(dx)<1e-6;
  const wave=(arr,phase=0)=>{let i=(Math.floor(f)+phase)%8;return arr[i]+(arr[(i+1)%8]-arr[i])*(f-Math.floor(f))};
  const bob=run?.35-1.05*sin(2*a):walk?wave([-.15,-1,.12,.95,-.15,-1,.12,.95]):1.05*b;
  const lean=rad*(run?13.5+2.5*cos(2*a):walk?3.2+cos(2*a):0);
  const turn=rad*s*(run?16:walk?5.5:0), level=20.8+bob;
  const project=(x,h,z)=>{
    const d=z*dy-x*dx, tilt=.4472, up=.894433273349;
    return [x*dy+z*dx,d*tilt-h*up,d*up+h*tilt];
  };
  const center=(height,rot=lean)=>project(0,level+(height-20.8)*cos(rot),(height-20.8)*sin(rot));
  function side(k){
    const q=k<0?0:4, cycle=a+q*Math.PI/4, stride=cos(cycle);
    let forward=2.1*k, lift=0,pitch=0,swing=-k*(5-3*b),curl=16+4*b;
    if(walk){
      forward=8.4*(front?.62:1)*wave([.96,.44,-.08,-.66,-.96,-.54,.08,.66],q);
      lift=3.8*(front?.66:1)*wave([0,0,0,.04,.14,.64,.88,.34],q);
      pitch=rad*wave([12,0,0,-18,-26,-16,-6,6],q);
      swing=-14.5*stride*(stride>0?.72:1);
      curl=27-11*cos(cycle-.45*Math.PI/4);
    }else if(run){
      const recovery=max(0,-sin(cycle));
      forward=(front?7:10)*stride;
      lift=5.4*(front?.74:1)*(max(recovery**.78,-.52*stride)+.22*max(0,-sin(2*a)));
      pitch=rad*(-22*recovery+10*max(0,stride));
      swing=-36*stride;curl=62+14*max(0,-stride);
    }
    const hx=k*4.05*cos(-.45*turn), hz=k*4.05*sin(-.45*turn), fx=k*(walk||run?2.997:4.35);
    const down=level-3.1-lift, reach=forward-hz, distance=hypot(down,reach);
    const thigh=17.7*.535, shin=17.7*.495, span=min(distance,.996*(thigh+shin));
    const c=down/distance,t=reach/distance,along=(span*span+thigh*thigh-shin*shin)/(2*span);
    const bend=Math.sqrt(max(0,thigh*thigh-along*along));
    const ah=level-c*span, az=hz+t*span;
    const sx=k*7.7*cos(turn), rotZ=k*7.7*sin(turn);
    const sh=level+15.6*cos(lean)-rotZ*sin(lean), sz=15.6*sin(lean)+rotZ*cos(lean);
    const arm=swing*rad+.3*lean, lower=arm+curl*rad;
    const ex=sx+k*(run?.85:walk?.75:.45), eh=sh-7.45*cos(arm), ez=sz+7.45*sin(arm);
    return {
      hip:project(hx,level,hz),
      knee:project((hx+fx)/2,level-along*c+bend*t,hz+along*t+bend*c),
      ankle:project(fx,ah,az),
      toe:project(fx,max(2.75,ah-.35+3.1*sin(pitch)),az+3.1*cos(pitch)),
      shoulder:project(sx,sh,sz),elbow:project(ex,eh,ez),
      hand:project(ex+k*.15,eh-6.9*cos(lower),ez+6.9*sin(lower))
    };
  }
  return {r:side(-1),l:side(1),head:center(50.1,rad*.45*(run?13.5:walk?3.2:0)),waist:center(26.1),chest:center(33.8),bob};
}
globalThis.nb3Pose=nb3Pose;
