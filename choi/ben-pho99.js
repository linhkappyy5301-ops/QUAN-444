/* QUẬN 444 • Bến đò lúc nửa đêm
 * Perspective stage, characters and illustrations from Chuyến đò 0 giờ.
 * Private drawing functions keep both games' animation clocks independent.
 */
(() => {
'use strict';
let deck, floor, drawHero, drawEnemy;
const art=window.QDoArt={}, pics=[], names=['market','river','tree','props'];
let loaded=false, stage=null, target=null;
const ready=Promise.all(names.map(name=>new Promise((resolve,reject)=>{
 const img=art[name]=new Image();
 pics.push(img);
 img.onload=()=>resolve(img);
 img.onerror=()=>reject(new Error('Không tải được cảnh '+name));
 img.src='ben-art99/'+name+'.webp';
}))).then(()=>{loaded=true;return art});
ready.catch(()=>{});


/* Quận 4 • a perspective ground plane. All texture work is done once per
   location, in world coordinates. Each frame only the visible bands are
   projected, using the same vanishing point as the people and scenery. */
(() => {
  'use strict';
  const N = 1536, M = 504, pitch = 2, farZ = -325, period = N * pitch;
  const maps = [];
  function surface(area) {
    const wood = area !== 0, water = area === 2;
    const cv = document.createElement('canvas');
    cv.width = N; cv.height = M;
    const g = cv.getContext('2d',{willReadFrequently:true});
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
        px[cursor++]=r; px[cursor++]=green; px[cursor++]=b; px[cursor++]=255;
      }
    }
    // Use one CPU-backed texture, avoiding readback from GPU for every scanline.
    if (cv.style !== undefined) {
      g.putImageData(img,0,0);
      return {atlas:cv};
    }
    // DOM-less software contexts can copy the entire source per draw.
    // Stream only the current scanline through one scratch canvas there.
    cv.height=1;
    return {buf:px, line:g.createImageData(N,1), cv, g};
  }

  // Share the raw atlas with the depth-aware Quận 444 combat renderer.
  floor = function(area) {
    const tex=maps[area] || (maps[area]=surface(area));
    if (tex.atlas) return tex.atlas;
    if (!tex.full) {
      const cv=tex.full=document.createElement('canvas');
      cv.width=N;cv.height=M;
      const c=cv.getContext('2d'),img=c.createImageData(N,M);
      img.data.set(tex.buf);c.putImageData(img,0,0);
    }
    return tex.full;
  };
  deck = function(c, area, W, H, t, project, camX) {
    const tex=maps[area] || (maps[area]=surface(area));
    const origin=project(camX,0), rear=project(camX,farZ);
    const scale=origin.k, horizon=origin.y-372*scale;
    const mid=origin.x;
    c.save();
    c.imageSmoothingEnabled=false;
    let y=Math.floor(rear.y), step=2;
    for(;y<H;y+=step){
      const k=(y+step*.5-horizon)/372;
      const z=1030*(1-scale/k);
      const sy=Math.max(0,Math.min(M-1,Math.floor((z-farZ)/pitch)));
      const local=((camX-mid/k)%period+period)%period;
      let left=-local*k, wide=period*k;
      if (!tex.atlas) {
        tex.line.data.set(tex.buf.subarray(sy*N*4,(sy+1)*N*4));
        tex.g.putImageData(tex.line,0,0);
      }
      for(;left<W;left+=wide){
        c.drawImage(tex.atlas || tex.cv,0,tex.atlas?sy:0,N,1,left-1,y,wide+2,step+.75);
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
    c.restore();
  };
})();

/* Quận 4 • articulated characters. Local pixels grow down + right,
   (0,58) is the ground, right-handed poses are mirrored at blit time. */
(() => {
'use strict';
const W=124,H=90,X=36,Y=24, floor=58;
const sin=Math.sin,cos=Math.cos,pi=Math.PI,round=Math.round;
const hex = c => parseInt(c.slice(4,6)+c.slice(2,4)+c.slice(0,2),16)|0xff000000;
const ink=hex('100f22'), cool=hex('8bdadd'), snow=hex('fffad5'),black=hex('16182d'),gold=hex('ffc244');
const hair = {k:ink,a:hex('191a31'),b:hex('252943'),c:hex('3b4662'),d:hex('55738a'),e:cool,
 f:hex('763a3b'),g:hex('b65f4d'),h:hex('e38a62'),i:hex('ffbd80'),j:hex('ffe198'),t:hex('cd6046'),l:snow,m:hex('804334'),n:hex('df9045'),o:hex('ffac33')};
const faceAn=[
'        kkkkkkk       ',
'     kkkccdddcckk     ',
'    kecddcccccbcakk   ',
'   kdccbccbbbaababck  ',
'  kecbcbaaabbbabaaack ',
' kdcbbabcddccacbaback ',
' kecbacdcccbcabbababck',
' kdbabccbbbbabbkahabkk',
'kecaacbaaaabbbkgikabk ',
'kdbaabaakabbbkgiiikak ',
'kcbbaakkkabkkfiikihkk ',
'kcbabkgfkaakhiiiiiihk ',
'kbaaakhikakgikkihjkkk ',
'kabaakhhkakhiamijiamk ',
'kaabbkggkakhinlijinlk ',
'kabaakkgkaghtthijjjjk ',
'kkbaabkfkakghhiiiijk  ',
' kabaakfkkfhhiiififk  ',
' kakkakgfffghhiiigk   ',
' kk  kkggggfgghhgk    ',
'      kffffkkkkkk     '
];
const faceMi=[
'      kkkkkkkk       ',
'    kkdccbcbbckk     ',
'   keccbbabbbcack    ',
'  kdcbbaaaaaabaack   ',
' kdcbabcccdccacbck   ',
' kecacddccbccbaback  ',
' kdcabcbababbabbbck  ',
'kecabacbbacbaababak  ',
'kdbbakbbkabbaibakak  ',
'kcbaakaikakghiikikk  ',
'kbaakhhiikhiiiiiihk  ',
'kbaakghihikkiiikkik  ',
'kaaakihihkmaijikmik  ',
'kbaakghihnlmijinlik  ',
' kbakghttthijjithik  ',
' kaakkghhiiifiiigk   ',
' kkakkfghhiiiiihk    ',
'   kk fgfgghhhgk     ',
'      fffkkkkkk      '
];
const beard={...hair,r:hex('5b5056'),s:hex('8b786b'),u:hex('c5b7a0'),v:hex('f6e0bb'),f:hex('542c37'),g:hex('90443d'),h:hex('b76146'),i:hex('df9160'),j:hex('ffc180')};
const faceBay=[
'      kkkkkkk       ',
'    kkrrrrrrrkk     ',
'  kdsurrarrgaagkk   ',
' krurrrarrgggghhgk  ',
' kruursrrgghhiihhk  ',
' krsursrgffghhkggk  ',
'krusurrrkuvvghhsuk  ',
'kdsurggrkkgfhhhggk  ',
'ksrugihfrhhhkkihkik ',
'kdsrgjhsrghhhiihhijk',
'kssrghhurgghggghhggk',
'krurfgsurrrssuvuvuk ',
'krssffsusruukkkkrsk ',
' krrfggrusrrghigsrk ',
'  kkfggrrsusrrrsuvk ',
'    kfggarrsuuvvrk  ',
'    kffgffkrrsrrk   ',
'     kffkk kkakk    '
];
const colors = [
 ['572b25','9d4524','df6719','f49a14','ffca2e','ffed72','fff89e'],
 ['172430','2c423a','40583c','60774b','97a958','bdd56a','e2e6a1'],
 ['4e172b','7e1831','b82634','e53e38','fd7044','ff9c62','ffd58e']
].map(row=>row.map(hex));
const boot=['16172b','222c42','34465b','53809a','7dcbd0','d58854','98452f'].map(hex);
const leather=['4c162a','802235','b7282f','e34b32','ff8a48','ffcc65'].map(hex);
const steel=['20263c','38475c','7394a8','98d8d5','c7fff1','fffded'].map(hex);
const bamboo=['532628','994a2a','c37937','eba841','ffdc70','fff6af'].map(hex);
const cache=new Map();
let pix;
function p(x,y,c){
 x=round(x)+X; y=round(y)+Y;
 if(x>=0&&x<W&&y>=0&&y<H)pix[y*W+x]=c;
}
function box(x,y,w,h,c){
 x=round(x)+X; y=round(y)+Y;
 for(let i=0;i<h;i++)pix.fill(c,(i+y)*W+x,(i+y)*W+x+w);
}
function circ(x,y,r,c){
 x=round(x)+X; y=round(y)+Y;
 for(let i=-r;i<=r;i++){
  const d=Math.floor(Math.sqrt(r*r-i*i)+.27);
  pix.fill(c,(i+y)*W+x-d,(i+y)*W+x+d+1);
 }
}
function line(x,y,a,b,c,r=0){
 x=round(x); y=round(y); a=round(a); b=round(b);
 let dx=Math.abs(a-x),dy=-Math.abs(b-y),sx=a>x?1:-1,sy=b>y?1:-1,e=dx+dy;
 while(true){
  if(r) circ(x,y,r,c); else p(x,y,c);
  if(x===a&&y===b)break;
  const f=2*e;
  if(f>=dy){e+=dy;x+=sx}
  if(f<=dx){e+=dx;y+=sy}
 }
}
function path(c,...pts){for(let i=2;i<pts.length;i+=2)line(pts[i-2],pts[i-1],pts[i],pts[i+1],c)}
function poly(c,...a){
 let y0=Infinity,y1=-Infinity;
 for(let i=1;i<a.length;i+=2){y0=Math.min(y0,a[i]);y1=Math.max(y1,a[i])}
 for(let y=Math.ceil(y0);y<=Math.floor(y1);y++){
  let b=[];
  for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
   const u=a[i+1],v=a[j+1];
   if((u>y)!==(v>y)) b.push(a[i]+(y-u)*(a[j]-a[i])/(v-u));
  }
  b.sort((a,b)=>a-b);
  for(let i=0;i+1<b.length;i+=2){
   const l=Math.ceil(b[i]),r=Math.floor(b[i+1]); if(r>=l)box(l,y,r-l+1,1,c);
  }
 }
 path(c,...a,a[0],a[1])
}
function stamp(rows,cl,x,y){
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
  const color=cl[rows[j][i]];
  if(color)p(x+i,y+j,color);
 }
}
function joint(x,y,xx,yy,len,dir){
 const dx=xx-x,dy=yy-y,d=Math.max(Math.hypot(dx,dy),.001);
 let off=Math.sqrt(Math.max(0,len*len-.25*d*d))*dir/d;
 return [(x+xx)*.5+dy*off,(y+yy)*.5-dx*off]
}
const clamp=t=>Math.min(Math.max(t,0),1);
function ease(a,b,t){t=clamp((t-a)/(b-a));return t*t*(3-2*t)}
function pose(id,act,q){
 const bay=id===1,mi=id===2,an=id===0,cloth=colors[id],skin=bay?beard:hair;
 const running=act==='run',moving=running||act==='walk',stride=moving?sin(q*2*pi):0;
 const swing=moving?cos(q*2*pi):0,air=running?Math.pow(Math.abs(swing),4):0;
 const attack=act==='attack',cast=act==='cast',hit=act==='hit',guard=act==='guard',down=act==='down';
 const breath=moving?cos(q*4*pi):sin(q*2*pi);
 const wind=sin(q*2*pi+.7), wave=sin(q*4*pi);
 const strike=attack?ease(.24,.5,q)-ease(.66,1,q):0;
 const recoil=attack?ease(0,.24,q)-ease(.24,.44,q):0;
 const ouch=hit?ease(0,.18,q)-ease(.22,1,q):0;
 const ward=guard?1:0,spell=cast?ease(.04,.44,q)-ease(.74,1,q):0;
 const slump=down?1:0;
 const low=(moving?(1-Math.abs(swing))*2.1-air*2:0)+recoil*3+strike*4+ward*5+ouch*2+slump*13;
 const hip=round(4*strike-3*recoil-4*ouch-3*ward-3*slump),hy=round((mi?36:33)+low);
 const lean=(running?4:moving?1:0)+(bay?1:0)+5*strike-2*recoil-4*ouch+ward*2+slump*5;
 const sx=round(hip+lean),sy=hy-(mi?9:11)+round(breath*.6);
 const hx=round(sx+lean*.42+(bay?1:0)),top=sy-(bay?14:mi?18:21)+round(ward+slump*4-spell);
 const blink=ouch>.5||down||(!moving&&act==='idle'&&q>.86&&q<.925);
 function leg(near){
  let s=near?-1:1,f=s*stride,k=s*swing;
  const step=(running?14:9)*f;
  const x=round(s*(moving?1:mi?3:4)+step+s*(6*strike+2*ward)-slump*(near?6:2));
  let lift=moving?Math.pow(Math.max(0,k),1.5)*(running?12-5*f:5-1.5*f)+air*3:0;
  const y=round(53-lift),h=hip+s*2;
  let [a,b]=joint(h,hy,x,y,mi?9.1:10.55,1);
  if(down){a=near?-1:9;b=near?54:49}
  a=round(a); b=round(b);
  for(const [col,r] of [[ink,3],[near?boot[1]:boot[0],2]]){
   line(h,hy,a,b,col,r);line(a,b,x,y,col,r)
  }
  if(near){
   line(h+1,hy,a+1,b,boot[2],1);
   line(a+2,b,a+2,b-2,boot[3]);line(a+1,b+1,x+1,y,boot[2]);
   line(a-2,b,a,b+1,boot[0]);
   if(bay){line(a-2,b-2,a+2,b-3,boot[3]);line(a-2,b-1,a+2,b-2,boot[2])}
  }
  const calf=bay?4:mi?5:6,dx=a-x,dy=b-y,L=Math.max(1,Math.hypot(dx,dy));
  const u=round(x+dx*calf/L),v=round(y+dy*calf/L);
  if(!bay){
   line(x,y,u,v,ink,3);line(x,y,u,v,mi?bamboo[near?3:2]:boot[0],2);
   line(x+1,y,u+1,v,mi?bamboo[near?4:3]:boot[near?2:1],1);
   line(u-2,v-1,u+2,v-1,mi?bamboo[1]:boot[2]);
   line(u-2,v,u+2,v,mi?bamboo[near?5:4]:leather[near?3:1]);
   if(near){p(u+2,v,snow); p(u+2,v+1,gold);p(x+2,y-1,mi?snow:boot[4]);}
  }else{
   line(x,y,u,v,skin.g,2);line(x+1,y,u+1,v,skin[near?'i':'h'],1)
  }
  const angle=moving&&k>.15?(running?.6:.32)*(1-f):0;
  const tx=x+round(5*cos(angle)),ty=Math.min(54,y+1+round(5*sin(angle)));
  line(x-1,y+1,tx,ty,ink,3);
  line(x-1,y+1,tx,ty,bay?skin[near?'h':'g']:mi?bamboo[near?3:2]:boot[near?1:0],2);
  line(x-2,y+3,tx+1,ty+2,near?boot[2]:boot[1]);
  if(bay)line(x+1,y-1,tx-1,ty+1,boot[0],1);
  if(near){
   line(tx-2,ty-1,tx+1,ty-1,bay?skin.i:mi?bamboo[4]:boot[3]);p(tx+1,ty,mi?snow:cool);
   p(x-2,y+2,mi?bamboo[4]:boot[3]);p(x-2,y+3,bamboo[1])
  }
 }
 function hand(x,y,near){
  circ(x,y,3,ink);circ(x,y,2,near?skin.h:skin.g);
  line(x,y-1,x+1,y,near?skin.i:skin.h,1);p(x+1,y-1,skin.j);line(x-1,y+1,x,y+1,skin.f);
  p(x+2,y+1,skin.g)
 }
 let rod,half=0;
 if(attack){
  const arc=ease(.25,.605,q),open=ease(.01,.3,q)-ease(.72,.98,q);
  let angle=(-.45-1.61*open+(mi?2.3:2.42)*arc*open);
  let length=7+21*open+27*strike;
  let ax=sx+2+4*strike,ay=sy+10-10*open+6*strike;
  half=7*open;
  rod={x:ax,y:ay,a:angle,l:length};
 }else if(bay&&!down){
  rod={x:sx+10-2*stride,y:sy+9+stride*2,a:-1.37+stride*.12,l:32};
 }
 const R=(n,k=0)=>[rod.x+cos(rod.a)*n-sin(rod.a)*k,rod.y+sin(rod.a)*n+cos(rod.a)*k];
 function arm(near){
  const d=near?-1:1,startX=sx+3*d,startY=sy+2;
  let x=sx+d*(mi?4:5)-stride*d*(running?13:8)+(near?-2:2)*ouch+(running?2:0)+(moving?0:wind*.75*d),
      y=sy+(mi?14:17)+(near?0:-1)-Math.abs(stride)*(running?9:3)-8*ouch;
  if(guard){x=sx+(near?9:11);y=sy+(near?1:-3)}
  if(cast){x+=((near?13:7)-x+sx)*spell;y+=(sy-(near?7:10)-y)*spell}
  if(down){x=sx+(near?3:9);y=54}
  if(rod&&(attack||!near)){[x,y]=R(near?0:half)}
  x=round(x);y=round(y);
  let [a,b]=joint(startX,startY,x,y,mi?6.4:7.7,near?-1:1);
  if(y<startY+4||x>startX+4){
    [a,b]=joint(startX,startY,x,y,mi?6.1:7.4,-1)
  }
  a=round(a);b=round(b);
  const u=round(a*.25+x*.75),v=round(b*.25+y*.75);
  line(startX,startY,a,b,ink,4);line(a,b,u,v,ink,3);
  line(startX,startY,a,b,cloth[near?2:1],3);line(a,b,u,v,cloth[near?2:1],2);
  line(startX+1,startY-1,a+1,b-1,cloth[near?4:2],2);
  line(a+1,b-1,u+1,v-1,cloth[near?4:2],1);
  line(a-2,b-1,a,b-1,cloth[near?3:1]);line(a-1,b,a+1,b-1,cloth[1]);
  if(near){
   line(startX-2,startY-2,startX+1,startY-3,cloth[5]);p(startX+2,startY-2,cloth[6]);
   p(startX-3,startY,cool);p(startX-3,startY+1,cloth[4]);
   line(a-2,b+2,a-1,b+2,cloth[0]);
   if(an){
    line(startX-2,startY+1,startX+1,startY+2,cloth[3]);
    box(startX-2,startY,3,2,leather[1]);p(startX-1,startY,snow);
   }
  }
  const dx=(x-a),dy=(y-b),l=Math.max(1,Math.hypot(dx,dy));
  line(u+2*dy/l,v-2*dx/l,u-2*dy/l,v+2*dx/l,cloth[near?1:0],1);
  line(u+2*dy/l-dx/l,v-2*dx/l-dy/l,u-2*dy/l-dx/l,v+2*dx/l-dy/l,cloth[near?5:3]);
  hand(x,y,near);
 }
 function pole(){
  let base=R(bay?-27:-6),tip=R(rod.l);
  if(bay)base[1]=Math.min(55,base[1]);
  const cl=bay?bamboo:steel;
  line(...base,...tip,ink,2);line(...base,...tip,cl[1],1);line(...base,...tip,cl[bay?3:2]);
  for(let d=bay?-23:5;d<rod.l-3;d+=bay?9:13){
   line(...R(d+1),...R(d+5),cl[4]);line(...R(d,-1),...R(d,1),cl[0]);p(...R(d,-1),cl[3]);
  }
  if(attack&&!bay){
   line(...base,...R(9),leather[1],1);
   for(let i=-5;i<=9;i+=3)line(...R(i,-1),...R(i-1,1),leather[4]);
   const n=rod.l;
   path(ink,...R(n-6),...R(n+6),...R(n+1,3),...R(n-2,3),...R(n-4,8),...R(n-9,9),...R(n-12,5));
   poly(ink,...R(n-7,-2),...R(n+8,-1),...R(n+1,3),...R(n-2,3),...R(n-5,9),...R(n-10,8),...R(n-12,4),...R(n-8,5),...R(n-6,4));
   poly(cl[3],...R(n-6,-1),...R(n+5,0),...R(n-2,2),...R(n-5,8),...R(n-9,7),...R(n-10,5),...R(n-7,6),...R(n-5,4));
   path(cl[4],...R(n-6,-1),...R(n+5,0));path(cl[4],...R(n-3,4),...R(n-5,8),...R(n-9,7));
   line(...R(n-7,-1),...R(n-7,1),gold,1);p(...R(n-7,-2),snow);
   if(strike>.2){
    let [xx,yy]=R(n+3);
    line(xx,yy-4,xx,yy+4,cl[4]);line(xx-3,yy,xx+3,yy,cl[4]);circ(xx,yy,1,cl[5]);
   }
  }else if(!attack){line(...R(28),...R(31),bamboo[1],1);p(...R(31),snow)}
 }
 function coat(){
  const tail=round((running?9:moving?4:1)+wave*(moving?2:1)+strike*3);
  const left=hip-(mi?9:11)-tail,right=hip+(mi?9:8),hem=hy+(mi?8:an?7:5);
  poly(ink,sx-6,sy-2,sx+5,sy-1,sx+7,sy+5,hip+6,hy-1,right,hem-1,hip+3,hem+1,hip,hem-2,hip-2,hem+1,hip-8,hem+1,left,hem-round(tail*.37),hip-8,hy-3);
  poly(cloth[1],sx-5,sy-1,sx+5,sy,sx+6,sy+4,hip+5,hy,right-1,hem-2,hip+4,hem,hip,hem-3,hip-3,hem,hip-8,hem,left+2,hem-round(tail*.37)-1,hip-7,hy-2);
  poly(cloth[3],sx-3,sy+1,sx+4,sy,sx+5,sy+6,hip+4,hy,right-2,hem-2,hip+3,hem-1,hip+1,hem-5,hip-3,hem-1,hip-7,hem-1,left+4,hem-round(tail*.37)-2,hip-6,hy-1);
  poly(cloth[4],sx+2,sy,sx+5,sy+1,sx+6,sy+6,hip+4,hy-1,hip+6,hem-2,hip+3,hem-1,hip+1,hy-2);
  poly(cloth[4],hip,hy-1,hip-3,hem-2,left+4,hem-round(tail*.37)-2,hip-6,hy-1);
  path(cloth[5],sx+5,sy+1,sx+6,sy+5,hip+5,hy,right-1,hem-2);
  path(cloth[1],sx+3,sy+2,hip+2,hy-2,hip+2,hem-2);
  line(left+2,hem-round(tail*.37)-1,hip-6,hem-1,cloth[5]);
  path(cloth[5],hip-7,hem-1,hip-4,hem-1,hip-1,hy+2);
  if(an){
   line(hip+5,hy+1,hip+5,hy+4,cloth[5]);p(hip+4,hy+3,snow);
   line(hip-4,hy+2,hip-6,hem-2,cloth[2]);
   p(hip-7,hem-1,cool);
  }
  for(let j=0;j<3;j++){
   let x=(sx+(hip-sx)*j*.43)+2,y=sy+4+j*4;
   p(x,y+1,cloth[0]);p(x,y,snow);
  }
  line(hip-4,hy,hip,hy-1,cloth[1]);p(hip-3,hy,cloth[5]);
  if(an||bay){
   line(sx+4,sy,hip-6,hy+1,ink,2);line(sx+4,sy,hip-6,hy+1,bay?bamboo[0]:leather[1],1);
   line(sx+4,sy-1,hip-7,hy,bay?bamboo[2]:leather[3]);box(sx,sy+2,3,3,bamboo[4]);p(sx+1,sy+3,leather[0]);
  }
  if(mi){poly(snow,sx-5,sy-1,sx+5,sy-1,sx+4,sy+3,sx+2,sy+1,sx,sy+3);}
  else{
   const sc=bay?leather:cloth;
   poly(ink,sx-6,sy-4,sx+6,sy-3,sx+4,sy+1,sx-2,sy+2,sx-9,sy+4,sx-9,sy);
   poly(sc[2],sx-6,sy-3,sx+5,sy-2,sx+4,sy,sx-3,sy+1,sx-8,sy+3,sx-8,sy);
   path(sc[4],sx-8,sy+1,sx-6,sy-2,sx-3,sy,sx+4,sy-1);
   line(sx-8,sy+1,sx-8,sy+2,cool);
   if(bay)path(leather[3],sx+3,sy,sx+4,sy+3,sx+2,sy+7);
  }
 }
 function bag(){
  const x=round(hip-10-(running?2:0)-strike*2),y=round(hy-1+wind*(moving?2:.42)-air);
  const c=leather;
  poly(ink,x-6,y-4,x+4,y-5,x+6,y-3,x+6,y+4,x+4,y+6,x-5,y+6,x-7,y+3);
  poly(c[1],x-5,y-3,x+3,y-4,x+5,y-2,x+5,y+3,x+4,y+5,x-4,y+5,x-6,y+3);
  box(x-3,y,8,5,c[2]);line(x-3,y+4,x+4,y+4,c[3]);
  poly(c[0],x-5,y-3,x+4,y-3,x+5,y,x+2,y+2,x-3,y+2,x-5,y);
  poly(c[3],x-5,y-3,x+4,y-4,x+5,y-1,x+3,y+1,x-2,y+1,x-5,y-1);
  line(x-5,y-3,x+3,y-4,c[4]);p(x-5,y-3,snow);line(x-5,y,x-5,y+3,c[2]);
  box(x-4,y-2,7,5,c[1]);box(x-3,y-2,5,4,c[5]);box(x-3,y-2,5,2,snow);
  path(c[2],x-3,y-2,x-1,y,x+1,y-2);p(x-2,y-2,snow);p(x+1,y+1,snow);
  line(x-3,y+3,x+2,y+3,c[3]);
  p(x-6,y,cool);p(x-6,y+1,steel[2]);p(x-3,y+3,c[4]);
 }
 function hairTail(x,y,len,mirror=1){
  const w=round(wind*2+(moving?2:0)),lift=round((running?5:moving?3:0)+wave+strike*3);
  const a=x-mirror*4,b=y-3;
  const u=x-mirror*(len+w),v=y+(mi?9:8)-lift;
  line(x,y,a,b,ink,3);line(a,b,u,v,ink,3);
  line(x,y,a,b,hair.b,2);line(a,b,u,v,hair.b,2);
  poly(ink,u+mirror*3,v-1,u+mirror*3,v+3,u-mirror*3,v+5,u-mirror,v);
  line(a,b,u,v,hair.a,1);line(a-mirror,b-2,u-mirror,v-2,hair.c);
  line(a,b-2,a-2*mirror,b-2,hair.d);p(a-2*mirror,b-2,cool);
  line(a+mirror,b-1,u+mirror,v-2,hair.c);
  line(a+mirror,b-1,a,b,hair.d);
  path(hair.b,u+mirror*2,v-3,u+mirror,v+2,u-mirror*2,v+4);
  line(u-mirror*2,v-1,u-mirror*3,v+2,hair.c);p(u-mirror*2,v-1,hair.d);
  x-=mirror*2;circ(x,y,3,ink);circ(x,y,2,mi?gold:leather[3]);p(x,y-1,snow);p(x-1,y,leather[5]);
 }
 function eyes(x,y,sep){
  box(x-1,y,4,4,hair.i);box(x+sep-1,y,3,4,hair.i);
  if(blink){
   line(x-1,y+1,x+1,y+1,ink);line(x+sep,y+1,x+sep+1,y+1,ink)
  } else {
   for(const u of [x,x+sep]){
    box(u,y,2,4,ink);p(u+1,y+1,snow);p(u,y+3,hair.m);p(u+1,y+3,hair.n);
   }
   p(x-1,y,ink);p(x-1,y+2,snow);
  }
  line(x-2,y+4,x,y+4,hair.t);p(x+sep+1,y+4,hair.t);
 }
 function head(){
  if(an){
   hairTail(hx-6,top+5,8);
   stamp(faceAn,hair,hx-10,top);
   eyes(hx+3,top+11,5);
   line(hx+3,top+9,hx+5,top+9,hair.m);p(hx+6,top+10,hair.i);
   p(hx-4,top+15,gold);p(hx-4,top+16,snow);
   line(hx-7,top+8,hx-5,top+7,gold);p(hx-7,top+8,snow)
  }else if(mi){
   hairTail(hx+7,top+7,5,-1);hairTail(hx-7,top+8,5);
   stamp(faceMi,hair,hx-10,top);
   eyes(hx,top+10,5);
   box(hx-6,top+5,2,3,snow);box(hx-7,top+6,4,1,snow);p(hx-6,top+6,gold)
  }else{
   stamp(faceBay,beard,hx-10,top);
   line(hx+1,top+7,hx+3,top+7,beard.v);
   line(hx+1,top+8,hx+3,top+8,ink);p(hx+3,top+9,ink);
   p(hx+5,top+9,beard.j);p(hx+6,top+9,beard.j);
   p(hx+2,top+9,snow);p(hx+6,top+8,ink);p(hx+7,top+8,snow);
   line(hx-8,top+8,hx-8,top+10,cool);
   const x=hx-1,y=top+5;
   path(leather[1],hx-5,top+8,hx-1,top+15,hx+4,top+17,hx+8,top+12);
   poly(ink,x-17,y-2,x-2,y-14,x+1,y-14,x+18,y-1,x+16,y+1,x+6,y+2,x-8,y+1,x-16,y);
   poly(bamboo[1],x-16,y-2,x-1,y-13,x+1,y-13,x+16,y-1,x+12,y+1,x-3,y,x-15,y-1);
   poly(bamboo[2],x-15,y-2,x-1,y-12,x+1,y-12,x+15,y-1,x-3,y-2);
   poly(bamboo[3],x-6,y-3,x,y-12,x+1,y-12,x+14,y-2,x+3,y-2);
   for(let j=-11;j<=12;j+=4)line(x,y-12,x+j,y-2,j<0?bamboo[1]:bamboo[2]);
   path(bamboo[4],x-14,y-3,x-1,y-13,x+1,y-13,x+16,y-1);
   path(bamboo[4],x-15,y-2,x+2,y-1,x+16,y);line(x+2,y-1,x+9,y,snow);
   path(cool,x-14,y-3,x-10,y-6);p(x-15,y-2,snow);p(x,y-13,snow);
   if(blink)line(hx+2,top+9,hx+3,top+9,skin.i)
  }
 }
 if(rod&&(!attack||q>.085&&q<.95))pole();
 arm(false);
 leg(false);leg(true);coat();if(an)bag();
 if(attack||cast||guard){head();arm(true)}else{arm(true);head()}
}
drawHero=function(ctx,kind,x,y,h,dir=1,t=0,action='idle',progress=0){
 if(!(h>0))return;
 const id=kind==='bay'?1:kind==='mi'?2:0;
 const rate=action==='walk'?1.65:action==='run'?2.35:action==='idle'?.35:action==='guard'?.68:action==='down'?.35:0;
 const total=action==='attack'?32:action==='idle'?36:24;
 const frame=rate?Math.floor((t*rate%1+1)%1*total):round(clamp(progress)*total);
 const key=id+':'+action+frame;
 let img=cache.get(key);
 if(!img){
  img=document.createElement('canvas');img.width=W;img.height=H;
  const g=img.getContext('2d',{willReadFrequently:true}),data=g.createImageData(W,H);
  pix=new Uint32Array(data.data.buffer);
  pose(id,action,frame/total);
  g.putImageData(data,0,0);pix=null;
  if(cache.size>=168){
   const first=cache.keys().next().value;
   cache.get(first).width=0;
   cache.delete(first);
  }
  cache.set(key,img)
 }
 const scale=h/floor;
 ctx.save();ctx.imageSmoothingEnabled=false;
 ctx.translate(x,y);ctx.scale(dir<0?-scale:scale,scale);
 ctx.drawImage(img,-X,-Y-floor);
 ctx.restore();
};
})();

/* Quận 4 • water spirits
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
let c=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
const sin=Math.sin, cos=Math.cos, pi=Math.PI, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), mix=(a,b,f)=>a+(b-a)*f;
function bitmap(w,h,paint){
 let b=document.createElement('canvas');b.width=w;b.height=h;paint(b.getContext('2d',{willReadFrequently:true}));return b
}
const props=[[149,8,310,498],[557,4,428,487],[1006,70,526,391],[20,571,508,425],[610,519,286,497],[1014,516,513,501]].map(([x,y,w,h])=>bitmap(w,h,d=>d.drawImage(pics[3],x,y,w,h,0,0,w,h)));
const blurProps=props.map(im=>bitmap(im.width+30,im.height+30,d=>{d.filter='blur(6px)';d.drawImage(im,15,15)}));
const backgrounds=pics.slice(0,3).map((im,i)=>bitmap(im.width,im.height,d=>{d.drawImage(im,0,0);d.filter='blur('+(i===0?1.4:1.15)+'px)';d.drawImage(im,0,0)}));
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
const layouts=[
 [[0,-1240,-260,334],[5,-1075,-245,157],[2,-691,-228,98],[5,-398,-272,135],[1,-175,-244,188],[0,235,-287,336],[5,725,-270,147],[2,870,-260,95],[0,1225,-277,355],[3,-910,352,117],[5,-544,413,150],[2,-40,376,105],[5,595,355,140],[3,986,389,136]],
 [[4,-1130,-270,122],[0,-912,-267,340],[3,-620,-246,105],[4,-340,-264,119],[1,190,-239,188],[5,345,-244,150],[0,605,-260,355],[4,952,-261,124],[3,1233,-269,121],[4,-990,365,163],[3,-365,384,137],[4,212,385,170],[5,735,371,156],[3,978,399,142]],
 [[1,-1035,-280,178],[5,-904,-243,148],[4,-610,-270,133],[4,-340,-276,118],[1,854,-257,189],[4,1040,-275,121],[4,-830,381,165],[5,-405,420,169],[4,525,398,160],[3,995,377,139]]
];
const screen=c;
let cacheKey='',cache=null,slow=0,total=0,low=false;
let W=1280,H=720,ratio=1,t=0,camX=0,zoom=1,anchor=500;
let area,g,portrait,view,hero,short,plane,objects,spots=[],lastArea=-1;
let sw=0,sh=0,dpr=0,reduce=false,cycle=0,hx=0,hz=0,lastHero=-1;
const project=(x,z,e=0)=>{let f=1030/(1030-z),k=f*zoom;return {x:W/2+(x-camX)*k,y:anchor+(f-1)*372*zoom-e*k,k}};
function unproject(x,y){
 const f=clamp(1+(y-anchor)/(372*zoom),.854,1.158);
 return {x:camX+(x-W/2)/f/zoom,z:1030*(1-1/f)}
}
function size(){
 const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight,p=window.devicePixelRatio||1;
 if(sw===w&&sh===h&&p===dpr)return;
 sw=w;sh=h;dpr=p;
 const a=w/h;portrait=a<=1;short=h<=560&&a>1;
 H=portrait?Math.max(900,460/a):720;W=H*a;
 ratio=Math.min(2.25,Math.max(1,p)*h/H,1760/W,1410/H,Math.sqrt((low?675000:1680000)/(W*H)));
 cacheKey='';cache=null;
 canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
}
function camera(dt){
 const u=1-Math.exp(-dt*4.55);
 let x=hero.x+(reduce?0:hero.dir*Math.min(78,W*.085)),z=portrait?1.14:1.05,y=H*(portrait?.657:.722)-hero.z*.115;
 if(view==='intro'&&!reduce){
  const u=clamp(g.intro/2.5,0,1);x=hero.x+210*(1-u)**2;z=.89+.17*u;y=H*(.815-.095*u)
 }else if(view==='talk'){
  const at=g.look||hero;
  x=mix(hero.x,at.x,.5);
  z=Math.min(reduce?1.05:portrait?1.2:1.48,W*.76/Math.max(1,Math.abs(hero.x-at.x)));
  y=H*(portrait?.568:.61)-at.z*.16;
 }
 const cut=lastArea!==area||g.cut||lastHero!==hero.id;
 if(cut){cycle=0}
 else if(hero.running)cycle=(cycle+Math.min(44,Math.hypot(hero.x-hx,hero.z-hz))/146)%1;
 hx=hero.x;hz=hero.z;lastHero=hero.id;
 camX=cut?x:mix(camX,x,u);zoom=cut?z:mix(zoom,z,u);anchor=cut?y:mix(anchor,y,u);
 if(Math.abs(camX-x)<.3)camX=x;if(Math.abs(zoom-z)<.001)zoom=z;if(Math.abs(anchor-y)<.3)anchor=y;
 g.cut=false;lastArea=area;plane=project(0,-325).y;
}
function backdrop(){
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
 for(let i=0;i<43;i++){
  let [v,s,u,r]=stars[i],f=project(x+h*(.183+v*.12-.06)+s*72-36,z+u*460);
  c.fillStyle='rgba(255,169,56,'+(.13+.18*r+.1*sin(i+t*3))+')';c.fillRect(f.x,f.y,2+r*18,(i%2+1)*f.k)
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
 const im=fore?blurProps[id]:props[id],w=h*im.width/im.height;
 if(!fore){
  glow(p.x,p.y,w*.68,h*.13,'0,4,12',.83,'source-over');
  c.save();c.globalAlpha=.14;c.translate(p.x,p.y);c.scale(1,-.5);c.drawImage(im,-w/2,-h,w,h);c.restore()
 }
 c.save();if(fore)c.globalAlpha=.90;
 c.drawImage(im,p.x-w/2,p.y-h,w,h);
 if(id===0)lamp(o,p,h);
 if(id===1){glow(p.x,p.y-.47*h,h*.67,h*.66,'255,80,16',.3);glow(p.x,p.y-.48*h,h*.2,h*.15,'255,186,84',.34+.04*sin(t*6))}
 if(id===2)glow(p.x+.22*h,p.y-.768*h,33,33,'255,167,51',.4);
 c.restore()
}
function ground(){
 deck(c,area,W,H,t,project,camX);
 let s=c.createLinearGradient(0,plane,0,H);
 s.addColorStop(0,'rgba(0,5,17,.4)');s.addColorStop(.28,'rgba(13,37,53,.06)');s.addColorStop(1,'rgba(2,11,19,.60)');
 c.fillStyle=s;c.fillRect(0,plane,W,H-plane);
 if(area!==0)pier();
 for(let [i,x,z,h] of objects)if(i===0)lampLight(x,z,h);
 if(area===0){for(let x of [-1260,-775,-305,140,660,1190]){let p=project(x,-275);glow(p.x,p.y,147,74,'255,104,26',.29)}}
 if(area>0){let xx=W*.56;glow(xx,plane+105,178,195,'120,193,240',.18)}
 }
function splashes(){
 for(let i=0;i<(low?31:64);i++){
  let [a,b,d,v]=stars[i+30],r=(t*(.9+v*.56)+a*8)%1,pt=project((b-.5)*2360+Math.round((camX-(b-.5)*2360)/2360)*2360,-300+d*710);
  if(pt.x<0||pt.x>W||pt.y>H)continue;
  oval(pt.x,pt.y,16*r*pt.k,4*r*pt.k,'rgba(170,222,249,'+(.33*(1-r))+')',1);
  if(r<.17){c.fillStyle='#c9f8ffab';c.fillRect(pt.x,pt.y-3,1.6,3)}
 }
}
function particles(){
 c.save();
 if(area!==2){
  for(let i=0;i<(low?68:165);i++){
   const [a,b,d,q]=stars[i],sy=(b*H+t*(525+d*620))%(H+60)-30;
   let x=((a*(W+320)-sy*.139-camX*(.3+d*.84))%(W+320)+W+320)%(W+320)-100;
   const len=5+d*21;line([x,sy,x-len*.14,sy+len],'rgba(162,221,255,'+(.056+q*q*.19)+')',.6+d*.76)
  }
 }
 for(let i=0;i<(area===2?132:55);i++){
  let [a,b,d,q]=stars[i+269];const px=(((W+50)*a+sin(t*.55+i)*18-camX*(.3+q*.9)+400*(W+50))%(W+50))-25,py=H*.94-((b*.9*H+t*(9+13*d))%(H*.92));
  let m=.5+.5*sin(2*t+q*40);c.fillStyle='rgba(255,218,139,'+(.25+.62*m)+')';c.fillRect(px,py,1+q*3,1+q*3);
  if(d>.32)glow(px,py,6+q*8,6+q*8,area===2&&q<.5?'43,255,185':'255,150,47',.32*m)
 }
 c.restore()
}

function actor(kind,p,h,dir,action='idle',u=0,lev=0){
 const {x,y}=p,en=kind==='fish'||kind==='king',fn=kind==='lead'?drawLeader:en?drawEnemy:drawHero;
 if(x<-h*1.4||x>W+h*1.4)return;
 let sw=h*(en?.67:.41),dy=y-lev;
 glow(x,y-1,sw*1.6,h*.15,'0,3,10',.95,'source-over');
 oval(x,y,sw*.83,h*.053,'rgba(1,5,9,.57)');
 c.save();c.globalAlpha=area===2?.26:.19;c.translate(x,y);c.transform(1,0,-.05,-.64,0,0);fn(c,kind,0,-lev,h,dir,t,action,u);c.restore();
 if(en||kind==='bay'){glow(x,dy-h*.49,h*.9,h*.86,'27,156,170',.33)}
 if(kind==='lead'){glow(x,dy-h*.48,h*.65,h*.78,'255,169,62',.18);if(hero.running&&!reduce){
  for(let i=0;i<12;i++){let v=(t*2.95+i*.14)%1;c.fillStyle='rgba(161,219,249,'+(.56*(1-v))+')';c.fillRect(x-dir*v*78+cos(i)*16,y-23*sin(v*pi)*stars[i][1]+cos(i)*3,2+v*3,3)}
 }}
 fn(c,kind,Math.round(x),Math.round(dy),h,dir,t,action,u);
 if(action==='guard'){
  c.lineWidth=3;c.strokeStyle='#83ffef';c.beginPath();c.arc(x,dy-h*.49,h*.62,-1.25,1.25);c.stroke();
  glow(x+h*.43,dy-h*.5,h*.44,h*.7,'79,255,221',.4)
 }
 if(action==='cast'){glow(x,dy-.67*h,h,h,'255,206,107',.36+.28*sin(u*pi))}
 if(kind==='king'&&action!=='down')glow(x-.27*h,dy-h*.71,h*.15,h*.15,'255,89,24',.48);
}
// Use Quận 444's selected character, costume and joint rigs. World-space
// distance drives the same heel cycle in both the body and its reflection.
function drawLeader(c,kind,x,y,h,dir,tick,action){
 const i=hero.id??0, skins=window.Q444Skins;
 const skin=([skins?.current,skins?.currentDung,skins?.currentLinh][i]||'original');
 const moving=action==='run'&&!reduce, move=moving?'run':'idle', alpha=c.globalAlpha;
 const opt={i,height:h,face:dir,time:tick,move,cycle,run:+moving,sprint:+moving,span:h*1.09,alpha};
 c.save();
 try{
  c.translate(x,y);c.globalAlpha=1;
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
  drawHero(c,'an',0,0,h,dir,tick,move,0);
 }finally{c.restore()}
}
function paperBoat(p){
 let x=p.x,y=p.y-24+sin(t*2)*3;
 c.save();c.translate(x,y);c.scale(p.k,p.k);
 glow(0,0,69,70,'119,239,255',.5);
 line([-24,-4,0,2,24,-4,12,12,-12,12],null,0,'#ffe2a4');line([-12,-1,0,-14,11,-1,0,2],null,0,'#fffcde');line([0,2,24,-4,12,12],null,0,'#ba7444');
 c.restore()
}
function marker(s){
 const p=project(s.x,s.z),crane=s.extra,ht=(s.h||105)*p.k;
 if(crane){paperBoat(p);spots.push({s,px:p.x,py:p.y-20,r:42});return}
 let x=clamp(p.x,42,W-42),y=clamp(p.y-ht-34+sin(t*3)*4,115,H*.665);
 const off=Math.abs(x-p.x)>1;
 if(off){
  if(spots.some(q=>q.off&&q.px===x))return;
  y=H*.47;
 }
 c.save();c.translate(x,y);let k=portrait?1.04:short?1.42:1;c.scale(k,k);
 glow(0,0,54,54,'255,165,43',.43);
 c.rotate(pi/4);c.strokeStyle='#ffdf9d';c.fillStyle='#08131ef0';c.lineWidth=1.8;c.fillRect(-14,-14,28,28);c.strokeRect(-14,-14,28,28);c.rotate(-pi/4);
 if(off){c.scale(p.x<0?-1:1,1);line([-4,-8,5,0,-4,8],'#ffe5a4',3)}
 else {c.fillStyle='#ffdf9b';c.font='bold 22px Lora';c.textAlign='center';c.fillText('!',0,8)}
 c.restore();spots.push({s,off,px:x,py:y,r:43*k});
 if(!off)spots.push({s,px:x,py:p.y-ht*.5,r:Math.max(52,ht*.56)})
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
 const h=Math.max(H,W/2.32),w=h*2.50;
 const skyX=W*.5-w*(portrait?.59:.48)-f*.12*W,skyY=-(h-H)*.42;
 c.save();
 c.drawImage(pics[1],clamp(skyX,W-w,0),skyY,w,h);
 c.globalAlpha=blend;c.drawImage(pics[2],clamp(.53*W-w*.42-W*.24*f,W-w,0),skyY,w,h);c.globalAlpha=1;
 c.fillStyle='rgba(1,15,27,.30)';c.fillRect(0,0,W,H);
 glow(W*(1-f),H*.53,W*1.12,H*.33,'50,220,187',sin(q*pi)*.58);
 for(let j=0;j<43;j++){
  let [m,b,r,k]=stars[j],x=((3+m-f*(.45+.6*r))%1)*W,y=H*(.61+.38*b);
  c.fillStyle='rgba(170,233,255,'+(.12+sin(k*44+t*3)*.1)+')';c.fillRect(x,y,8+r*41,2);
 }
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
 const key=[area,camX,anchor,zoom].join('/');
 const reusable=!hero.running&&view!=='intro';
 const paint=()=>{backdrop();ground();for(let o of objects)if(o[2]<300)prop(o)};
 if(!reusable){paint();return}
 if(key!==cacheKey){
  if(!cache){cache=document.createElement('canvas');cache.width=canvas.width;cache.height=canvas.height}
  c=cache.getContext('2d',{alpha:false,willReadFrequently:true});
  c.setTransform(ratio,0,0,ratio,0,0);paint();c=screen;cacheKey=key;
 }
 c.drawImage(cache,0,0,W,H);
 if(area!==0){
  c.save();c.fillStyle='#ffebae';
  for(let i=0;i<50;i++){
   let [a,b,d,q]=stars[i],sy=plane-H*(.025+.072*d);
   c.globalAlpha=.42*(.5+.5*sin(t*(2.4+q)+b*40));c.fillRect(a*W+sin(t*1.6+40*q)*4,sy,2+q*10,1.4)
  }
  c.restore();
 }
}
function frame(state,dt){
 if(!low&&dt>0&&total<40){
  total++;slow+=dt>.043?1:0;
  if(total===40&&slow>16){low=true;sw=0}
 }
 size();
 g=state;view=g.view;area=g.area;hero=g.hero;spots=[];
 reduce=!!(g.reduce||window.Q4J?.state?.reduce);t=reduce?0:g.clock;
 camera(dt);objects=layouts[area];
 c.setTransform(ratio,0,0,ratio,0,0);c.fillStyle='#021023';c.fillRect(0,0,W,H);c.save();
 if(view==='intro'&&g.intro<0){
  crossing(clamp(1+g.intro/5.6,0,1));c.restore();return
 }
 scenery();if(!reduce)splashes();
 if(g.dest&&view==='walk'){
  const p=project(g.dest.x,g.dest.z);oval(p.x,p.y,24+sin(t*7)*4,8,'#ffe2a6a8',2)
 }
 const list=[{...hero,kind:'lead',h:[136,127,131,136,139,136][hero.id]},...(g.npcs||[])];
 list.sort((a,b)=>a.z-b.z);
 for(const a of list){
  const p=project(a.x,a.z);
  actor(a.kind,p,(a.h||128)*p.k,a.dir||1,a.running?'run':'idle',0,a.kind==='fish'?28+7*sin(t*3):0)
 }
 for(const o of objects)if(o[2]>=300)prop(o);
 if(!reduce)particles();
 if(view==='walk')(g.spots||[]).forEach(marker);
 c.restore();
}
function aim(ex,ey){
 const r=canvas.getBoundingClientRect?.()||{left:0,top:0,width:sw,height:sh};
 const x=W*(ex-r.left)/r.width,y=H*(ey-r.top)/r.height;
 const hit=spots.find(q=>Math.hypot(q.px-x,q.py-y)<q.r);
 return hit?{spot:hit.s}:unproject(x,y)
}
return {frame,aim}
}
window.QStreet99={
 ready,floor,monster:drawEnemy,
 frame(canvas,g,dt=1/60){
  if(!loaded)return false;
  if(target!==canvas){stage=makeStage(canvas);target=canvas}
  stage.frame(g,dt);return true;
 },
 aim(canvas,clientX,clientY){
  return target===canvas&&stage?stage.aim(clientX,clientY):null;
 }
};
})();
