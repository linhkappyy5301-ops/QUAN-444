// Bãi Ươm 444 — outdoor specimen estate. Independently positioned world, no mirrored camera/lens.
(()=>{
'use strict';
const G=globalThis,D=document,{sin,cos,hypot,PI}=Math;
const W=2160,Z=1680,tilt=.555,A=1,B=0,H=.91,ink='#141716',gold='#c9a36c',mint='#a6dd93';
const cropIDs=[1,2,7,8,9,10,11,12],penIDs=[17,18,19],tubeIDs=[21,22,23];
// Each station is registered against the actual authored estate plate, at its physical ground footprint.
// Coordinates are in the 1672×941 plate (not a mockup), with separate dynamic soil/glass/occluding front shapes.
const ESTATE_ART={
 1:{center:[373,303],span:[137,64],foot:[373,329],soil:[[325,283],[374,294],[425,283]],mask:[[265,243],[289,236],[453,240],[475,253],[480,310],[466,329],[275,329],[260,312]]},
 2:{center:[634,303],span:[143,64],foot:[634,329],soil:[[582,281],[635,293],[688,281]],mask:[[524,245],[548,234],[721,237],[739,252],[745,310],[729,329],[538,329],[519,314]]},
 7:{center:[376,405],span:[145,64],foot:[376,430],soil:[[323,381],[376,392],[429,381]],mask:[[257,343],[282,329],[464,334],[483,349],[492,407],[476,431],[265,432],[252,409]]},
 8:{center:[650,405],span:[145,64],foot:[650,430],soil:[[591,380],[647,394],[708,380]],mask:[[532,342],[553,332],[738,336],[761,354],[766,409],[752,432],[541,433],[523,412]]},
 9:{center:[375,508],span:[147,64],foot:[375,536],soil:[[320,480],[377,492],[432,480]],mask:[[250,445],[279,432],[478,441],[495,454],[500,516],[483,539],[263,539],[246,517]]},
 10:{center:[669,508],span:[153,64],foot:[669,536],soil:[[610,482],[665,492],[727,480]],mask:[[543,446],[568,433],[765,438],[786,453],[791,515],[779,540],[557,540],[538,516]]},
 11:{center:[380,610],span:[151,64],foot:[380,642],soil:[[320,583],[380,595],[440,583]],mask:[[249,550],[278,535],[490,543],[508,559],[512,617],[493,642],[263,642],[245,620]]},
 12:{center:[681,611],span:[157,64],foot:[681,642],soil:[[620,582],[680,595],[744,582]],mask:[[550,551],[572,538],[786,544],[809,560],[811,619],[798,642],[559,642],[545,621]]},
 17:{center:[1155,288],span:[233,86],foot:[1154,327],interior:[1108,238,1304,278],mask:[[963,207],[982,192],[993,176],[1065,174],[1112,185],[1117,207],[1318,207],[1337,228],[1336,319],[1314,328],[974,328],[960,270]],front:[[970,276],[1000,288],[1106,282],[1322,277],[1337,294],[1338,322],[1320,328],[981,328],[962,307]]},
 18:{center:[1187,438],span:[254,94],foot:[1187,478],interior:[1137,376,1357,428],mask:[[978,339],[1006,322],[1028,309],[1113,306],[1160,335],[1363,335],[1384,372],[1391,460],[1368,480],[991,480],[972,426]],front:[[987,419],[1037,434],[1150,429],[1374,421],[1390,444],[1391,465],[1368,480],[989,480],[976,460]]},
 19:{center:[1220,592],span:[265,93],foot:[1220,638],interior:[1161,532,1393,583],mask:[[1009,492],[1040,475],[1052,458],[1112,461],[1168,477],[1401,483],[1421,517],[1428,622],[1413,640],[1020,640],[1004,596]],front:[[1020,582],[1058,591],[1172,589],[1413,581],[1427,605],[1428,625],[1412,640],[1020,640],[1007,622]]},
 21:{center:[1423,273],span:[65,41],foot:[1423,291],glass:[1384,156,1454,251],mask:[[1363,152],[1376,121],[1403,108],[1434,113],[1457,125],[1473,168],[1467,248],[1485,266],[1477,291],[1369,291],[1359,268],[1372,249]]},
 22:{center:[1460,420],span:[70,44],foot:[1460,439],glass:[1427,304,1495,396],mask:[[1390,313],[1404,301],[1421,270],[1450,253],[1478,255],[1500,274],[1511,300],[1510,399],[1523,423],[1513,439],[1402,439],[1390,423],[1407,400],[1402,337]]},
 23:{center:[1520,594],span:[77,45],foot:[1520,615],glass:[1477,464,1544,561],mask:[[1442,470],[1455,450],[1469,434],[1496,412],[1531,413],[1552,430],[1570,456],[1566,558],[1591,587],[1582,615],[1454,615],[1440,584],[1458,561],[1453,497]]},
 0:{center:[159,350],span:[79,43],foot:[159,367],mask:[[86,340],[111,332],[121,250],[144,225],[169,232],[178,270],[214,274],[232,318],[226,362],[91,369]]},
 3:{center:[154,574],span:[85,44],foot:[154,594],mask:[[76,558],[99,542],[112,470],[129,438],[154,437],[170,449],[172,500],[207,489],[221,529],[223,579],[214,594],[80,594]]},
 5:{center:[305,751],span:[142,56],foot:[305,779],mask:[[176,745],[190,700],[195,660],[226,630],[386,634],[418,659],[420,749],[409,781],[184,781]]},
 24:{center:[598,751],span:[145,55],foot:[598,778],mask:[[491,738],[493,658],[513,630],[675,623],[707,648],[710,749],[698,779],[494,779]]},
 25:{center:[1042,744],span:[141,49],foot:[1042,768],inside:[1039,747],mask:[[930,714],[934,656],[957,616],[1091,615],[1110,628],[1123,630],[1157,664],[1167,745],[1157,767],[946,767]]},
 4:{center:[1254,741],span:[105,47],foot:[1254,761],inside:[1255,723],mask:[[1181,711],[1200,679],[1296,676],[1316,685],[1337,735],[1325,763],[1191,763]]},
 20:{center:[1482,748],span:[160,50],foot:[1482,772],mask:[[1355,733],[1358,662],[1381,625],[1576,618],[1600,641],[1606,747],[1593,773],[1364,773]]},
 6:{center:[836,810],span:[50,30],foot:[836,824]}
};
const baseNames={0:'Bơm ngọt',3:'Bơm lợ',4:'Bể Cá bóng kính',5:'Kho nông sản',24:'Phòng tối · Anh Dũng',25:'Khu đồng hành',6:'Cổng phố',20:'Kho dị thể'};
const worldAt=(px,py)=>[-1160+px*2320/1672,(-700+py*1310/941)/tilt];
const map=new Map();for(const [id,a] of Object.entries(ESTATE_ART)){const n=+id,ci=cropIDs.indexOf(n),pi=penIDs.indexOf(n),ti=tubeIDs.indexOf(n),name=baseNames[n]||(ci>=0?(ci%2?'Luống sáng':'Luống râm')+' '+(ci+1):pi>=0?'Chuồng '+(pi+1):'Bình ươm '+(ti+1));map.set(n,[...worldAt(...a.center),...a.span,name])}
// Two masonry entrance piers are actual blockers, not additional interactable stations.
const gates=[{center:[694,820],span:[63,52],mask:[[648,773],[668,746],[684,704],[710,720],[743,769],[750,854],[735,876],[656,876]]},{center:[968,821],span:[64,52],mask:[[915,777],[933,751],[952,704],[977,721],[1006,766],[1012,854],[996,879],[921,879]]}];
// The caps are high above the floor. Block only the solid bases, down to the
// bottom of the plate, so the aisle between them remains usable from either side.
const piers=[[648,771,750,876],[915,774,1012,879]].map(([l,t,r,b])=>{
 const [x,z]=worldAt(l,t),[u,v]=worldAt(r,b);return [(x+u)/2,(z+v)/2,(u-x)/2,(v-z)/2]
});
const obstacles=[...[...map].filter(([id])=>id!==6).map(([,box])=>box),...piers]
 .map(([x,z,a,b])=>[x-a-10,z-b-10,x+a+10,z+b+10]);
// Feet stay on the physical painted courtyard, not on the rear facade or surrounding canal.
const estateFloor=[[102,216],[1460,213],[1512,292],[1576,453],[1610,590],[1608,774],[1525,835],[909,852],[820,868],[738,852],[175,835],[89,775],[64,600],[78,390]].map(p=>worldAt(...p));
function onEstate(x,z){let inside=false;for(let i=0,j=estateFloor.length-1;i<estateFloor.length;j=i++){const [ax,az]=estateFloor[i],[bx,bz]=estateFloor[j];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside}return inside}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const bound=(x,z)=>[clamp(x,-W/2+24,W/2-24),clamp(z,-Z/2+15,Z/2-18)];
const blocked=(x,z)=>obstacles.some(([l,t,r,b])=>x>l&&x<r&&z>t&&z<b);
const free=(x,z)=>x>=-W/2+24&&x<=W/2-24&&z>=-Z/2+15&&z<=Z/2-18&&onEstate(x,z)&&!blocked(x,z);
// Clip the full step to each solid footprint. Sampling along shortcuts missed
// corners, leaving the player pushing against the same wall every frame.
function clear([x,z],[u,v]){
 if(!free(u,v))return false;
 const dx=u-x,dz=v-z;
 for(const [l,t,r,b] of obstacles){
  if(Math.max(x,u)<=l||Math.min(x,u)>=r||Math.max(z,v)<=t||Math.min(z,v)>=b)continue;
  if(!dx||!dz)return false;
  const a=(l-x)/dx,c=(r-x)/dx,d=(t-z)/dz,e=(b-z)/dz;
  if(Math.max(0,Math.min(a,c),Math.min(d,e))<=Math.min(1,Math.max(a,c),Math.max(d,e)))return false;
 }
 // The quay is not convex along its outer wall.
 for(let j=estateFloor.length-1,k=0;k<estateFloor.length;j=k++){
  const [gx,gz]=estateFloor[j],[hx,hz]=estateFloor[k],ax=hx-gx,az=hz-gz,det=dx*az-dz*ax;
  if(!det)continue;
  const at=((gx-x)*az-(gz-z)*ax)/det,across=((gx-x)*dz-(gz-z)*dx)/det;
  if(at>0&&at<1&&across>=0&&across<=1)return false;
 }
 return true;
}
function arrival(i){const [x,z,,b]=map.get(i);return bound(x,z+(i===6?0:b+40))}
function nearby(x,z){
 let best=Infinity,id=-1;
 for(const [i,[u,v,a,b]] of map){
  const dx=Math.abs(x-u),dz=Math.abs(z-v),d=hypot(dx,dz);
  if(dx<a+47&&dz<b+65&&d<best){best=d;id=i}
 }
 return id;
}
// Build only the grid edges we actually use. The plate never moves, so a
// second visit does not recalculate the same paths or re-sort a string grid.
const stepSize=32,nodes=new Map();
function node(x,z){
 const id=x+128*z;
 if(!nodes.has(id))nodes.set(id,{x,z,point:[x*stepSize,z*stepSize]});
 return nodes.get(id);
}
function closest(pt){
 const x=Math.round(pt[0]/stepSize),z=Math.round(pt[1]/stepSize);
 let near=null,d=Infinity;
 for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
  const n=node(x+dx,z+dz),r=hypot(n.point[0]-pt[0],n.point[1]-pt[1]);
  if(r<d&&clear(pt,n.point)){d=r;near=n}
 }
 return near;
}
function edges(n){
 if(n.edges)return n.edges;
 n.edges=[];
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i||j){
  const next=node(n.x+i,n.z+j);
  if(clear(n.point,next.point))n.edges.push([next,i&&j?Math.SQRT2:1]);
 }
 return n.edges;
}
function routeTo(start,end){
 if(!free(...end))return [];
 if(clear(start,end))return [end];
 const first=closest(start),last=closest(end);
 if(!first||!last)return [];
 const prev=new Map([[first,null]]),cost=new Map([[first,0]]),open=[{n:first,f:0}],done=new Set();
 while(open.length){
  let k=0;for(let j=1;j<open.length;j++)if(open[j].f<open[k].f)k=j;
  const {n}=open[k];open[k]=open[open.length-1];open.pop();
  if(n===last)break;
  if(done.has(n))continue;
  done.add(n);
  for(const [q,d] of edges(n)){
   const g=cost.get(n)+d;
   if(done.has(q)||g>=(cost.get(q)??Infinity))continue;
   cost.set(q,g);prev.set(q,n);
   open.push({n:q,f:g+hypot(q.x-last.x,q.z-last.z)});
  }
 }
 if(!prev.has(last))return [];
 const pts=[end];for(let n=last;n;n=prev.get(n))pts.push(n.point);
 const out=[];let cur=start;
 while(pts.length){
  let i=0;while(i<pts.length-1&&!clear(cur,pts[i]))i++;
  cur=pts[i];out.push(cur);pts.length=i;
 }
 return out;
}

// Bản WebP nhỏ của chính nền đã duyệt, giải mã tại chỗ ngay cả khi mất mạng.
// Tạo lại bằng ImageMagick: convert assets/farm-estate1452.webp -filter Lanczos -resize 512x -quality 40 webp:- | base64 -w0
const preview=new Image();
preview.src='data:image/webp;base64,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';
let estate=null,painted=false,failed=false;
function loadEstate(){
 if(estate&&!failed)return;
 const im=estate=new Image();
 failed=false;
 im.fetchPriority='high';im.decoding='async';
 im.onerror=()=>{failed=true};
 im.onload=()=>{
  const done=()=>{if(im===estate&&im.naturalWidth)painted=true};
  if(im.decode)im.decode().then(done,done);else done();
 };
 im.src='assets/farm-estate1452.webp';
}

function mount(d,o){
 // The garden is independent of the full roster and skin catalogues.
 loadEstate();
 window.addEventListener('online',loadEstate);
 let retried=false;
 d.dataset.farmArt='industrial';
 const cv=d.querySelector('.beds444'),c=cv.getContext('2d'),route=d.querySelector('.route444'),focus=d.querySelector('[data-ben=focus]');
 const player={x:0,z:330,face:1,cycle:0};let camera={x:0,z:330},target=null,routePath=[],active=true,frame=0,last=0,time=0,near=-1,overview=false,job=0,mapLabel=false;
 let w=0,h=0,r=1,scale=1,sx=0,sy=0,top=0,usable=0,mapViews=[],labels=[];const keys=new Set(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let pet=null,axisX=0,axisZ=0;const occludable=[];
 const nativeImages=new Map(),cells=new Map(),lifeEvents=new Map(),npcActor={};
 const visualTiming={pump:2.6,sow:.9,water:1.7,help:1.7,rain:2,mutate:2.2,pick:1.1,'incubate-ranch':1.8,'nourish-ranch':2.4,'hatch-ranch':2.3,'ranch-feed':2.1,'ranch-collect':1.0,'ranch-upgrade':1.6,'pet-follow':1.4,feed:1.4};
 function react(op,id){if(!visualTiming[op])return;lifeEvents.set(id,{op,t:time,duration:visualTiming[op]});if(op==='hatch-ranch'){const k=tubeIDs.indexOf(id);if(k>=0)lifeEvents.set(penIDs[k],{op:'release',t:time,duration:2.3})}cv.dataset.lifeReaction=op+':'+id}
 function liveEvent(id){const e=lifeEvents.get(id);if(!e)return null;if(time-e.t>e.duration){lifeEvents.delete(id);return null}return e}
 function loadNative(src){if(!src)return null;if(!nativeImages.has(src)){const im=new Image();im.src=src;nativeImages.set(src,im)}const im=nativeImages.get(src);return im.complete&&im.naturalWidth?im:null}
 function cell(src,col,row,cols,rows){const key=src+':'+col+':'+row;if(cells.has(key))return cells.get(key);const im=loadNative(src);if(!im)return null;const dx=im.width/cols,dy=im.height/rows,cv=D.createElement('canvas');cv.width=Math.floor(dx)-4;cv.height=Math.floor(dy)-4;cv.getContext('2d').drawImage(im,col*dx+2,row*dy+2,cv.width,cv.height,0,0,cv.width,cv.height);cells.set(key,cv);return cv}
 const mat=(col,row)=>cell('assets/vat-lieu81.webp',col,row,4,3),groundMat=(col,row)=>cell('assets/mat73.webp',col,row,2,2);
 const P=(x,z,l=0)=>[A*x+B*z,(-B*x+A*z)*tilt-l*H];
 const unP=(x,y)=>[A*x-B*y/tilt,B*x+A*y/tilt];
 function petSpirit(id,x,y,t){if(id==='nu'){G.QReview444?.drawNu(c,x,y,100,1,false,reduce?0:t*1000);return}if(id==='ca-bong-kinh'){o.fish(x,y-9,.8,1);return}
  const f={ 'u-mua':['rain',.17,206], 'muc-am-ban':['negative',.33,276], 'ham-sap':['gate',.36,162] }[id];if(!f)return;
  const im=loadNative('review444/'+f[0]+'.png');if(!im)return;const k=105*f[1]/f[2],n=reduce?0:Math.floor(t*1.8)%2;c.drawImage(im,n*384,0,384,320,x-192*k,y-298*k,384*k,320*k)
 }
 function rect(ctx,x,y,a,b,color,edge=ink,l=2){ctx.fillStyle=color;ctx.fillRect(x,y,a,b);if(edge){ctx.strokeStyle=edge;ctx.lineWidth=l;ctx.strokeRect(x,y,a,b)}}
 function poly(ctx,col,pts,edge=ink,width=2){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=col;ctx.fill();if(edge){ctx.lineWidth=width;ctx.strokeStyle=edge;ctx.stroke()}}
 function line(ctx,col,width,pts){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke()}
 function oval(ctx,x,y,a,b,col,edge){ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,2*PI);ctx.fillStyle=col;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=2;ctx.stroke()}}
 function text(ctx,str,x,y,size=21,col=gold){ctx.font='bold '+size+'px ButDe444, sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle=ink;ctx.strokeText(str,x,y);ctx.fillStyle=col;ctx.fillText(str,x,y)}
 function screen(x,z){const [u,v]=P(x,z);return [sx+u*scale,sy+v*scale]}
 function resize(){
  w=d.clientWidth;h=d.clientHeight;r=Math.min(devicePixelRatio||1,2,1400/w);cv.width=Math.round(w*r);cv.height=Math.round(h*r);
  const bar=d.querySelector('.gh444').offsetHeight;quick.style.top=(bar+1)+'px';top=bar+quick.offsetHeight+3;usable=Math.max(160,h-top-83);
  const all=Math.min((w-12)/2320,(usable-8)/1310);
  scale=overview?all:Math.max(all,w<550?Math.min(.8,Math.max(.61,w/620)):Math.min(.91,Math.max(w/1360,Math.min(.74,usable/760))));
  c.setTransform(r,0,0,r,0,0);c.lineJoin='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
 }
 function walkTo(dest){const [x,z]=bound(...dest);routePath=routeTo([player.x,player.z],[x,z]);target=routePath.shift()||null;}
 function visit(i){if(!map.has(i))return;stick.reset();keys.clear();walkTo(arrival(i));o.clear();if(overview){overview=false;focus.textContent='Bản đồ';w=0}}
 function move(x,z){keys.clear();const d=bound(x,z);if(piers.some(([u,v,a,b])=>Math.abs(d[0]-u)<a+10&&Math.abs(d[1]-v)<b+10)){walkTo(arrival(6));return}if(free(...d))walkTo(d);else{const hit=[...map].find(([i,[u,v,a,b]])=>Math.abs(x-u)<a+15&&Math.abs(z-v)<b+15);if(hit)visit(hit[0])}o.clear()}
 function chooseAt(u,v){let best=null,score=Infinity;for(const [id,[x,z,a,b]] of map){const p=P(x,z+b),dx=Math.abs(u-p[0]),dy=Math.abs(v-p[1]-14);if(dx<Math.min(135,A*a+B*b+30)&&dy<24&&dx+dy<score){best=id;score=dx+dy}}if(best!==null){visit(best);return}const q=unP(u,v);if(blocked(...q)){move(...q);return}for(const [id,[x,z,a,b]] of map){if(id===6||cropIDs.includes(id)||penIDs.includes(id))continue;const p=P(x,z),dx=Math.abs(u-p[0]),dy=p[1]-v;if(dx<a*.9+7&&dy>0&&dy<125&&dx+dy*.16<score){best=id;score=dx+dy*.16}}if(best!==null)visit(best);else move(...q)}
 const hit=new Map();
 for(const [i,a] of map){const b=D.createElement('button');b.className='stationB';b.dataset.site=i;b.setAttribute('aria-label',a[4]);b.title=a[4];b.onclick=()=>visit(i);route.append(b);hit.set(i,b)}
 cv.onpointerdown=e=>{if(!overview)return;const v=overview&&mapViews.find(v=>e.offsetY>=v.top&&e.offsetY<=v.top+v.h);if(v)chooseAt((e.offsetX-v.sx)/v.k,(e.offsetY-v.sy)/v.k);else chooseAt((e.offsetX-sx)/scale,(e.offsetY-sy)/scale);if(overview){overview=false;focus.textContent='Bản đồ';w=0}};
 focus.textContent=overview?'Đi gần':'Bản đồ';focus.onclick=()=>{overview=!overview;stick.reset();reset();focus.textContent=overview?'Đi gần':'Bản đồ';w=0};
 const quick=D.createElement('div');quick.className='farmHop';quick.innerHTML='<strong>BÃI ƯƠM</strong><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13h18l-3 7H6zM12 13V4m0 6C6 10 5 5 5 5c6-1 7 4 7 5m0 1c4 0 7-3 7-6-5 0-7 3-7 6"/></svg><span>Luống</span></button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10l9-6 9 6v10H3zM7 12v8m5-8v8m5-8v8M3 15h18"/></svg><span>Chuồng</span></button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4-4h10l4 4v12H3zM3 9h18M9 9v4h6V9M7 17h10"/></svg><span>Kho</span></button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17c0-4 5-7 5-7s5 3 5 7c0 3-3 3-5 2-2 1-5 1-5-2z"/><ellipse cx="5" cy="8" rx="2" ry="3"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="15" cy="5" rx="2" ry="3"/><ellipse cx="20" cy="9" rx="2" ry="3"/></svg><span>Pet</span></button>';
 d.querySelector('.gh444').after(quick);[...quick.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>visit(i===2&&player.x>150?20:[11,18,5,25][i]));
 const key=e=>{if(e.type==='keyup')keys.delete(e.key.toLowerCase());if(!active||d.dataset.picking==='1'||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','e','f','q','escape'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(e.type==='keyup'){keys.delete(k);return}if(e.repeat)return;if(k==='escape')o.exit();else if(k==='e'||k==='f')o.use(k==='f');else if(k==='q')o.seed();else{target=null;routePath=[];keys.add(k);o.clear();if(overview){overview=false;focus.textContent='Bản đồ';w=0}}};
 const reset=()=>{keys.clear();target=null;routePath=[]};
 const stick=G.QStick1502.mount(d,{
  enabled:()=>active&&!overview&&d.dataset.picking!=='1',tilt,
  bottom:'18px',onStart:()=>{reset();o.clear()},
  onMove:(x,z)=>{axisX=x;axisZ=z}
 });
 const joystickStyle=D.createElement('style');
 joystickStyle.textContent=`
  #ben444[data-view=garden] .route444 .stationB{pointer-events:none!important}
  #ben444[data-view=garden] .zone1502{z-index:6}
  #ben444[data-view=garden] .gardentools{box-sizing:border-box;padding-left:calc(clamp(94px,30.68vmin,141px) + 23px)!important;padding-right:max(5px,env(safe-area-inset-right))!important;align-items:center}
  #ben444[data-view=garden] .gardentools>div{flex-wrap:wrap;max-width:100%;gap:4px}
  #ben444[data-view=garden] .gardentools>div button{min-width:42px;max-width:100%;white-space:normal;overflow-wrap:break-word}
  #ben444[data-view=garden] .beds444{touch-action:none}
 `;d.append(joystickStyle);
 
 window.addEventListener('keydown',key,true);window.addEventListener('keyup',key,true);window.addEventListener('blur',reset);
 function step(dt){
  const has=(a,b)=>+(keys.has(a)||keys.has(b));let dx=has('d','arrowright')-has('a','arrowleft'),dz=has('s','arrowdown')-has('w','arrowup');
  if(target){dx=target[0]-player.x;dz=target[1]-player.z}else{dx+=axisX;dz+=axisZ}
  const dist=hypot(dx,dz),step=dt*440*(target?1:Math.min(1,dist)),x=player.x,z=player.z;
  if(!dist){if(target)target=routePath.shift()||null;return false}
  if(!step)return false;
  const reached=target&&dist<=step;
  const q=reached?target:bound(x+dx*step/dist,z+dz*step/dist);
  if(clear([x,z],q)){
   [player.x,player.z]=q;
   if(reached)target=routePath.shift()||null;
  }else if(!target){
   if(clear([x,z],[q[0],z]))player.x=q[0];
   if(clear([player.x,z],[player.x,q[1]]))player.z=q[1];
  }else{
   const goal=routePath.at(-1)||target;walkTo(goal);
  }
  const travelled=hypot(player.x-x,player.z-z);
  if(Math.abs(player.x-x)>.01)player.face=Math.sign(player.x-x);
  player.cycle=(player.cycle+travelled/125)%1;
  return travelled>0;
 }
 function label(name,x,y,selected,force=false){
  if(!force){if(!selected||mapLabel)labels.push([name,x,y,selected]);return;}
  const compact=mapLabel&&w<550;
  if(compact||!selected)name=name.replace('Luống ','').replace('Bình ươm ','Bình ').replace('Phòng tối · Anh Dũng','Phòng tối').replace('Khu đồng hành','Pet').replace('Bể Cá bóng kính','Ao cá').replace('Kho nông sản','Kho nông').replace('Cổng phố','Cổng');
  if(name.length>25)name=name.slice(0,23)+'…';
  const fs=compact?Math.max(22,10/scale):Math.max(17,11/scale),pad=compact?8:10;
  c.save();c.font=fs+'px BangDo444, sans-serif';c.textAlign='center';const ww=c.measureText(name).width+pad*2,hh=fs*1.2;
  poly(c,selected?'#773b21ed':'#1e170fe8',[[x-ww/2,y-hh+2],[x+ww/2-5,y-hh+2],[x+ww/2,y-hh+7],[x+ww/2,y+5],[x-ww/2+5,y+5],[x-ww/2,y]],null);
  line(c,selected?'#f0c588':'#a7805b',compact?2.5:1.8,[[x-ww/2,y-hh+2],[x-ww/2,y],[x-ww/2+5,y+4]]);
  c.fillStyle=selected?'#ffedc7':'#e7c99b';c.fillText(name,x,y);c.restore()
 }
 function animal(id,x,y,t,phase,size=1,opt={}){
  if(!id)return;const w=125*size,m=G.Q78Album?.profile?.(id),key=m?.frame||id,im=G.Q14Beasts?.frame(key,reduce?0:Math.floor((t*(opt.moving===false?3.2:7)+phase)%8))||G.Q67Art?.frame(key)||loadNative(m?.src);
  if(opt.shadow!==false)oval(c,x,y,29*size,8*size,'#171913a8');if(!im)return;
  const h=w*im.height/im.width;c.save();c.translate(x,y);if((opt.face??cos(t*.43+phase))<0)c.scale(-1,1);c.drawImage(im,-w/2,-h*.92,w,h);c.restore()
 }
 // One scene is painted as a coherent environment in the projected world plane.
 // Static architecture, shadow and reflections are on the scene plate. Only live state is drawn above it.
 const worldPlate=()=>painted?estate:preview.complete&&preview.naturalWidth?preview:null;
 const isVisible=(x,y,radius)=>{const q=platePt(x,y),xx=sx+q[0]*scale,yy=sy+q[1]*scale,rr=radius*1.40*scale;return xx+rr>=0&&xx-rr<=w&&yy+rr>=0&&yy-rr<=h};
 const envLife=G.QEstateLife1453?.make(c,isVisible);
 function platePt(x,y){return [-1160+x*2320/1672,-700+y*1310/941]}
 function plateShape(im,pts){if(!im||!pts||pts.length<3)return;c.save();c.beginPath();pts.forEach(([x,y],i)=>{const q=platePt(x,y);i?c.lineTo(...q):c.moveTo(...q)});c.closePath();c.clip();c.drawImage(im,-1160,-700,2320,1310);c.restore()}
 const maskBounds=new WeakMap();
 function occludes(art,fy){
  if(!art?.mask)return false;
  let box=maskBounds.get(art);
  if(!box){const p=art.mask.map(v=>platePt(...v)),xs=p.map(v=>v[0]),ys=p.map(v=>v[1]);
   box=[Math.min(...xs),Math.min(...ys),Math.max(...xs)];maskBounds.set(art,box)}
  return occludable.some(([x,y,r])=>y<fy&&y>box[1]&&x+r>box[0]&&x-r<box[2]);
 }
 function stationState(id,x,z,b,g,t,im,depth){
  const art=ESTATE_ART[id],foot=art?platePt(...art.foot):P(x,z+b),labelY=foot[1]+12;
  const isPlot=cropIDs.includes(id),isPen=penIDs.includes(id),isTube=tubeIDs.includes(id);
  if(occludes(art,depth))plateShape(im,art.mask);const e=liveEvent(id);if(painted)envLife?.impulses(im,id,art,t,e,reduce);
  if(isPlot){const s=g.plots[cropIDs.indexOf(id)];if(s&&art?.soil){const st=Math.max(0,Math.min(2,s.stage)),plant=loadNative('assets/farm-crop-'+s.kind+'-'+st+'444.webp');const spots=art.soil;for(const [j,pp] of spots.entries()){if(st===0&&j!==1||st===1&&j===1)continue;const [u,v]=platePt(...pp);const age=e?Math.max(0,time-e.t):99,respond=!reduce&&e&&['sow','mutate','water','rain','help'].includes(e.op)?Math.exp(-age*3.1)*sin(age*9+j*.6):0;const hh=[24,38,49][st]*(s.stage===3?1.13:1)*(j===1?.9:1)*(1+.075*respond);c.save();c.translate(u,v);c.rotate(reduce?0:sin(t*1.15+j*2+id*.6)*.038+respond*.045);oval(c,0,0,hh*.22,3,'#13190f75');if(plant){const ww=hh*plant.width/plant.height;c.drawImage(plant,-ww/2,-hh,ww,hh)}else{c.scale(.5,.5);o.grow(s.kind,s.stage,0,t+j*4)}c.restore()}}
  }else if(isPen){const i=penIDs.indexOf(id),st=g.ranch[i];if(art?.interior){const [l,top,rr,bot]=art.interior;for(let j=0;j<st.count;j++){const phase=j*2.1+i*4,tempo=st.fed?.24:.57,ax=(l+rr)/2,ay=(top+bot)/2;let px=ax+sin(t*tempo+phase)*(rr-l)*.29,py=ay+sin(t*tempo*1.42+phase*2)*(bot-top)*.28,face=cos(t*tempo+phase),moving=!st.fed||Math.abs(face)>.6;if(!reduce&&e?.op==='ranch-feed'){const u=Math.min(1,Math.max(0,(time-e.t)*.85));px+=(rr-22-px)*Math.sin(u*Math.PI*.5)*.67;py+=(bot-12-py)*Math.sin(u*Math.PI*.5)*.67;face=1;moving=true}if(!reduce&&e?.op==='release'&&j===st.count-1){const u=Math.min(1,Math.max(0,(time-e.t)/1.6));px=l+10+(px-l-10)*u;py=ay+(py-ay)*u;face=1;moving=true}const q=platePt(px,py);animal(st.species,q[0],q[1],t,phase,.82,{face,moving})}if(st.count&&art.front)plateShape(im,art.front);if(st.fed){const q=platePt(rr-13,bot-7);oval(c,q[0],q[1],9,4,'#8eac5d88')}}
   if(mapLabel&&id===17)label('3 chuồng dị thể',foot[0],labelY,near===id);return;
  }else if(isTube){const egg=g.ranch[tubeIDs.indexOf(id)]?.egg;if(egg&&art?.glass){const [l,top,rr,bot]=art.glass,[cx,cy]=platePt((l+rr)/2,(top+bot)/2),[ax,ay]=platePt(l,top),[bx,by]=platePt(rr,bot);c.save();c.beginPath();c.roundRect(ax,ay,bx-ax,by-ay,Math.min((bx-ax)*.26,16));c.clip();c.fillStyle='#7aaf5828';c.fillRect(ax,ay,bx-ax,by-ay);if(egg.stage===2){const bob=reduce?0:sin(t*1.65+id*.4)*5;animal(egg.species,cx+(reduce?0:sin(t*.67)*3),cy+(by-ay)*.23+bob,t,id*.17,.40,{shadow:false,moving:false,face:1})}else{const y=cy+sin(t*.9)*3;const grad=c.createRadialGradient(cx-4,y-5,1,cx,y,18);grad.addColorStop(0,'#d1dfa0');grad.addColorStop(.55,'#657b43');grad.addColorStop(1,'#273b2c');oval(c,cx,y,12,18,grad,'#9ebf7b');line(c,'#e4eabb91',1,[[cx-3,y-12],[cx+2,y-4],[cx-1,y+7]])}
    c.restore()}
   if(mapLabel&&id===21)label('3 bình ươm',foot[0],labelY,near===id);return;
  }else if(id===25){const current=G.QPetFollow444?.selected?.(),owned=G.QReview444?.snapshot?.()?.pets||[];const q=art?.inside?platePt(...art.inside):foot;owned.filter(id=>id!==current&&id!=='long-mach-con'&&id!=='map-loc').slice(0,4).forEach((id,j)=>petSpirit(id,q[0]-30+j*22+(reduce?0:sin(t*.45+j*2)*11),q[1]+(reduce?0:sin(t*.85+j)*3),t))}
  else if(id===4&&o.state().pet){const q=art?.inside?platePt(...art.inside):foot;o.fish(q[0]+sin(t)*18,q[1]-5,.8,1)}
  if(mapLabel&&(!isPlot||id===1))label(isPlot?'8 luống':id===6?'↓ Cổng phố':map.get(id)[4],foot[0],labelY,near===id);
 }
 function draw(now){if(!active)return;frame=requestAnimationFrame(draw);const realDt=Math.max(0,(now-(last||now))/1000),dt=Math.min(.08,realDt);last=now;if(D.hidden)return;
  if(w!==d.clientWidth||h!==d.clientHeight)resize();
  stick.refresh();const moving=step(dt);time+=Math.min(.25,realDt);const t=reduce?0:time;
  near=!target&&!moving?nearby(player.x,player.z):-1;
  o.ui(near,time);const group=cropIDs.includes(near)?0:penIDs.includes(near)||tubeIDs.includes(near)?1:[5,20].includes(near)?2:near===25?3:-1;[...quick.querySelectorAll('button')].forEach((b,i)=>{b.classList.toggle('active',group===i);b.setAttribute('aria-pressed',group===i?'true':'false')});
  // Camera follows the player's feet on phone/desktop, with generous vertical look-ahead.
  const mx=Math.max(0,(W-w/scale)/2),mz=Math.max(0,(Z-usable/(scale*tilt))/2);
  if(overview){camera.x=0;camera.z=-45/tilt}else {camera.x=clamp(player.x,-mx,mx);camera.z=clamp(player.z-95,-mz,mz)}
  const cp=P(camera.x,camera.z);sx=w/2-cp[0]*scale;sy=top+usable/2-cp[1]*scale;
  c.fillStyle='#101724';c.fillRect(0,0,w,h);
  // One bounded retry, plus a fresh attempt when connectivity returns or the player re-enters.
  if(failed&&!retried&&time>=2&&navigator.onLine!==false){retried=true;loadEstate()}
  const im=worldPlate();
  const drawWorld=(mapMode=false)=>{mapLabel=mapMode;labels=[];
  c.save();c.translate(sx,sy);c.scale(scale,scale);
  if(im)c.drawImage(im,-1160,-700,2320,1310);
  else{
   // A damaged/unsupported WebP still leaves a usable plan with identical hit targets.
   poly(c,'#243327',estateFloor.map(([x,z])=>P(x,z)),gold,3);
   for(const [id,art] of Object.entries(ESTATE_ART))if(art.mask){
    poly(c,'#30261c',art.mask.map(p=>platePt(...p)),gold,3);
    if(!mapMode)label(map.get(+id)[4],...platePt(...art.center),false);
   }
  }
  // Mechanical effects sample the 1672×941 image at absolute source coordinates.
  if(painted)envLife?.base(im,t,reduce);
  const g=o.state().garden,queue=[];
  occludable.length=0;occludable.push([...P(player.x,player.z),88]);
  // Tiny maintenance wildlife are scene actors only: never residents, pets, rewards or clickable specimens.
  for(const a of envLife?.walkers?.(t,reduce)||[]){queue.push({z:platePt(a.x,a.y)[1],run:()=>envLife.walker(a,t)})}
  for(const [id,[x,z,a,b,name]] of map){const [u,v]=screen(x,z),isPen=penIDs.includes(id),isPlot=cropIDs.includes(id),m=hit.get(id),art=ESTATE_ART[id];let ww=Math.max(40,a*2*scale),hh=Math.max(40,(b*tilt*2+100)*scale),left=u-ww/2,top_=v-hh/2;
   if(art.mask){const xx=art.mask.map(p=>p[0]),yy=art.mask.map(p=>p[1]),q=platePt(Math.min(...xx),Math.min(...yy)),q2=platePt(Math.max(...xx),Math.max(...yy));left=sx+q[0]*scale;top_=sy+q[1]*scale;ww=(q2[0]-q[0])*scale;hh=(q2[1]-q[1])*scale}
   m.hidden=mapMode;Object.assign(m.style,{left:left+'px',top:top_+'px',width:ww+'px',height:hh+'px'});m.classList.toggle('near',near===id);
   // The low beds are wider in the painting than their solid footprint. Only
   // feet behind the back edge can be hidden. Keep both side aisles in front.
   const depth=isPlot?P(x,z-b)[1]:platePt(...art.foot)[1];
   queue.push({z:depth,run:()=>stationState(id,x,z,b,g,t,im,depth)})}
  for(const a of gates)queue.push({z:platePt(a.center[0],875)[1],run:()=>{if(occludes(a,platePt(a.center[0],875)[1]))plateShape(im,a.mask)}});
  // Dũng checks the darkroom and inspects beds from the same clear cobbled
  // aisle; foot position is depth-sorted with the player and native equipment.
  if((o.lead??G.Q75?.main)!==1){
   const route=[[748,744],[850,710],[884,600],[932,535],[935,459]],p=reduce?0:t%28,
    travel=p>=2&&p<10||p>=15&&p<23,u=p<2?0:p<10?(p-2)/8:p<15?1:p<23?1-(p-15)/8:0,
    progress=u*(route.length-1),k=Math.min(route.length-2,Math.floor(progress)),v=progress-k,
    px=route[k][0]+(route[k+1][0]-route[k][0])*v,py=route[k][1]+(route[k+1][1]-route[k][1])*v,
    q=platePt(px,py),face=p>=15||p<2?-1:1;
   occludable.push([...q,54]);
   const height=G.QTiLe999?.fieldHeight(112,1)??98;
   if(isVisible(px,py,92))queue.push({z:q[1],run:()=>{c.save();c.translate(...q);oval(c,0,0,29,7,'#100e0b79');const ok=G.Q73Rig?.draw(c,{i:1,skin:'original',evo:false,face,height,move:travel?'walk':'idle',cycle:(t*1.7)%1,run:travel?.64:0,time:t,still:reduce,actor20:npcActor});if(!ok){const dung=loadNative('v10-private/team15/dung.png');if(dung){const hh=height,ww=hh*dung.width/dung.height;c.drawImage(dung,-ww/2,-hh,ww,hh)}}c.restore()}})
  }

  if(target){const pt=P(...(routePath.at(-1)||target));oval(c,pt[0],pt[1],17,8,'#bdb98276','#e0c78c')}
  queue.push({z:P(player.x,player.z)[1],run:()=>{c.save();c.translate(...P(player.x,player.z));const shadow=c.createRadialGradient(0,0,2,0,0,38);shadow.addColorStop(0,'#0b100dc0');shadow.addColorStop(.58,'#10171078');shadow.addColorStop(1,'#10171000');oval(c,0,0,38,10,shadow);c.save();c.strokeStyle='#8caf64aa';c.lineWidth=1.6;c.beginPath();c.ellipse(0,0,29,7.2,0,0,2*PI);c.stroke();c.restore();try{const i=o.lead??G.Q75?.main??0;const ok=G.Q73Rig?.draw(c,{i,skin:G.Q16Skins?.current(i)??'original',evo:false,face:player.face,height:G.QTiLe999?.fieldHeight(112,i)??([112,107,106,110,105,110][i]||110),move:moving?'run':'idle',cycle:player.cycle,run:+moving,time:t,still:reduce,actor20:player});if(!ok)text(c,'●',0,-28,40,mint)}catch{text(c,'●',0,-28,40,mint)}c.restore()}})
  // Use the same single following pet as the street. Seek a clear spot in
  // the aisle before drawing and sort by the pet’s own feet, including fish.
  const pets=G.QPetFollow444,follower=pets?.selected?.()||(g.follow?'ca-bong-kinh':null);
  if(pets&&follower&&follower!=='long-mach-con'){
   const gap=pets.gap(follower),dir=player.face,origin=[player.x,player.z];
   const options=[[-dir*gap,10],[dir*gap,10],[0,95],[0,-96],[-dir*42,6],[dir*42,6]]
     .map(([dx,dz])=>({x:player.x+dx,y:player.z+dz}));
   const valid=q=>clear(origin,[q.x,q.y])&&(!pet||clear([pet.x,pet.y],[q.x,q.y]));
   pet=pets.trail(pet,follower,{dir},options,dt,valid);
   if(pet){
    const [x,y]=P(pet.x,pet.y);occludable.push([x,y,48]);
    queue.push({z:y,run:()=>follower==='ca-bong-kinh'?o.fish(x,y-52+sin(t*3)*5,1.05,pet.dir):pets.draw(c,follower,x,y,112,pet.dir,pet.moving,t,reduce,true)});
   }
  }else pet=null;
  queue.sort((a,b)=>a.z-b.z).forEach(x=>x.run());
  for(const args of labels)label(...args,true);
  if(!mapMode&&map.has(near)){const q=P(player.x,player.z);label(map.get(near)[4],q[0],q[1]+27,true,true)}
  c.restore();};
  mapViews=[];drawWorld(overview);
  // Native scene illumination after the world is composited, but before DOM HUD.
  const edge=c.createRadialGradient(w*.52,h*.48,Math.min(w,h)*.23,w*.52,h*.48,Math.max(w,h)*.70);edge.addColorStop(0,'#07060500');edge.addColorStop(1,'#090b1358');c.fillStyle=edge;c.fillRect(0,0,w,h);
  cv.dataset.pose=[Math.round(player.x),Math.round(player.z),near].join(',');cv.dataset.view=overview?'map':'follow';cv.dataset.estate=painted?'painted1452':im?'preview1452':'plan1452';cv.dataset.life=reduce?'reduced':'living1471';cv.dataset.motionTick=String(Math.floor(t*4));
 }
 frame=requestAnimationFrame(draw);
 return {visit,react,water:()=>{job=time+2},stop:()=>{active=false;stick.stop();joystickStyle.remove();cancelAnimationFrame(frame);window.removeEventListener('online',loadEstate);window.removeEventListener('keydown',key,true);window.removeEventListener('keyup',key,true);window.removeEventListener('blur',reset);cv.onpointerdown=null}}
}
G.QFarm1445=Object.freeze({mount,map,cropIDs,penIDs});
})();
