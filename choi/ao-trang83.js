// Trăng Non · Linh's mantle, gossamer train & longbow.
// Anchors in the Băng and Hoàng costume cels. All coordinates here belong to
// the renderer. Arrow origin, feet and the archer's hit region remain native.
(()=>{
 'use strict';
 const poses=[
 // hairpin, hair extent, collar, belt, hand, upper/lower bow tips and facets
  [[53,42], [33,0,135,82],[98,108],[96,145],[166,146],[158,58,153,238,180,100,176,184]],
  [[52,46], [35,0,137,84],[106,112],[103,145],[163,150],[169,59,153,223,182,111,176,181]],
  [[83,42], [59,0,164,83],[122,109],[107,142],[169,144],[187,64,138,209,195,104,176,178]],
  [[85,59], [55,17,165,101],[121,128],[112,154],[210,110],[183,5,191,190,216,59,215,149]],
  [[54,48], [49,8,137,92],[104,117],[105,145],[165,150],[154,61,153,238,180,115,178,187]],
  [[80,49], [74,8,162,93],[139,119],[132,146],[188,154],[189,66,168,228,207,118,204,187]],
  [[97,50], [88,5,182,95],[138,119],[120,142],[188,151],[192,65,141,222,210,120,181,182]],
  [[78,70], [69,29,163,118],[128,144],[114,166],[209,136],[171,4,171,241,215,73,221,181]]
 ];
 const ink='#211736',gold='#ffd376',white='#fffbe4',ice='#96fbff';
 const colors=s=>s.split(' ').map(hex=>[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)));
 const lilac=colors('100d23 291f52 624e98 9a84da ccbeff e7e6ff fff7fb');
 const frost=colors('110d27 2c2461 6253a7 9d99df bcd9ff e2fcff fffcf0');
 const blue=colors('0f0d24 1d1a47 342873 5147a0 7272c5 a6b0ea e9fcff');
 const steel=colors('140e2b 272055 46459c 668dd6 a6d7ff d6fbff fffdfb');
 const pearl=colors('110d29 3e286c 7156b4 9c88c8 d7c6ff fff1e9 fffef5');
 const star=colors('271637 603650 94554e d18b4c f2bd61 ffe599 fffff1');
 const navy=colors('100d21 20183b 302451 4c387b 7a5cb3 b592f0 e1e2ff');
 const pad=45,cache=[];
 function dye(c,pose,k,evo,w,h){
  const [[px,py],[l,t,r,b],,[bx,by],[gx,gy]]=pose;
  const jaw=[42,45,46,51][k];
  const image=c.getImageData(pad,pad,w,h),data=image.data;
  for(let y=0,n=0;y<h;y++)for(let x=0;x<w;x++,n+=4){
   if(!data[n+3])continue;
   const R=data[n],G=data[n+1],B=data[n+2],lum=(R*3+G*5+B*2)/10;
   if(lum<11)continue;
   let pal,light=lum;
   const head=x>=l&&x<r&&y>=t&&y<b;
   if(!evo){
    if(head&&B>=R+4&&B>=G+2){
     pal=lilac;light=Math.min(255,Math.max(0,lum-13)*2.25+12);
    }else if(x>gx-21&&R>G+10&&R>B+18&&G<158&&Math.abs(y-gy)>14&&y<pose[5][3]+5){
     pal=star;light=lum*1.48;
    }else if(B>R+37&&G>R+21){
     pal=steel;light=lum*1.08;
    }else if(B>R+4||y>by+15){
     pal=y>by?navy:blue;light=lum*(y>by?1.26:1.15);
    }else continue;
   }else{
    // The face and glasses remain the archer's own, even in the gold atlas.
    const dx=x-px,dy=y-py;
    if(dx>9&&dx<24&&dy>=9&&dy<=28&&R-G>20&&G>B+4)continue;
    if(dx>=31&&dx<80&&dy>Math.max(4-(dx-35)*.83,-14+(dx-57)*.52)&&
       dy<jaw&&!(dx<=39&&B>G*.79&&R<133))continue;
    if(head&&((dy>=-17&&dx>=8&&dx<=70&&dy<=Math.min(32,44-(dx-24)*.95))||B>G*.57)){
     pal=frost;light=(lum-17)*2.08+10;
    }else if(x<px+20&&y>py&&y<by+33&&B>G*.68&&R>G+4){
     pal=lilac;light=lum*2.0;
    }else if((R>B+12&&R>G+2)||y>by-20){
     const upper=y<py-3&&x>=px-41&&x<px+66;
     const wing=x<bx-23&&y>by;
     const bow=x>gx-15+(k===2&&y>by?-(y-by)*.55:0);
     pal=bow||upper||wing?steel:x>px+18&&y<by+6?pearl:blue;
     if(x>bx-9&&x<bx+14&&y>by+9)pal=blue;
     if(x<px-13&&y<py+55)pal=steel;
     if(y>by&&B>G*.85)pal=navy;
     light=Math.min(255,lum*(pal===steel?1.1:1.02));
    }else continue;
   }
   const u=Math.min(5.9999,Math.max(0,light/42.5)),j=u|0,f=u-j;
   for(let i=0;i<3;i++)data[n+i]=pal[j][i]+(pal[j+1][i]-pal[j][i])*f;
  }
  c.putImageData(image,pad,pad);
 }
 function line(c,path,stroke,w=2){
  c.strokeStyle=stroke;c.lineWidth=w;c.stroke(new Path2D(path));
 }
 function fill(c,path,color,edge=ink,w=2){
  const p=new Path2D(path);
  if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}
  c.fillStyle=color;c.fill(p);
 }
 function grad(c,x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
  return g;
 }
 function jewel(c,x,y,r){
  c.save();c.translate(x,y);c.scale(r/8,r/8);
  fill(c,'M0 -13 L9 -1 1 14 -9 -1Z',grad(c,0,-10,0,11,white,gold,'#b36d3b',gold),ink,3.4);
  fill(c,'M0 -10 L6 -1 0 10 -6 -1Z',grad(c,-4,-9,5,7,'#5943a7','#496ed5','#98c9ff'),null);
  fill(c,'M0 -10 L6 -1 -6 -1Z',ice,null);
  fill(c,'M-6 -1 L0 10 2 2Z','#333986',null);
  fill(c,'M0 -8 L0 10 -5 -1Z',white,null);
  c.restore();
 }
 function crown(c,x,y,evo){
  c.save();c.translate(x,y);c.rotate(-.17);
  const metal=grad(c,0,-30,0,19,white,gold,'#bd6643','#fff7bf');
  // Crescent haircomb with two carved wing feathers and a hanging teardrop.
  fill(c,'M-2 4 Q-17 6 -27 -13 Q-9 -9 -2 4Z',evo?ice:'#d2b6ff',ink,3);
  fill(c,'M-3 7 Q-13 13 -29 0 Q-13 -2 -3 7Z',evo?'#a194ff':'#9b80ee');
  line(c,'M-22 -9 L-5 2 M-21 3 L-9 6',white,1.8);
  if(evo){
   fill(c,'M-10 0 Q-27 -11 -26 -33 Q-11 -21 -10 0Z',metal,ink,3);
   fill(c,'M-12 -4 L-24 -28 -18 -8Z',white,null);
  }
  const moon='M7 -28 C-27 -24 -19 20 13 7 C-10 5 -12 -15 7 -28Z';
  fill(c,moon,metal,ink,4);line(c,'M3 -26 Q-14 -19 -11 -6',white,2.3);
  line(c,'M-9 9 Q-16 21 -11 34',ink,4);line(c,'M-9 9 Q-16 21 -11 34',gold,1.8);
  jewel(c,-10,32,4.5);jewel(c,4,-5,evo?8:7);
  c.restore();
 }
 function coat(c,x,y,k,evo){
  c.save();c.translate(x,y);
  // The front panels swing across the thigh, split aside for a drawn bow.
  const A=k===3;
  c.save();
  if(!evo){
   c.rotate([-.06,.37,.76,.12][k]);
   if(A)c.scale(1,.77);
   const silk=grad(c,0,-5,0,86,'#171738','#39276c','#574da5','#c0bfff');
   fill(c,'M-12 -4 Q-9 17 -31 64 L-3 85 14 66 Q8 31 9 0Z',silk,ink,4);
   fill(c,'M-9 12 L-12 58 -27 64Z','#9e8cdd',null);
   fill(c,'M0 16 L10 65 -3 75Z','#2e2560',null);
   line(c,'M-10 4 Q-13 36 -27 63 L-3 81 11 65 7 13',gold,2.8);
   line(c,'M-21 55 L-7 69 8 56 M-13 45 Q-18 57 -4 57 Q-11 54 -13 45',ice,2);
   jewel(c,-3,45,5);
  }else{
   c.rotate([-.06,.37,.73,.18][k]);
   fill(c,'M-10 -3 L-8 29 -11 55 0 67 11 56 7 28 10 0Z',grad(c,0,0,0,67,'#322363','#6252b6',ice),ink,3);
   line(c,'M-10 -1 L-7 25 -10 54 0 65 10 54 7 28 10 1',gold,2);
   line(c,'M-4 20 L0 30 4 20 M-7 48 L0 56 7 48',white,2);
   jewel(c,0,38,6);
  }
  c.restore();
  // Woven belt and contrasting moon buckle.
  c.rotate(k===2?.44:k===1?.22:A?.06:.03);
  fill(c,'M-23 -8 Q-4 -1 18 -8 L22 4 Q-8 12 -24 4Z',evo?'#302059':'#473486',ink,3);
  line(c,'M-22 -7 Q-5 0 18 -7 M-23 2 Q-5 10 20 2',gold,2);
  jewel(c,0,0,7);
  c.restore();
 }
 function collar(c,x,y,k,evo){
  c.save();c.translate(x,y);
  c.rotate(k===2?.29:k===1?.2:0);
  if(!evo){
   fill(c,'M-33 -19 Q-26 -4 -5 3 L1 21 16 0 13 -12 0 -1 Q-16 -18 -33 -19Z',grad(c,-29,-16,19,1,'#8275c1','#493389','#151537'),ink,4);
   line(c,'M-30 -17 Q-8 -10 0 4 L14 -10 M-28 -11 Q-15 0 -6 1 L0 14',gold,2.2);
  }else{
   fill(c,'M-29 -15 L-5 -4 13 -15 8 0 0 8 -17 1Z',grad(c,0,-12,0,5,'#fbfafc','#6d93e9','#312057'),ink,3);
   line(c,'M-27 -14 L-4 -2 12 -12',gold,2.7);
  }
  jewel(c,-2,2,evo?7.5:6.4);
  c.restore();
 }
 function bow(c,pose,evo,k){
  const [,,,,[x,y],[a,b,d,e,m,n,p,q]]=pose;
  const sheen=grad(c,0,b,0,e,'#fff9d6',gold,'#a06136',white,'#e9ac45',white);
  // New crescent limbs wrap around the original energy crystals. Their
  // concave side stays clear of both the grip and the nocked shaft.
  for(const [X,Y,U,V,sign] of [[a,b,m,n,-1],[d,e,p,q,1]]){
   const offset=evo?31:22;
   const tx=X-(evo?16:7),ty=Y+sign*(evo?10:7);
   const r=x+(evo?9:6),t=y+sign*14;
   const arc='M'+tx+' '+ty+' Q'+(U+offset+16)+' '+(Y-sign*21)+' '+r+' '+t+' Q'+(U+offset-7)+' '+(Y-sign*20)+' '+tx+' '+ty+'Z';
   fill(c,arc,sheen,ink,3.3);
   fill(c,'M'+r+' '+t+' L'+(x+18)+' '+(y+sign*19)+' '+(x+4)+' '+(y+sign*11)+' '+(x-6)+' '+(y+sign*12)+'Z',gold,ink,2);
   line(c,'M'+tx+' '+ty+' Q'+(U+offset+13)+' '+(Y-sign*22)+' '+r+' '+t,white,1.6);
   line(c,'M'+(x+1)+' '+(y+sign*14)+' Q'+(U+5)+' '+V+' '+(X-2)+' '+Y,ice,2.5);
   line(c,'M'+(X-1)+' '+Y+' L'+tx+' '+ty,white,2.5);
   jewel(c,U,V,evo?9:7);
   if(evo){
    c.save();c.translate(U,V);c.scale(1,-sign);
    fill(c,'M3 1 Q18 0 26 -23 L7 -12Z',grad(c,0,0,20,-21,'#55409c','#9bdfff',white),ink,2);
    line(c,'M5 -3 L22 -18',ice,2);
    c.restore();
   }
  }
  if(k===3){
   const y0=evo?121:102;
   line(c,'M115 '+y0+' L248 '+y0,white,2.6);
   fill(c,'M225 '+(y0-10)+' L254 '+y0+' 225 '+(y0+10)+' 234 '+y0+'Z',ice,ink,3);
   line(c,'M228 '+(y0-7)+' L249 '+y0+' 236 '+y0,white,2);
  }
 }
 function make(im,r,k,evo){
  const id=k+(evo?4:0),pose=poses[id],[[px,py],,[cx,cy],[bx,by]]=pose;
  const layer=document.createElement('canvas'),w=r[2],h=r[3];
  layer.width=w+pad*2;layer.height=h+pad*2;
  const c=layer.getContext('2d');
  c.drawImage(im,...r,pad,pad,w,h);
  dye(c,pose,k,evo,w,h);
  c.translate(pad,pad);c.lineJoin='round';c.lineCap='round';
  collar(c,cx,cy,k,evo);coat(c,bx,by,k,evo);
  crown(c,px,py,evo);bow(c,pose,evo,k);
  // Downsample once in high quality. This keeps tiny temple filigree
  // stable in the street camera even when its canvas uses nearest-neighbour.
  const half=document.createElement('canvas');
  half.width=Math.ceil(layer.width*.5);half.height=Math.ceil(layer.height*.5);
  const pen=half.getContext('2d');
  pen.imageSmoothingQuality='high';pen.drawImage(layer,0,0,half.width,half.height);
  return cache[id]={layer,half,im,pose};
 }
 function train(c,pose,evo,k,time){
  const [[px,py],,,[bx,by]]=pose;
  const flight=k===1||k===2;
  // A broad, forked silk train and a floating band beneath the hairpin.
  // The crest of each starts at its clasp and rolls back towards the hem.
  for(let j=0;j<2;j++){
   const x=j?bx-12:px+7,y=j?by-3:py+4,rad=j?12:8;
   const dx=x+(j?28:17),dy=j?(flight?14:60):(flight?28:73);
   const phase=time*(flight?5:3.1)+j*2.15;
   c.save();c.translate(x,y);
   const top=new Path2D(),band=new Path2D(),seam=new Path2D();
   const ys=[],ls=[];
   for(let i=0;i<=16;i++){
    const f=i/16,a=phase-f*6.4;
    const lift=f*(flight?17:12)*Math.sin(a);
    const m=dy*f+lift+Math.sin(f*6.4)*(j?7:-11);
    const th=rad*Math.min(1,4*f)*(1.2+.28*Math.sin(a+2)-f*.46);
    const u=-dx*f;
    top.lineTo(u,m-th);
    band.lineTo(u,m-th);
    seam.lineTo(u,m+th-3);
    ys.push(m+th);ls.push(u);
   }
   band.lineTo(ls[14],ys[14]-6);
   for(let i=16;i>=0;i--)band.lineTo(ls[i]+(i>11?(i-11)*1.35:0),ys[i]+(i>14?(i-14)*3:0));
   band.closePath();
   c.lineJoin='round';
   c.lineWidth=3;c.strokeStyle=ink;c.stroke(band);
   c.fillStyle=grad(c,0,0,-dx,dy,'#342162','#7260bd',j?'#594690':'#2663b2',evo?ice:'#e9dfff');c.fill(band);
   c.strokeStyle=j?gold:ice;c.lineWidth=2.8;c.stroke(top);
   c.clip(band);c.strokeStyle='#edf4ffac';c.lineWidth=1.8;c.stroke(seam);
   c.restore();
  }
 }
 function paint(c,{im,r,k,evo,w,h,anchor,time=0,still=false}){
  const id=k+(evo?4:0);
  const {layer,half,pose}=cache[id]?.im===im?cache[id]:make(im,r,k,evo);
  c.save();c.translate(-w*anchor,-h);c.scale(w/r[2],h/r[3]);
  train(c,pose,evo,k,still?0:time);
  c.imageSmoothingEnabled=true;
  const transform=c.getTransform();
  const halfSize=transform.c*transform.c+transform.d*transform.d<.25;
  c.drawImage(halfSize?half:layer,-pad,-pad,layer.width,layer.height);
  c.restore();
  return true;
 }
 globalThis.Q83Moon={paint};
})();
