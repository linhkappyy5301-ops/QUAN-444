/* Quận 444 · Vào phố
 * The shopfront plate stops at the curb. Only the perspective stage paints the street.
 * Painting coordinates below use a 1080 x 432 reference, independent of device width.
 */
(() => {
'use strict';
const sat=x=>x<0?0:x>1?1:x;
const canvas=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
function wash(c,x,y,w,h,stops){
 const g=c.createLinearGradient(0,y,0,y+h);
 for(const [f,v] of stops)g.addColorStop(f,v);
 c.fillStyle=g;c.fillRect(x,y,w,h);
}
function halo(c,x,y,w,h,col){
 const a=c.createRadialGradient(0,0,0,0,0,1);
 a.addColorStop(0,col);a.addColorStop(1,col.slice(0,7)+'00');
 c.save();c.translate(x,y);c.scale(w,h);c.fillStyle=a;c.fillRect(-1,-1,2,2);c.restore();
}
// Silhouette of the bridge and the tall buildings. Keep edge lighting and windows
// when replacing the blue hour sky with high sun, white clouds and mist.
const city=[[0,133],[34,143],[88,173],[123,197],[151,196],[184,203],[201,192],[240,183],[262,169],[280,167],[299,184],[364,184],[379,175],[384,132],[395,93],[405,86],[413,130],[417,133],[421,177],[465,181],[488,184],[508,187],[515,152],[545,148],[550,181],[573,180],[605,194],[613,172],[644,168],[648,183],[661,182],[663,164],[679,150],[687,155],[688,185],[748,192],[805,189],[875,190],[885,168],[924,161],[933,190],[989,184],[997,167],[1009,172],[1025,189],[1063,181],[1080,198]];
function skyline(w){
 const profile=new Float32Array(w);
 let k=1;
 for(let i=0;i<w;i++){
  const x=i*1080/w;
  while(city[k][0]<x)k++;
  const [u,v]=city[k-1],[s,t]=city[k];
  profile[i]=v+(t-v)*(x-u)/(s-u);
 }
 return profile;
}
// Retain source brushwork and highlights. Daylight curves vary by material:
// sunlit masonry, air, water, and leafy shadows have different black points.
const curve=Array.from({length:256},(_,i)=>255*(i/255)**.63);
function daylight(c,w,h,id,zone){
 const frame=c.getImageData(0,0,w,h),p=frame.data;
 const roof=id===1?skyline(w):null;
 for(let j=0,q=0;j<h;j++){
  const y=j*432/h,skyHigh=sat(y/204),surface=sat((y-(id===1?257:224))/13);
  for(let i=0;i<w;i++,q+=4){
   const x=i*1080/w,r=p[q],g=p[q+1],b=p[q+2],R=curve[r],G=curve[g],B=curve[b];
   let u,v,z;
   if(id===0){
    const alley=sat((x-499)/59)*sat((657-x)/70);
    const shade=sat((y-152)/81),sun=(1-shade*.49)*(.82+.18*sat((x+y*.6-60)/108));
    const heat=sat((r-b)/147)*sat((r-119)/116);
    const glow=alley*sat((g+b-r)/110)*(1-sat((y-129)/188));
    u=10+R*(1.01+.24*sun)+glow*108-heat*22;
    v=28+G*(.96+.15*sun)+glow*80+heat*17;
    z=42+B*.89+glow*52+heat*36;
    if(zone===3){u+=9;v+=3;z-=6}
    if(zone===4){u-=12;v+=6;z+=13}
   }else if(id===1){
    const air=sat((roof[i]-y+5)/12);
    const cloud=sat((g*.79+b*.17+r*.04-34)/113);
    const mist=sat((222-y)/48),cool=sat((b-r+9)/40);
    const sea=surface*cool,lit=sat((r-b)/120);
    u=18+R*.89+mist*38+sea*30+lit*6;
    v=33+G*.94+mist*28+sea*52+lit*17;
    z=31+B*.85+mist*15+sea*22+lit*28;
    if(surface&&y>283){
     const sheen=sat((y-283)/14)*surface;
     u+=(v-u)*.16*sheen;v+=(z-v)*.13*sheen;z+=14*sheen;
    }
    if(air>0){
     const halo=sat(1-((x-721)**2+(y-63)**2)/32200);
     u+=(56+cloud*154+skyHigh*51+halo*54-u)*air;
     v+=(148+cloud*77+skyHigh*25+halo*30-v)*air;
     z+=(207+cloud*33+skyHigh*7+halo*9-z)*air;
    }
   }else{
    const air=sat((g-r-16)/59)*sat((g-52)/48)*(1-surface);
    const sun=sat((g-r+5)/42)*(1-surface);
    const cool=sat((g-r+8)/35)*surface;
    u=4+R*1.05+air*62+cool*34+sun*17;
    v=15+G+air*20+cool*49+sun*14;
    z=23+B*.89+air*58+cool*63+sun*3;
   }
   p[q]=u;p[q+1]=v;p[q+2]=z;
  }
 }
 c.putImageData(frame,0,0);
}
// Cache a single active setting, with the river sky shared between street and wharf.
let paintKey='',shopPlate,riverPlate,treePlate;
function plate(img,id,day,zone,props){
 const w=1620,h=648;
 const sheet=canvas(w,h),c=sheet.getContext('2d',{willReadFrequently:true});
 c.drawImage(img,0,0,w,h);
 if(id===0&&props&&zone>=3){
  // Rebuild the other two streets with the facades from the overhead map.
  // The side wall of each axonometric sprite is cropped for a front view.
  c.save();c.scale(1.5,1.5);
  const facade=(i,sx,sy,sw,sh,x,y,w,h)=>{
   const img=props[i];if(!img?.width)return;
   c.fillStyle='#182932';c.fillRect(x+11,y+12,w-18,h-15);
   c.drawImage(img,sx,sy,sw,sh,x,y,w,h);
  };
  if(zone===3){
   facade(11,0,78,276,238,13,160,232,181);
   facade(10,3,7,197,360,851,3,222,339);
  }else{
   facade(10,3,7,197,360,13,2,229,340);
   facade(8,0,22,298,271,235,168,255,174);
   facade(9,0,21,262,314,835,2,245,340);
  }
  c.restore();
 }
 if(day)daylight(c,w,h,id,zone);
 c.scale(1.5,1.5);
 if(id===1){
  if(day){
   halo(c,721,63,177,160,'#fff6c19c');
   halo(c,721,63,54,54,'#fffdd9ec');
   c.beginPath();c.arc(721,63,28,0,Math.PI*2);c.fillStyle='#fffcec';c.fill();
   wash(c,0,70,1080,208,[[0,'#ffe4b400'],[.63,'#ffe7c639'],[1,'#ffb06e00']]);
   halo(c,723,266,229,73,'#fff1c760');
  }else halo(c,722,63,140,119,'#ffe2a72b');
 }else if(id===2&&day){
  halo(c,566,112,340,249,'#fff1a934');
  halo(c,783,196,300,100,'#ffebb628');
 }
 return sheet;
}
function wire(c,x,y,x2,y2,sag,color,size){
 c.strokeStyle=color;c.lineWidth=size;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)*.5,(y+y2)*.5+sag,x2,y2);c.stroke();
}
// TV aerials, ribbed stainless water tanks and bundled telephone lines are
// silhouetted against a slower layer of distant clouds.
function rooftops(c,day,zone){
 const dark=day?'#345366':'#081829',rim=day?'#9abfc4':'#234758';
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const offset=zone===4?-75:zone===3?50:0;
 for(let x of [179+offset,874+offset]){
  rect(x-9,-49,4,59,dark);rect(x+17,-48,4,59,dark);
  rect(x-16,-20,42,5,dark);
  rect(x-8,-65,23,8,dark);
  const steel=c.createLinearGradient(x-14,0,x+25,0);
  for(const [k,col] of [[0,dark],[.25,rim],[.44,dark],[.9,rim],[1,dark]])steel.addColorStop(k,col);
  rect(x-14,-60,39,42,steel);
  for(let y=-61;y<-20;y+=7){rect(x-15,y,41,2,dark);rect(x-15,y+2,41,1,rim)}
 }
 for(let [x,y] of [[87,-83],[462,-55],[772,-98],[978,-40]]){
  x+=offset;rect(x,y,2,108,dark);rect(x+1,y,1,102,rim);
  for(let j=0;j<3;j++){
   rect(x-24,y+j*11+2,48,1.6,dark);
   for(let k=0;k<6;k++)rect(x-23+k*8,y+j*11,1.4,6,dark);
  }
  wire(c,x,y+25,x+35,12,6,dark,.9)
 }
 for(const [x,y,x1,y1] of [[0,-44,300,-87],[300,-87,1032,-41],[1032,-41,1080,-44]]){
  for(let k=0;k<5;k++)wire(c,x,y+k*6,x1,y1+k*6,13+(x1-x)*.055+(k%2)*9,dark,k===0?2.3:1);
 }
 for(const [x,y] of [[300,-87],[1032,-41]]){
  rect(x-3,y-9,6,144,dark);rect(x+2,y,1,122,rim);
  for(let i=0;i<3;i++){
   rect(x-13,y+i*11,26,3,dark);
   for(const u of [x-10,x+7]){rect(u,y+i*11-5,3,5,dark);rect(u,y+i*11-4,3,1,rim)}
  }
 }
}
function nameboard(c,x,y,w,h,title,day,color){
 c.fillStyle='#090f1cc4';c.fillRect(x-1,y+1,w+2,h+2);
 c.fillStyle=color;c.fillRect(x,y,w,h);
 c.strokeStyle=day?'#fff4bc':'#f6c188';c.lineWidth=.9;c.strokeRect(x+2,y+2,w-4,h-4);
 c.textAlign='center';c.textBaseline='middle';c.font='bold '+(h*.57)+'px BangDo444,"DejaVu Sans", Arial, sans-serif';
 c.fillStyle=day?'#fff2bd':'#ffda92';globalThis.V10Ink.title(c,title,x+w/2,y+h*.55,w-10);
 c.fillStyle='#2f1c2060';
 for(let j=0;j<92;j++)c.fillRect(x+(j*37.17)%w,y+(j*17.43)%h,1+(j%3),.7);
 for(const u of [x+3,x+w-4])for(const v of [y+3,y+h-4])c.fillRect(u,v,1.4,1.4);
}
function shops(img,day,zone,props){
 const shop=plate(img,0,day,zone,props);
 const d=shop.getContext('2d');
 // Feather the gap in the skyline so the parallax cloud layer continues down
 // behind the tower, without truncating it at a rooftop or crossing any wire.
 d.save();d.globalCompositeOperation='destination-out';
 wash(d,541,0,74,68,[[0,'#000'],[.16,'#000'],[1,'#0000']]);d.restore();
 const out=canvas(1620,678),c=out.getContext('2d');
 c.scale(1.5,1.5);c.translate(0,110);
 rooftops(c,day,zone);
 c.save();
 c.beginPath();
 // Opening above the alley blends into the distant city. The old foreground
 // (an entire second street and its reflections) is outside this clipping path.
 for(const [x,y] of [[0,12],[27,12],[31,5],[42,0],[196,0],[216,-4],[253,1],[505,1],[523,31],[541,57],[541,3],[615,3],[617,56],[636,48],[647,6],[653,0],[817,0],[829,6],[1079,5],[1080,342],[0,342]])c.lineTo(x,y);
 c.closePath();c.clip();
 c.drawImage(shop,0,0,1080,432);
 c.restore();
 for(const [x,w,y] of [[0,31,12],[32,166,1],[256,247,0],[651,167,1],[827,253,5]]){
  c.fillStyle=day?'#614438':'#151d29';c.fillRect(x,y,w,5);
  c.fillStyle=day?'#ffd091':'#34617a';c.fillRect(x,y,w,1);
  for(let i=x;i<x+w;i+=5){c.fillStyle=day?'#b78b65':'#293746';c.fillRect(i,y+1,2,4)}
 }
 // Break the join between different blocks with a cast-down rainwater pipe.
 c.fillStyle=day?'#31475a':'#07101e';c.fillRect(0,12,6,330);
 c.fillStyle=day?'#8fa8aa':'#2c4952';c.fillRect(3,12,2,330);
 for(let y=22;y<337;y+=59){c.fillStyle='#181f27';c.fillRect(0,y,8,4)}
 if(zone===3){
  nameboard(c,278,209,101,33,'BÁNH MÌ',day,'#883628');
  nameboard(c,713,221,92,31,'CÀ PHÊ',day,'#123f48');
 }else if(zone===4){
  nameboard(c,282,171,184,31,'CƠ KHÍ • SỬA XE',day,'#134258');
  nameboard(c,889,205,123,31,'GIỮ XE',day,'#9a3825');
 }
 wash(c,0,196,1080,146,[[0,'#0a183300'],[.61,day?'#19354b1e':'#0a153128'],[1,day?'#14294572':'#08153191']]);
 return out;
}
function street(c,{W,H,plane,camX,zoom,day,zone}){
 const size=(zone===4?1.09:zone===3?.91:.988)*(1+(zoom-1)*.57);
 const w=1080*size,h=452*size;
 const top=plane-342*size;
 const skyH=Math.max(220,top+161*size);
 const sw=Math.max(W+312,skyH*4.55);
 const sx=Math.max(W-sw,Math.min(0,(W-sw)*.5-camX*.11));
 c.drawImage(riverPlate,0,0,riverPlate.width,riverPlate.height*.496,sx,0,sw,skyH);
 wash(c,0,0,W,skyH,[[0,day?'#13354f00':'#08162c00'],[.7,day?'#ffe6c445':'#32435d27'],[1,day?'#b4d8de9b':'#172b457d']]);
 const x=W*.5-(zone===3?308:zone===4?786:554)*size-camX*size*.555;
 for(let left=x+Math.floor(-x/w)*w;left<W;left+=w)c.drawImage(shopPlate,left,plane-h+.5,w+.5,h);
}
function riverside(c,{area,W,H,plane,camX,zoom,t,day,reduce,portrait,low}){
 const pier=area===1,img=pier?riverPlate:treePlate;
 const h=Math.max(Math.min(W*.414,H*.84),H*(portrait?.722:.731),plane*1.14)*(1+(zoom-1)*.18);
 const w=Math.max(W,h*2.5);
 const offset=portrait?(pier?.592:.437):.5;
 const x=Math.min(0,Math.max(W-w,W*.5-w*offset-camX*(portrait?.092:.145)));
 const y=Math.min(0,plane-(pier?Math.max(h*.686,Math.min(h*.744,plane+h*.052)):h*.716));
 c.drawImage(img,x,y,w,h);
 const start=pier?.677:.553;
 if(!reduce){
  const n=low?14:36;
  for(let i=0;i<n;i++){
   const a=i*1.85,b=(i*.3117)%1;
   const v=start+.213*b,sy=y+v*h;
   if(sy>=plane)continue;
   c.drawImage(img,0,img.height*v,img.width,2.1,x+Math.sin(t*(1.2+b)+a)*2.8,sy,w,h/img.height*2.1);
   c.globalAlpha=.22+.21*Math.sin(t*2+a);
   c.fillStyle=day?'#fffcde':'#ffe699';c.fillRect(w*((i*.6367)%1)+x+Math.sin(t*1.8+a)*3,sy,4+11*b,1.2);
   c.globalAlpha=1;
  }
 }
 const color=day?(pier?'#16354c':'#0a3b38'):(pier?'#06142b':'#010f21');
 wash(c,0,0,W,plane,[[0,color+(day?'08':'30')],[.54,color+(day?'00':'25')],[1,color+(day?'60':'71')]]);
}
function backdrop(c,s){
 const {area,day,zone=0,pics,W,plane}=s;
 if(area<0||area>2||!pics?.[area]?.width||!pics[1]?.width||!Number.isFinite(plane)||plane<1)return false;
 const key=Number(!!day)+'/'+(area===0?zone:'wharf');
 if(key!==paintKey){
  if(!paintKey||paintKey[0]!==key[0])riverPlate=treePlate=null;
  shopPlate=null;
  paintKey=key;
 }
 if(area!==2&&!riverPlate)riverPlate=plate(pics[1],1,day,0);
 if(area===0&&!shopPlate)shopPlate=shops(pics[0],day,zone,s.streetProps);
 if(area===2&&!treePlate)treePlate=plate(pics[2],2,day,0);
 c.save();
 c.beginPath();c.rect(0,0,W,plane+1);c.clip();
 if(area===0)street(c,s);else riverside(c,s);
 c.restore();
 return true;
}
window.QPho991={backdrop};
})();
