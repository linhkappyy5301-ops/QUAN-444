// Giấc Mơ Có Thật • all motion is phase-locked to the combat clock.
// No screen-sized buffers, frame history, CSS filters or particle timers.
(()=>{
 'use strict';
 const {min,max,sin,cos,PI,hypot,atan2}=Math, tau=2*PI;
 const ink='#201735', deep='#422460', mint='#57ffce', sky='#8bfaff',
       purple='#b786ff', pink='#ff98e1', gold='#ffdd47', milk='#ffffdb';
 const sat=t=>max(0,min(1,t)), out=t=>1-(1-sat(t))**3;
 const seed=i=>{const n=sin(74*i+3)*435.67;return n-Math.floor(n)};

 window.QGelFX=function(g,f,x,y,u,v,p,r,quiet){
  const alpha=g.globalAlpha, aspect=typeof ID==='number'?ID:.555;
  const move=quiet?0:1, spin=p*move, big=!!f.big;
  const fade=a=>{g.globalAlpha=alpha*sat(a)};
  const fill=c=>{g.fillStyle=c;g.fill()};
  const stroke=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  const rim=(c,w=2)=>{stroke(ink,w*2);fill(c)};
  function paint(a,b,c,d,...colors){
   const z=g.createLinearGradient(a,b,c,d);
   colors.forEach((col,i)=>z.addColorStop(i/(colors.length-1),col));
   return z;
  }
  function gel(t,b){
   return paint(0,t,0,b,'#fcfaff','#c991ff','#3976c9','#06c39c','#80ff92','#1d7aa1','#d39bff');
  }
  function glow(a,b,l,c){
   const z=g.createRadialGradient(a,b,0,a,b,l);
   z.addColorStop(0,c+'a0');z.addColorStop(.46,c+'48');z.addColorStop(1,c+'00');
   g.fillStyle=z;g.fillRect(a-l,b-l,l*2,l*2);
  }
  function oval(a,b,l,h,c,w=2,A=0,B=tau,rot=0){
   g.beginPath();g.ellipse(a,b,l,h,rot,A,B);
   if(w)stroke(c,w);else fill(c);
  }
  function star(a,b,s,c=milk,turn=0){
   g.beginPath();
   for(let i=0;i<8;i++){
    const t=i*PI/4+turn,d=i%2?s*.24:s;
    g.lineTo(a+cos(t)*d,b+sin(t)*d*1.2);
   }
   g.closePath();fill(c);
  }
  function bubble(a,b,s,k=1){
   if(s<.45)return;
   const h=s*k;
   oval(a,b,s,h,'#28f6ce52',0);
   oval(a,b,s,h,ink,s<4?1.6:2.7);
   oval(a,b,s,h,sky,s<4?.95:1.7);
   oval(a,b,s,h,pink,s*.29,3.38,5.83);
   oval(a,b,s*.76,h*.73,mint,s*.26,.16,2);
   oval(a-.36*s,b-.5*h,s*.31,h*.17,milk,0,0,tau,-.55);
  }
  // The yellow horn is a tapered crescent, also used as a musical wavefront.
  function horn(a,b,s,turn){
   if(s<.35)return;
   g.save();g.translate(a,b);g.rotate(turn);g.scale(s,s);
   g.beginPath();g.moveTo(-.61,-1);
   g.bezierCurveTo(.98,-.99,.96,.93,-.61,1);
   g.bezierCurveTo(.03,.74,.11,-.63,-.61,-1);g.closePath();
   rim(paint(-.3,-1,.3,.82,milk,'#fff85e',gold,'#ed8725'),1.9/s);
   g.beginPath();g.moveTo(-.25,-.82);g.quadraticCurveTo(.38,-.62,.37,-.11);stroke(milk,.092);
   g.restore();
  }
  function nova(a,b,size,t,color){
   if(t>=1||size<1)return;
   const s=size*(.46+.68*sin(PI*t))*(quiet?.58:1);
   fade(1-t*t);
   for(let layer=0;layer<2;layer++){
    g.beginPath();
    for(let i=0;i<22;i++){
     const w=i*PI/11-.32,z=(i%2?.22+seed(i)*.12:.45+seed(i)*.62)*s*(layer?.66:1);
     g.lineTo(a+cos(w)*z,b+sin(w)*z*(sin(w)>0?.57:1));
    }
    g.closePath();
    if(layer)fill(milk);else rim(color,1.8);
   }
   star(a,b,s*.34,mint,.2);fade(1);
  }
  function spray(a,b,rad,t,count){
   if(quiet||t>=1)return;
   for(let i=0;i<count;i++){
    const q=seed(i+2),angle=i*2.4,t1=sat((t-.08*q)*1.15);
    const d=rad*(.34+seed(i)*.78)*out(t1),h=(.31+q*.68)*rad*sin(PI*t1);
    const X=a+cos(angle)*d,Y=b+sin(angle)*d*aspect-h;
    const s=(3.4+q*5)*(1-t1**3);
    fade(sat((1-t1)*3));
    if(i%3===0)bubble(X,Y,s,.83+.46*(1-t1));
    else star(X,Y,s,i%2?gold:milk,angle+t1);
   }
   fade(1);
  }
  function trace(a,b,d,t,color){
   oval(a,b,d,d*aspect,ink,3.8);
   oval(a,b,d,d*aspect,color,2.1);
   for(let j=0;j<3;j++){
    const w=t+j*tau/3;
    oval(a,b,d+5,d*aspect+3,j?mint:gold,2.6,w,w+1.19);
    star(a+cos(w)*d,b+sin(w)*d*aspect,4.7,milk,.1);
   }
  }

  function meteor(){
   const split=.42/(f.life||.97),t=sat(p/split),tilt=f.tilt||.34;
   const radius=r||110,scale=big?1.21:1;
   if(p<split){
    fade(.17+.62*t);
    trace(x,y,radius*(.71+.29*out(t)),spin*4,gold);
    oval(x,y,8+47*(1-t),aspect*(8+47*(1-t)),gold,2.4);
    fade(sat(t*6));
    const h=(quiet?58:306)*(1-.4*t-.6*t*t);
    g.save();g.translate(x+h*tilt,y-13-h);g.rotate(atan2(-1,tilt));g.scale(scale,scale);
    glow(0,0,62,gold);
    const L=quiet?40:119+42*t;
    // A comet with a long liquid tail and two torn fins.
    g.beginPath();g.moveTo(-18,1);
    g.bezierCurveTo(-9,-34,36,-20,L*.69,-36);
    g.quadraticCurveTo(L*.55,-18,40,-12);
    g.quadraticCurveTo(L*.77,-15,L,-2);
    g.bezierCurveTo(L*.71,-1,48,17,32,11);
    g.quadraticCurveTo(63,12,L*.52,27);
    g.bezierCurveTo(32,18,-5,34,-18,1);g.closePath();
    rim(paint(0,0,L,0,gold,'#5affcb','#8661ea','#eb97ff96'),1.9);
    g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(37,-14,L*.92,-3);
    g.quadraticCurveTo(45,0,24,11);g.lineTo(0,15);g.closePath();
    fill(paint(0,0,L,0,'#ffc131',milk,'#d2fffc66'));
    if(!quiet)for(let i=0;i<7;i++){
     const z=(t*.92+seed(i))%1,Y=(i%2?1:-1)*(21+seed(i+1)*11);
     fade(sin(z*PI));g.beginPath();g.moveTo(z*L,Y);g.lineTo(z*L+32,Y-4);stroke(i%2?mint:gold,1.6);
     if(i%3===0)bubble(z*L,Y,3.5);
    }
    fade(sat(t*6));g.rotate(spin*4);
    g.beginPath();
    for(let i=0;i<10;i++){
     const a=i*PI/5,d=i%2?14:26;g.lineTo(cos(a)*d,sin(a)*d);
    }
    g.closePath();rim(paint(0,-21,0,21,milk,gold,'#f4862e'),2.6);
    oval(0,0,9.5,9.5,ink,0);star(0,0,8,mint,.35);
    g.restore();
   }else{
    const q=sat((p-split)/(1-split)),d=radius*(.17+.83*out(q*1.34));
    fade((1-q)*.9);trace(x,y,d,-spin*3,mint);
    oval(x,y,d*.74,d*.74*aspect,gold,3.8*(1-q)+.4);
    glow(x,y-17,87*scale,gold);
    nova(x,y-18,big?91:80,q*1.86,gold);
    spray(x,y-8,radius,q,big?14:10);
   }
  }
  function punch(){
   // Slime is 2m tall in the existing actor-height contract. Arm begins
   // inside its near shoulder, at body scale, and joins the glove.
   const h=window.QEpicHeight?.(9,false)||87,hand=h*.205;
   const dir=u<x?-1:u>x?1:(f.face<0?-1:1);
   const sx=x+dir*h*.21,sy=y-h*.45,tx=u,ty=v-h*.34;
   const length=hypot(tx-sx,ty-sy),reach=quiet?.76:out(p/.36)*(1-sat((p-.53)/.46)**2);
   const d=max(hand*.6,length*reach),k=.46+.54*reach;
   g.save();g.translate(sx,sy);
   g.rotate(length<2?(dir<0?PI:0):atan2(ty-sy,tx-sx));
   fade(sat((1-p)*6));
   const waist=h*.075,wide=hand*.7,bow=move*sin(tau*p)*h*.04;
   // Use reflective, subdued pigments from the approved slime sheet.
   const body=paint(0,-wide,0,wide,'#d3bfd7','#777f9f','#6f8d91','#9db9ad','#6a728f');
   g.beginPath();g.moveTo(-h*.10,-waist);
   g.bezierCurveTo(d*.30,bow-waist,d*.68,bow-wide,d,-wide);
   g.lineTo(d,wide);g.bezierCurveTo(d*.72,bow+wide,d*.33,bow+waist,-h*.10,waist);
   g.closePath();rim(body,1.9);
   g.beginPath();g.moveTo(0,-waist*.45);g.quadraticCurveTo(d*.55,bow-waist*.45,d,-wide*.52);
   stroke('#b7cbbf',1.25);
   // One connected fist, scaled to the character's actual atlas hand.
   g.translate(d,0);g.scale(k*hand/27,k*hand/27);
   g.beginPath();g.moveTo(-23,-3);
   g.bezierCurveTo(-28,-21,-12,-31,-2,-24);g.bezierCurveTo(9,-33,25,-24,23,-16);
   g.bezierCurveTo(36,-12,35,5,28,8);g.bezierCurveTo(31,22,12,29,2,20);
   g.bezierCurveTo(-17,31,-33,12,-23,-3);g.closePath();
   rim(paint(0,-28,0,28,'#ded0df','#8c90ae','#7faca2','#a4b7a9','#666d89'),2);
   oval(13,-13,7,5,'#dde2ce',0,0,tau,.39);
   g.restore();
  }
  // Spirit anatomy. The same vertical aperture opens at the fingers, on
  // the moving tip of the bolt and at the gravitational focus of Tâm chấn.
  const hot='#ff48c6',ion='#4bf8ff',voidColor='#170e32';
  function iris(X,Y,size,open,turn=0){
   const h=size*(.15+.48*open);
   g.save();g.translate(X,Y);g.rotate(turn);
   g.beginPath();g.moveTo(-size,0);
   g.bezierCurveTo(-size*.42,-h*1.37,size*.38,-h*1.37,size,0);
   g.bezierCurveTo(size*.43,h*1.37,-size*.42,h*1.37,-size,0);
   g.closePath();rim(ion,1.65);
   oval(0,0,h*.91,h,voidColor,0);
   oval(0,0,h*.46,h*.87,gold,0);
   oval(-.08*h,-.43*h,.21*h,.26*h,milk,0);
   g.restore();
  }
  function lens(at,s,w,c,phase){
   const b=s*w;
   oval(at,0,b,s,'#be3cf645',8);
   oval(at,0,b,s,deep,4.1);
   oval(at,0,b,s,c,2.6);
   oval(at,0,b*.9,s*.91,milk,1.25,.33,2.22);
   oval(at,0,b*1.27,s*1.13,pink,1.5,3.74,5.76);
   if(!quiet)for(let i=0;i<2;i++){
    const a=phase+i*PI;
    oval(at+b*cos(a),s*sin(a),2.1,2.1,milk,0);
   }
  }
  function beam(){
   const wide=!!f.wide,pulse=f.pulse||0,side=u<x?-1:1;
   const X=x+42*side,Y=y-43,dx=u-X,dy=v-31-Y,L=max(1,hypot(dx,dy));
   // The recoil vacates the hand just as the next pulse starts, 130 ms later.
   const charge=sat(p/.14),lead=quiet?1:out((p-.04)/.41);
   const trail=quiet?0:out((p-(wide?.36:.48))/.78);
   const a=atan2(dy,dx),scale=wide?[.9,1,1.17][pulse]||1:.7;
   const start=L*trail,end=L*lead,phase=spin*7.5+pulse*2.1;
   const power=scale*(.6+.4*sin(p*PI)),s=8*power;
   const strength=sat((1-p)*2.9);
   g.save();g.translate(X,Y);g.rotate(a);
   if(end>start+1){
    fade(strength);
    const tint=paint(start,0,end,0,hot,'#ffa6f4','#839bff',ion);
    g.beginPath();g.moveTo(start,0);g.lineTo(end,0);
    stroke('#b72dff45',s*3.5);stroke('#50207f',s*1.52);stroke(tint,s*1.13);stroke(milk,1.7);
    // Two psychic filaments separate and braid towards the charged tip.
    if(!quiet){
     for(let j=-1;j<=1;j+=2){
      const steps=min(64,Math.ceil((end-start)/6));
      g.beginPath();
      for(let i=0;i<=steps;i++){
       const q=i/steps,d=start+q*(end-start);
       g.lineTo(d,j*s*(.45+.7*sin(q*PI))*sin(d*.058-phase)*sin(q*PI));
      }
      stroke(j<0?ion:pink,1.85);
     }
    }
    const count=L<76?1:wide?min(4,Math.ceil(L/98)):2;
    for(let j=0;j<count;j++){
     const ratio=(j+.6+.22*spin-.14*pulse)/count,at=ratio*L;
     if(at<start||at>end)continue;
     const h=(1.28-.77*ratio)*(wide?26:18)*scale;
     lens(at,h,.32+ratio*.13,ratio<.53?hot:ion,phase+j);
    }
    // The terminal head folds in on itself, leaving an open turquoise wake.
    const growth=scale*(1-.63*sat((p-.5)/.45));
    glow(end,0,30*growth,ion);
    for(let j=-1;j<=1;j+=2){
     const b=min(end-start,36*growth);
     g.beginPath();g.moveTo(end,0);
     g.quadraticCurveTo(end-.31*b,j*18*growth,end-b,j*(6+4*sin(phase))*growth);
     g.quadraticCurveTo(end-.25*b,j*8*growth,end,0);
     fill(j<0?ion:pink);
    }
    iris(end,0,11*growth,1.0,.2*sin(phase));
   }
   // Three fine arcs pull charge out of the skeletal fingertips. They meet
   // off the palm, keeping the face and the torn chest silhouette visible.
   const hand=wide?.405:.535;
   if(p<hand){
    fade(sat((hand-p)*9));glow(6,0,34*scale,hot);
    for(let j=-1;j<=1;j++){
     const by=j*12,ax=j===0?-10:-3;
     g.beginPath();g.moveTo(ax,by);g.quadraticCurveTo(12,by*1.1,14,0);
     stroke(deep,3.8);stroke(j?pink:ion,1.8);
     star(ax,by,3+charge*1.6,ion,.22);
    }
    const size=(6+charge*7)*scale;
    if(wide)lens(14,size*1.64,.39,hot,phase);
    iris(14,0,size,charge);
   }
   if(p>.32){
    const t=sat((p-.32)/.68);
    fade((1-t)*.8);
    const size=(quiet?18:9+out(t)*24)*scale;
    oval(L,0,size*.41,size,ion,2.3);
    oval(L,0,size*.52,size*1.17,hot,1.5,2.1,5.7);
    if(wide&&!quiet){
     for(let i=0;i<5;i++){
      const angle=i*tau/5+phase*.25;
      star(L+cos(angle)*size,sin(angle)*size,4+3*(1-t),i%2?ion:milk,angle);
     }
    }
   }
   g.restore();
  }
  // Chunks of paving follow a rising spiral. Each catches the light along
  // its broken top edge, then falls outward on the pressure wave.
  function rubble(radius,t,q){
   const count=quiet?4:11;
   for(let i=0;i<count;i++){
    const k=seed(i),a=i*2.4+move*(t*t*1.54+q*.5);
    const d=radius*(.45+.49*k);
    const reach=d*(quiet?.62:1-.91*t**3+.94*out(q));
    const X=x+cos(a)*reach,base=y+sin(a)*reach*aspect;
    const h=quiet?12:(out(t)*(22+44*k)*(1-t**4)+34*t**4)*(1-q)+sin(PI*q)*(23+48*seed(i+1));
    const s=(4.5+6*seed(i+3))*(1-.36*q),Y=base-h;
    fade(.75*(1-q));oval(X,base,s*1.18,s*.35,'#210e35ad',0);
    if(!quiet){
     // Draw a short antigravity tether from the piece to its own shadow.
     if(q===0&&i%2===0){
      g.beginPath();g.moveTo(X,base);
      g.quadraticCurveTo(X-6,Y+9,X,Y);stroke('#92ffef90',1.4);
      star(X,Y+7,3.7,milk);
     }
     const dir=q>0?-1:1;
     g.beginPath();g.moveTo(X,Y);
     g.lineTo(X+cos(a)*dir*20,Y+sin(a)*dir*9+5);
     stroke(q?ion:hot,1.4);
    }
    fade(1-q*q);g.save();g.translate(X,Y);g.rotate(a+move*(2*t-3*q));g.scale(s,s);
    g.beginPath();g.moveTo(-1,-.34);g.lineTo(-.28,-.83);g.lineTo(.82,-.51);
    g.lineTo(1,.22);g.lineTo(.21,.88);g.lineTo(-.72,.58);g.closePath();
    rim('#553c64',1.5/s);
    g.beginPath();g.moveTo(-1,-.34);g.lineTo(-.28,-.83);
    g.lineTo(.82,-.51);g.lineTo(.17,-.08);g.closePath();fill(q?ion:pink);
    g.beginPath();g.moveTo(.17,-.08);g.lineTo(.21,.88);stroke(ink,1/s);
    g.restore();
   }
   fade(1);
  }
  function vacuum(radius){
   const split=.42/(f.life||.85),t=sat(p/split),q=sat((p-split)/(1-split));
   const d=radius*(quiet?.76:(1-.92*t*t)+.95*out(q));
   fade(.6*(1-q));
   oval(x,y,radius,radius*aspect,purple,1.7);
   oval(x,y,d,d*aspect,deep,5);oval(x,y,d,d*aspect,q?ion:hot,2.5);
   const V=y-(quiet?22:13+23*out(t)-23*q);
   if(p<split){
    // Thin light spirals end above ground level at the contracting pupil.
    const n=quiet?3:5;
    for(let i=0;i<n;i++){
     const a=tau*i/n+spin*4,c=cos(a),s=sin(a);
     const X=x+c*d,Y=y+s*d*aspect;
     const A=x+(c*.86-s*.82)*d,B=y+(s*.86+c*.82)*d*aspect;
     fade(.35+.48*t);
     g.beginPath();g.moveTo(X,Y);
     g.bezierCurveTo(A,B,x-s*d*.53,V+c*d*.54*aspect,x,V);
     g.bezierCurveTo(x-s*d*.32,V+c*d*.32*aspect,A,B,X,Y);
     g.closePath();fill(paint(X,Y,x,V,'#7022c532',i%2?hot:ion,milk));
     g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(A,B,x,V);stroke(i%2?pink:mint,1.5);
     star(X,Y,5,ion,a);
    }
   }
   rubble(radius,t,q);
   if(p<split){
    const size=quiet?22:19+12*sin(PI*t),w=spin*5;
    glow(x,V,55,hot);
    // A pair of hooked cilia frame the floating core, distinct from a
    // flat target reticle. Tips fold back as the pressure peaks.
    for(let side=-1;side<=1;side+=2){
     const h=size*(1.1+.42*sin(w)),k=size*side;
     g.beginPath();g.moveTo(x+k*.3,V);
     g.bezierCurveTo(x+k*1.5,V-7,x+k*.98,V-h*.84,x+k*1.86,V-h);
     g.bezierCurveTo(x+k*1.47,V-h*.69,x+k*1.73,V+4,x+k*.73,V+9);
     g.closePath();rim(paint(x,V-h,x,V,ion,deep,hot),1.8);
     g.beginPath();g.moveTo(x+k*1.73,V-h*.9);
     g.quadraticCurveTo(x+k*1.43,V-h*.71,x+k*1.34,V-h*.31);stroke(pink,1.75);
    }
    for(let j=0;j<3;j++){
     const a=j*tau/3+w,rx=x+cos(a)*size*1.55,ry=V+sin(a)*size*1.28;
     g.beginPath();g.moveTo(x,V);g.quadraticCurveTo(rx+sin(a)*10,ry+cos(a)*12,rx,ry);
     stroke(ink,4);stroke(hot,2);
     oval(rx,ry,5.3,7.2,voidColor,0);
     oval(rx,ry,5.3,7.2,pink,1.5);
     oval(rx,ry,2.1,4.3,gold,0);
    }
    oval(x,V,size*1.19,size*.83,deep,0);
    oval(x,V,size*1.19,size*.83,pink,2.2);
    iris(x,V,size,1-t**5);
   }else{
    // Invert the field at the damage tick. Leave a hollow shock front.
    fade((1-q*q)*.96);
    const h=quiet?26:10+out(q)*70;
    glow(x,V,53,ion);
    oval(x,V,h,h*.64,hot,2.8);
    oval(x,V,h*.83,h*.54,ion,2.1);
    if(!quiet)for(let i=0;i<10;i++){
     const a=i*tau/10+.15,b=a+.075,d1=h*(.42+q*.54),d2=h*(1.19+seed(i)*.81);
     g.beginPath();g.moveTo(x+cos(a)*d1,V+sin(a)*d1*.61);
     g.lineTo(x+cos(b)*d2,V+sin(b)*d2*.61);
     g.lineTo(x+cos(b+.07)*d1,V+sin(b+.07)*d1*.61);
     g.closePath();fill(i%2?ion:pink);
    }
    star(x,V,24*(1-q),milk,.22);
   }
  }
  function wave(){
   const radius=r||184;
   if(f.inward)return vacuum(radius);
   // A translucent bouncing dome with a foamy, scalloped leading edge.
   const t=quiet?.89:out(p*1.49),d=radius*(.15+.85*t);
   const swell=quiet?.8:sin(PI*sat(p*1.28));
   fade(.78);oval(x,y-31,43+15*swell,39+19*swell,sky,2.5);
   oval(x,y-31,43+15*swell,39+19*swell,'#34ebcd21',0);
   oval(x,y-31,38+15*swell,35+19*swell,milk,4.2,3.65,4.36);
   fade(.68);trace(x,y,d*.84,spin*3,mint);fade(.91);
   const count=quiet?8:14;
   for(let j=0;j<count;j++){
    const a=j*tau/count+spin*.48,b=a+tau/count,m=(a+b)*.5;
    const h=(8+seed(j)*28)*(.33+.67*swell);
    const X=x+cos(m)*d,Y=y+sin(m)*d*aspect;
    const A=x+cos(a)*d,B=y+sin(a)*d*aspect,C=x+cos(b)*d,D=y+sin(b)*d*aspect;
    g.beginPath();g.moveTo(A,B);
    g.bezierCurveTo(X-h*.26,Y-h*1.4,X+h*.33,Y-h*1.2,C,D);
    g.quadraticCurveTo(X,Y+5,A,B);g.closePath();
    rim(paint(X,Y-h,X,Y+4,milk,mint,'#428adb9c','#ba8aff95'),1.35);
    if(j%2)bubble(X,Y-h*1.28,4+seed(j)*5);
   }
   fade(1);spray(x,y,radius*.95,p,15);
  }
  function howl(){
   const side=f.face<0?-1:1,X=x+side*16,Y=y-(f.form==='spirit'?64:53);
   const dx=u-X,dist=min(big?190:131,max(64,hypot(dx,v-Y)*.46));
   const angle=atan2(-.88,side*(.48+min(1,Math.abs(dx)/150)*.62));
   const charge=out(p/.24),strength=charge*sat((1-p)*3.5);
   glow(X,Y,30+12*strength,big?gold:mint);
   g.save();g.translate(X,Y);g.rotate(angle);
   const count=big?5:3;
   for(let i=0;i<count;i++){
    const t=sat((p-.06-i*(big?.115:.17))/(big?.48:.58));
    if(t<=0||t>=1)continue;
    const k=quiet?(i+1)/(count+1):t;
    const z=12+k*dist,s=(13+k*(big?45:30));
    fade(sat(t*8)*sat((1-t)*3));horn(z,0,s,0);
    oval(z-7,0,s*.49,s*1.02,i%2?pink:mint,2.5,-1.32,1.32);
    star(z,s*.93,6,milk,.32);star(z,-s*1.05,5,gold,.26);
   }
   g.restore();fade(1);
   if(big){
    // An orbital clock winds up over the caster as the shower advances.
    const a=x,b=y-109,h=29*(.35+.65*charge);
    fade(strength);oval(a,b,h,h,'#271747af',0);
    oval(a,b,h,h,ink,5.5);oval(a,b,h,h,gold,2.6);oval(a,b,h*.83,h*.83,mint,1.3);
    for(let i=0;i<12;i++){
     const w=i*PI/6-PI/2;
     star(a+cos(w)*h,b+sin(w)*h,i%3?2.5:5,milk,w);
    }
    for(let j=0;j<2;j++){
     const w=-PI/2+spin*tau*(j?1:.37),l=h*(j?.75:.48);
     g.beginPath();g.moveTo(a,b);g.lineTo(a+cos(w)*l,b+sin(w)*l);stroke(j?milk:gold,2.4);
    }
    star(a,b,6,gold);
   }
   if(!quiet)for(let j=0;j<(big?10:6);j++){
    const t=(spin+seed(j))%1,a=j*2.4+spin;
    fade(strength*sin(t*PI));
    bubble(x+cos(a)*(51+20*t),y-70*t+sin(a)*16,3+4*t);
   }
  }
  switch(f.kind){
   case 'meteor':meteor();break;
   case 'punch':punch();break;
   case 'beam':beam();break;
   case 'wave':wave();break;
   case 'howl':howl();break;
   default:return false;
  }
  return true;
 };
})();
