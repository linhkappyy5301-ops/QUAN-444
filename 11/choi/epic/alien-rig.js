// Giấc Mơ Có Thật • Tâm Linh. Local anchor points refer to the 384 px spirit plate.
// The original body is rigid. Droplets and filaments have independent trajectories.
(() => {
  'use strict';
  const {sin,cos,PI,max,min}=Math;
  const tau=2*PI;
  const ink='#1d1125',orchid='#a56193',ice='#a9ffdf',amethyst='#dab0ff',
    pink='#ff8ed1',sun='#ffe567',milk='#fff6d0';
  const clamp=n=>min(1,max(0,n));
  function smooth(a,b,x){
    const k=clamp((x-a)/(b-a));
    return k*k*(3-2*k);
  }
  function line(c,color,w){
    c.strokeStyle=color;c.lineWidth=w;c.stroke();
  }
  function fill(c,color){c.fillStyle=color;c.fill()}
  function bead(c,x,y,w,h,paint,angle=0){
    c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);fill(c,paint);
  }
  // Printed ink margin, flexible core and one glint on the exposed edge.
  function hair(c,x,y,a,b,d,e,X,Y,width,color){
    c.beginPath();c.moveTo(x,y);c.bezierCurveTo(a,b,d,e,X,Y);
    line(c,ink,width+3.2);line(c,color,width);
    c.beginPath();c.moveTo(x,y-1);
    c.quadraticCurveTo((x+a)/2,(y+b)/2-1,(x+2*a+d)/4,(y+2*b+e)/4-1);
    line(c,milk,min(width*.45,1.8));
  }
  function droplet(c,x,y,z,t,strength){
    const cycle=(t*.52+z)%1,height=4+11*cycle+5*strength;
    const w=2+3*cycle,dx=3.2*sin(3.3*t+z*11),gap=smooth(.65,.94,cycle);
    const X=x+dx,Y=y+height+gap*gap*42;
    c.beginPath();c.moveTo(x,y);
    c.quadraticCurveTo(x,y+height*.65,X,y+height*(1-gap*.88));
    line(c,ink,5);line(c,ice,2.1);
    if(cycle<.93){
      const size=w*(1-smooth(.73,.93,cycle));
      bead(c,X,Y,size+1.4,1.35*size+2,ink);
      bead(c,X,Y,size,1.35*size,ice);
      bead(c,X-size*.26,Y-size*.59,size*.33,size*.38,milk);
    }
  }
  function tails(c,t,pull,lift,down){
    for(let j=-1;j<=1;j+=2){
      const phase=t*2.55+j*2.2,spread=1+.2*pull;
      const end=181+spread*j*(61+17*sin(phase)+43*lift-35*down);
      const Y=292+15*sin(phase+1.5)-93*lift+19*down;
      hair(c,182+j*11,184,184+j*21,249+24*cos(phase),
        end+28*j*sin(phase+.73),223+29*cos(phase+.7)+42*down,end,Y,
        5,orchid);
      // Terminal droplets form and retract rather than stretching the painted tail.
      bead(c,end,Y,3.3,5.1,ink);
      bead(c,end,Y,1.8,3.5,amethyst);
    }
  }
  function sensors(c,t,focus,lift){
    const a=sin(t*3.2),pulse=.5+.5*sin(5*t);
    // Three independently breathing yellow sensors on the dark face plate.
    for(let i=0;i<3;i++){
      const X=[195.6,207,202.8][i],Y=[90.5,83,101.5][i];
      const k=focus*.9+.13*sin(t*2+i);
      bead(c,X,Y,3.4+k,5.8+1.9*k,sun,.28);
      bead(c,X+.5,Y-.85,1.5+k,3+1.9*k,milk,.28);
    }
    c.save();c.translate(199,143);
    c.rotate(t*.42+lift*1.6);
    for(let j=0;j<3;j++){
      c.rotate(tau/3);c.beginPath();c.arc(0,0,15+1.3*a,0,.55+focus*.84);
      line(c,sun,1.5+focus);
    }
    bead(c,0,0,2.3+pulse+2*focus,2.3+pulse+2*focus,milk);
    c.restore();
  }
  function aim(c,t,p,wide,focus,h){
    // Keep the beam origin fixed as the painted body changes scale.
    const X=192+42*292/h,Y=331-43*292/h;
    const k=smooth(0,.12,p)*(1-smooth(.77,1,p)),wave=wide?sin(p*tau*3):sin(p*PI);
    for(let j=0;j<3;j++){
      const a=[287,307,338][j],b=[266,284,267][j],side=j-1;
      const tx=a+(X-a)*k,ty=b+(Y-b)*k;
      hair(c,a,b,a+k*(31*side+13),b-26*k,
        tx+(side*34+wave*7)*k,ty+(26-36*side)*k,tx,ty,
        2.5+focus*1.25,j===1?ice:pink);
    }
    const q=k*(wide?1.17:.86)*(1+.17*wave);
    if(q>0){
      bead(c,X,Y,12*q,12*q,ink);
      bead(c,X,Y,9*q,9*q,ice);
      bead(c,X,Y,5*q,5*q,milk);
      c.beginPath();c.ellipse(X,Y,12*q,20*q,.23,t,t+4.2);
      line(c,pink,2.2);
    }
  }
  function raise(c,t,lift,down,pull){
    const strength=max(lift,down,pull);
    if(!strength)return;
    for(let j=-1;j<=1;j+=2){
      const x=j===1?337:64,y=j===1?213:222;
      const z=6*t+j,dx=x+(j*18+10*sin(z))*strength+pull*(184+28*j-x);
      const dy=y-lift*102+down*79+pull*34;
      hair(c,x,y,x+j*65*strength,y-3+90*pull,dx+j*36*strength,
        dy-43*down+34*lift+43*pull+sin(z)*13*strength,dx,dy,
        4.1,pull?pink:amethyst);
      bead(c,dx,dy,4,6,ice);
      if(strength>.35){
        c.beginPath();c.ellipse(dx,dy,17*strength,6*strength,.3*j,t,t+4.6);
        line(c,ice,2.1);
      }
    }
  }
  window.QAlienRig=function(c,im,t,key,p,face,h,quiet){
    if(!im||!(h>0))return false;
    t=quiet?0:max(0,t||0);p=clamp(p||0);
    const beam=key==='j'||key==='u',hold=key==='l',vortex=key==='i';
    const focus=(beam||hold||vortex)?smooth(0,.12,p)*(1-smooth(.7,1,p)):0;
    const lift=hold?smooth(0,.34,p)*(1-smooth(.65,.794,p)):0;
    const down=hold?smooth(.66,.794,p)*(1-smooth(.81,.99,p)):0;
    const pull=vortex?focus:0;
    c.save();
    try{
      c.scale(face<0?-1:1,1);
      c.lineCap='round';c.lineJoin='round';
      if(!quiet){
        c.save();
        c.scale(h/292,h/292);c.translate(-192,-331);
        tails(c,t,pull,lift,down);
        c.restore();
      }
      c.drawImage(im,-h*192/292,-h*331/292,h*384/292,h*384/292);
      c.scale(h/292,h/292);c.translate(-192,-331);
      sensors(c,t,focus,quiet?0:lift);
      if(!quiet){
        droplet(c,112,157,.13,t,focus);
        droplet(c,235,168,.61,t,focus);
        droplet(c,38,276,.82,t,focus);
        if(beam&&focus>0)aim(c,t,p,key==='u',focus,h);
        if(hold||vortex)raise(c,t,lift,down,pull);
      }else if(beam&&focus>0){
        bead(c,192+42*292/h,331-43*292/h,8,8,ice);
      }
      return true;
    }finally{c.restore()}
  };
})();
