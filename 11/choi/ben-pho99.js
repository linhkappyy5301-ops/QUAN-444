/* QUẬN 444 • Bến đò lúc nửa đêm
 * Perspective stage, characters and illustrations from Chuyến đò 0 giờ.
 * Private drawing functions keep both games' animation clocks independent.
 */
(() => {
'use strict';
let deck, floor, drawEnemy, lat, dungDa;
const depth=468;
const streetImages=[];
function localArt(src){
 const image=new Image();
 streetImages.push(new Promise(resolve=>{image.onload=image.onerror=resolve}));
 image.decoding='async';image.src='assets/'+src+'.webp';
 return image;
}
// Same cast and costume atlases as the main island. 0..7 follow the
// original street, then Tín, Ông Băng and Dì Hạnh. 11/12 are An and Mi.
const citizens=['chu-bay','co-tu','ong-sau','hoa','bac','ba-ve-chai','be-ti','anh-dai',2,4,5,'reu',3].map(file=>
 localArt(typeof file==='number'?'ghost/npc'+file:'saigon444/npc/'+file+'-motion'));
const propNames=['oc','ban-ghe','bep-than','banh-mi','thung-dau','xe-may','rao','chot-bao-ve','sua-xe','bai-xe','nha-pho','com-tam'];
const streetProps=propNames.map(file=>localArt('saigon444/props/'+file));
const art=window.QDoArt={}, pics=[], names=['market','river','tree','props'];
let loaded=false, stage=null, target=null;
const ready=Promise.all(streetImages.concat(names.map(name=>new Promise((resolve,reject)=>{
 const img=art[name]=new Image();
 pics.push(img);
 img.onload=()=>resolve(img);
 const wall=name==='tree'?'drain':name==='market'?'market':null;
 const failed=()=>reject(new Error('Không tải được cảnh '+name));
 // The alternate path holds the same print. Never substitute another district.
 img.onerror=wall?()=>{img.onerror=failed;img.src='ben-art99/'+name+'.webp?v=1402'}:failed;
 img.src=wall?'v10-private/'+wall+'.webp?v=1402':'ben-art99/'+name+'.webp';
})))).then(()=>{loaded=true;return art});
ready.catch(()=>{});


/* Phường Rỉ Sét • a perspective ground plane. All texture work is done once per
   location, in world coordinates. Each frame only the visible bands are
   projected, using the same vanishing point as the people and scenery. */
(() => {
  'use strict';
  const N = 1536, M = 504, pitch = 2, farZ = -325, period = N * pitch;
  const maps = [],inkMaps=new Map();
  function* surface(area,day=false,zone=area) {
    const wood = area !== 0, water = area === 2;
    const cv = document.createElement('canvas');
    cv.width = N; cv.height = M;
    // 14.7.9: không ai đọc lại tấm này; để nó nằm trên GPU thì mỗi khung không phải chép lại.
    const g = cv.getContext('2d');
    const img = g.createImageData(N,M), px = img.data;
    let seed=238873 + area*411;
    function rnd(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; }
    // Periodic noise bands give the puddles irregular, pixel-stepped edges.
    const grain = Float32Array.from({length:65536},()=>rnd()-.5);
    const field = (x,y) => {
      const ix=x|0, iy=y|0, u=x-ix,v=y-iy;
      const p=(iy*256+ix)&65535;
      return (grain[p]*(1-u)+grain[(p+1)&65535]*u)*(1-v)
         +(grain[(p+256)&65535]*(1-u)+grain[(p+257)&65535]*u)*v;
    };
    let plank = -1, top=0, base=0, cursor=0;
    const slab = new Float32Array(N), crack = new Float32Array(N);
    const phase = new Float32Array(N), nail = new Uint8Array(N);
    const edge = new Float32Array(N), age = new Float32Array(N);
    const lamps = new Float32Array(N), moon = new Float32Array(N);
    // Broad indirect sources behind the playable strip, far below the key lights.
    for(let i=0;i<N;i++) {
      lamps[i]=Math.pow(.5+.5*Math.sin(i*Math.PI*2/N*7+.82*Math.sin(i*Math.PI*2/N*11)+.2),6);
      moon[i]=Math.pow(.5+.5*Math.cos(i*Math.PI*2/N*4+1.8),4);
      phase[i]=Math.sin(i*Math.PI*2/N*7)+.56*Math.sin(i*Math.PI*2/N*5);
    }
    for(let y=0;y<M;y++){
      if(y&&y%24===0)yield;
      if(y>=base){
        plank++;
        top=y; base+=wood?19+Math.floor(rnd()*9):31+Math.floor(rnd()*14);
        const offset=(rnd()*N)|0;
        let i=0;
        while(i<N){
          let len = Math.floor(wood ? 120+rnd()*165 : 48+rnd()*34);
          if(i+len+(wood?100:42)>N)len=N-i;
          const tone=rnd()*12-5, knot=18+rnd()*(len-36), split=1+rnd()*5, wear=rnd();
          for(let j=0;j<len;j++){
            const k=(i+j+offset)%N, d=Math.min(j,len-j-1);
            edge[k]=d; age[k]=wear;
            slab[k]=tone;
            crack[k]=Math.max(-9,Math.min(9,(j-knot)/split));
            nail[k]=wood && (d===4||d===5) ? d-3 : 0;
          }
          i+=len;
        }
      }
      const row=y-top, dist=Math.min(row,base-y-1);
      const nearEdge=dist<=1, seam=dist===0;
      const brine=field(12,y/2)*7, rowShift=field(y/7,9)*3;
      for(let x=0;x<N;x++){
        const grit=rnd()-.5, s=slab[x], d=edge[x], cut=crack[x];
        const region=field(x/32,y/39)*.52+field(x/96,y/64)*.9;
        const grainY=y+3.8+phase[x]*1.65+rowShift*.22;
        const streak=field(x/12,grainY*.85), flake=field(x/4,y*.53);
        let tone, warm, sky;
        let pond = region+field(x/10,y/7)*.32+flake*.13;
        if(wood){
          const ring=cut*cut+(row-10)*(row-10)*.64;
          const timber=(ring<50 && age[x]>.4) ? Math.sin(Math.sqrt(ring)*2+streak)*11 - (ring<6?21:0) : 0;
          tone=s+streak*19+field(x/45,grainY*.66)*12+grit*10+timber+flake*11;
          warm=.34+age[x]*.62+s*.02;
          sky=1+region*.75;
          if(nearEdge || d<2){
            tone += seam ? (row===0 ? -23 : -11) : (row===1 ? 9+grit*14 : 0);
            if(d===0)tone-=18;
            if(d===1)tone+=6;
          }
          if(nail[x] && (dist===4||dist===5))tone=(dist===4&&nail[x]===1)?40:-18;
          if(dist>2 && dist<8 && d<13+5*flake && streak<-.15)tone-=8;
          pond+=water ? .21 : -.14;
        } else {
          const paved = y<60 || y>301;
          warm=.21+age[x]*.12;
          sky=.85+region*.65;
          tone=flake*11+streak*6+grit*20+field(x/3,y/3)*9;
          if(paved){
            tone+=s*.76;
            if(seam||d===0)tone-=15;
            if(row===1 || d===1)tone+=6;
            pond-=.03;
          }
        }
        const shift=(N+x+Math.round(streak*20+flake*8+brine))%N;
        const lamp=lamps[shift], cool=moon[shift];
        // Broken specular reflections remain attached to the surface during pans.
        const flood=Math.max(0,Math.min(1,pond*13+.35));
        const glint = Math.max(0,streak*1.3+flake*.56+grit*.48+.06);
        const reflect = (seam&&wood ? .16 : 1) * (flood*.83+.17);
        const diff = (glint*glint*1.8+.14)*reflect;
        const amber=lamp*diff*(water?60:wood?61:98);
        const silver=diff*(.31+cool*.69)*(water?76:wood?63:79);
        const mark=flood*.78, dry=1-mark;
        const lum=tone*dry+flood*(field(x/28,y/4)*19+grit*5)+diff*10;
        const rim=seam&&wood ? 0 : 1;
        const stain=warm*dry*rim;
        let r=9+lum*.8+stain*27+sky*2+amber+silver*.45;
        let b=21+lum*.91+stain*5+sky*21+amber*.13+silver*1.15;
        let green=14+lum*.9+stain*14+sky*13+amber*.58+silver;
        if(water){green+=7+mark*14; b+=mark*2; r-=mark*5;}
        if(day){
          // Same seams, wear, and sky reflections under daylight.
          const light=lum*1.14+diff*19+region*34;
          if(wood){
            r=115+light+stain*39+sky*13+silver*.42;
            green=112+light+stain*23+sky*19+silver*.54;
            b=103+light+sky*24+silver*.66;
            if(water){green+=6;b+=5;r-=8}
          }else{
            r=72+light+stain*28+sky*19+silver*.49;
            green=89+light+stain*22+sky*20+silver*.63;
            b=101+light+sky*27+silver*.75;
          }
        }
        px[cursor++]=r; px[cursor++]=green; px[cursor++]=b; px[cursor++]=255;
      }
    }
    // Use one CPU-backed texture, avoiding readback from GPU for every scanline.
    if (cv.style !== undefined) {
      g.putImageData(img,0,0);
      window.V10Pho?.paving(g,area,day,zone);
      return {atlas:cv};
    }
    // DOM-less software contexts can copy the entire source per draw.
    // Stream only the current scanline through one scratch canvas there.
    cv.height=1;
    return {buf:px, line:g.createImageData(N,1), cv, g};
  }

  // Share the raw atlas with the depth-aware Quận 444 combat renderer.
  floor = function(area) {
    const tex=maps[area] || (maps[area]=het(surface(area)));
    if (tex.atlas) return tex.atlas;
    if (!tex.full) {
      const cv=tex.full=document.createElement('canvas');
      cv.width=N;cv.height=M;
      const c=cv.getContext('2d'),img=c.createImageData(N,M);
      img.data.set(tex.buf);c.putImageData(img,0,0);
    }
    return tex.full;
  };
  // 14.7.9: mặt đường khắc dần từng lát (lúc "Đang lên đèn", hoặc lúc đang đi về phía khu kế) nên không còn
  // khựng ở khung hình đầu. Ai cần ngay thì het() khắc nốt. Đá giữ hai tấm dùng gần nhất, tấm bỏ trả bộ nhớ liền.
  const dangKhac=new Map();lat=(...a)=>mat(...a);dungDa=inkMaps;
  const het=g=>{let r;do r=g.next();while(!r.done);return r.value};
  function* mat(area,day,zone=area){
    const slot=day?zone+5:zone,front=area===0&&window.V10Pho?.groundArt?.(zone),kho=front?inkMaps:null;
    const co=kho?kho.get(slot):maps[slot];
    if(co){if(kho&&kho.size>1){kho.delete(slot);kho.set(slot,co)}return co}
    const ma=slot+(kho?'da':'');let viec=dangKhac.get(ma);
    if(!viec)dangKhac.set(ma,viec=kho?da(zone,day,front):surface(area,day,zone));
    let r;while(!(r=viec.next()).done)yield;
    dangKhac.delete(ma);const tex=r.value;
    if(!kho)return maps[slot]=tex;
    while(kho.size>1){const cu=kho.keys().next().value;window.Q37Nha?.(kho.get(cu).atlas);kho.delete(cu)}
    kho.set(slot,tex);return tex;
  }
  function* da(zone,day,front){
    const atlas=document.createElement('canvas');atlas.width=N*2;atlas.height=M*2;const g=atlas.getContext('2d');g.scale(2,2);g.qStreetGround1459=true;
    yield* window.QStreetGround1459.stone(g,N,M,zone,day,front);window.Q14Paving?.wet(g,N,M,zone,day);
    return {atlas,ink:true};
  }
  deck = function(c, area, W, H, t, project, camX, day, zone=area) {
    const tex=het(mat(area,day,zone));

    const origin=project(camX,0), rear=project(camX,farZ);
    const scale=origin.k, horizon=origin.y-depth*scale;
    const mid=origin.x;
    c.save();
    c.imageSmoothingEnabled=!!tex.ink;if(tex.ink)c.imageSmoothingQuality='high';
    let y=Math.floor(rear.y), step=c.canvas?.height<H*.7?3:2;
    for(;y<H;y+=step){
      const k=(y+step*.5-horizon)/depth;
      const z=1030*(1-scale/k);
      const sy=Math.max(0,Math.min(M-1,Math.floor((z-farZ)/pitch)));
      const local=((camX-mid/k)%period+period)%period;
      let left=-local*k, wide=period*k;
      if (!tex.atlas) {
        tex.line.data.set(tex.buf.subarray(sy*N*4,(sy+1)*N*4));
        tex.g.putImageData(tex.line,0,0);
      }
      for(;left<W;left+=wide){
        c.drawImage(tex.atlas || tex.cv,0,tex.atlas?(tex.ink?sy*2:sy):0,tex.ink?N*2:N,tex.ink?2:1,left-1,y,wide+2,step+.75);
      }
    }
    // The pier has a short raised beam along its outside edge, with the
    // moon just catching the top of the timber and the heads of the bolts.
    if(area){
      const y=Math.floor(rear.y), h=Math.max(3,Math.round(9*rear.k));
      c.fillStyle=area===2?'#0e383c':'#152331';c.fillRect(0,y-h,W,h+2);
      c.fillStyle=area===2?'#63c7b5':'#749eb1';c.fillRect(0,y-h,W,1.5);
      c.fillStyle='#091423';c.fillRect(0,y+h*.4,W,2);
      let offset=(mid-camX*rear.k)%(rear.k*148);
      for(let x=offset-rear.k*148;x<W+100;x+=rear.k*148){
        const a=Math.floor(x);
        c.fillStyle='#08111d';c.fillRect(a,y-h,3,h+4);
        c.fillStyle='#9f8c6e';c.fillRect(a+5,y-h+2,2,2);
        c.fillStyle='rgba(235,185,116,.52)';c.fillRect(a+8,y-h,37*rear.k,1.4);
      }
    }
    c.restore();return !!tex.ink;
  };
})();

/* Phường Rỉ Sét • water spirits
   Pixel drawings in local bone space. Scan conversion on a small RGBA canvas
   preserves the single-pixel contours when the jaw, fins and rigging move. */
(()=>{
"use strict";
const {sin,cos,hypot,PI,max,min,round,floor,ceil,abs}=Math, tau=2*PI;
const colors=Object.create(null), rgba=s=>{
 if(typeof s==="number")return s;
 if(colors[s])return colors[s];
 const v=parseInt(s,16);
 return colors[s]=((v&255)<<16|(v&65280)|v>>16|0xff000000)>>>0;
};
const ink="061320",deep="0c202b",shade="103540",jade="16505b",mal="197077",sea="249698",light="36c7b6",foam="7de9d5",ice="d3fff2",white="ffffd9";
const night="181523",bark="301b28",oak="573035",cedar="844339",rust="aa583b",tan="d5864e",gold="ffc969",pale="ffe6a0";
const wine="470f25",red="972338",fire="ed4032",sun="ff7a37",lemon="ffea70";
let W,H,D,M,glows;
function place(x,y,angle,dx,dy,draw,sx=1,sy=1){
 const parent=M,[a,b,c,d,e,f]=M,n=cos(angle),s=sin(angle);
 const A=(a*n+c*s)*sx,B=(b*n+d*s)*sx,C=(c*n-a*s)*sy,E=(d*n-b*s)*sy;
 M=[A,B,C,E,a*(x+dx)+c*(y+dy)+e-A*x-C*y,b*(x+dx)+d*(y+dy)+f-B*x-E*y];
 draw();M=parent;
}
function points(arr){
 const p=new Array(arr.length),[a,b,c,d,e,f]=M;
 for(let i=0;i<arr.length;i+=2){const x=arr[i],y=arr[i+1];p[i]=round(a*x+c*y+e);p[i+1]=round(b*x+d*y+f)}
 return p;
}
function dot(col,x,y){
 const [a,b,c,d,e,f]=M,u=round(a*x+c*y+e),v=round(b*x+d*y+f);
 if(u>=0&&u<W&&v>=0&&v<H)D[v*W+u]=rgba(col);
}
function lines(col,p,closed=false){
 col=rgba(col);
 for(let i=closed?0:2;i<p.length;i+=2){
  const j=i===0?p.length-2:i-2;let x=p[j],y=p[j+1],u=p[i],v=p[i+1];
  const dx=abs(u-x),dy=-abs(v-y),sx=x<u?1:-1,sy=y<v?1:-1;let err=dx+dy;
  while(true){
   if(x>=0&&x<W&&y>=0&&y<H)D[y*W+x]=col;
   if(x===u&&y===v)break;
   const z=2*err;
   if(z>=dy){err+=dy;x+=sx}
   if(z<=dx){err+=dx;y+=sy}
  }
 }
}
function fill(col,p){
 let top=H,bot=0;for(let i=1;i<p.length;i+=2){top=min(p[i],top);bot=max(p[i],bot)}
 col=rgba(col);
 const cuts=[];
 for(let y=max(top,0);y<min(bot,H);y++){
  cuts.length=0;
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
   const yi=p[i+1],yj=p[j+1];
   if((yi>y)!==(yj>y))cuts.push(round(p[i]+(y-yi)*(p[j]-p[i])/(yj-yi)));
  }
  if(cuts.length===2&&cuts[0]>cuts[1]){let q=cuts[0];cuts[0]=cuts[1];cuts[1]=q}
  else if(cuts.length>2)cuts.sort((a,b)=>a-b);
  for(let i=0;i<cuts.length;i+=2){let a=max(0,cuts[i]),b=min(W,cuts[i+1]);if(a<b)D.fill(col,y*W+a,y*W+b)}
 }
}
function P(col,...v){const p=points(v);fill(col,p);lines(col,p,true)}
function O(col,...v){const p=points(v);fill(col,p);lines(ink,p,true)}
function L(col,...v){lines(col,points(v))}
function disk(col,x,y,rx,ry=rx){
 const [a,b,c,d,e,f]=M,X=round(a*x+c*y+e),Y=round(b*x+d*y+f);col=rgba(col);
 for(let j=-ry;j<=ry;j++){
  let v=Y+j;if(v<0||v>=H)continue;
  let r=round(rx*Math.sqrt(max(0,1-j*j/(ry+.18)**2))),lo=max(0,X-r),hi=min(W,X+r+1);
  if(lo<hi)D.fill(col,v*W+lo,v*W+hi);
 }
}
function glow(col,x,y,r,k){
 const [a,b,c,d,e,f]=M;
 glows.push([rgba(col),round(a*x+c*y+e),round(b*x+d*y+f),r,k]);
}
function bloom(){
 for(const [col,X,Y,r,k] of glows){
  const cr=col&255,cg=(col>>8)&255,cb=(col>>16)&255;
  for(let y=max(0,Y-r);y<min(H,Y+r);y++)for(let x=max(0,X-r);x<min(W,X+r);x++){
   let u=1-((x-X)**2+(y-Y)**2)/(r*r);if(u<=0)continue;
   const j=y*W+x,v=D[j],s=u*u*k;
   if(v===0)D[j]=(min(115,round(96*s))<<24)|(col&0xffffff);
   else D[j]=((v>>>24)<<24)|(min(255,((v>>16)&255)+cb*s)<<16)|(min(255,((v>>8)&255)+cg*s)<<8)|(min(255,(v&255)+cr*s));
  }
 }
}
function smooth(a,b,x){x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function curve(c,v,w=1,edge=null){
 const p=[v[0],v[1]];let x=v[0],y=v[1];
 for(let j=2;j<v.length;j+=4){
  const a=v[j],b=v[j+1],u=v[j+2],z=v[j+3];
  const n=max(4,ceil((hypot(a-x,b-y)+hypot(u-a,z-b))/4));
  for(let i=1;i<=n;i++){
   let t=i/n,l=1-t;
   p.push(l*l*x+2*t*l*a+t*t*u,l*l*y+2*t*l*b+t*t*z);
  }
  x=u;y=z;
 }
 if(edge){for(let a=0;a<=w;a++)L(edge,...p.map((v,i)=>v+(i%2?a:0)))}
 L(c,...p);
 return p;
}
function ribbon(x,y,n,t,dir=1){
 // A paper prayer tied with red cord. Ink stamp and knotted tassel.
 place(x,y,sin(t+x)*.17*dir-.12*dir,0,0,()=>{
  L(ink,x,y-4,x,y+3);disk(red,x,y,2);dot(sun,x,y-1);
  O(rust,x-3,y+2,x+3,y+2,x+3,y+n-3,x+1,y+n-1,x-3,y+n);
  P(gold,x-2,y+3,x+2,y+3,x+1,y+n-3,x-2,y+n-1);
  L(pale,x-2,y+3,x+1,y+3);
  L(red,x-1,y+5,x+1,y+5,x-1,y+7,x,y+8,x,y+11);
  L(fire,x-1,y+10,x+1,y+9);
  L(red,x-1,y+n-4,x,y+n-4);
 });
}
function pulse(x,a,b,c){return smooth(a,b,x)*(1-smooth(b,c,x))}
function pose(t,action,p){
 const atk=action==="attack",fall=action==="down"?smooth(0,1,p):0;
 return {t,p,fall,wind:atk?pulse(p,0,.26,.47):0,
  bite:atk?pulse(p,.28,.51,.93):0,flinch:action==="hit"?pulse(p,0,.16,.83):0,
  open:atk?pulse(p,.08,.36,.59):0,
  stun:action==="stun"?1:0,cast:action==="cast"?pulse(p,0,.55,1):0};
}
function fish(m){
 const {t,bite,open,fall,flinch,wind,cast,stun}=m,
 beat=sin(2*t),w=sin(t),v=cos(t),fin=sin(t*2),ang=.055*w+.14*wind-.18*bite+.18*flinch-.32*stun-.5*fall;

 place(54,37,ang,-8*bite+6*wind+5*flinch,3*w+5*stun-6*cast+36*fall,()=>{

  // Lunate, gauze-like caudal fin
  place(84,38,.22*beat-.32*bite,0,0,()=>{
   O(shade,77,33,91,28,104,16,122,9,115,15,113,24,105,33,99,36,111,40,117,47,119,55,124,60,111,58,96,49,79,43);
   P(mal,88,34,106,18,117,13,108,24,107,29,98,34);
   P(sea,88,34,105,17,120,10,105,22,102,27);
   P(foam,90,30,105,16,119,11,107,18);
   P(jade,93,39,106,40,115,46,121,58,108,52);
   P(sea,87,41,105,46,119,56,107,53);
   L(foam,88,43,110,56,119,58);
   L(jade,88,34,107,22);L(shade,95,42,112,49);
   L(ice,110,15,118,11);L(sea,107,32,114,24,117,17);
   curve(light,[93,43,110,47,114,58,118,62,124,61+beat*3]);
  });
  // Fins on the far side and ragged sail
  place(51,31,.11*fin,0,0,()=>{
   O(shade,31,26,45,16,50,8,53,14,64,7,64,13,77,9,74,15,88,14,81,21,83,24,67,31);
   P(jade,38,23,49,13,52,18,62,11,62,16,73,12,68,19,81,16,67,26);
   L(foam,36,24,47,15,50,10);L(light,49,19,63,9,57,18);
   L(sea,57,21,75,10);L(light,68,22,85,15);
   P(gold,45,17,49,10,49,14);dot(white,49,10);
   L(mal,70,22,80,18);
  });
  O(shade,44,43,53,55,68,60,66,54,77,55,70,48);
  L(sea,54,55,63,58);L(jade,65,52,72,54);
  // Thick luminous body
  O(shade,13,38,19,31,32,23,46,20,62,22,75,29,86,33,92,33,87,42,75,44,60,51,42,54,21,51);
  P(jade,25,29,44,22,59,24,73,30,87,35,90,35,87,40,71,42,49,46,25,42);
  P(mal,29,26,44,21,62,23,77,31,87,34,75,35,61,31,48,31);
  P(light,32,24,46,21,60,23,73,29,61,26,49,25,42,27);
  L(ice,28,26,39,22,48,21,53,22);
  P(sea,45,47,65,45,79,41,90,39,87,42,73,44,58,51,41,53);
  L(foam,47,51,59,49,70,45,77,43);
  // Scale clusters in diagonal rows
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){
   let x=47+i*6+(j%2)*3,y=26+j*6+i*1.35;
   if(y>43||x>81)continue;
   L(j===0?jade:shade,x,y,x+2,y+2,x,y+4);
   L(j===0?light:mal,x+2,y+1,x+3,y+2);
   if((i+j*2)%3===1)dot(foam,x+2,y+1);
  }
  P(ink,19,40,43,41,36,51,19,53,9,49);
  // Wide split lower lip
  place(37,45,-.4*(open+cast)-.07*beat,0,0,()=>{
   P(wine,10,34,37,39,36,48,15,50,11,46);P(fire,12,47,25,46,32,43,28,48,18,50);
   O(jade,8,46,20,49,37,43,45,48,37,54,24,56,13,53,8,50);
   P(foam,9,47,20,50,35,46,29,51,16,52);
   P(sea,14,52,22,52,30,51,39,47,34,52,27,54,21,54);
   L(ice,9,47,16,49,23,49);
   P(pale,14,48,15,45,16,48);P(white,18,49,19,46,20,49);
   curve(light,[20,53,16,64,26+beat*3,69,31,73,26+v*5,77],1,shade);
   curve(foam,[16,51,8,66,15+v*3,70,19,74,14+beat*6,77]);
  });
  O(jade,7,39,14,34,19,29,32,25,41,24,48,29,50,37,46,46,35,47,24,43,15,44,8,43);
  P(mal,9,38,19,30,32,25,40,26,44,32,33,32,28,38,21,40,11,41);
  P(sea,16,34,24,28,33,26,42,26,32,28,25,32);
  P(shade,26,39,36,32,44,32,43,39,36,46,31,43);
  P(light,7,40,11,37,19,35,23,36,17,37,12,40);
  P(foam,8,41,13,41,23,39,20,41,11,43);
  L(ice,9,41,14,41,18,40);
  L(sea,23,42,31,43,36,46);
  P(white,11,44,13,44,12,47);P(pale,22,43,25,43,23,46);
  L(ink,15,36,17,35,18,35);dot(ice,14,36);
  // Cheek and big lantern eye
  P(shade,41,29,48,30,50,38,43,45,40,44,45,38);
  L(foam,44,29,47,34,46,38,41,43);L(sea,42,31,44,36,42,39);
  disk(ink,30,34,7,6);disk(wine,30,34,6,5);
  if(stun||fall){L(pale,25,36,29,34,34,36)}
  else {
   disk(fire,30,34,5,4);disk(sun,29,34,4,4);disk(lemon,29,34,3);disk(bark,28,34,1,3);dot(white,27,32);dot(white,28,32);dot(pale,32,35);
   glow(sun,29,34,12,.3+.12*w+.5*cast);
  }
  P(sea,18,30,25,26,37,25,40,22,37,27,28,28,23,31);
  L(ice,20,29,25,26,36,25,40,23);
  L(light,26,41,31,42,36,40);
  // Broad flowing fin
  place(44,40,.19*fin+.23*cast-.15*bite,0,0,()=>{
   O(shade,41,40,47,37,60,39,71,44,81,44,74,49,80,53,69,55,73,59,61,58,50,53);
   P(mal,43,40,52,38,69,44,76,45,66,48,55,47);
   P(jade,45,41,68,49,75,52,64,52,68,57,55,54);
   P(light,43,39,51,37,67,43,76,45,63,44,54,40);
   L(foam,44,38,51,37,64,41,71,44);
   L(sea,48,43,70,51);L(sea,48,45,64,55);
   L(shade,50,44,61,50);L(foam,53,50,61,56,68,57);
   P(gold,46,39,50,39,52,43,47,42);dot(white,48,40);
  });
  // Chain of charms
  curve(ink,[40,24,57,31,48,49,44,55,34,54],2);
  curve(tan,[40,24,57,31,48,49,44,55,34,54]);
  for(let i=0;i<5;i++){disk(bark,43+i*2.6-i*i*.23,26+i*5,2);disk(i%2?sun:gold,43+i*2.6-i*i*.23,26+i*5,1)}
  disk(ink,46,51,4);disk(fire,46,51,3);disk(lemon,45,50,1);
  ribbon(43,54,18,t);
  place(52,51,-.65+.1*v,0,0,()=>ribbon(52,50,17,t+.4));
  // Sensory whiskers
  curve(sea,[13,39,1,34,6,24,10,18,22+w*4,18,33,17,33+6*beat,7],1,shade);
  curve(foam,[13,39,1,34,6,24,10,18,22+w*4,18,33,17,33+6*beat,7]);
  curve(light,[10,42,18,34,29,43,43,55,59,62+beat*3,84,72,98,55+v*4,106,51,115,65+4*beat],2,shade);
  curve(ice,[10,42,18,34,29,43,43,55,59,62+beat*3,84,72,98,55+v*4,106,51,115,65+4*beat]);
  glow(light,11,40,10,.3+.5*cast);
 });
 for(let i=0;i<7;i++){
  let a=t/tau+i*.617,b=a-floor(a),x=60+i*7+sin(2*t+i)*3,y=65-60*b;
  if(i%3===0)disk(light,x,y,1);else dot(foam,x,y);
 }
}
function lamp(x,y,t,size=1){
 place(0,0,.13*sin(t+x)+.04*sin(t+x*4),x,y,()=>{
  L(ink,0,-3,0,7);L(tan,1,0,1,6);
  disk(ink,0,13,8,10);disk(wine,0,13,7,9);disk(red,0,12,6,8);disk(fire,-1,12,5,7);disk(sun,-1,13,4,5);
  L(red,-2,5,-4,10,-4,16,-2,20);L(red,2,5,4,10,4,16,2,20);
  L(gold,-1,8,-2,11,-2,16);L(lemon,0,10,0,16);L(pale,-5,9,-5,11);
  O(oak,-4,3,4,3,4,6,-4,6);L(gold,-3,4,1,4);
  O(oak,-4,20,4,20,3,22,-3,22);L(tan,-3,21,2,21);
  L(red,0,22,0,30,2,33);L(fire,-1,24,-1,30);dot(gold,0,24);
  glow(sun,-1,13,20,.38+.11*sin(t*2+x));
 },size,size);
}
function sail(m){
 const {t,wind,bite}=m;
 place(161,131,.035*sin(2*t)-.06*wind+.06*bite,0,0,()=>{
  // Mast of the broken ferry, ropes and torn votive banners
  O(oak,156,132,168,29,173,22,174,31,166,132);
  L(tan,157,127,169,30,172,26);L(bark,161,118,172,32);
  L(ink,169,32,203,118);L(tan,170,32,204,118);L(ink,170,33,133,105);
  curve(ink,[186,58,181,89,204,109],1,oak);
  curve(bark,[181,54,184,78,195,82,206,86,211,77]);
  O(oak,144,50,193,39,198,42,192,46,148,55);L(tan,147,51,191,40);L(rust,154,52,186,45);
  for(let i=0;i<4;i++){L(ink,164,43+2*i,173,42+2*i);L(tan,164,44+2*i,172,43+2*i)}
  const w=sin(t*2),s=cos(t*2);
  O(wine,171,22,184,20,196,23+3*w,213,17+5*s,202,29+3*s,189,29+4*w,198,34+3*w,181,31+3*w,172,35);
  P(red,172,23,183,21,196,24+3*w,210,19+5*s,197,27+3*w,186,26,178,31,172,32);
  L(fire,172,23,184,21,196,24+3*w,209,20+5*s);L(gold,173,24,177,23);
  // Splintered stern
  O(bark,140,120,166,89,168,102,192,76,189,93,206,80,193,113,183,122);
  P(cedar,163,114,191,79,185,91,186,94);
  L(tan,166,108,191,78);L(cedar,176,114,204,83,195,101);
  L(rust,180,109,199,91);L(tan,196,92,203,84);
  O(oak,171,91,204,111,199,117,169,99);L(rust,174,94,202,111);L(tan,177,96,186,101);
  lamp(188,44,t,.92);lamp(209,78,t,.68);
 });
}
function hull(m){
 // Painted blackwood planking, a red and gold waterline and a watching eye
 O(bark,17,106,42,113,59,121,91,126,149,124,194,108,201,110,191,133,168,153,64,154,40,136);
 P(oak,20,108,42,115,74,127,118,128,156,122,195,111,184,129,144,140,82,142,48,130);
 O(cedar,16,104,25,106,32,112,67,121,106,124,145,119,197,102,202,104,201,110,157,126,124,133,79,131,44,122,27,115);
 P(rust,18,105,31,111,65,121,97,125,143,120,195,104,199,105,156,122,128,128,96,130,50,122,28,114);
 L(gold,18,105,31,111,65,121,98,125,143,120,195,104);
 L(tan,33,115,56,123,81,127);
 L(oak,45,118,55,121,65,124);L(rust,21,108,30,112);L(cedar,142,125,158,120,171,114);L(tan,133,128,157,121,195,107);
 L(ink,37,125,66,136,121,141,161,133,195,119);
 L(cedar,37,124,72,136,121,139,159,132,195,118);
 L(rust,47,128,71,135,101,137);L(rust,135,136,163,130,187,121);
 L(ink,46,134,80,145,130,147,164,140,190,129);L(oak,62,141,111,148,143,145);
 O(wine,24,113,40,116,61,125,55,134,38,128);
 P(red,28,114,49,121,57,125,54,131,41,126);
 P(pale,34,118,44,119,50,124,42,125);disk(ink,42,122,3);dot(white,41,121);
 P(wine,55,126,84,132,127,134,160,127,196,114,195,117,163,130,128,137,84,135,60,130);
 L(fire,93,133,128,134,162,127,197,113);
 for(const [x,y,s] of [[57,123,4],[127,127,-1],[155,121,-4],[182,110,-8]]){
  O(bark,x,y,x+5,y-1,x+5+s,y+23,x+s,y+23);
  L(cedar,x+1,y,x+1+s,y+18);L(tan,x+1,y,x+4,y);dot(gold,x+2,y+4);
 }
 curve(ink,[128,124,141,157,157,119],3);
 curve(tan,[128,124,141,157,157,119],1,oak);
 curve(ink,[158,118,174,151,196,107],2);
 curve(rust,[158,118,174,151,196,107]);
 for(let i=0;i<5;i++)dot(gold,164+i*4,126+i*2-i*i*.5);
}
function neck(m){
 const {t,bite,wind}=m;
 // Armour of bronze shingles over a massive coiled throat
 O(deep,78,49,106,30,133,34,150,50,163,73,171,108,153,131,81,132,70,114,78,88);
 P(shade,81,69,105,54,136,49,151,60,167,100,158,117,141,126,96,123);
 L(jade,92,42,109,31,134,35,149,51);L(mal,108,31,125,34);
 L(sea,113,32,123,33);
 P(bark,80,68,97,72,114,93,118,121,86,130,69,119,76,102,74,89);
 for(let i=0;i<5;i++){
  let y=76+10*i,x=75+sin(i*.86)*5;
  O(oak,x-3,y+1,x+16,y-5,x+25,y,x+21,y+9,x,y+13,x-4,y+7);
  P(cedar,x-2,y+2,x+16,y-4,x+22,y-1,x+19,y+3,x,y+8);
  L(tan,x-2,y+3,x+16,y-4);L(rust,x+4,y+5,x+18,y);
 }
 place(125,100,-.05*wind+.08*bite,0,0,()=>{
  for(let row=3;row>=0;row--)for(let i=0;i<4;i++){
   let x=94+i*14+row*3,y=47+row*17+(i%2)*6;
   O(shade,x,y,x+14,y-4,x+21,y+7,x+15,y+23,x+2,y+16);
   P(jade,x+1,y,x+13,y-3,x+19,y+6,x+14,y+16,x+4,y+13);
   P(mal,x+3,y,x+13,y-2,x+17,y+5,x+12,y+8,x+4,y+8);
   L(sea,x+4,y+13,x+14,y+19,x+19,y+7);
   L(light,x+12,y+17,x+14,y+19,x+15,y+16);
   L(deep,x+11,y+1,x+16,y+6,x+14,y+11);
   if((row+i)%2===0){dot(foam,x+12,y+5);dot(sea,x+11,y+5)}
  }
  // Flared ridges down the spine
  for(let i=0;i<4;i++){
   let x=134+i*9,y=47+i*15;
   O(shade,x,y,x+14,y-4,x+21,y-14,x+19,y+1,x+11,y+16,x+7,y+5);
   P(mal,x+4,y,x+14,y-3,x+20,y-11,x+15,y+2,x+11,y+7);
   L(foam,x+7,y-1,x+15,y-4,x+20,y-12);
  }
  // Ironbound beams and rope cinching the torso
  O(oak,109,103,161,72,166,80,111,114);P(cedar,114,101,160,74,163,76,114,106);
  L(tan,112,102,160,73);L(rust,134,95,160,79);
  for(let i=0;i<4;i++){disk(ink,131+i*9,94-i*5,2);dot(gold,130+i*9,93-i*5)}
  curve(ink,[112,49,144,73,172,60],3);curve(tan,[112,49,144,73,172,60],1,oak);
  curve(ink,[134,63,139,104,172,86],2);curve(tan,[134,63,139,104,172,86],1,oak);
  lamp(148,63,t,1.08);lamp(166,90,t,.8);
 });
}
function talon(m){
 const {t,bite,wind,cast,stun}=m;
 place(127,95,.06*sin(t)+.17*wind-.24*bite+.25*cast,-9*bite,2*stun,()=>{
  O(deep,136,85,141,99,131,115,106,128,98,115,116,95);
  P(jade,138,89,137,99,126,112,99,122,103,112,119,97);
  for(let i=0;i<3;i++){
   let x=123-i*7,y=91+i*8;
   O(shade,x-6,y+4,x+3,y-4,x+19,y-9,x+14,y+4,x+5,y+11,x,y+6);
   P(mal,x-5,y+4,x+4,y-3,x+16,y-7,x+8,y+2,x+2,y+6);
   L(light,x-5,y+4,x+3,y-3,x+14,y-7);L(sea,x+10,y-1,x+14,y-4);
  }
  O(rust,100,108,108,104,121,122,113,127);P(tan,102,109,106,106,117,121,114,123);
  L(gold,103,108,113,121);L(bark,109,109,116,119);
  disk(ink,111,116,4);disk(red,111,116,3);disk(sun,110,115,2);dot(white,109,114);
  O(jade,85,115,103,111,113,122,106,130,86,129,75,124);
  P(mal,83,115,102,111,109,121,98,119,85,122,77,121);
  for(let i=0;i<4;i++){
   let x=74+i*9,y=119+i*2+sin(i*2)*2;
   place(x,y,i*.11-.13,0,0,()=>{
    O(shade,x-3,y+3,x+3,y-3,x+9,y-3,x+8,y+7,x+1,y+12,x-4,y+10);
    P(mal,x-3,y+4,x+3,y-2,x+8,y-1,x+3,y+3,x+1,y+8,x-3,y+7);
    L(light,x-3,y+4,x+3,y-2,x+6,y-2);L(sea,x-2,y+7,x+2,y+5);
    O(rust,x-4,y+9,x+3,y+7,x+1,y+14,x+4,y+20,x-3,y+16,x-5,y+12);
    P(gold,x-4,y+10,x+1,y+8,x-2,y+13,x+2,y+18,x-3,y+15);
    L(pale,x-4,y+11,x-1,y+9);dot(white,x-4,y+12);
   });
  }
 });
}
function jaws(m){
 const {open,cast,bite,stun,t}=m;
 place(81,67,-.26*open-.12*cast+.11*bite+.04*stun+.027*sin(t),0,0,()=>{
  P(wine,32,48,78,50,92,66,71,79,40,86,32,76);
  P(night,31,51,57,53,85,65,61,74,35,81);
  P(red,36,83,44,74,57,75,74,67,84,67,65,82);
  P(fire,39,81,49,75,60,76,76,68,62,80);
  L(sun,41,80,49,76,58,77,68,73);
  // Chin fins
  O(shade,39,87,63,84,86,70,95,75,87,91,83,83,74,99,71,92,59,98,61,92,42,100);
  P(sea,42,89,67,84,77,80,74,87,64,91,62,88,48,96);
  L(foam,40,90,46,94,43,98);L(light,66,90,60,96);L(sea,80,83,74,96);
  O(jade,31,80,40,84,56,83,72,76,83,64,89,72,78,83,60,90,43,93,32,89,29,85);
  P(mal,31,84,43,87,61,84,72,78,83,68,79,79,60,88,42,91,33,88);
  L(foam,32,87,44,91,51,90);L(light,52,90,71,83,77,79);
  P(rust,33,80,44,83,59,81,75,73,68,80,58,85,42,87,33,84);
  L(gold,34,81,43,84,56,82,70,76);
  for(let i=0;i<6;i++){
   let x=33+i*6,y=81+sin(.75*i)*2-i*.52;
   O(tan,x,y,x+1,y-5-(i===0?5:0),x+5,y+1);
   P(pale,x+1,y-1,x+1,y-4-(i===0?4:0),x+3,y);
  }
 });
}
function crest(m){
 const {t,cast,wind,bite}=m;
 // Long forked antlers and streamers above the skull
 O(oak,47,38,50,27,49,14,56,24,70,14,86,11,94,4,91,14,75,20,66,35);
 P(tan,50,35,53,27,50,17,56,26,70,16,86,12,93,6,88,14,71,19,62,32);
 L(pale,51,20,56,25,70,15,86,12);L(gold,68,19,56,30);
 place(92,40,.05*sin(t)+.05*wind-.08*bite-.05*cast,0,0,()=>{
  O(bark,70,40,84,25,103,17,119,14,132,6,129,14,115,22,111,27,129,22,146,13,141,22,126,31,107,34,96,43);
  P(cedar,75,38,87,25,107,18,120,15,131,8,127,14,111,21,105,30,126,24,144,15,138,23,116,30,97,37);
  P(tan,78,37,87,26,104,18,119,15,130,9,121,16,102,22,94,29,89,34);
  P(rust,96,34,106,30,124,26,140,18,130,26,113,30);
  L(pale,83,30,88,25,104,18,119,15,129,9);L(gold,111,28,127,24,143,16);
  L(oak,95,26,91,34,97,30);L(tan,104,31,111,30);
  for(let i=0;i<3;i++){L(ink,100+3*i,19-i,103+3*i,24-i);L(gold,100+3*i,19-i,102+3*i,22-i)}
 });
}
function mane(m){
 const {t,wind,bite}=m;
 // Curled, foamy fins forming the dragon's mane
 for(let i=4;i>=0;i--){
  let x=88+sin(i*.7)*9,y=31+i*10;
  place(0,0,-.44+i*.21+.055*sin(t*2+i)-.09*bite+.12*wind,x,y,()=>{
   O(deep,-8,4,6,-5,18,-5,27,-2,43,-5,49,-11,46,-1,37,6,25,8,33,13,21,12,7,17);
   P(jade,-5,4,6,-4,17,-4,27,-1,43,-4,46,-6,41,1,27,6,13,5,22,11,7,11);
   P(mal,-3,3,8,-3,17,-3,28,0,41,-3,32,3,16,3,9,5);
   P(light,1,1,10,-4,21,-3,29,-1,42,-4,34,0,21,0,11,-1);
   L(foam,8,-4,16,-4,28,-1,42,-4,48,-9);L(sea,18,5,28,5,36,3);
   L(shade,9,5,20,4,24,4);L(mal,21,8,27,11);
   if(i%2===0){P(gold,4,5,12,3,18,5,11,5);dot(white,10,4)}
  });
 }
}
function head(m){
 const {t,bite,wind,flinch,stun,cast,fall}=m;
 const w=sin(t),s=sin(t*2);
 place(95,55,.039*w-.18*bite+.1*wind+.11*flinch-.22*stun+.13*cast-.32*fall,7*wind-17*bite+7*flinch+2*w,2*w+4*bite+5*stun-4*cast+10*fall,()=>{
  mane(m);crest(m);
  // Far whisker
  curve(light,[24,57,8,51,13,37,18,20,33,21+3*w,44,22,39+s*4,11],2,jade);
  curve(ice,[24,57,8,51,13,37,18,20,33,21+3*w,44,22,39+s*4,11]);
  jaws(m);
  O(shade,20,53,24,47,39,46,51,31,67,26,88,23,104,35,107,48,98,62,101,69,88,78,77,74,64,63,48,65,26,66,19,60);
  P(jade,22,51,40,47,53,32,77,26,90,27,101,37,99,53,89,64,76,60,58,61,33,63,24,60);
  P(mal,40,47,52,33,72,26,87,26,97,34,77,33,62,38,55,46);
  P(sea,38,46,51,32,68,27,86,24,77,30,60,34,49,45);
  L(foam,39,45,50,32,66,27,79,25);L(ice,45,38,51,32,59,30);
  P(shade,36,52,49,48,59,54,75,52,88,58,82,69,69,63,53,59);
  // Horned cheek and ear
  O(shade,83,37,94,31,106,33,120,26,117,37,107,46,95,48);
  P(mal,88,36,96,33,105,35,118,29,109,40,97,43);
  P(cedar,92,38,105,37,114,32,107,39,96,42);
  L(foam,91,34,96,32,106,34,119,28);L(tan,97,38,107,37,112,34);
  O(oak,74,57,90,46,105,47,113,43,107,55,98,60,111,59,104,67,92,70,97,76,84,74,75,66);
  P(rust,78,56,91,48,103,48,111,45,104,53,90,58,96,62,107,60,100,65,86,68,92,74,81,68);
  P(gold,81,55,92,48,104,48,110,46,104,51,94,51);
  L(pale,80,55,91,48,105,48);L(gold,91,59,97,62,107,60);
  L(tan,83,67,92,69,95,74);
  // Mouth, carved lip and upper canines
  P(wine,24,64,53,59,67,61,80,65,74,69,62,65,44,68,31,69);
  L(red,71,64,79,66,75,69);
  for(let i=0;i<7;i++){
   const x=24+i*6,y=65+sin(.8*i)*1.8;
   const len=i===1?12:i===5?8:5;
   O(tan,x,y,x+6,y,x+4,y+len,x+1,y+4);
   P(pale,x+1,y+1,x+4,y+1,x+4,y+len-2);L(white,x+1,y+1,x+3,y+len-3);
  }
  P(cedar,22,60,39,60,57,56,71,60,80,66,68,63,53,62,44,66,28,67,21,64);
  P(tan,22,61,38,61,56,57,72,61,58,60,42,64,25,65);
  L(gold,23,62,35,62,55,58,66,59);L(pale,32,62,43,60);
  // Broad nose with ridges
  O(jade,17,54,20,48,29,46,37,48,43,45,51,50,47,57,34,61,21,62,17,59);
  P(mal,18,54,21,49,28,47,36,50,42,46,49,50,44,55,32,56,28,59,20,57);
  P(light,19,53,23,48,28,47,36,50,42,46,47,49,42,49,36,53,28,51);
  L(ice,20,52,23,48,29,47,34,49);L(foam,36,50,41,47,45,48);
  P(ink,25,54,31,52,35,54,33,57,28,58);
  L(sea,26,57,30,59,34,57);L(ice,24,53,29,51,33,52);
  L(sea,42,53,46,52);dot(foam,41,52);
  // Blazing eye in a deep socket
  O(deep,49,40,61,37,80,35,92,39,84,50,72,57,59,55,53,49);
  P(ink,53,41,68,38,87,37,81,48,72,54,59,52);
  P(wine,54,42,71,41,84,37,78,48,67,53,59,51);
  if(!stun&&!fall){
   P(fire,55,42,68,42,83,38,76,48,69,51,60,50);
   P(sun,57,43,68,43,79,40,73,47,67,50,61,49);
   P(lemon,59,44,66,44,77,41,71,47,64,49,61,48);
   P(white,61,44,68,44,73,43,67,47,63,47);
   P(wine,62,43,65,43,64,49,63,48);dot(white,62,44);
   glow(sun,65,45,18,.52+.13*s+.55*cast);
  }else L(gold,58,49,70,46,79,42);
  L(tan,57,50,63,53,72,51,80,46);L(gold,72,51,80,46);
  // Scowling brow shaped like the crest of a wave
  O(cedar,44,42,49,34,56,32,66,36,80,33,92,25,105,23,98,31,88,35,81,40,65,43,56,41,50,44);
  P(tan,46,41,51,35,56,33,66,37,80,34,92,26,103,24,93,30,81,37,67,41,56,38);
  P(gold,47,40,51,35,56,33,66,37,80,34,92,26,85,33,67,39,56,36);
  L(pale,48,39,51,35,56,33,66,37,80,34,91,27);L(white,51,35,56,33,60,35);
  L(oak,55,38,65,41,77,39);L(tan,58,29,68,31,80,27);
  P(gold,61,29,73,24,83,24,74,27,68,30);
  L(pale,63,28,73,24,81,24);
  L(cedar,95,51,89,54,93,54);L(tan,94,55,97,54);
  dot(ice,50,47);dot(light,52,49);dot(sea,54,51);
  // Gilt jaw hinge and dangling knot
  disk(ink,86,61,7);disk(rust,86,61,6);disk(gold,85,60,5);disk(oak,86,61,4);disk(red,86,61,3);disk(fire,85,60,2);dot(white,84,59);
  L(ink,88,67,87,74,90,81);L(tan,89,67,88,74,91,81);
  ribbon(90,79,18,t);
  // Long white whisker swept by the wind
  curve(sea,[29,59,16,56,8,66,0,78,14,89,25,98,44,97+s*4,69,94,71+w*4,112],2,shade);
  curve(ice,[29,59,16,56,8,66,0,78,14,89,25,98,44,97+s*4,69,94,71+w*4,112]);
  curve(light,[34,58,22,64,19,75,15,87,20+s*4,101],1,jade);
  glow(light,18,60,13,.29+.2*cast);
  if(cast)glow(sun,57,77,22,.7*cast);
 });
}
function wake(m){
 const {t,bite,cast}=m;
 // Rolling wake with sideward tongues of spray
 for(let i=0;i<9;i++){
  const f=i<4?1:-1,x=(i<4?28+i*22:194-(i-4)*21)+3*sin(t*2+i),y=148+sin(i+t*2)*2;
  let scale=(i===0||i===4?1.32+.13*sin(t*2+i):.67+.22*sin(t*2+i))*(1+.33*bite+.25*cast);
  place(0,0,.1*sin(t+i),x,y,()=>{
   P(shade,23,3,1,9,-16,4,-23,-3,-12,0,-19,-15,-23,-18,-14,-18,-5,-13,1,-6,8,-12,9,-6,18,1);
   P(jade,21,3,2,6,-11,3,-17,1,-9,1,-15,-13,-21,-18,-15,-17,-5,-12,3,-4,8,-8,9,-2);
   P(mal,-10,-1,-15,-13,-21,-18,-14,-17,-5,-12,2,-4,7,-6,11,-1,5,-3,1,1);
   P(light,-19,-17,-13,-17,-5,-12,1,-6,-7,-10,-12,-11);
   P(foam,-20,-18,-14,-18,-8,-15,-13,-15,-16,-12,-15,-16);
   L(ice,-21,-18,-15,-18,-12,-17);
   L(foam,-5,-11,3,-4,6,-6,13,-1);
   L(sea,-10,2,-6,3,1,2,6,4);
   // Curls of foam break into spray
   const curl=sin(t*2+i*1.7),u=-16+curl*3;
   P(mal,-16,-8,u-2,-13,u-8,-15,u-4,-19,u+3,-19,u+7,-16,-4,-12,-10,-7);
   P(light,-15,-10,u-1,-15,u-6,-16,u-4,-19,u+3,-18,u+7,-15,-5,-12,-10,-11);
   L(foam,u-7,-16,u-4,-19,u+2,-19,u+6,-16,u+4,-15,u+6,-13);
   L(ice,u-6,-17,u-4,-19,u,-19);
   L(foam,u-4,-17,u,-16,u-2,-12);
   L(sea,-14,-11,-10,-7,-9,-3,-5,-1);
   dot(ice,u+3,-22);dot(foam,u-6,-12);
   L(light,-8,-4,-4,-3,2,-1,8,-2,13,1);
   L(mal,-6,1,1,3,8,3,12,2);
  },f,scale);
 }
 for(let i=0;i<50;i++){
  const u=i*.719+t/tau*(3+i%3),a=u-floor(u),f=i%2?-1:1;
  const x=110+f*(8+i*31%90+11*a),y=152-4*a*(1-a)*(12+i%12*2.4+8*cast+9*bite);
  if(i%8===0)disk(foam,x,y,1);
  else dot(i%3?light:ice,x,y);
 }
 for(let i=0;i<6;i++){
  let x=15+i*33+5*sin(t+i),y=148+2*cos(t*2+i);
  curve(sea,[x,y,x+7,y+5,x+17,y+1,x+24,y-3,x+28,y]);
  L(light,x+7,y+2,x+13,y+2,x+17,y);dot(ice,x+15,y);
 }
 for(let i=0;i<15;i++){
  let x=15+(173*i)%183+sin(t+i)*6,y=152+(i*7)%12;
  L(i%3?sea:foam,x,y,x+3+i*3%13,y);
 }
}
function king(m){
 const {t,bite,cast,wind,fall,flinch,stun}=m;
 place(105,124,sin(t+.62)*.018-.045*bite+.035*flinch+.1*fall,flinch*4-bite*3,2*sin(t)-cast*3+fall*57,()=>{
  sail(m);neck(m);hull(m);talon(m);head(m);
 });
 if(fall>0)D.fill(0, (24+151)*W);
 wake(m);
 for(let i=0;i<16;i++){
  const a=i*.567+t/tau,p=a-floor(a);
  let x=18+(i*151)%184+sin(t*2+i)*5,y=154-p*117;
  if(i%4===0){disk(light,x,y,1);glow(light,x,y,6,.3)}
  else if(i%3===0)L(foam,x,y,x+1,y-2);else dot(ice,x,y);
 }
}
// A 48-frame idle cycle is rasterized once, lazily. Transitions share a short ring.
const idleFrames=new Map(),changes=new Map();
function sprite(kind,t,action,p){
 const idle=action==="idle",frame=(floor(t*24)%48+48)%48,step=idle?0:round(p*32),key=kind+action+"_"+frame+"_"+step;
 const cache=idle?idleFrames:changes;
 let canvas=cache.get(key);if(canvas)return canvas;
 const isKing=kind==="king";
 W=(isKing?224:126)+48;H=(isKing?168:82)+48;
 if(cache.size>=(idle?96:6)){
  const oldest=cache.keys().next().value;canvas=cache.get(oldest);cache.delete(oldest);
 }
 canvas=canvas||document.createElement("canvas");
 if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 const c=canvas.getContext("2d",{willReadFrequently:true}),px=c.createImageData(W,H);
 D=new Uint32Array(px.data.buffer);M=[1,0,0,1,24,24];glows=[];
 const q=pose(frame*tau/48,action,step/32);
 if(isKing)king(q);else fish(q);
 bloom();
 if(q.flinch||q.fall){
  const flash=round(154*q.flinch);
  for(let j=0;j<D.length;j++){
   let v=D[j];if(!v)continue;
   D[j]=(round((v>>>24)*(1-q.fall))<<24)|(min(255,((v>>16)&255)+.72*flash)<<16)|(min(255,((v>>8)&255)+.8*flash)<<8)|min(255,(v&255)+flash);
  }
 }
 c.putImageData(px,0,0);
 cache.set(key,canvas);return canvas;
}
drawEnemy=(ctx,kind,x,y,h,dir=-1,t=0,action="idle",progress=0)=>{
 const c=sprite(kind,t,action,progress),scale=h/(c.height-48),w=round(c.width*scale);
 ctx.save();ctx.translate(round(x),round(y));if(dir>0)ctx.scale(-1,1);
 ctx.imageSmoothingEnabled=false;ctx.drawImage(c,-round(w/2),-round((c.height-24)*scale),w,round(c.height*scale));ctx.restore();
};
})();

/* Chuyến đò 0 giờ • perspective stage and choreography */
function makeStage(canvas) {
'use strict';
// Never willReadFrequently here: it moves the whole street onto the CPU, which
// is what made the picture stutter on phones. Nothing reads these pixels back.
let c=canvas.getContext('2d',{alpha:false});
const sin=Math.sin, cos=Math.cos, pi=Math.PI, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), mix=(a,b,f)=>a+(b-a)*f;
function bitmap(w,h,paint,read=false){
 let b=document.createElement('canvas');b.width=w;b.height=h;paint(b.getContext('2d',{willReadFrequently:read}));return b
}
// Chỉ bản không có V10Private mới dùng bộ đồ vẽ cũ: dựng khi cần, đỡ 15 MB và 50 ms lúc vào phố.
let props=null,blurProps=null;
function doCu(){
 props=[[149,8,310,498],[557,4,428,487],[1006,70,526,391],[20,571,508,425],[610,519,286,497],[1014,516,513,501]].map(([x,y,w,h])=>bitmap(w,h,d=>d.drawImage(pics[3],x,y,w,h,0,0,w,h)));
props.push(...streetProps.slice(0,8));
 blurProps=props.map(im=>bitmap(im.width+30,im.height+30,d=>{if(im.width){d.filter='blur(5px)';d.drawImage(im,15,15)}}));
}
// Reuse silhouettes during the whole walk. Filtering every stall every
// frame makes the street considerably slower on software canvas.
const silhouettes=[];
function shadow(id,im){
 return silhouettes[id]||(silhouettes[id]=bitmap(im.width,im.height,d=>{
  d.drawImage(im,0,0);d.globalCompositeOperation='source-in';
  d.fillStyle='#000';d.fillRect(0,0,im.width,im.height);
 }));
}
const backgrounds=pics;
let seed=34261;function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const stars=Array.from({length:420},()=>[rng(),rng(),rng(),rng()]);
const shines={};
function glow(x,y,w,h,color='255,153,52',opacity=.5,op='lighter'){
 if(x+w<0||x-w>W||y-h>H||y+h<0||opacity<=0)return;
 if(!shines[color])shines[color]=bitmap(192,192,d=>{let a=d.createRadialGradient(96,96,0,96,96,96);[1,.65,.3,.1,0].forEach((n,i)=>a.addColorStop(i/4,'rgba('+color+','+n+')'));d.fillStyle=a;d.fillRect(0,0,192,192)});
 c.save();c.globalCompositeOperation=op;c.globalAlpha*=clamp(opacity,0,1);c.drawImage(shines[color],x-w,y-h,w*2,h*2);c.restore()
}
function line(points,stroke,lw,fill){
 c.beginPath();for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
}
function oval(x,y,rx,ry,col,lw=0){
 c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,pi*2);if(lw){c.lineWidth=lw;c.strokeStyle=col;c.stroke()}else {c.fillStyle=col;c.fill()}
}
// 0–5 original lamp, shrine, scooter, baskets, bollard, palm.
// 6–13 snail stand, chairs, grill, bread cart, oil, bikes, barrier, booth.
// The riverbank and storefronts stay outside the playable -245..235 band.
const layouts=[
 [[0,-1190,-293,259],[5,-1060,-295,107],[6,-765,-273,167],[7,-570,-269,66],[5,-410,-283,99],[1,-175,-240,154],[0,162,-297,262],[8,356,-289,172],[7,545,-274,67],[5,713,-290,107],[2,890,-275,74],[0,1190,-281,278],[3,-930,381,83],[5,-527,405,113],[7,6,393,70],[5,598,380,99],[3,982,389,80]],
 [[4,-1130,-276,94],[0,-961,-282,276],[3,-694,-274,81],[4,-410,-272,90],[3,-290,-270,74],[1,190,-240,154],[5,337,-270,103],[0,590,-291,271],[4,951,-264,96],[3,1196,-277,85],[4,-987,373,103],[3,-403,382,90],[4,204,386,98],[5,691,400,103],[3,992,394,89]],
 [[5,-1045,-292,112],[3,-893,-268,79],[4,-614,-271,91],[4,-362,-280,86],[5,590,-279,117],[1,854,-240,154],[4,1040,-275,89],[4,-848,394,97],[5,-405,411,113],[4,525,398,103],[3,987,388,91]],
 [[5,-1141,-280,98],[9,-867,-268,159],[7,-662,-273,66],[0,-528,-281,259],[3,-335,-287,69],[1,-175,-240,154],[5,-20,-291,102],[2,269,-275,69],[0,458,-282,268],[8,711,-271,169],[7,892,-279,74],[5,1098,-280,96],[5,-889,402,117],[3,-339,382,88],[5,173,395,103],[7,637,389,74],[5,1075,398,123]],
 [[12,-1215,-294,71],[13,-920,-277,184],[10,-693,-278,94],[2,-551,-277,73],[0,-415,-284,264],[1,-175,-240,154],[5,-40,-279,102],[11,190,-268,85],[10,425,-279,98],[0,660,-291,261],[12,874,-282,64],[2,1008,-277,71],[10,-1002,400,99],[12,-596,376,67],[5,-73,413,110],[12,394,373,64],[10,805,389,91]]
];
let screen=c;
let cacheKey='',cache=null,slow=0,total=0,low=false;
let lead=0,W=1280,H=720,ratio=1,t=0,camX=0,zoom=1,anchor=500;
let area,zone,day,g,portrait,view,hero,short,plane,objects,spots=[],lastArea=-1;
let wheel=0,turnBike=0,troi=false;
let sizeWait=0,sw=0,sh=0,dpr=0,reduce=false,cycle=0,hx=0,hz=0,lastHero=-1;
const project=(x,z,e=0)=>{let f=1030/(1030-z),k=f*zoom;return {x:W/2+(x-camX)*k,y:anchor+(f-1)*depth*zoom-e*k,k}};
function unproject(x,y){
 const f=clamp(1+(y-anchor)/(depth*zoom),1030/1275,1030/795);
 return {x:camX+(x-W/2)/f/zoom,z:1030*(1-1/f)}
}
function size(){
 // Reading layout on every frame forced a style pass; look again only now and then.
 if(sw&&++sizeWait<24&&canvas.width)return;
 sizeWait=0;
 const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight,p=window.devicePixelRatio||1;
 if(sw===w&&sh===h&&p===dpr)return;
 sw=w;sh=h;dpr=p;
 const a=w/h;portrait=a<=1;short=h<=560&&a>1;
 H=portrait?Math.max(900,460/a):720;W=H*a;
 // Keep the street print near CSS resolution on slow desktops. Restrict
 // supersampling on phones before shrinking the entire scene.
 const budget=low?Math.min(960000,Math.max(630000,w*h)):1680000;
 ratio=Math.min(2.25,Math.max(1,p)*h/H,1760/W,1410/H,Math.sqrt(budget/(W*H)));
 cacheKey='';cache=null;
 canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
}
function camera(dt){
 const u=1-Math.exp(-dt*4.55),cutNow=lastArea!==zone||g.cut||lastHero!==hero.id;
 // The look-ahead follows a turn slowly, so a quick change of facing does
 // not throw the whole street sideways.
 const ahead=reduce?0:hero.dir*Math.min(59,W*.077);
 lead=cutNow?ahead:mix(lead,ahead,1-Math.exp(-dt*2.1));
 let x=hero.x+lead,z=portrait?1.13:1.015,y=H*(portrait?.615:.662)-hero.z*.195;
 if(view==='intro'&&!reduce){
  const u=clamp(g.intro/2.5,0,1);x=hero.x+210*(1-u)**2;z=.89+.125*u;y=H*(.78-.118*u)
 }else if(g.longMount&&view==='walk'){z=Math.min(z,portrait?.91:.98);y=H*(portrait?.63:.66)-hero.z*.195;}else if(view==='talk'){
  const at=g.look||hero;
  x=mix(hero.x,at.x,.5);
  z=Math.min(reduce?1.05:portrait?1.2:1.48,W*.76/Math.max(1,Math.abs(hero.x-at.x)));
  y=H*(portrait?.568:.61)-.5*(at.z+hero.z)*.405;
 }
 const cut=cutNow;
 if(cut){cycle=0}
 else if(hero.running)cycle=(cycle+Math.min(44,Math.hypot(hero.x-hx,hero.z-hz))/(window.V10Pho?.stride||146))%1;
 if(g.ride&&!cut&&hero.running){
  const dx=hero.x-hx,dz=hero.z-hz,d=Math.hypot(dx,dz)
  const geom=window.QBike99.geometry;wheel=(wheel+d*geom.referenceHeight/(geom.wheelRadius*streetHeight(hero.id)))%(Math.PI*2)
  turnBike=Math.abs(dz)>.28*d?Math.sign(dz)*hero.dir:0
 }else turnBike=0
 hx=hero.x;hz=hero.z;lastHero=hero.id;
 const camCu=camX,neoCu=anchor;
 camX=cut?x:mix(camX,x,u);zoom=cut?z:mix(zoom,z,u);anchor=cut?y:mix(anchor,y,u);
 if(Math.abs(camX-x)<.3)camX=x;if(Math.abs(zoom-z)<.001)zoom=z;if(Math.abs(anchor-y)<.3)anchor=y;
 troi=!cut&&(Math.abs(camX-camCu)+Math.abs(anchor-neoCu)>.01||hero.running);
 g.cut=false;lastArea=zone;plane=project(0,-325).y;
}
function backdrop(){
 if(window.QPho991?.backdrop(c,{area,zone,day,W,H,camX,anchor,zoom,plane,t,portrait,low,reduce,project,pics,streetProps}))return;
 let img=backgrounds[area],market=area===0;
 let h=market?Math.max(plane/.789+1, (W+1110)*.401, H*.935)* (1+Math.max(0,zoom-1)*.22)
 :Math.max(W*.412,H*.865)*(1+(zoom-1)*.145);
 let w=h*img.width/img.height;
 let x=clamp((W-w)/2-camX*(market?.50:.145),W-w,0);
 let y=market?plane-.789*h:Math.min(0,plane-h*(area===1?.748:.706));
 c.drawImage(img,x,y,w,h);
 let start=area===1?.67:.555;
 if(!market){
  for(let l=0;l<57;l++){
   const [a,b,d,q]=stars[l],sy=start+(1-start)*a;if(y+sy*h>plane)continue;
   c.drawImage(img,0,img.height*sy,img.width,2+q*2,x+sin(t*(1+q)+b*40)*3,y+sy*h,w,2+q*2)
  }
  if(area===1)glow(x+w*.668,y+h*.146,h*.215,h*.205,'255,225,159',.19+.04*sin(t*.58));
  for(let j=0;j<38;j++){
   let [a,b,u,k]=stars[j];let sx=x+w*a,sy=y+h*(start+(.24*u));if(sy>plane)continue;
   c.fillStyle='rgba(255,248,196,'+(.35+.34*sin(t*3+40*k))+')';c.fillRect(sx+sin(t+u*30)*4,sy,3+8*b,1.2)
  }
 }
 c.fillStyle=area===0?'rgba(6,17,36,.26)':area===1?'rgba(6,20,43,.18)':'rgba(1,12,27,.32)';
 c.fillRect(0,0,W,H);
 // Low-lying river mist has a separate, slower travel speed.
 for(let i=0;i<5;i++){
  const l=stars[38+i];glow(W*((l[0]+t*.009)%1.4-.2),plane-H*(l[2]*.14),W*.44,50+l[1]*105,area===2?'37,180,156':'116,187,224',market?.042:.066)
 }
}
function pier(){
 let z=-303, col=area===2?'#438585':'#637d90';
 for(let i=-14;i<=14;i++){
  let a=project(i*225,z,60),b=project((i+1)*225,z,60),k=a.k;
  if(b.x<0||a.x>W)continue;
  if(area===2&&i>=-1&&i<=2)continue;
  for(let u of [0,1]){
   c.beginPath();c.moveTo(a.x,a.y+u*25*k);c.quadraticCurveTo((a.x+b.x)/2,(a.y+(u*25+31)*k),b.x,b.y+u*25*k);c.lineWidth=5*k;c.strokeStyle='#080f1d';c.stroke();
   c.lineWidth=1*k;c.strokeStyle=col;c.stroke()
  }
  for(let o of [a,b]){
   c.fillStyle='#10151c';c.fillRect(o.x-8*k,o.y-10*k,16*k,70*k);
   c.fillStyle='#615344';c.fillRect(o.x-7*k,o.y-10*k,3*k,68*k);c.fillStyle=col;c.fillRect(o.x-9*k,o.y-11*k,17*k,3*k);
   for(let i=0;i<3;i++){c.fillStyle=i===1?'#665045':col;c.fillRect(o.x-9*k,o.y+3*i*k,18*k,2*k)}
  }
 }
}
function lampLight(x,z,h){
 let p=project(x,z),a=project(x+h*.17,z+85);
 glow(a.x,a.y,h*.78*a.k,h*.19*a.k,'255,123,23',.25);
 for(let i=0;i<(low?9:17);i++){
  let [v,s,u,r]=stars[i],f=project(x+h*(.183+v*.12-.06)+s*72-36,z+u*460);
  c.fillStyle='rgba(255,169,56,'+(.085+.10*r+.045*sin(i+t*3))+')';c.fillRect(f.x,f.y,2+r*18,(i%2+1)*f.k)
 }
}
function lamp(o,p,h){
 let x=p.x+.17*h,y=p.y-.654*h;
 let grad=c.createLinearGradient(0,y,0,p.y+35);
 grad.addColorStop(0,'rgba(255,192,75,.25)');grad.addColorStop(.75,'rgba(240,177,92,.055)');grad.addColorStop(1,'rgba(245,159,66,0)');
 c.save();c.globalCompositeOperation='lighter';
 line([x-h*.044,y,x+h*.043,y,x+h*.355,p.y+35,x-h*.365,p.y+35],null,0,grad);
 c.restore();glow(x,y,h*.345,h*.345,'255,136,23',.54+.027*sin(t*9));glow(x,y,h*.096,h*.096,'255,211,113',.87)
}
function prop(o){
 const [id,x,z,height]=o,p=project(x,z),h=p.k*height,fore=z>=300;
 if(p.x<-h||p.x>W+h)return;
 if(window.V10Pho?.scenery(c,id,p,h,fore))return;
 if(!props)doCu();
 const im=fore?blurProps[id]:props[id];
 if(!im.width||!im.height)return;
 const w=h*im.width/im.height;
 if(!fore){
  glow(p.x,p.y,w*.68,h*.13,'0,4,12',day?.56:.83,'source-over');
  if(day){c.save();c.translate(p.x,p.y);c.transform(1,0,-.48,-.24,0,0);c.globalAlpha=.26;c.drawImage(shadow(id,im),-w/2,-h,w,h);c.restore()}
  c.save();c.globalAlpha=day?.055:.14;c.translate(p.x,p.y);c.scale(1,-.5);c.drawImage(im,-w/2,-h,w,h);c.restore()
 }
 c.save();if(fore)c.globalAlpha=.90;
 c.drawImage(im,p.x-w/2,p.y-h,w,h);
 if(id===0&&!day)lamp(o,p,h);
 if(id===1){glow(p.x,p.y-.47*h,h*.67,h*.66,'255,80,16',.3);glow(p.x,p.y-.48*h,h*.2,h*.15,'255,186,84',.34+.04*sin(t*6))}
 if(id===2&&!day)glow(p.x+.22*h,p.y-.768*h,33,33,'255,167,51',.4);
 c.restore()
}
let inkGround1459=false;
function ground(){
 inkGround1459=!!deck(c,area,W,H,t,project,camX,day,zone);
 if(inkGround1459)return;
 let s=c.createLinearGradient(0,plane,0,H);
 if(day){
  s.addColorStop(0,'rgba(15,36,59,.32)');s.addColorStop(.39,'rgba(255,182,96,.048)');s.addColorStop(1,'rgba(4,26,52,.28)');
 }else{
 s.addColorStop(0,'rgba(0,5,17,.4)');s.addColorStop(.28,'rgba(13,37,53,.06)');s.addColorStop(1,'rgba(2,11,19,.60)');
 }
 c.fillStyle=s;c.fillRect(0,plane,W,H-plane);
 if(area!==0&&!window.V10Private)pier();
 if(day){
  for(let i=-4;i<5;i++){
   const p=project(i*412+126,-270);
   glow(p.x,p.y+83,184,128,'255,216,139',.135);
  }
  return;
 }
 for(let [i,x,z,h] of objects)if(i===0)lampLight(x,z,h);
 // Street pools already follow actual lamps via lampLight; no duplicate unanchored glow.
 if(area>0){let xx=W*.56;glow(xx,plane+105,178,195,'120,193,240',.18)}
 }
function splashes(){
 for(let i=0;i<(low?12:27);i++){
  let [a,b,d,v]=stars[i+30],r=(t*(.9+v*.56)+a*8)%1,pt=project((b-.5)*2360+Math.round((camX-(b-.5)*2360)/2360)*2360,-300+d*710);
  if(pt.x<0||pt.x>W||pt.y>H)continue;
  oval(pt.x,pt.y,16*r*pt.k,4*r*pt.k,'rgba(170,222,249,'+(.33*(1-r))+')',1);
  if(r<.17){c.fillStyle='#c9f8ffab';c.fillRect(pt.x,pt.y-3,1.6,3)}
 }
}
// World-anchored, district-specific atmosphere. Draw behind the cast so
// actual approved silhouettes and navigation remain readable.
function atmosphere(){
 if(reduce||view==='intro')return;
 c.save();
 const dock=zone===1||zone===2,iron=zone===3||zone===4;
 const count=low||portrait?5:10;
 if(dock){
  // Water mist hugs the far bank. Light traces are short horizontal
  // fragments rather than orange sprites drifting in front of the hero.
  for(let j=0;j<count;j++){
   const [a,b,d,q]=stars[40+j],x=-1120+a*2240,z=-267+d*56;
   const p=project(x+14*sin(t*.27+b*18),z);
   if(p.x<-80||p.x>W+80||p.y<0||p.y>H)continue;
   const k=p.k,phase=.5+.5*sin(t*.62+q*19);
   c.globalAlpha=1;if(j%3===0)glow(p.x,p.y-8*k,(74+d*61)*k,18*k,zone===2?'112,147,133':'150,170,168',.065+.028*phase);
   c.globalAlpha=.14+.14*phase;
   c.strokeStyle=zone===2?'#9bc7b2':'#d5c6a1';c.lineWidth=Math.max(.6,k*.8);
   c.beginPath();c.moveTo(p.x-17*k,p.y+2*k);c.lineTo(p.x+(8+q*16)*k,p.y+2*k);c.stroke();
  }
 }else if(iron){
  // Local exhaust belongs to existing tall structures, never random
  // foreground rectangles. Every plume drifts in scene coordinates.
  let n=0;
  for(const [kind,x,z,h] of objects){
   if(z>=0||h<135||![6,8,9,13].includes(kind)||n>=(low?2:4))continue;
   const p=project(x,z,h*.58);if(p.x<-95||p.x>W+95||p.y< -70||p.y>H)continue;
   n++;
   for(let j=0;j<(low?2:3);j++){
    const f=(t*.26+j/3+n*.27)%1,xx=p.x+(10+27*f)*p.k,yy=p.y-f*44*p.k;
    c.globalAlpha=1;glow(xx,yy,(18+27*f)*p.k,(10+16*f)*p.k,zone===3?'149,136,108':'130,151,144',.10*(1-f));
    if(zone===4&&j===0){c.globalAlpha=.25*Math.sin(f*Math.PI);c.fillStyle='#c38856';c.fillRect(p.x+2*p.k,p.y-3*f*p.k,1.6*p.k,1.2*p.k)}
   }
  }
 }else{
  // A few scraps move across the wet market pavement in the world plane.
  for(let j=0;j<count;j++){
   const [a,b,d,q]=stars[90+j],x=-1090+a*2180+Math.sin(t*.45+j)*15,z=-135+b*290;
   const p=project(x,z);if(p.x<0||p.x>W||p.y<0||p.y>H)continue;
   c.globalAlpha=(day?.18:.23)*(.65+.35*Math.sin(t*.55+j));c.fillStyle=j%3?'#b3a383':'#927761';
   c.save();c.translate(p.x,p.y);c.rotate(.18*Math.sin(t*.8+q*8));c.fillRect(0,0,(2+d*3)*p.k,1.1*p.k);c.restore();
  }
 }
 c.restore();
}
function particles(){
 // A very small foreground rain layer gives parallax without hiding
 // the environment or faces. Reduced motion skips this function entirely.
 if(area===2||day)return;
 c.save();
 for(let i=0;i<(low||portrait?24:52);i++){
  const [a,b,d,q]=stars[i],sy=(b*H+t*(450+d*510))%(H+60)-30;
  const x=((a*(W+320)-sy*.139-camX*(.31+d*.75))%(W+320)+W+320)%(W+320)-100;
  const len=4+d*17;
  line([x,sy,x-len*.14,sy+len],'rgba(162,204,208,'+(.035+q*q*.11)+')',.55+d*.55);
 }
 c.restore();
}

// Runtime courier palette keeps the radio, bag and ponytail from
// the local resident sheet while giving An her own gold rain jacket.
let courier;
function jacket(sheet){
 if(courier)return courier;
 courier=bitmap(sheet.width,sheet.height,d=>{
  d.drawImage(sheet,0,0);
  let source;
  try{source=d.getImageData(0,0,sheet.width,sheet.height)}catch{
   // Local-file previews may block pixel reads. Keep the frame visible.
   d.globalCompositeOperation='source-atop';d.fillStyle='#eea30080';
   for(let k=0;k<4;k++)for(let row=0;row<2;row++)d.fillRect(67+k*192,84+row*192,62,76);
   return;
  }
  const rgba=source.data;
  for(let y=0;y<384;y++){
   const row=y%192;if(row<81||row>164)continue;
   for(let x=0;x<768;x++){
    const u=x%192;if(u<54||u>137)continue;
    const off=(x+y*768)*4,r=rgba[off],g=rgba[off+1],b=rgba[off+2];
    if(r<74||b<65||g<b-15||r-b>74||g-r>14||rgba[off+3]===0)continue;
    rgba[off]=Math.min(255,r*1.19+5);rgba[off+1]=Math.min(218,g*.90);
    rgba[off+2]=b*.22;
   }
  }
  d.putImageData(source,0,0)
 });
 return courier
}
// Street residents use their existing paper portraits and 4×5 motion atlases.
// Fixed visible reference heights measured from alpha ≥32, not the transparent
// canvas. Motion soles all end at row 188; x=93 is their measured boot centre.
// Preserve one uniform scale for idle + walk + mirrored face. Do not fit width
// and height independently, scale single frames separately or stretch limbs.
// The original static ghost prints are right-facing, the motion sheets left.
const RESIDENT444_GEOMETRY=Object.freeze([
 [93,188,159,1],[93,188,156,1],[93,188,151,1],[93,188,158,1],
 [93,188,155,1],[93,188,156,1],[93,188,162,1],[93,188,157,1],
 [127,356,336,0],[127,356,326,0],[150,356,339,0],[93,188,158,1],[127,356,337,0]
]);
// Same scale for procedural fallback, measured from its 12 idle/8 walk poses.
const RESIDENT444_RIG_HEIGHT=Object.freeze([171,168,163,170,166,168,174,169,170,165,172,170,171]);
function paintResident444(c,img,i,x,y,h,dir,t,action,still){
 const ref=RESIDENT444_GEOMETRY[i];
 const iw=img?.naturalWidth??img?.width,ih=img?.naturalHeight??img?.height;
 if(!ref||!(h>0)||!iw)return false;
 const [footX,footY,bodyH,motion]=ref;
 if(motion?(iw!==768||ih!==960):(iw!==242||ih!==360))return false;
 const scale=h/bodyH,face=dir<0?-1:1,tick=still?0:Math.max(0,Number(t)||0);
 c.save();
 try{
  c.translate(x,y);c.imageSmoothingEnabled=true;
  c.scale((motion?-face:face)*scale,scale);
  if(motion){
   const moving=action==='run'&&!still,frame=still?0:Math.floor(tick*(moving?9:4)+i*2.21)%4;
   c.drawImage(img,frame*192,moving?192:0,192,192,-footX,-footY,192,192);
  }else{
   // This resident only has a still cutout. Keep its own silhouette and
   // sole exact instead of inventing a stretch or artificial walk pose.
   c.drawImage(img,-footX,-footY);
  }
  return true;
 }finally{c.restore()}
}
function citizen(c,kind,x,y,h,dir,t,action,index){
 const i=kind==='an'?11:kind==='mi'?12:kind==='bay'?0:index;
 const img=citizens[i],sheet=i===11&&img?.naturalWidth===768?jacket(img):img;
 if(paintResident444(c,sheet,i,x,y,h,dir,t,action,reduce))return;
 // No wrong face or distorted fallback on a missing file; retain the
 // established procedural rig while art is loading or unprovided.
 const rigH=h*172/(RESIDENT444_RIG_HEIGHT[i]||172);
 window.V10Residents?.draw(c,x,y,rigH,i,reduce?0:t,!reduce&&action==='run',dir);
}
function actor(kind,p,h,dir,action='idle',u=0,lev=0,index=0){
 if(window.V10Pho && kind!=='fish' && kind!=='king')h*=window.V10Pho.figure;
 const {x,y}=p,en=kind==='fish'||kind==='king',fn=kind==='lead'?drawLeader:en?drawEnemy:citizen;
 if(x<-h*1.4||x>W+h*1.4)return;
 let sw=h*(en?.67:.41),dy=y-lev;
 if(day){
  c.save();c.translate(x,y);c.rotate(.40);
  glow(h*.28,0,h*.54,h*.17,'8,20,34',.45,'source-over');c.restore()
 }
 glow(x,y-1,sw*1.6,h*.15,'0,3,10',day?.69:.95,'source-over');
 // The leading contact shadow stays under the sole while the wash
 // extends away from the warm side of the street.
 oval(x,y,sw*.82,h*.052,'rgba(12,8,4,.63)');
 oval(x,y-1,sw*.51,h*.03,'rgba(8,6,3,.86)');
 if(!en){
  c.save();c.translate(x,y);c.scale(dir,1);
  for(let j=0;j<5;j++)oval(-j*h*.05,j*h*.012,sw*(.46-j*.04),h*.017,'rgba(14,9,4,.27)');
  c.restore()
 }
 c.save();c.globalAlpha=day?.085:area===2?.26:.19;c.translate(x,y);c.transform(1,0,-.05,-.64,0,0);fn(c,kind,0,-lev,h,dir,t,action,fn===citizen?index:u);c.restore();
 if(en||kind==='bay'&&!day){glow(x,dy-h*.49,h*.9,h*.86,'27,156,170',.33)}
 if(kind==='lead'){glow(x,dy-h*.48,h*.65,h*.78,'255,169,62',.18);if(hero.running&&!reduce&&!day){
  for(let i=0;i<12;i++){let v=(t*2.95+i*.14)%1;c.fillStyle='rgba(161,219,249,'+(.56*(1-v))+')';c.fillRect(x-dir*v*78+cos(i)*16,y-23*sin(v*pi)*stars[i][1]+cos(i)*3,2+v*3,3)}
 }}
 // Đứng yên thì đặt đúng điểm ảnh cho nét; máy quay đang trôi mà làm tròn thì người run so với mặt đường.
 const ne=v=>troi?v:Math.round(v*ratio)/ratio;
 fn(c,kind,ne(x),ne(dy),h,dir,t,action,fn===citizen?index:u);
 if(action==='guard'){
  c.lineWidth=3;c.strokeStyle='#83ffef';c.beginPath();c.arc(x,dy-h*.49,h*.62,-1.25,1.25);c.stroke();
  glow(x+h*.43,dy-h*.5,h*.44,h*.7,'79,255,221',.4)
 }
 if(action==='cast'){glow(x,dy-.67*h,h,h,'255,206,107',.36+.28*sin(u*pi))}
 if(kind==='king'&&action!=='down')glow(x-.27*h,dy-h*.71,h*.15,h*.15,'255,89,24',.48);
}
// Use Quận 444's selected character, costume and joint rigs. World-space
// distance drives the same heel cycle in both the body and its reflection.
// Q73Rig applies the individual Epic ratio to the 136-unit street camera.
const streetHeight=i=>window.QTiLe999?.fieldHeight(136,i)??([136,132,130,136,139,136,136,136,136,136][i]??128);
function drawLeader(c,kind,x,y,h,dir,tick,action){
 const i=hero.id??0, skins=window.Q444Skins;
 const skin=([skins?.current,skins?.currentDung,skins?.currentLinh][i]||'original');
 const moving=action==='run'&&!reduce, move=moving?'run':'idle', alpha=c.globalAlpha;
 const opt={i,height:h,face:dir,time:tick,move,cycle,run:+moving,sprint:+moving,span:h*1.09,alpha};
 if(moving&&window.V10Pho){
  opt.span=window.V10Pho.stride*h/(window.V10Pho.figure*streetHeight(i)*1.04);
  // Running is distinct from a resident's walking pace.
 }
 c.save();
 try{
  c.translate(x,y);c.globalAlpha=1;
  if(window.Q16Skins?.draw(c,{...opt,still:reduce}))return;
  if(moving&&i<3&&skin!=='original'&&window.V10Motion?.draw(c,{...opt,skin}))return;
  if(!moving&&i<3&&!reduce)c.scale(1,1+.008*sin(tick*3));
  if(skin!=='original'){
   if(i===0){
    if(window.Duy24?.paint(c,{...opt,skin}))return;
    if(skins.ink(c,skin,false,skins.frame(false,move,cycle),0,0,h,dir,alpha,tick))return;
   }else{
    if(moving){c.translate(0,-h*.035*Math.abs(sin(cycle*2*pi)));c.rotate(dir*.055)}
    if(skins.linInk(c,skin,false,skins.linFrame(move,cycle),0,0,h,dir,alpha,Infinity,tick))return;
   }
  }
  if(window.Q15Team?.draw(c,{...opt,skin,still:reduce}))return;
  // The field atlas carries the relaxed poses for the photographer
  // and the archer. Keep weapons lowered during conversations.
  if(!moving&&skin==='original'&&(i===1||i===2)&&typeof atlases57!=='undefined'){
   const rest=atlases57[i]?.rest;
   if(rest?.naturalWidth&&rest.naturalHeight){
    const w=h*rest.naturalWidth/rest.naturalHeight;
    c.globalAlpha=alpha;c.scale(dir,1);c.drawImage(rest,-w*(i===2?.48:.54),-h,w,h);return;
   }
  }
  if(window.Q73Rig?.draw(c,opt))return;
  if(i===5&&window.QGhost?.rig(c,opt))return;
  if((i===3||i===4)&&window.Q72Art?.rig(c,opt))return;
  const image=typeof assets!=='undefined'&&typeof chars!=='undefined'&&assets[chars[i]?.normal];
  c.globalAlpha=alpha;
  if(image?.naturalWidth){
   const w=h*image.naturalWidth/image.naturalHeight;
   c.scale(dir,1);c.drawImage(image,-w/2,-h,w,h);return
  }
  // The live rig will paint once its own sheet has decoded.
 }finally{c.restore()}
}
function paperBoat(p){
 let x=p.x,y=p.y-24+sin(t*2)*3;
 c.save();c.translate(x,y);c.scale(p.k,p.k);
 glow(0,0,69,70,'119,239,255',.5);
 line([-24,-4,0,2,24,-4,12,12,-12,12],null,0,'#ffe2a4');line([-12,-1,0,-14,11,-1,0,2],null,0,'#fffcde');line([0,2,24,-4,12,12],null,0,'#ba7444');
 c.restore()
}
// Shop and courier graphics are shared with the building panel. Cache the
// ink layers once. Draw WebP bases separately so SVG images need no network.
const inkLayers=new Map();
function inkLayer(id,html){
 if(!inkLayers.has(id)){
  const node=document.createElement('template');node.innerHTML=html();
  const svg=node.content.querySelector('svg');
  if(!svg){inkLayers.set(id,null);return null}
  svg.querySelector('image')?.remove();
  svg.removeAttribute('style');
  const [,,w,h]=svg.getAttribute('viewBox').split(' ');
  svg.setAttribute('width',w);svg.setAttribute('height',h);
  // An SVG used as a picture cannot load the game's lettering and falls back
  // to a serif. Lift the words out and paint them with the street typeface.
  // The transform attributes say where; no layout pass over the whole page.
  const words=[...svg.querySelectorAll('text')].map(n=>{
   let m=new DOMMatrix();
   for(let e=n;e&&e!==svg;e=e.parentNode){const a=e.transform?.baseVal?.consolidate()?.matrix;if(a)m=new DOMMatrix([a.a,a.b,a.c,a.d,a.e,a.f]).multiply(m)}
   const word={m:[m.a,m.b,m.c,m.d,m.e,m.f],x:+n.getAttribute('x')||0,y:+n.getAttribute('y')||0,
    size:parseFloat(n.getAttribute('font-size'))||30,fill:n.getAttribute('fill')||'#fff3d9',text:n.textContent.trim()};
   n.remove();return word;
  });
  const im=new Image(),layer={im,words,w:+w,h:+h,art:null};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  inkLayers.set(id,layer);
 }
 const layer=inkLayers.get(id);
 if(!layer)return null;
 if(layer.art)return layer.art;
 if(!layer.im.naturalWidth)return null;
 const art=bitmap(layer.w,layer.h,d=>{
  d.drawImage(layer.im,0,0,layer.w,layer.h);d.textAlign='center';
  for(const n of layer.words){
   d.save();d.transform(...n.m);d.fillStyle=n.fill;d.font=n.size+'px '+streetFont;
   d.fillText(n.text,n.x,n.y);d.restore();
  }
 });
 art.naturalWidth=layer.w;art.naturalHeight=layer.h;
 // Keep the lettering only once its font has arrived.
 if(!document.fonts||document.fonts.check('30px '+streetFont,'CƠM SƯỜN'))layer.art=art;
 else document.fonts.load('30px '+streetFont,'CƠM SƯỜN').catch(()=>{});
 return art;
}
const streetFont=getComputedStyle(document.body).getPropertyValue('--press444').trim()||'QUI,sans-serif';
// Brass emblems distinguish the services that reuse a common building shell.
function emblem(id,w,h){
 const dark='#1b100a',brass='#d8a260',cream='#ffe1a8';
 c.save();c.translate(0,-h*.78);c.scale(w/115,w/115);
 if(id==='cannon'){
  c.translate(-15,-6);c.rotate(-.30);
  line([-11,0,-4,-12,41,-8,43,-12,57,-12,57,12,43,12,40,8,-5,12],dark,3,'#4c5140');
  line([-4,-8,52,-5],brass,2);line([47,10,47,-11],dark,3);
  oval(0,1,12,12,dark);oval(0,1,8,8,brass);oval(0,1,5,5,'#6d4525');
 }else if(id==='radio'){
  line([-14,29,0,-43,14,29,-10,15,8,6,-6,-4,3,-20],dark,5);
  line([-14,29,0,-43,14,29,-10,15,8,6,-6,-4,3,-20],brass,2);
  oval(0,-43,5,5,'#f4532c');glow(0,-43,20,20,'255,92,36',.7);
 }else if(id==='clinic'||id==='rescue'){
  oval(0,0,17,17,dark);oval(0,0,14,14,'#af3721');
  if(id==='clinic'){
   line([-10,0,10,0],cream,6);line([0,-10,0,10],cream,6)
  }else{
   for(let i=0;i<4;i++){line([7,0,14,0],cream,5);c.rotate(pi/2)}
   oval(0,0,6,6,dark)
  }
 }else if(id==='night'){
  c.translate(0,10);oval(10,-1,7,6,dark,5);oval(10,-1,7,6,cream,2);
  line([-14,-9,10,-9,7,8,-10,8],dark,2,cream);line([-11,-5,7,-5],brass,2);
  line([-16,10,14,10],dark,5);line([-16,10,14,10],brass,2);
  for(let i=-1;i<2;i++)line([i*5,-12,i*5+2,-16,i*5-1,-20],cream,1.5)
 }
 c.restore();
}
function frontage(b){
 const {id,index,lv}=b,city=window.QPho143;
 const service=b.area!=null,front=b.z>0,tall=!service&&['hq','shelter'].includes(id);
 const p=project(b.x,tall?b.z-150:b.z),k=p.k;
 const base=streetProps[propNames.indexOf(service?b.art:city.shops[index].art)];
 const print=service?null:inkLayer(id,()=>city.art(index));
 const image=base||print;
 if(!image?.naturalWidth)return;
 const aspect=image.naturalWidth/image.naturalHeight;
 const m=city.elevation(id,lv); const h=service?Math.min((front?87:160)+lv*(front?7:12),(front?112:176)/aspect):m*136/1.72;
 const w=h*aspect;
 if(p.x< -w*.6*k-30||p.x>W+w*.6*k+30)return;
 const current=g.showArea===b.area&&g.showLot===b.lot&&g.clock<g.showUntil;
 const food=id==='food'||id==='cafe'||id==='night';
 c.save();c.translate(p.x,p.y);c.scale(k,k);
 if(front&&Math.abs(hero.x-b.x)<116&&hero.z>30)c.globalAlpha=.43;
 oval(0,0,w*.58,10,'#0c0908b9');
 c.save();c.scale(1,-.34);c.globalAlpha=day?.075:.15;c.drawImage(image,-w*.5,-h,w,h);c.restore();
 glow(0,-h*.48,w,h*.9,'14,9,7',.75,'source-over');
 // Rope, hanging pennants and enamel lanterns accumulate with improvements.
 const post=w*.53,high=h*.81;
 if(lv>=2)for(const sign of [-1,1]){
  const x=sign*post;
  line([x,0,x,-high], '#1d130c',5);line([x-1,-2,x-1,-high], '#ad7541',1.5);
  if(lv>=4){
   const flutter=sin(4*t+sign+b.lot)*3;
   line([x,-high,x-sign*34,-high+flutter,x-sign*26,-high+10,x-sign*34,-high+22+flutter,x,-high+20], '#251308',2,'#a83820');
   line([x-sign*5,-high+5,x-sign*18,-high+9,x-sign*5,-high+15],null,0,'#fdca81')
  }
 }
 c.drawImage(image,-w*.5,-h,w,h);
 if(print&&base)c.drawImage(print,-w*.5,-h,w,h);
 if(lv>=2)for(const side of [-1,1]){
  const x=side*post,y=-high+31+side*4;
  oval(x,y,8,11,'#32140a');oval(x,y,6.5,9,'#b3351f');
  line([x-5,y-4,x+5,y-4,x+5,y+4,x-5,y+4], '#fdd66b',1.5,'#d56624');
  glow(x,y,35,36,'255,117,28',.51+.09*sin(t*3+b.lot));
  line([x,y+10,x+sin(4*t+side)*2,y+20], '#db7c26',2);
 }
 if(lv>=3){
  const y=-h*.82;
  c.beginPath();c.moveTo(-post,y);c.quadraticCurveTo(0,y+27,post,y);c.strokeStyle='#22120d';c.lineWidth=2;c.stroke();
  for(let n=-3;n<=3;n++){
   const x=post*n/4,light=y+13.5*(1-n*n/16)+2;
   oval(x,light,3,3.4,n%2?'#fee3a6':'#ff9423');
   glow(x,light,11,12,'255,157,44',.66);
  }
 }
 if(service){
  emblem(id,w,h);
  // Enamel board covers the printed name of the reused shopfront.
  const y=-h*({'nha-pho':.34,'chot-bao-ve':.62,'oc':.51,'bep-than':.55,'com-tam':.55,'sua-xe':.58,'bai-xe':.48}[b.art]||.5);
  const e=w*.41;
  c.save();c.translate(0,y);c.rotate(-.08);
  line([-e,-11,e,-11,e-2,10,2-e,10],'#190d08',2.6,id==='patrol'?'#224237':'#5b2417');
  c.font='15px '+streetFont;c.textBaseline='middle';c.textAlign='center';c.fillStyle='#ffe0a0';
  c.fillText(b.name,0,1,e*2-5);c.restore();
 }
 if(lv===(service?3:5)||current){
  glow(0,-5,w*1.1,55,'255,161,51',.33);
  for(let i=0;i<9;i++){
   const a=stars[i+b.lot*11],f=(a[1]+t*.31)%1;
   glow((a[0]-.5)*w*1.16,-h*f,5,8,'255,215,122',sin(f*pi));
  }
 }
 if(food){
  const guests=lv>2?2:1;
  for(let i=0;i<guests;i++){
   const x=i?96:-14;
   oval(x,8,20,4,'#110b08ad');
   window.V10Residents?.draw(c,x,8,108,i+(id==='cafe'?8:12),t,false,i?-1:1);
  }
  if(streetProps[1].naturalWidth)c.drawImage(streetProps[1],12,-27,66,47);
  for(let i=0;i<3;i++){
   const plume=[];
   for(let j=0;j<8;j++)plume.push(34+i*8+sin(t*2+j*.8+i)*j*.8,-22-5*j);
   line(plume,'#fff0c56c',1.5)
  }
 }
 if(view==='walk'){
  const y=h>300?-Math.min(h*.58,210):-h-(front?11:18);
  c.save();c.translate(0,y);
  if(front)c.scale(.70,.70);
  const caption=b.name;
  c.font='21px '+streetFont;c.textAlign='center';c.textBaseline='middle';
  const edge=clamp(c.measureText(caption).width*.5+29,56,84);
  line([-edge+7,-15,edge-7,-15,edge,-7,edge,8,edge-7,14,-edge+6,14,-edge,6,-edge,-8], '#170e07',4,current?'#8d2d16':'#201c17');
  line([1-edge,-10,7-edge,-14,edge-9,-14,edge-1,-8], '#e9b369',1.5);
  line([7-edge,13,edge-8,13,edge-1,7], '#af7643',1.5);
  c.fillStyle='#fff0c5';c.fillText(caption,-12,1,edge*2-44);
  line([edge-33,-10,edge-6,-10,edge-8,10,edge-31,11],null,0,lv===(service?3:5)?'#ae391e':'#50321e');
  c.fillStyle='#ffe190';c.fillText(['','I','II','III','IV','V'][lv],edge-19,1,21);c.restore();
  spots.push({s:b,px:p.x,py:p.y+y*k,r:edge*k*(front?.70:1)});
  for(const f of [.28,.68])spots.push({s:b,px:p.x,py:p.y-h*f*k,r:Math.min(Math.max(w*.5,49),90)*k});
 }
 c.restore();
}
function scooter(actors,x,lane,dir,index,fallback=false){
 const back=fallback?-231+18*lane:lane?-140:-208;
 const z=g.labGate?g.labGate.lane(x,back,78,lane?261:182):back;
 const p=project(x,z);
 if(p.x< -130||p.x>W+130)return;
 function draw(){
  c.save();c.translate(p.x,p.y);
  const k=p.k*(fallback?1:1.12);
  c.scale(k*dir,k);
  if(!fallback)oval(0,1,58,7,'#1a110bcc');
  if(!window.QBikeArt444?.civilian?.(c,{index,t,speed:1})&&fallback){
   window.V10Residents?.draw(c,-3,-20,100,21+index,t,false,1,'ngoi');
   c.drawImage(streetProps[5],-56,-71,112,72);
  }
  c.restore();
  if(actors&&!fallback)glow(p.x+dir*50*k,p.y-40*k,22*k,18*k,'255,195,87',day?.2:.6);
 }
 if(actors)actors.push({kind:'scooter',x,z,hem:draw});
 else draw();
}
function traffic(count,actors){
 if(!window.QBikeArt444?.civilian)return;
 count=Math.min(count,portrait||low?2:4);
 for(let i=0;i<count;i++){
  const dir=i%2?-1:1;
  const d=((460+i*3120/count+t*dir*(i%2?188:214))%3120+3120)%3120;
  scooter(actors,d-1560,i%2,dir,(i*5+zone)%9);
 }
}
function marker(s){
 if(s.marker==='lot'||s.road&&spots.some(q=>q.s===s&&q.roadSign))return;
 const p=project(s.x,s.z),ht=(s.h||105)*p.k;
 if(s.id==='lab444'){
  const k=p.k;
  if(p.x<-110*k||p.x>W+110*k)return;
  c.save();c.translate(p.x,p.y);c.scale(k,k);window.QPhongB.door(c,t);c.restore();
  // Lân tinh từ vườn. Reuse the street light texture and animation clock.
  const green='147,231,143';
  glow(p.x,p.y-42*k,44*k,61*k,green,(day?.24:.4)+.055*sin(t*1.8));
  if(!reduce)for(let i=0;i<(low?3:6);i++){
   const f=(t*.22+i*.381)%1,a=sin(f*pi),x=p.x+k*(i%2?1:-1)*(45+11*sin(2*t+i*7)+f*28),y=p.y-k*(16+107*f);
   glow(x,y,8*k,8*k,green,a*.6);
   oval(x,y,1.5*k*a,1.8*k*a,'#deff9a');
  }
  if(view==='walk')spots.push({s,px:p.x,py:p.y-85*k,r:90*k},{s,px:p.x,py:p.y-190*k,r:84*k,ry:28*k});
  return;
 }
 const type=s.marker||([2,4,8].includes(s.id)?'passage':s.id===3?'shrine':'quest');
 const passage=type==='passage',shrine=type==='shrine',service=type==='service';
 const main=s.main??(!service&&!shrine||s.id===3);
 const k=portrait?1.07:short?1.32:1, edge=35*k;
 let x=clamp(p.x,edge,W-edge),y=clamp(p.y-(passage?(s.road?86:143)*p.k+25*k:ht)-(service?19:31)*k+sin(t*3)*(main?3:1),99,H*.764);
 const off=Math.abs(x-p.x)>1;
 if(off){
  if(!main||spots.some(q=>q.off&&q.px===x))return;
  // Offscreen objectives must leave the portraits of merchants clickable.
  y=H*(portrait?.63:.442)
 }
 const color=main?'#ffe299':passage?'#c7f8f5':shrine?'#ffd2a0':'#f2f5e4';
 if(!off&&passage&&!s.road){
  if(s.name){
   const name=window.V10Pho?.name(s.name)??s.name;
   const edge=Math.min(W/2,85*k);
   const lx=clamp(x,edge,W-edge);
   window.Q16Gates?.plaque(c,lx,y+33*k,name,k,157);
   spots.push({s,px:lx,py:y+33*k,r:28*k})
  }
 }
 c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';c.lineCap='round';
 if(main)glow(0,0,52,52,'255,165,43',.42);
 if(service&&!off){
  const poly=[-12,-9,12,-9,12,5,3,5,-3,10,-3,5,-12,5,-12,-9];
  line(poly,color,1.55,'#122736e0');
  for(let i=-1;i<2;i++)oval(i*5,-2,1.43,1.43,color);
 }else{
  const radius=main?14:11.5;
  c.rotate(pi/4);c.strokeStyle=color;c.fillStyle='#08131ef0';c.lineWidth=1.75;
  c.fillRect(-radius,-radius,2*radius,2*radius);c.strokeRect(-radius,-radius,2*radius,2*radius);c.rotate(-pi/4);
  if(off||passage){
   c.scale((off?p.x<W*.5:s.dir===-1||s.x<0)?-1:1,1);
   line([-7,0,6,0,0,-6,6,0,0,6],color,2.6)
  }else if(shrine){
   // Incense pot with three smoking sticks.
   line([-6,2,6,2,4,7,-4,7,-6,2],color,1.6,color);
   for(let m=-1;m<=1;m++)line([m*2.4,2,m*4,-7+Math.abs(m)*2],color,1.5)
  }else{
   c.fillStyle=color;c.fillRect(-1.75,-10,3.5,12);oval(0,7.3,2.2,2.2,color)
  }
 }
 c.restore();
 spots.push({s,off,px:x,py:y,r:(service?31:39)*k});
 if(!off){
  spots.push({s,px:x,py:p.y-ht*.5,r:Math.max(45,ht*.55)});
  if(passage&&!s.road)spots.push({s,px:x,py:p.y-86*p.k,r:46*p.k})
 }
}
function incense(){
 const altar=objects.find(o=>o[0]===1);if(!altar)return;
 const [,x,z,h]=altar,p=project(x,z),a=p.x,b=p.y-p.k*h*.41;
 if(a<-32||a>W+32)return;
 glow(a,b,39*p.k,39*p.k,'255,129,34',.28+.08*sin(9*t));
 for(let i=0;i<3;i++){
  const pt=[];
  for(let n=0;n<8;n++)pt.push(a+(i-1)*3+sin(2*t+n*.86+i)*n*.63,b-n*4.9*p.k);
  line(pt,'rgba(242,245,231,.32)',.9);
 }
}
/* The crossing. The skyline and far bank dissolve at different rates.
   Hull, hanging lantern, current and actor use independent motion. */
const hull=bitmap(300,100,d=>{
 d.translate(150,74);
 function poly(fill,...points){
  d.beginPath();for(let j=0;j<points.length;j+=2)d.lineTo(points[j],points[j+1]);
  d.closePath();d.fillStyle=fill;d.fill()
 }
 function stroke(tone,width,...points){
  d.beginPath();for(let j=0;j<points.length;j+=2)d.lineTo(points[j],points[j+1]);
  d.lineWidth=width;d.strokeStyle=tone;d.stroke()
 }
 poly('#101420',-145,-37,-118,-31,-66,-21,38,-19,77,-21,119,-31,145,-52,139,-30,118,-12,99,-1,-98,0,-129,-14);
 poly('#6e2c26',-143,-36,-80,-24,45,-21,90,-24,120,-32,144,-51,127,-26,86,-13,30,-12,-63,-13,-128,-21);
 stroke('#eba458',1.7,-144,-36,-77,-24,-38,-22,38,-21,80,-23,120,-32,144,-52);
 stroke('#c95e32',1.1,-132,-26,-77,-17,65,-16,115,-24);
 stroke('#306274',2,-135,-20,-102,-10,-23,-7,68,-9,119,-19);
 stroke('#fa9a45',2,60,-17,93,-20,125,-30);
 for(let i=0;i<115;i++){
  let x=rng()*211-107;d.fillStyle=i%3?'#12708770':'#fac07880';d.fillRect(x,-4-rng()*15-x*x*.0006,1+rng()*8,1)
 }
 for(let x of [-91,-29,48,81]){
  let y=-20-x*x*.00061;
  stroke('#10161e',6,x,y-3,x+3,y+14);stroke('#aa7243',2,x+1,y-3,x+4,y+13);
  for(let m=0;m<3;m++)stroke('#dba754',1,x-3,y+2+m*2,x+5,y+m*2)
 }
 poly('#db3b26',104,-26,123,-35,143,-50,137,-34,120,-21,96,-16);
 poly('#ffdf9e',109,-24,118,-31,131,-35,124,-28,117,-25);
 poly('#110e17',116,-25,118,-30,124,-32,122,-28);
 // Ribbed bamboo canopy
 poly('#071523',-112,-30,-105,-48,-91,-61,-22,-61,-10,-55,-3,-38,-2,-21,-41,-22);
 for(let i=0;i<17;i++){
  let x=-112+i*5;stroke(i%2?'#60432e':'#775338',4.9,x,-29+(i*.31),x+3,-47,x+10,-58,x+15,-60)
 }
 for(let i=0;i<10;i++){
  let x=-110+i*9;stroke(i%3?'#09202a':'#2d4746',2.2,x,-29,x+3,-47,x+10,-58,x+15,-60)
 }
 stroke('#88a8a1',1.5,-110,-45,-100,-57,-92,-61,-19,-62,-14,-59);
 stroke('#eda557',2,-23,-62,-12,-58,-6,-50,-2,-33);
 stroke('#c16a32',2,-24,-57,-18,-54,-12,-35,-12,-22);
 stroke('#151821',4,84,-22,89,-74,106,-74);stroke('#dd9651',1.2,86,-25,91,-73,107,-73);
});
function crossing(q){
 const f=q*q*(3-2*q),a=clamp((q-.29)/.49,0,1),blend=a*a*(3-2*a);
 const horizon=H*(.572-.044*f),rows=low?38:78;
 const w=Math.min(Math.max(W*1.12,H*1.43),horizon*1600/(672-195));
 const near=Math.min(Math.max(W*1.12,H*1.69),horizon*1600/(564-260));
 const skyX=clamp(W*(.53-f*.15)-w*.52,W-w+32,-32);
 const gateX=clamp(W*(.67-.25*f)-near*.64,W-near+32,-32);
 c.save();
 const bank=window.V10Pho?.bank;
 if(bank){
  if(blend<1)bank(c,pics[1],w<W+64?(W-w)/2:skyX,w,horizon,w*672/1600,H,672,t,rows,W);
  if(blend>0){
   c.globalAlpha=blend;
   bank(c,pics[2],near<W+64?(W-near)/2:gateX,near,horizon,near*564/1600,H,564,t,rows,W);
   c.globalAlpha=1;
  }
 }else{
  c.drawImage(pics[1],skyX,0,w,H);
  c.globalAlpha=blend;c.drawImage(pics[2],gateX,0,near,H);c.globalAlpha=1;
 }
 c.fillStyle='#120a072d';c.fillRect(0,0,W,H);
 glow(W*(1-f),horizon,W*.93,H*.17,'93,173,75',sin(q*pi)*.41);
 for(let j=0;j<(low?126:286);j++){
  const [m,b,r,k]=stars[j],u=b*b,x=((3+m-f*(.26+.84*r))%1)*W,y=horizon+(H-horizon)*u;
  c.globalAlpha=.12+.09*sin(k*44+t*3);
  c.fillStyle=j%4===0?'#ebc564':j%4===1?'#030706':'#a2b280';c.fillRect(x,y,4+r*52*(.16+u),.85+1.9*u);
 }
 c.globalAlpha=1;
 let sc=Math.min(1.99,W/334)*(1-.14*f),x=W*(portrait?.47+.07*f:.24+.5*f),y=H*(.772-.092*f)+4*sin(3*t);
 c.save();c.translate(x,y);c.scale(sc,sc);
 glow(10,0,230,31,'5,12,22',.96,'source-over');
 for(let i=0;i<68;i++){
  let [m,u,v,r]=stars[i],k=(m+t*(.48+r*.3))%1;
  c.fillStyle='rgba(136,245,245,'+(.76*(1-k))+')';
  c.fillRect(112-352*k,2+k*(u-.5)*42,5+21*r,1.5)
 }
 c.save();c.globalAlpha=.37;c.scale(1,-.74);c.drawImage(hull,-150,-74);c.restore();
 c.rotate(sin(t*3.05)*.021);
 drawLeader(c,'lead',36,-9,78,1,t,'idle');
 c.drawImage(hull,-150,-74);
 c.translate(102,-73);c.rotate(sin(t*3+.4)*.15+.08);line([0,0,0,10],'#341e1a',1);
 oval(0,15,7,9,'#d94823');oval(0,15,5,7,'#ffbb43');oval(0,15,2.6,6,'#fff6a5');
 line([-4,7,4,7],'#192225',2);line([-4,23,4,23],'#311f19',2);line([0,23,0,29],'#fe5a20',2);
 glow(0,15,44,44,'255,89,17',.85);glow(0,15,20,20,'255,155,37',.61);
 c.restore();
 // Broken column of light follows the bobbing lantern, not the sky.
 for(let j=0;j<37;j++){
  const [m,u,v,r]=stars[251+j],sy=y+6+j*3.3;
  c.fillStyle=j%5?'#e48c32':'#ffe580';c.globalAlpha=(1-j/37)*(.22+u*.48);
  c.fillRect(x+sc*100-10+(8+j*.62)*sin(t*2.8+r*23),sy,m*23+2,1.2+1.2*v);
 }
 c.globalAlpha=1;
 glow(x+sc*100,y+18,19,55,'255,139,46',.47);
 for(let i=0;i<95;i++){
  let [m,u,v,r]=stars[i],x=((4+m-q*(.18+r*.76))%1)*W,py=(1.38-q*.61-u)*H;
  let size=(.8+v*.6)*blend;glow(x,py,size*18+.5,size*18+.5,'237,132,19',.49*blend);
  c.fillStyle='rgba(255,217,144,'+(.86*size)+')';c.fillRect(x,py,size*3,size*4)
 }
 if(q>.915){c.fillStyle='rgba(3,14,21,'+((q-.915)/.085)+')';c.fillRect(0,0,W,H)}
 c.restore()
}

function scenery(){
 const sky=window.V10Pho?.light(day,t,zone,reduce);
 const key=[area,zone,day,camX,anchor,zoom,sky].join('/');
 const reusable=!hero.running&&view!=='intro';
 const paint=()=>{backdrop();ground();if(!inkGround1459)window.V10Pho?.bounce(c,{area,day,zone,W,H,plane,camX,project});for(let o of objects)if(o[2]<300)prop(o)};
 if(!reusable){paint();return}
 if(key!==cacheKey){
  if(!cache){cache=document.createElement('canvas');cache.width=canvas.width;cache.height=canvas.height}
  c=cache.getContext('2d',{alpha:false});
  c.setTransform(ratio,0,0,ratio,0,0);paint();c=screen;cacheKey=key;
 }
 // Same backing size; do not resample again at a fractional device ratio.
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(cache,0,0);c.restore();
 // District-specific glints are painted in atmosphere() below the cast.
}
// Local scale follows the native street projection. No second scene or hero sheet.
function drawRide(p,height,passenger){
 // Both food shifts and passenger fares use Quái on his native motorbike.
 // The bike is asynchronously decoded; never display another leader or a
 // pedestrian as a temporary rider while it loads.
 return !!window.QBikeArt444?.rider?.(c,{x:p.x,y:p.y,height,hero:0,face:hero.dir||1,speed:+hero.running,t,passenger,reduce,wheel,turnBike,delivery:true});
}
function frame(state,dt){
 // The first frames decode and upload art; judge the phone after that.
 if(!low&&dt>0&&total<70){
  total++;slow+=total>30&&dt>.043?1:0;
  if(total===70&&slow>22){low=true;sw=0}
 }
 size();
 g=state;view=g.view;area=g.area;zone=g.zone??area;day=!!g.day;hero=g.hero;spots=[];
 reduce=!!(g.reduce||window.Q4J?.state?.reduce);t=reduce?0:g.clock;
 camera(dt);objects=layouts[zone]||layouts[area];
 c.setTransform(ratio,0,0,ratio,0,0);
 // Cảnh phố phủ kín khung. Chỉ đoạn qua sông mới cần nền.
 if(view==='intro'){c.fillStyle='#021023';c.fillRect(0,0,W,H)}
 c.save();
 if(view==='intro'&&g.intro<0){
  crossing(clamp(1+g.intro/5.6,0,1));c.restore();return
 }
 scenery();
 if(area===0&&window.V10Pho?.groundArt?.(zone)){
   const lightArgs={W,H,plane,day,t,reduce,camX,zoom,zone};
   window.QStreetGround1459.shine(c,{...lightArgs,lights:window.V10Pho.groundLights(lightArgs)});
 }
 atmosphere();
 const rearStalls=[...(g.stalls||[])].sort((a,b)=>Number(['hq','shelter'].includes(b.id))-Number(['hq','shelter'].includes(a.id))); if(zone===0)for(const b of rearStalls)frontage(b);
 let local=0;
 for(const b of g.outlets||[])if(b.area===zone){
  if(b.z<0)frontage(b);
  local+=b.lv;
 }
 const level=(g.town?.level||0)+2*local;
 const vehicles=zone===2?0:Math.ceil(level/5);
 const list=[{...hero,kind:'lead',h:streetHeight(hero.id)},...(g.npcs||[])];
 const actors=g.labGate?list:null;
 if(g.labGate)list.push({kind:'lab444',x:g.labGate.x,z:g.labGate.z,hem(){marker(g.labGate)}});
 window.V10Pho?.people(c,{W,H,t,plane,camX,zoom,zone,reduce,low,project,level,vehicles,actors,labGate:g.labGate});
 if(vehicles)traffic(vehicles,actors);
 incense();if(!reduce&&!day)splashes();
 if(g.dest&&view==='walk'){
  const p=project(g.dest.x,g.dest.z);oval(p.x,p.y,24+sin(t*7)*4,8,'#ffe2a6a8',2)
 }
 // The street exits are open roads: roadside direction signs, no portal
 // arch or doorway. Explicit ferries receive their existing navigation marker.
 if(view==='walk'&&window.Q16Gates)for(const s of g.spots||[]){
  if(s.marker!=='passage'||!s.road)continue;
  // Physical sign stands along the far sidewalk, well above the 132-unit
  // human silhouette. Navigation target remains on the existing road edge.
  const sign=s.sign||Math.sign(s.x),base=project(s.x-sign*14,-224),k=base.k;
  if(base.x<-95*k||base.x>W+95*k)continue;
  const px=base.x,py=base.y-166*k;
  c.save();c.translate(px,base.y);c.scale(k,k);
  line([-4,0,-4,-166,4,-166,4,0], '#211914',3,'#775c44');
  line([-11,0,11,0], '#312316',3);
  line([-2,-12,-2,-155], '#c29a5b',1.2);
  c.restore();
  window.Q16Gates.plaque(c,px,py,(sign<0?'‹ ':'')+s.name+(sign>0?' ›':''),Math.max(.88,k),203);
  if(px>=20&&px<=W-20&&py>=65&&py<=H-30)spots.push({s,px,py,r:Math.max(44,64*k),roadSign:true});
 }
 if(g.traffic?.density>0&&!reduce&&!vehicles){
  const n=Math.min(low||portrait?2:4,Math.ceil(g.traffic.density*4))
  for(let j=0;j<n;j++){
   const side=j%2?1:-1,x=side*((t*(99+j*7)+j*579+g.traffic.seed*18)%2440-1220);
   if(Math.abs(x-hero.x)<115||g.shipJam!=null&&Math.abs(x-g.shipJam)<165)continue;
   scooter(actors,x,j%2,side,j%2,true);
  }
 }
 if(g.shipJam!=null)for(let i=-1;i<=1;i++)prop([11,g.shipJam+18*sin(t+i)+42*i,i*80,83]);
 const pets=window.QPetFollow444,petID=pets?.selected();
 if(view==='walk'&&!g.ride&&!g.longMount&&petID){
  const gap=pets.gap(petID),z=Math.max(-176,Math.min(180,hero.z+12)),face=hero.dir||1;
  const edge=x=>g.labGate?.edge(x,petID==='long-mach-con'?150:46,63)??-Infinity;
  const opts=[hero.x-face*gap,hero.x+face*gap].map(x=>({x,y:Math.max(z,edge(x))}));
  g.pet444=pets.trail(g.pet444,petID,{x:hero.x,y:hero.z,dir:face},opts,dt,q=>Math.abs(q.x)<(petID==='long-mach-con'?900:1040)&&Math.abs(q.y)<200&&q.y>=edge(q.x),g.cut);
  if(g.pet444){const n=g.pet444;list.push({kind:'pet444',petID,x:n.x,z:n.y,dir:n.dir,running:n.moving,h:streetHeight(hero.id)})}
 }else g.pet444=null;

 window.QHem1479?.join(list,g,{project,W,H,dt,reduce});window.QHem1480?.street(list,g,{project,W,H,dt});window.QQuan1500?.street(list,g,{project,W,H,reduce});
 list.sort((a,b)=>a.z-b.z);
 for(const a of list){
  if(a.hem){a.hem(c,a,t);continue}
  const p=project(a.x,a.z);
  if(a.kind==='lead'&&g.longMount&&window.Q444LongMachDraft?.drawMount(c,p,a.h*p.k,a.dir,a.running,t))continue;
  if(a.kind==='lead'&&g.ride&&drawRide(p,a.h*p.k,g.ride.index))continue;
  if(a.kind==='pet444'){pets.draw(c,a.petID,p.x,p.y,(a.h||128)*p.k,a.dir,a.running,t,reduce);continue}
  actor(a.kind,p,(a.h||128)*p.k,a.dir||1,a.running?'run':'idle',0,a.kind==='fish'?28+7*sin(t*3):0,a.index);
  if(a.guard){
   c.save();c.translate(p.x+17*p.k,p.y-a.h*p.k*.5);c.scale(p.k,p.k);
   line([-11,-9,0,-13,11,-9,10,1,0,12,-10,1],'#291309',2,'#eeac4c');
   line([-8,-6,0,-10,8,-6,6,0,0,6,-6,0],null,0,'#234b3e');
   oval(0,-3,2,4,'#fffada');c.restore()
  }
 }
 for(const b of g.outlets||[])if(b.area===zone&&b.z>0)frontage(b);
 for(const o of objects)if(o[2]>=300)prop(o);
 if(!reduce)particles();
 if(view==='walk')(g.spots||[]).filter(s=>s.id!=='lab444').forEach(marker);
 c.restore();
}
function aim(ex,ey){
 const r=canvas.getBoundingClientRect?.()||{left:0,top:0,width:sw,height:sh};
 const x=W*(ex-r.left)/r.width,y=H*(ey-r.top)/r.height;
 let hit=null,closest=1;
 for(const q of spots){
  const distance=Math.hypot((q.px-x)/q.r,(q.py-y)/(q.ry||q.r));
  if(distance<closest){hit=q;closest=distance}
 }
 return hit?{spot:hit.s}:unproject(x,y)
}
// 14.7.9: một sân khấu cho mọi lần vào phố. Đổi canvas chứ không dựng lại tranh tiệm, và trả canvas cũ ngay.
function gan(cv){
 if(cache)window.Q37Nha?.(cache);
 canvas=cv;c=screen=cv.getContext('2d',{alpha:false});cache=null;cacheKey='';sw=sizeWait=0;lastArea=-1;
 total=slow=0;low=false; // mỗi lần vào phố đo lại máy, không giữ mãi nét thấp
}
function nghi(){if(cache)window.Q37Nha?.(cache);cache=null;cacheKey=''}
function tha(){nghi();for(const x of inkLayers.values())if(x?.art){window.Q37Nha?.(x.art);x.art=null}}
return {frame,aim,gan,nghi,tha}
}
// Đang đứng hay đi gần lối ra nào thì khắc trước mặt đường khu đó, mỗi khung tối đa 3 ms.
let khu=null,khuMa='',khuCho=0;
function ke(g){
 const h=g.hero;if(Math.abs(h.x)<200){khuCho=0;return}
 const s=(g.spots||[]).find(o=>o.road&&o.sign===Math.sign(h.x));if(!s)return;
 const ma=s.to+(g.day?'d':'t');if(ma!==khuMa){khuMa=ma;khu=null;khuCho=0}
 if(khu===true||++khuCho<12)return;
 const n=s.to,a=n===1||n===2?n:0;
 if(a===0&&!window.V10Pho?.groundArt?.(n))return; // tranh khu đó còn đang tải
 khu??=lat(a,!!g.day&&n!==2,n);
 const t=performance.now();let r;do r=khu.next();while(!r.done&&performance.now()-t<3);
 if(r.done)khu=true;
}
window.QStreet99={
 ready,floor,monster:drawEnemy,
 frame(canvas,g,dt=1/60){
  if(!loaded)return false;
  if(target!==canvas){if(stage)stage.gan(canvas);else stage=makeStage(canvas);target=canvas}
  stage.frame(g,dt);if(g.view==='walk')ke(g);return true;
 },
 // Dựng sẵn mặt đường và tranh tiệm theo lát, mỗi nhịp vài mili giây, trong lúc còn màn "Đang lên đèn".
 async warm(g,ms=7){
  for(let i=0;i<50&&!g.area&&window.QStreetGround1459?.valid(g.zone)&&window.V10Pho&&!window.V10Pho.groundArt(g.zone);i++)await new Promise(r=>setTimeout(r,30));
  const viec=lat(g.area,!!g.day,g.zone);
  for(let xong=false;!xong;){const t=performance.now();do xong=viec.next().done;while(!xong&&performance.now()-t<ms);await new Promise(r=>setTimeout(r))}
 },
 free(){for(const x of dungDa.values())window.Q37Nha?.(x.atlas);dungDa.clear();window.V10Pho?.tha?.();stage?.tha()},
 // Rời phố: trả tấm đệm và canvas.
 rest(){if(!stage)return;stage.nghi();khu=null;const cv=target;target=null;if(cv&&!cv.isConnected)window.Q37Nha?.(cv)},
 aim(canvas,clientX,clientY){
  return target===canvas&&stage?stage.aim(clientX,clientY):null;
 }
};
// Vào trận thì trả hết bộ nhớ của phố; quay lại sẽ khắc lại trong lúc "Đang lên đèn".
addEventListener('load',()=>{try{Q4.onEnter.push(()=>{if(!window.QDo99?.active)QStreet99.free()})}catch{}});
})();
