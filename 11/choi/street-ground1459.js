/* Candidate only — the existing native facade already has hand-ink stone
   painted underneath its curb. Rectify that approved pigment into a
   world-space street atlas; no new facade/actor/collision/road geometry. */
(()=>{'use strict';
const G=globalThis;
const valid=z=>z===0||z===3||z===4;
const crop={0:619,3:552,4:622};
let builds=0,ms=0;
// 14.7.9: khắc theo lát (generator) để ai cần thì chia nhỏ ra nhiều nhịp. Tấm nhám đối xứng nên chỉ tính một nửa rồi lật.
function* stone(c,W,H,zone,day,img){
 const started=performance.now();
 if(!valid(zone)||!img?.naturalWidth)return false;
 // c is set to 2x atlas resolution (same world dimensions). The approved
 // foreground print uses perspective; rectify row varying widths to the
 // native deck plane. Each source image is sampled in two mirrored spans
 // for continuity at the outer period and across camera movement.
 const iw=img.naturalWidth,ih=img.naturalHeight,cut=crop[zone]*ih/900;
 const wide=Math.round(W*2),high=Math.round(H*2),plate=document.createElement('canvas'),nua=wide/2;plate.width=nua;plate.height=high;
 const p=plate.getContext('2d',{willReadFrequently:true});p.imageSmoothingEnabled=true;p.imageSmoothingQuality='high';
 const near=ih-5,edge=cut+4;
 // Source y follows the handpainted perspective rows: compressed at the
 // wall, progressively broader toward the player; atlas z spacing remains.
 for(let y=0;y<high;y+=2){
  const f=y/(high-1),v=Math.pow(f,1.32);
  const sy=edge+v*(near-edge),dx=iw*(.13*(1-v)),sw=iw-2*dx;
  p.drawImage(img,dx,sy,sw,1.7,0,y,nua,2);
 }
 yield;
 // Use material pigment from the approved printed floor without retaining
 // its baked facade light or perspective seam. Build native angular blocks
 // in the exact rectified atlas coordinates, then apply only the high-
 // frequency scratch texture. The camera still owns all perspective.
 // Đọc và trả điểm ảnh theo dải: đọc cả tấm một lần là một cú khựng.
 const DAI=126,im=p.createImageData(nua,high),d=im.data,raw=new Float32Array(nua*high);
 for(let y=0;y<high;y+=DAI){d.set(p.getImageData(0,y,nua,Math.min(DAI,high-y)).data,y*nua*4);yield}
 for(let i=0,j=0;i<d.length;i+=4,j++)raw[j]=d[i]*.28+d[i+1]*.57+d[i+2]*.15;
 yield;
 for(let y=0;y<high;y++){if(y%84===83)yield;for(let x=0;x<nua;x++){
  const j=y*nua+x,i=j*4;
  let avg=raw[j]*2+raw[y*nua+Math.max(0,x-5)]+raw[y*nua+(x+5<nua?x+5:2*nua-x-6)]+raw[Math.max(0,y-5)*nua+x]+raw[Math.min(high-1,y+5)*nua+x];
  avg/=6;const delta=Math.max(-11,Math.min(11,(raw[j]-avg)*1.15));
  d[i]=d[i+1]=d[i+2]=128+delta*2.1;d[i+3]=255;
 }}
 for(let y=0;y<high;y+=DAI){p.putImageData(im,0,0,0,y,nua,DAI);yield}
 let seed=4441459+zone*6789;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const fill=['#45372b','#3e382d','#4c4033','#39362d','#474034','#44392e'];
 const dark=['#302822','#302c24','#302a23'];
 const dry=zone===4?'#9c683e':zone===3?'#9b7650':'#887759';
 function line(a,y,b,z,w,col){c.beginPath();c.moveTo(a,y);c.lineTo(b,z);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 c.save();c.lineJoin='round';c.lineCap='round';c.fillStyle='#211c17';c.fillRect(0,0,W,H);
 for(let y=-12,row=0;y<H;row++){
  const h=27+rnd()*14;
  for(let x=-40-(row%2)*22;x<W;){
   let w=42+rnd()*51;
   const l=x+.7,r=x+w-.8,t=y+.7,b=y+h-.7;
   const pth=new Path2D();
   pth.moveTo(l,t+2.7+rnd()*2.2);pth.lineTo(l+3.3+rnd()*4,t);
   pth.lineTo(r-4.5-rnd()*3.7,t+rnd()*1.25);pth.lineTo(r,t+3.4);
   pth.lineTo(r-.6,b-3.4);pth.lineTo(r-3.5-rnd()*3.5,b);
   pth.lineTo(l+3,b-.7);pth.lineTo(l,b-3.4-rnd()*2);pth.closePath();
   c.fillStyle=fill[Math.floor(rnd()*fill.length)];c.fill(pth);
   c.strokeStyle='#181512';c.lineWidth=1.12;c.stroke(pth);
   c.save();c.clip(pth);
   // One light-facing facet and one dark bevel, aligned to the rigid
   // corners. No airbrushed bevel or glowing edges on every tile.
   if(rnd()<.74){
    const ridge=Math.max(l+11,r-21-rnd()*15);
    c.beginPath();c.moveTo(l+3,t+2);c.lineTo(r-5,t+2);c.lineTo(ridge,t+7+rnd()*2);c.lineTo(l+12,t+6);c.closePath();
    c.fillStyle='#76614b40';c.fill();
   }
   c.beginPath();c.moveTo(l+5,b-4);c.lineTo(r-5,b-3);c.lineTo(r-7,b);c.lineTo(l+5,b);c.closePath();c.fillStyle=dark[Math.floor(rnd()*dark.length)];c.fill();
   if(rnd()<.48)line(l+8,t+2.7,l+10+rnd()*(w*.6),t+2.6,.75,dry+'64');
   if(rnd()<.42)line(l+1.9,t+9,l+1.9,t+11+rnd()*10,.6,dry+'53');
   // Scuffed ink clusters on variable corners. Low-contrast, constrained
   // to one stone; the palette echoes Boss V3 hatching.
   const edge=rnd()>.5?-1:1,baseX=edge>0?l+8:r-8,baseY=t+7+rnd()*8;
   for(let n=0;n<4+Math.floor(rnd()*7);n++){
    const xx=baseX+edge*(n*2.2+rnd()*3),yy=baseY+rnd()*(h*.42);
    line(xx,yy,xx+edge*(1.7+rnd()*3.8),yy+2.7+rnd()*3.2,.44+rnd()*.45,n%4===0?dry+'43':'#1b171350');
   }
   if(rnd()<.23){const xx=l+w*.3+rnd()*w*.22,yy=t+1;
    c.beginPath();c.moveTo(xx,yy);c.lineTo(xx-3,yy+6);c.lineTo(xx+1,yy+9);c.lineTo(xx-6,yy+16);c.strokeStyle='#211a15';c.lineWidth=.82;c.stroke();
    line(xx-3,yy+6,xx-9,yy+9,.65,'#211a15');
   }
   c.restore();
   x+=w;
  }
  y+=h;yield;
 }
 // Printed material tooth from the original facade stone, without
 // copied joints, reflected lamps or photo-like gloss.
 c.globalCompositeOperation='overlay';c.globalAlpha=.57;c.drawImage(plate,0,0,nua,high,0,0,W/2,H);
 c.save();c.translate(W,0);c.scale(-1,1);c.drawImage(plate,0,0,nua,high,0,0,W/2,H);c.restore();G.Q37Nha?.(plate);
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 if(!day){c.fillStyle='#14141146';c.fillRect(0,0,W,H)}
 c.restore();builds++;ms=performance.now()-started;
 return true;
}
const pools=[];
function pool(c,hue){
 const g=c.createRadialGradient(0,0,.05,0,0,1);
 g.addColorStop(0,'rgba('+hue+',1)');g.addColorStop(.42,'rgba('+hue+',.48)');g.addColorStop(1,'rgba('+hue+',0)');return g;
}
function shine(c,{W,H,plane,day,t,reduce,lights}){
 if(!Array.isArray(lights)||!lights.length)return;
 c.save();c.beginPath();c.rect(0,plane,W,H-plane);c.clip();
 // Every source x derives from the actual mural crop & mirrored tile
 // register. Small soft, downward-shaped pools reveal the original
 // pigment; no free-standing scan bar or repeated row of glints.
 c.globalCompositeOperation='screen';
 for(let i=0;i<lights.length;i++){
  const l=lights[i],x=l.x;
  if(x<-135||x>W+135)continue;
  const y=plane+(H-plane)*.125,rx=Math.max(22,Math.min(W*.08,l.scale*45)),ry=Math.min((H-plane)*.34,l.scale*75);
  const alive=reduce?1:.91+.09*Math.sin(t*.88+l.seed*1.61);
  const opacity=(day?.19:.26)*(l.power||1)*alive;
  c.save();c.translate(x,y);c.scale(rx,Math.max(18,ry));
  c.globalAlpha=opacity;c.fillStyle=pools[+!!l.green]??=pool(c,l.green?'139,175,102':'230,163,76');c.fillRect(-1,-1,2,2);c.restore();
 }
 c.restore();
}
G.QStreetGround1459={valid,stone,shine,get stats(){return{builds,ms}}};
})();
