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
const staticBlockers=gates.map(a=>[...worldAt(...a.center),...a.span]);
// Feet stay on the physical painted courtyard, not on the rear facade or surrounding canal.
const estateFloor=[[102,216],[1460,213],[1512,292],[1576,453],[1610,590],[1608,774],[1525,835],[909,852],[820,868],[738,852],[175,835],[89,775],[64,600],[78,390]].map(p=>worldAt(...p));
function onEstate(x,z){let inside=false;for(let i=0,j=estateFloor.length-1;i<estateFloor.length;j=i++){const [ax,az]=estateFloor[i],[bx,bz]=estateFloor[j];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside}return inside}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const bound=(x,z)=>[clamp(x,-W/2+24,W/2-24),clamp(z,-Z/2+15,Z/2-18)];
const blocked=(x,z)=>[...map].some(([id,[u,v,a,b]])=>id!==6&&Math.abs(x-u)<a+10&&Math.abs(z-v)<b+10)||staticBlockers.some(([u,v,a,b])=>Math.abs(x-u)<a+10&&Math.abs(z-v)<b+10);
const free=(x,z)=>x>=-W/2+24&&x<=W/2-24&&z>=-Z/2+15&&z<=Z/2-18&&onEstate(x,z)&&!blocked(x,z);
const clear=(p,q)=>{const n=Math.ceil(hypot(q[0]-p[0],q[1]-p[1])/18);for(let i=1;i<=n;i++)if(!free(p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n))return false;return true};
function routeTo(start,end){
 if(clear(start,end))return [end];const sz=32,fmt=(x,z)=>x+','+z,grid=(p)=>p.map(v=>Math.round(v/sz)),coords=k=>k.split(',').map(Number),a=grid(start),b=grid(end);
 const closest=(p,origin)=>{let out=null,d=Infinity;for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){const x=p[0]+dx,z=p[1]+dz,q=[x*sz,z*sz],dist=hypot(q[0]-origin[0],q[1]-origin[1]);if(dist<d&&free(...q)&&clear(origin,q)){d=dist;out=fmt(x,z)}}return out};
 const first=closest(a,start),last=closest(b,end);if(!first||!last)return [];
 const prev=new Map([[first,null]]),cost=new Map([[first,0]]),open=[first];let reached=false;
 while(open.length){open.sort((u,v)=>{const q=coords(u),r=coords(v);return cost.get(u)+hypot(q[0]-b[0],q[1]-b[1])-cost.get(v)-hypot(r[0]-b[0],r[1]-b[1])});const k=open.shift();if(k===last){reached=true;break}const [x,z]=coords(k);
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=x+dx,v=z+dz,n=fmt(u,v),q=[u*sz,v*sz],p=[x*sz,z*sz],c=cost.get(k)+hypot(dx,dz);if(!clear(p,q)||c>=(cost.get(n)??Infinity))continue;cost.set(n,c);prev.set(n,k);if(!open.includes(n))open.push(n)}}
 if(!reached)return [];const pts=[end];for(let k=last;k;k=prev.get(k))pts.unshift(coords(k).map(v=>v*sz));let cur=start,out=[];
 while(pts.length){let j=pts.length-1;while(j>0&&!clear(cur,pts[j]))j--;cur=pts[j];out.push(cur);pts.splice(0,j+1)}return out;
}


function mount(d,o){
 d.dataset.farmArt='industrial';
 const cv=d.querySelector('.beds444'),c=cv.getContext('2d'),route=d.querySelector('.route444'),focus=d.querySelector('[data-ben=focus]');
 const player={x:0,z:330,face:1,cycle:0};let camera={x:0,z:330},target=null,routePath=[],active=true,frame=0,last=0,time=0,near=-1,overview=false,job=0,mapLabel=false;
 let w=0,h=0,r=1,scale=1,sx=0,sy=0,top=0,usable=0,mapViews=[],labels=[];const keys=new Set(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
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
 function visit(i){const a=map.get(i);if(!a)return;keys.clear();walkTo([a[0],a[1]+a[3]+40]);o.clear();if(overview){overview=false;focus.textContent='Bản đồ';w=0}}
 function move(x,z){keys.clear();const d=bound(x,z);if(free(...d))walkTo(d);else{const hit=[...map].find(([i,[u,v,a,b]])=>Math.abs(x-u)<a+15&&Math.abs(z-v)<b+15);if(hit)visit(hit[0])}o.clear()}
 function chooseAt(u,v){let best=null,score=Infinity;for(const [id,[x,z,a,b]] of map){const p=P(x,z+b),dx=Math.abs(u-p[0]),dy=Math.abs(v-p[1]-14);if(dx<Math.min(135,A*a+B*b+30)&&dy<24&&dx+dy<score){best=id;score=dx+dy}}if(best!==null){visit(best);return}const q=unP(u,v);if(blocked(...q)){move(...q);return}for(const [id,[x,z,a,b]] of map){if(id===6||cropIDs.includes(id)||penIDs.includes(id))continue;const p=P(x,z),dx=Math.abs(u-p[0]),dy=p[1]-v;if(dx<a*.9+7&&dy>0&&dy<125&&dx+dy*.16<score){best=id;score=dx+dy*.16}}if(best!==null)visit(best);else move(...q)}
 const hit=new Map();
 for(const [i,a] of map){const b=D.createElement('button');b.className='stationB';b.dataset.site=i;b.setAttribute('aria-label',a[4]);b.title=a[4];b.onclick=()=>visit(i);route.append(b);hit.set(i,b)}
 cv.onpointerdown=e=>{const v=overview&&mapViews.find(v=>e.offsetY>=v.top&&e.offsetY<=v.top+v.h);if(v)chooseAt((e.offsetX-v.sx)/v.k,(e.offsetY-v.sy)/v.k);else chooseAt((e.offsetX-sx)/scale,(e.offsetY-sy)/scale);if(overview){overview=false;focus.textContent='Bản đồ';w=0}};
 focus.textContent=overview?'Đi gần':'Bản đồ';focus.onclick=()=>{overview=!overview;focus.textContent=overview?'Đi gần':'Bản đồ';w=0};
 const quick=D.createElement('div');quick.className='farmHop';quick.innerHTML='<strong>BÃI ƯƠM</strong><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13h18l-3 7H6zM12 13V4m0 6C6 10 5 5 5 5c6-1 7 4 7 5m0 1c4 0 7-3 7-6-5 0-7 3-7 6"/></svg><span>Luống</span></button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10l9-6 9 6v10H3zM7 12v8m5-8v8m5-8v8M3 15h18"/></svg><span>Chuồng</span></button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4-4h10l4 4v12H3zM3 9h18M9 9v4h6V9M7 17h10"/></svg><span>Kho</span></button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17c0-4 5-7 5-7s5 3 5 7c0 3-3 3-5 2-2 1-5 1-5-2z"/><ellipse cx="5" cy="8" rx="2" ry="3"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="15" cy="5" rx="2" ry="3"/><ellipse cx="20" cy="9" rx="2" ry="3"/></svg><span>Pet</span></button>';
 d.querySelector('.gh444').after(quick);[...quick.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>visit(i===2&&player.x>150?20:[11,18,5,25][i]));
 const key=e=>{if(!active||d.dataset.picking==='1'||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','e','f','q','escape'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(e.type==='keyup'){keys.delete(k);return}if(e.repeat)return;if(k==='escape')o.exit();else if(k==='e'||k==='f')o.use(k==='f');else if(k==='q')o.seed();else{target=null;routePath=[];keys.add(k);o.clear();if(overview){overview=false;focus.textContent='Bản đồ';w=0}}};
 const reset=()=>{keys.clear();target=null;routePath=[]};
 window.addEventListener('keydown',key,true);window.addEventListener('keyup',key,true);window.addEventListener('blur',reset);
 function step(dt){
  const has=(a,b)=>+(keys.has(a)||keys.has(b));let dx=has('d','arrowright')-has('a','arrowleft'),dz=has('s','arrowdown')-has('w','arrowup');
  if(target){dx=target[0]-player.x;dz=target[1]-player.z}
  const dist=hypot(dx,dz),a=Math.min(target?dist:Infinity,dt*440)/(dist||1);
  if(dist){const p=bound(player.x+dx*a,player.z+dz*a);if(free(...p)){[player.x,player.z]=p;player.cycle=(player.cycle+dist*a/125)%1;if(Math.abs(dx)>2)player.face=Math.sign(dx)}else if(!target){if(free(p[0],player.z))player.x=p[0];if(free(player.x,p[1]))player.z=p[1]}}
  if(target&&dist<dt*440+.1)target=routePath.shift()||null;return !!dist;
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
 const worldPlate=()=>loadNative('assets/farm-estate1452.webp');
 const isVisible=(x,y,radius)=>{const q=platePt(x,y),xx=sx+q[0]*scale,yy=sy+q[1]*scale,rr=radius*1.40*scale;return xx+rr>=0&&xx-rr<=w&&yy+rr>=0&&yy-rr<=h};
 const envLife=G.QEstateLife1453?.make(c,isVisible);
 function platePt(x,y){return [-1160+x*2320/1672,-700+y*1310/941]}
 function plateShape(im,pts){if(!pts||pts.length<3)return;c.save();c.beginPath();pts.forEach(([x,y],i)=>{const q=platePt(x,y);i?c.lineTo(...q):c.moveTo(...q)});c.closePath();c.clip();c.drawImage(im,-1160,-700,2320,1310);c.restore()}
 const maskBounds=new WeakMap();function occludes(art,fy){if(!art?.mask)return false;const pp=P(player.x,player.z);if(pp[1]>=fy)return false;let box=maskBounds.get(art);if(!box){const p=art.mask.map(v=>platePt(...v)),xs=p.map(v=>v[0]),ys=p.map(v=>v[1]);box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];maskBounds.set(art,box)}return pp[0]+50>box[0]&&pp[0]-50<box[2]&&pp[1]>box[1]&&pp[1]-130<box[3]}
 function stationState(id,x,z,b,g,t,im){
  const art=ESTATE_ART[id],foot=art?platePt(...art.foot):P(x,z+b),labelY=foot[1]+12;
  const isPlot=cropIDs.includes(id),isPen=penIDs.includes(id),isTube=tubeIDs.includes(id);
  if(occludes(art,foot[1]))plateShape(im,art.mask);const e=liveEvent(id);envLife?.impulses(im,id,art,t,e,reduce);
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
  const moving=step(dt);time+=Math.min(.25,realDt);const t=reduce?0:time;
  near=-1;if(!target&&!moving){let best=Infinity;for(const [i,a] of map){const dx=Math.abs(player.x-a[0]),dz=Math.abs(player.z-a[1]);if(dx<a[2]+47&&dz<a[3]+65&&hypot(dx,dz)<best){best=hypot(dx,dz);near=i}}}
  o.ui(near,time);const group=cropIDs.includes(near)?0:penIDs.includes(near)||tubeIDs.includes(near)?1:[5,20].includes(near)?2:near===25?3:-1;[...quick.querySelectorAll('button')].forEach((b,i)=>{b.classList.toggle('active',group===i);b.setAttribute('aria-pressed',group===i?'true':'false')});
  // Camera follows the player's feet on phone/desktop, with generous vertical look-ahead.
  const mx=Math.max(0,(W-w/scale)/2),mz=Math.max(0,(Z-usable/(scale*tilt))/2);
  if(overview){camera.x=0;camera.z=-45/tilt}else {camera.x=clamp(player.x,-mx,mx);camera.z=clamp(player.z-95,-mz,mz)}
  const cp=P(camera.x,camera.z);sx=w/2-cp[0]*scale;sy=top+usable/2-cp[1]*scale;
  c.fillStyle='#101724';c.fillRect(0,0,w,h);
  const drawWorld=(mapMode=false)=>{mapLabel=mapMode;labels=[];const im=worldPlate();if(!im){c.fillStyle='#19201c';c.fillRect(0,0,w,h);c.fillStyle='#e1cb96';c.font='18px ButDe444, sans-serif';c.textAlign='center';c.fillText('Đang mở khu ươm…',w/2,h/2);for(const el of hit.values())el.hidden=true;return;}
  c.save();c.translate(sx,sy);c.scale(scale,scale);c.drawImage(im,-1160,-700,2320,1310);
  envLife?.base(im,t,reduce);
  const g=o.state().garden,queue=[];
  // Tiny maintenance wildlife are scene actors only: never residents, pets, rewards or clickable specimens.
  for(const a of envLife?.walkers?.(t,reduce)||[]){queue.push({z:platePt(a.x,a.y)[1],run:()=>envLife.walker(a,t)})}
  for(const [id,[x,z,a,b,name]] of map){const [u,v]=screen(x,z),isPen=penIDs.includes(id),isPlot=cropIDs.includes(id),m=hit.get(id),art=ESTATE_ART[id];let ww=Math.max(40,a*2*scale),hh=Math.max(40,(b*tilt*2+100)*scale),left=u-ww/2,top_=v-hh/2;
   if(art.mask){const xx=art.mask.map(p=>p[0]),yy=art.mask.map(p=>p[1]),q=platePt(Math.min(...xx),Math.min(...yy)),q2=platePt(Math.max(...xx),Math.max(...yy));left=sx+q[0]*scale;top_=sy+q[1]*scale;ww=(q2[0]-q[0])*scale;hh=(q2[1]-q[1])*scale}
   m.hidden=mapMode;Object.assign(m.style,{left:left+'px',top:top_+'px',width:ww+'px',height:hh+'px'});m.classList.toggle('near',near===id);
   queue.push({z:platePt(...art.foot)[1],run:()=>stationState(id,x,z,b,g,t,im)})}
  for(const a of gates)queue.push({z:platePt(a.center[0],875)[1],run:()=>{if(occludes(a,platePt(a.center[0],875)[1]))plateShape(im,a.mask)}});
  // Dũng checks the darkroom and inspects beds from the same clear cobbled
  // aisle; foot position is depth-sorted with the player and native equipment.
  if(o.lead!==1){
   const route=[[748,744],[850,710],[884,600],[932,535],[935,459]],p=reduce?0:t%28,
    travel=p>=2&&p<10||p>=15&&p<23,u=p<2?0:p<10?(p-2)/8:p<15?1:p<23?1-(p-15)/8:0,
    progress=u*(route.length-1),k=Math.min(route.length-2,Math.floor(progress)),v=progress-k,
    px=route[k][0]+(route[k+1][0]-route[k][0])*v,py=route[k][1]+(route[k+1][1]-route[k][1])*v,
    q=platePt(px,py),face=p>=15||p<2?-1:1;
   if(isVisible(px,py,92))queue.push({z:q[1],run:()=>{c.save();c.translate(...q);oval(c,0,0,29,7,'#100e0b79');const ok=G.Q73Rig?.draw(c,{i:1,skin:'original',evo:false,face,height:98,move:travel?'walk':'idle',cycle:(t*1.7)%1,run:travel?.64:0,time:t,still:reduce,actor20:npcActor});if(!ok){const dung=loadNative('v10-private/team15/dung.png');if(dung){const hh=98,ww=hh*dung.width/dung.height;c.drawImage(dung,-ww/2,-hh,ww,hh)}}c.restore()}})
  }

  if(target){const pt=P(...(routePath.at(-1)||target));oval(c,pt[0],pt[1],17,8,'#bdb98276','#e0c78c')}
  queue.push({z:P(player.x,player.z)[1],run:()=>{c.save();c.translate(...P(player.x,player.z));const shadow=c.createRadialGradient(0,0,2,0,0,38);shadow.addColorStop(0,'#0b100dc0');shadow.addColorStop(.58,'#10171078');shadow.addColorStop(1,'#10171000');oval(c,0,0,38,10,shadow);c.save();c.strokeStyle='#8caf64aa';c.lineWidth=1.6;c.beginPath();c.ellipse(0,0,29,7.2,0,0,2*PI);c.stroke();c.restore();try{const i=o.lead??0;const ok=G.Q73Rig?.draw(c,{i,skin:i===0?'original':([null,G.Q444Skins?.currentDung,G.Q444Skins?.currentLinh][i]||'original'),evo:i===0,face:player.face,height:[112,107,106,110,105,110][i]||110,move:moving?'run':'idle',cycle:player.cycle,run:+moving,time:t,still:reduce,actor20:player});if(!ok)text(c,'●',0,-28,40,mint)}catch{text(c,'●',0,-28,40,mint)}c.restore()}})
  // Legacy fish companion still follows normally.
  const follower=G.QPetFollow444?.selected?.();if(follower&&follower!=='ca-bong-kinh')queue.push({z:P(player.x,player.z)[1]+5,run:()=>G.QPetFollow444.draw(c,follower,P(player.x,player.z)[0]-player.face*67,P(player.x,player.z)[1]+6,112,player.face,moving,t,reduce,true)});
  if(g.follow)queue.push({z:P(player.x,player.z)[1]+5,run:()=>o.fish(P(player.x,player.z)[0]-player.face*63,P(player.x,player.z)[1]-52+sin(t*3)*5,1.05,player.face)})
  queue.sort((a,b)=>a.z-b.z).forEach(x=>x.run());
  for(const args of labels)label(...args,true);
  if(!mapMode&&map.has(near)){const q=P(player.x,player.z);label(map.get(near)[4],q[0],q[1]+27,true,true)}
  c.restore();};
  mapViews=[];drawWorld(overview);
  // Native scene illumination after the world is composited, but before DOM HUD.
  const edge=c.createRadialGradient(w*.52,h*.48,Math.min(w,h)*.23,w*.52,h*.48,Math.max(w,h)*.70);edge.addColorStop(0,'#07060500');edge.addColorStop(1,'#090b1358');c.fillStyle=edge;c.fillRect(0,0,w,h);
  cv.dataset.pose=[Math.round(player.x),Math.round(player.z),near].join(',');cv.dataset.view=overview?'map':'follow';cv.dataset.estate=worldPlate()?'painted1452':'loading';cv.dataset.life=reduce?'reduced':'living1471';cv.dataset.motionTick=String(Math.floor(t*4));
 }
 Promise.all([G.Q15Team?.ready,G.Q16Skins?.ready]).then(()=>{if(active)frame=requestAnimationFrame(draw)});
 return {visit,react,water:()=>{job=time+2},stop:()=>{active=false;cancelAnimationFrame(frame);window.removeEventListener('keydown',key,true);window.removeEventListener('keyup',key,true);window.removeEventListener('blur',reset);cv.onpointerdown=null}}
}
G.QFarm1445=Object.freeze({mount,map,cropIDs,penIDs});
})();
