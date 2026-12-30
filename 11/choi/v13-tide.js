// CÁ ĐÒ • a suspended tenement, drawn from facets and brass ribs.
// The backplate, the fish's hull and the lamp bloom are built once. All joints,
// fins, rain and ferry lights borrow the clock of the original camera.
(()=>{
 'use strict';
 const G=globalThis,{cos,sin,PI,min,max,abs,round,floor}=Math;
 const sat=x=>min(1,max(0,x)),ease=x=>(x=sat(x),x*x*(3-2*x));
 const msg=phase=>G.dispatchEvent(new CustomEvent('q13:story',{detail:{phase}}));
 function tile(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return c;
 }
 function rng(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
 function path(g,d,c,s,w=1){
  const p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}
  if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}
 }
 function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function disk(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=c;g.fill()}
 const lamp=tile(80,80,g=>{
   const r=g.createRadialGradient(40,40,1,40,40,40);
   ['#fff6c2','#ffb8499c','#f6652638','#e259130f','#c3310000'].forEach((c,i)=>r.addColorStop([0,.08,.32,.62,1][i],c));box(g,0,0,80,80,r)
 });
 function glow(g,x,y,r,a){
   g.save();g.globalAlpha*=sat(a);g.globalCompositeOperation='screen';g.drawImage(lamp,x-r,y-r,2*r,2*r);g.restore()
 }
 let moon,hull,tail,fin,first=null,lit=false;
 function build(){
  moon=tile(360,360,g=>{
    g.translate(180,180);
    const rand=rng(701),m=g.createRadialGradient(0,0,68,0,0,180);
    m.addColorStop(0,'#65a3b59e');m.addColorStop(.35,'#39548f73');m.addColorStop(1,'#34365300');
    box(g,-180,-180,360,360,m);
    disk(g,0,0,76,'#cdd8ca');g.clip();
    const grad=g.createLinearGradient(-19,-77,23,73);
    grad.addColorStop(0,'#fff0bd');grad.addColorStop(.36,'#c4d0b7');grad.addColorStop(.69,'#7da1a5');grad.addColorStop(1,'#5c616d');
    disk(g,0,0,74,grad);
    for(let i=0;i<123;i++){
      const x=rand()*150-75,y=rand()*140-70,r=rand()**3*19+1;
      disk(g,x,y,r,i%3?'#133e4d1b':'#fbe3b525')
    }
    for(let j=-76;j<76;j++)for(let i=-76;i<76;i++){
      const n=sin(j*.21+i*.15)+cos(j*.32-i*.13)+sin(j*.26+i*.04);
      if((i+j)%2&&n+rand()*2>2)box(g,i,j,1,1,'#18344c3f');
      else if(rand()>.78)box(g,i,j,1,1,'#fff1c847');
    }
    for(let i=0;i<28;i++)box(g,-95+rand()*110,rand()*100-37,rand()*104,1+rand()*2,'#2d2a4829')
  });
  const edge='#100e13',iron='#302932',brass='#b68b5a';
  hull=tile(326,182,g=>{
    const rand=rng(444);g.translate(6,95);g.lineJoin='round';
    // Several storeys, receding parapets, antennae, laundry and telephone wire.
    for(let k=0;k<2;k++){
     let x=48-k*15;
     while(x<224){
       const w=13+floor(rand()*18),h=7+floor(rand()*16)+(1-k)*14;
       const top=-16-h-round(11*sin((x-43)/76));
       box(g,x,top,w,0-top,edge);box(g,x+3,top+2,w-6,h,rand()<.5?'#312d33':'#242631');
       for(let r=top+4;r<-17;r+=7)for(let i=x+5;i<x+w-4;i+=5)box(g,i,r,3,4,rand()>.60?rand()>.5?'#efa847':'#bb6738':'#171621');
       path(g,'M'+(x-2)+' '+(top+2)+'l3 -5h'+w+'l1 5z','#1d181d',edge);
       box(g,x+2,top-3,w-2,1,'#907350');
       if(rand()>.55){box(g,x+5,top-12,6,9,edge);box(g,x+4,top-12,8,2,iron)}
       x+=w-1;
     }
    }
    path(g,'M38 -11L35 -51M29 -48H41M39 -50Q75 -28 96 -85M96 -15V-89M86 -80H110M96 -85Q153 -35 168 -69L168 -24M168 -68Q194 -26 240 -48L237 -16M235 -45h11',null,edge,1.6);
    for(let x=111;x<153;x+=6)box(g,x,-85+(x-96)*.84-(x-96)**2*.009,4,2+rand()*5,'#591c18');
    for(const x of [118,131,201]){
      const y=x>170?-62:-76;
      box(g,x,y,9,50,edge);box(g,x-1,y,11,3,iron);
      box(g,x+2,y+4,2,16,'#695039');box(g,x+2,y+5,5,3,'#b33821')
    }
    path(g,'M0 -7Q83 -32 134 -37L210 -35Q256 -34 287 -11L305 4L290 11L300 17L281 32Q216 51 126 32L55 11L0 9Z','#191820',edge,4);
    path(g,'M5 3Q154 -29 230 -21L285 -11L264 0L248 29L212 42L135 32L88 18Z','#3c3030');
    path(g,'M0 -6Q96 -33 169 -35L250 -30L273 -21L170 -25Q101 -23 0 5Z','#69422c',edge,2);
    path(g,'M5 -6Q161 -52 257 -27',null,'#c99458',2);
    path(g,'M32 7Q117 -9 221 0L215 24L137 24Z','#111217');
    path(g,'M35 5Q137 -19 228 -5M67 10Q141 -1 203 6',null,'#9f3923',4);
    for(let i=0;i<12;i++){
      const x=24+i*16,y=-7-19*sin(i*.18),b=9+31*(i/11);
      const d='M'+x+' '+y+'q-4 '+(b-y-9)+' 17 '+(b-y);
      path(g,d,null,edge,10);path(g,d,null,i%2?'#706052':'#574441',6);path(g,d,null,brass,1.6);
      disk(g,x,y,4,edge);disk(g,x,y,1.8,'#ae7e47')
    }
    path(g,'M201 -33Q257 -34 287 -8L305 5L255 13L223 29Q236 -8 201 -33Z','#272329',edge,3);
    path(g,'M221 -28L258 -20L294 1L273 -4L233 -9Z','#66503e');
    path(g,'M252 17L297 14L279 30L204 42Z','#675542',edge,3);
    for(let j=0;j<7;j++)path(g,'M'+(253+j*6)+' '+(12-j*.7)+'l3 5 2 -6','#b69b6c');
    for(let j=0;j<3;j++)path(g,'M'+(185+j*9)+' -27q29 30 12 61',null,'#110c11',4);
    disk(g,259,-6,10,edge);disk(g,259,-6,7,brass);disk(g,259,-6,5,edge);disk(g,260,-7,2.5,'#ffcc6e');
    path(g,'M284 23Q281 45 247 48T175 56M278 24Q249 60 160 50T60 37',null,edge,1.5);
    path(g,'M205 -32Q221 -85 279 -60Q308 -49 303 -26',null,edge,3);
    path(g,'M210 -33Q231 -87 284 -55',null,brass,1);
    for(let i=0;i<1600;i++){
      const x=rand()*266+21,y=rand()*35-21;
      if(x<70&&y>7)continue;
      box(g,x,y,1.4,1,rand()<.5?'#0c0b1399':'#d8bc8445');
    }
    for(let x=65;x<=174;x+=11)box(g,x,-28-3*sin((x-70)/44),6,3,rand()<.4?'#d77b26':'#ffc363');
  });
  tail=tile(114,133,g=>{
    g.translate(108,63);
    path(g,'M2 -6Q-36 -6 -57 -36L-100 -56L-77 -22L-71 -5L-42 4L-74 23L-97 61L-55 43L-25 15L2 5Z',iron,edge,3);
    for(let i=-4;i<=4;i++){
     const y=12*i;path(g,'M-4 0Q-37 1 -52 '+(y*.61)+'L'+(-58-abs(i)*8)+' '+y,null,i%2?'#915637':'#140f16',i%2?2:4);
    }
  });
  fin=tile(113,63,g=>{
    path(g,'M110 2Q48 -3 5 57L60 48L99 25Z',iron,edge,3);
    for(let i=0;i<6;i++)path(g,'M106 7Q64 '+(19+i*4)+' '+(17+i*10)+' '+(53-i*2),null,i%2?brass:edge,1.6)
  });
 }
 function swimmer(g,x,y,k,t,a){
   const b=sin(t*1.68);g.save();g.translate(x,y);g.scale(k,k);g.rotate(-.055+.038*b);
   g.globalAlpha*=a;g.imageSmoothingEnabled=false;
   g.save();g.translate(-110,0);g.rotate(.24*sin(t*1.68-.84));g.drawImage(tail,-108,-63);g.restore();
   g.translate(-112,0);g.drawImage(hull,-6,-95);
   g.save();g.translate(186,15);g.rotate(.19*sin(t*1.68+.55));g.drawImage(fin,-107,-4);g.restore();
   for(let j=0;j<5;j++){
     const X=46+j*29,Y=13+j*5;
     path(g,'M'+X+' '+Y+'q-8 27 '+(-23-j*3+7*b)+' '+(36+12*sin(j*1.7+t)),null,'#19151b',1.4);
     const Y2=Y+36+12*sin(j*1.7+t),X2=X-23-j*3+7*b;
     box(g,X2-1,Y2,3,6,'#ffc164');glow(g,X2,Y2,10,.65);
   }
   for(let i=0;i<13;i++){
    const u=(t*.3+i*.487)%1;
    box(g,119+(i%3)*10-u*82,-74-u*36,6+11*u,2+5*u,'rgba(22,15,22,'+(.45*(1-u))+')')
   }
   for(let j=0;j<8;j++)glow(g,58+j*20,-25,16,.14+.71*max(0,cos(t*2-j*.61))**8);
   glow(g,259,-6,22,.8);glow(g,303,-26,46,.73+.17*b);
   box(g,300,-28,6,9,'#ffdf95');box(g,301,-29,3,10,'#fff8b9');g.restore()
 }
 function cover(g,s,t,still){
   if(!hull)build();
   if(first==null)first=t;
   const {w,h,x,y,scale}=s,vert=w/h<1.18;
   const u=still?3.1:max(0,t-first);
   if(!lit&&u>1.35){lit=true;msg('lights')}
   const left=max(s.edge||0,w*.15)+max(10,w*.014);
   const right=vert?w*.98:min(w*.70,x-190*scale);
   const room=max(65,right-left);
   const r=min(room*.38,vert?min(w*.179,h*.123):min(h*.15,w*.11));
   const X=vert?left+room*.51:max(w*.401,left+room*.45);
   const Y=vert?max(h*.2,63+r):h*.187;
   g.save();g.setTransform(g.canvas.width/w,0,0,g.canvas.height/h,0,0);
   const sky=g.createLinearGradient(0,0,0,h*(vert?.392:.49));
   sky.addColorStop(0,'#08101fea');sky.addColorStop(.4,'#0c21378f');sky.addColorStop(.78,'#25213730');sky.addColorStop(1,'#171b3300');
   box(g,0,0,w,h*.52,sky);
   g.globalAlpha=.89;g.drawImage(moon,X-r*2.37,Y-r*2.37,r*4.74,r*4.74);
   for(let j=0;j<14;j++){
     const a=(j*79.83+u*3.3)%(4*r);
     box(g,X-2*r+a,Y+r*(.64+.4*sin(j*18)),r*(.42+sin(j)*.31),1+(j%3),'#43283035');
   }
   const k=min(room/485,vert?min(w*.00108,h*.00092):min(h*.00113,w*.000685));
   const sx=max(left+224*k,min(right-206*k,X+.1*r+r*(.34*sin(.31*u-.78)-.28*(1-ease(u/4.7)))));
   swimmer(g,sx,Y+.076*r+.088*r*cos(u*.79),k,u,.99);
   g.globalAlpha=1;
   for(let i=0;i<40;i++){
    const p=(u*.081+i*.736)%1, z=(i*53.8%97)/97;
    const x0=X+(z-.44)*r*3.5, y0=Y+(p-.41)*r*2.42;
    box(g,x0,y0,.8+(i%3)*.4,1+(i%4)*.81,'rgba(239,200,139,'+(.56*sin(PI*p))+')')
   }
   // A current from the first household travels to the foundry.
   g.translate(x,y);g.scale(scale,scale);g.translate(-826,-356);
   const q=u%16;
   if(q<5){
    const doors=[[273,338],[321,325],[354,313],[417,291],[446,279],[475,268],[517,254],[577,289],[620,307],[675,321],[737,343],[794,355],[826,356]];
    for(let j=0;j<doors.length;j++){
      const f=max(0,1-abs(q-1.3-j*.14)/.49);
      if(f)glow(g,doors[j][0],doors[j][1],j===12?105:47,f*.94);
    }
   }
   g.restore()
 }
 function harbour(g,dt){
    // Real coordinates of the existing ferry and pier. Its wake pulls sparks
    // toward the bridge, never into the route markers.
    const u=1-(1-min(1,dt/2.92))**2.3;
    const x=705+151*u-20*u*u,y=684-58*u-42*u*u;
    for(let j=0;j<28;j++){
      const p=(dt*.58+j*.614)%1;
      const x0=x-5-101*p+sin(j)*p*37,y0=y+12+p*52+sin(j*8)*p*12;
      box(g,x0,y0,1+9*(1-p),.95,'rgba(255,214,135,'+(.68*(1-p))+')')
    }
    for(let i=0;i<9;i++){
      const v=sat((dt-.42-i*.068)*.53);
      if(v<=0||v>=1)continue;
      const k=sin(v*PI);
      const a=x+(823-x)*v+k*(sin(i*12)*62+9),b=y+(364-y)*v;
      glow(g,a,b,18,.92*k);box(g,a-1,b-2,2,4,'rgba(255,230,161,'+k+')')
    }
    for(const [j,a,b] of [[0,776,559],[1,865,546],[2,799,519],[3,848,487],[4,837,433],[5,824,355]]){
      const k=max(0,1-abs(dt-1.05-j*.23)/.44);
      if(k)glow(g,a,b,j===5?95:51,k*.89)
    }
 }
 G.Q13Tide={cover,harbour,swimmer,msg,build:()=>{if(!hull)build()}};
})();
