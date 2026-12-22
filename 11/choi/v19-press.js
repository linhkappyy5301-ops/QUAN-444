// QUẬN 444 • 10.20 costume proof. Feet, hands and equipment register in
// atlas pixels. Nothing in this module reads or writes the gameplay inventory.
(()=>{
'use strict';
const G=globalThis,D=document,{PI,sin,cos,min,max,abs}=Math;
const TAU=2*PI,limit=u=>min(1,max(0,u)),ease=u=>(u=limit(u),u*u*(3-2*u));
const pulse=(u,a,b,d)=>ease((u-a)/(b-a))*ease((d-u)/(d-b));
const media=G.matchMedia?.('(prefers-reduced-motion:reduce)');
const ids=['hac-hoa','hip-hop','qua-tai','anh-hung','ben-cang','thien-menh-anh-hung','khong-ngay-tro-ve','bao-luc-va-nghe-thuat','xuan-ve',
 'dung-may','dung-hao','dung-long','linh-bang','linh-hoa','linh-hoang','linh-loi','trang-non','thien-dieu-xuan-ve','en-sieu-thanh','tiet-thanh-minh','bach-kim'];
const sheets=G.Q19Cels,source={},cache=new Map(),portraits=new Map();
// Measured heel axis, centre of face, height fraction at hip, and outside
// edges of trouser leg pair. Keep trailing feathers and long bows separate.
const marks={
 human:[[220,220,.698,132,306],[631,635,.661,548,722],[1054,1051,.70,974,1142],
 [217,221,.70,145,306],[634,631,.708,562,722],[1056,1057,.71,982,1144],
 [218,222,.714,144,306],[634,636,.718,544,725],[1056,1056,.77,978,1144]],
 quai:[[245,232,.788,177,335],[638,628,.72,547,732],[1042,1045,.782,955,1144],
 [246,238,.707,179,338],[645,638,.724,565,744],[1047,1042,.744,966,1145],
 [253,266,.835,144,374],[631,668,.812,517,751],[1061,1040,.783,987,1162]],
 ally:[[210,222,.71,142,289],[546,551,.761,487,632],[904,916,.733,823,976],
 [1250,1248,.735,1184,1308],[203,213,.693,145,260],[541,546,.821,483,598],
 [892,900,.694,822,953],[1253,1250,.803,1188,1320],[208,209,.75,146,277],
 [555,551,.75,494,619],[895,907,.844,832,975],[1255,1259,.675,1186,1341]],
 evo:[[195,209,.716,105,289],[551,549,.757,475,640],[905,905,.782,833,1005],
 [1265,1256,.794,1203,1319],[200,198,.82,139,259],[549,548,.841,498,607],
 [905,896,.798,850,966],[1260,1253,.838,1195,1320],[188,183,1,0,0],
 [534,530,1,0,0],[901,909,1,0,0],[1267,1263,.673,1193,1353]]
};
const actions={human:'strike',quai:'howl',ally:'aim',evo:'rise'};
// Standing sheets first: they are what the wardrobe and the first step need.
const load=key=>{
 const img=source[key]=new Image();
 img.decoding='async';img.v10Inked=true;
 img.fetchPriority=['human','quai','ally','evo'].includes(key)?'high':'auto';
 return G.Q30Img(img,'v19/'+key+'.png')
};
const ready=Promise.all(Object.keys(sheets).map(load)).then(list=>{
 if(list.every(Boolean))G.Q30Spare.skip();else G.Q30Spare.need();
 return list
});
function canvas(w,h){
 const b=D.createElement('canvas');b.width=w;b.height=h;b.v10Inked=true;return b
}
function register(skin,e){
 const n=ids.indexOf(skin);if(n<0)return;
 const tag=n<9?(e?'quai':'human'):(e?'evo':'ally'),idx=n<9?n:n-9,ref=n*2+Number(e);
 if(cache.has(ref))return cache.get(ref);
 const img=source[tag];
 if(!img?.naturalWidth){
  // Never substitute an archived sheet when only one form has decoded.
  // The temporary pose stays under its actual key so the next frame can upgrade.
  const mate=source[n<9?(e?'human':'quai'):(e?'ally':'evo')];
  return mate?.naturalWidth?register(skin,!e):null
 }
 const [x,y,r,b]=sheets[tag][idx],w=r-x,h=b-y;
 const [root,face,hip,lo,hi]=marks[tag][idx],bird=e&&(n===17||n===18),ghost=e&&n===19;
 const rec={n,e,tag,idx,img,x,y,w,h,b,r,root,face,hip,lo,hi,bird,ghost,ref};
 // Moving layers are made only for the actors present in a scene.
 if(cache.size>=12)cache.delete(cache.keys().next().value);
 cache.set(ref,rec);return rec
}
function plate(c,q){c.drawImage(q.img,q.x,q.y,q.w,q.h,q.x,q.y,q.w,q.h)}
// Hinges belong to the actual costume: fists and elbow bearings, tail,
// camera barrel, lantern or flight feather. Points are on the drawn seams.
const hinges={
 'quai5':[
  [964,569,[840,423,968,423,959,475,925,502,956,531,978,554,956,582,913,568,887,523,840,505],1],
  [951,608,[840,513,887,526,913,567,956,581,946,619,895,641,840,638],-1],
  [1110,568,[1123,422,1224,422,1224,509,1164,539,1157,558,1120,580,1097,557,1114,527,1133,509,1136,493,1129,475,1127,465,1126,452],-1],
  [1144,610,[1141,579,1167,544,1191,513,1224,511,1224,650,1156,640,1130,613],1]],
 'quai6':[[154,1072,[29,841,161,841,160,923,133,966,112,1030,148,1043,176,1074,148,1116,64,1101,29,1030],1]],
 'quai7':[[550,1014,[443,997,487,994,522,982,548,993,561,1024,576,1042,595,1078,608,1149,570,1190,446,1187],-1]],
 'quai3':[[186,577,[52,512,171,524,197,541,178,591,171,710,194,726,161,802,54,806],1]],
 'human4':[[572,562,[470,495,576,506,590,562,558,608,514,650,470,650],1]],
 'human6':[[157,1120,[110,1098,155,1092,170,1144,148,1185,110,1201],1]],
 'ally10':[[986,885,[954,890,994,879,1020,890,1020,1004,947,1000,945,933],1]],
 'evo10':[[1029,821,[1000,818,1041,811,1068,822,1068,942,996,942,989,890],1]],
 'evo8':[[217,892,[44,765,338,765,341,880,289,877,263,893,232,907,177,911,73,889],1]],
 'evo9':[[537,880,[384,739,678,739,678,859,643,880,552,912,413,880],1]]
};
function path(points){
 const p=new Path2D();for(let i=0;i<points.length;i+=2)p.lineTo(points[i],points[i+1]);p.closePath();return p
}
function prepare(q){
 if(q.parts)return q.parts;
 const {w,h,x,y,b,r,root,hip,lo,hi}=q;
 const core=canvas(w,h),g=core.getContext('2d');g.translate(-x,-y);plate(g,q);
 const parts=q.parts={core,joints:[],feet:[]};
 for(const [u,v,points,d] of hinges[q.tag+q.idx]||[]){
  const xx=points.filter((_,i)=>!(i%2)),yy=points.filter((_,i)=>i%2),l=max(x,min(...xx)),t=max(y,min(...yy));
  const im=canvas(min(r,max(...xx))-l+1,min(b,max(...yy))-t+1);
  const c=im.getContext('2d'),mask=path(points);c.translate(-l,-t);c.clip(mask);plate(c,q);
  g.save();g.clip(mask);g.globalCompositeOperation='destination-out';
  g.beginPath();g.rect(x,y,w,h);g.moveTo(u+h*.058,v);g.arc(u,v,h*.058,0,TAU);g.fill('evenodd');g.restore();
  parts.joints.push({u,v,d,im,l,t})
 }
 if(!q.bird&&!q.ghost){
  // Split along the centre seam. Feet have extra margin for long boot toes.
  const top=parts.top=Math.round(y+h*hip),shin=top+Math.round((b-top)*.53);
  for(const j of [0,1]){
   const a=j?root:lo,z=j?hi:root;
   const bow=q.tag==='ally'||q.tag==='evo' ? q.idx>=3&&q.idx<8 : false;
   const footL=j?root:Math.max(x,a-.028*h);
   const toe=bow&&j?(q.e?[[1319,1335],[256,272],[604,620],[963,981],[1316,1329]]:[[1303,1329],[258,275],[596,615],[947,969],[1313,1329]])[q.idx-3]:null;
   const footR=toe?toe[1]:j?Math.min(r,z+.038*h):root;
   const knee=j?root+.092*h:root-.092*h;
   const pad=Math.round(.022*h);
   const outer=toe?[toe[0],shin,toe[0],y+h*.902,footR,y+h*.942]:[z,shin,footR,b-.073*h];
   const edge=path([a,top,z,top,...outer,footR,b,footL,b,footL,b-.073*h,a,shin]);
   g.save();g.clip(edge);g.clearRect(x,top+pad,w,b-top);g.restore();
   const limb=canvas(Math.ceil(footR-footL)+1,b-top),s=limb.getContext('2d');
   s.translate(-footL,-top);s.clip(edge);plate(s,q);
   
   
   if(j&&q.tag==='quai'&&q.idx===1)s.clearRect(638,359,4,42);
   if(j&&q.tag==='ally'&&q.idx===9)s.clearRect(609,1027,23,8);
   if(j&&q.tag==='quai'&&q.idx===7)s.clearRect(730,1160,36,22);
   if(!j&&q.tag==='quai'&&q.idx===5)s.clearRect(962,706,20,24);
   parts.feet.push({im:limb,l:footL,knee,shin,pad,j,pivot:root+(j?1:-1)*h*.074})
  }
  if(q.tag==="ally"&&q.idx===9)g.clearRect(625,1044,18,36);
 }
 return parts
}
function rig(c,q,m,freeze){
 const {img,x,y,b,w,h,root,bird,ghost}=q;
 const p=prepare(q),walking=m.action==='walk',s=m.striding?m.run*(walking?.41:1):0,t=m.t;
 const wave=freeze?0:m.breath;
 const ph=TAU*m.phase;
 const light=m.i===2||m.i===3,heavy=m.i===5||(q.tag==='quai'&&[2,5,6,7].includes(q.idx));
 const weight=heavy?1.16:m.i===2?.66:light?.82:1;
 const dx=h*(m.axis/490+.006*s*sin(ph-.33));
 // Compression follows contact. The upper arc occurs during flight, not
 // on impact. A walking stride remains on the ground through both passes.
 const ground=(walking?.010:.008)+weight*(walking?.029:.030)*cos(2*(ph-(walking?.48:.79)));
 const rise=bird||ghost?-(ghost?.054:0)-.018*wave+s*(bird?.029*sin(ph-.58):.042*cos(ph-.72)):s*ground;
 const dy=h*(-.003*wave*(1-s)+m.sink/490+.045*m.land+.014*m.hit-.024*m.air+rise);
 const lean=(heavy?.138:m.i===2?.086:light?.113:.121)+(m.i===2?.017:.02)*sin(2*ph+.34);
 const alpha=m.tilt*.4+s*(bird?.025:ghost?.094:lean)-.17*m.hit-.053*m.wind+.009*wave*(1-s);
 const step=!!(m.striding||m.air||m.land||m.dash||m.hit||m.wind||m.after||m.action==='evolve');
 const y0=p.top||y+h*.54;
 const upper=q.n<9?G.Q20Duy:G.Q20Crew;
 if(m.striding&&!freeze&&upper?.back){
   c.save();c.translate(root+dx,y0+dy);c.rotate(alpha);c.translate(-root,-y0);
   upper.back(c,q,p,m);c.restore()
 }
 if(!ghost&&!bird){
   if(step)G.Q20Feet.draw(c,q,p,m.travel?{...m,wind:0,after:0}:m,dx,dy);
   else for(const f of p.feet)c.drawImage(f.im,f.l,p.top);
 }
 if(m.travel&&m.snap>.34&&runningShot(c,q,m,dx,dy))return;
 c.save();
 c.translate(root+dx,y0+dy);c.rotate(alpha);c.translate(-root,-y0);
 if((m.striding||bird||ghost)&&!freeze&&upper){
   upper.draw(c,q,p,m);
   c.restore();return
 }

 for(const a of p.joints){
  const idle=bird?.13*sin(t*8.3):ghost?.085*sin(t*3.5):.043*wave;
  const pull=bird?.105*s:ghost?.17*m.wind:.075*s*sin(TAU*m.phase)+m.wind*.13-m.hit*.16;
  const turn=freeze?0:a.d*(idle+pull);
  c.save();c.translate(a.u,a.v);c.rotate(turn);c.drawImage(a.im,a.l-a.u,a.t-a.v);c.restore()
 }
 c.drawImage(p.core,x,y);
 c.restore()
}
// Crops follow the five coat hems, keeping the full nock, arrow and bow
// from the firing cel. Coordinates are percentages of the aim/rise cel.
// Both feet continue on their normal distance clock under the coat.
const shotHems=[
 [
  [0,67,13,67,19,66,38,76,44,65,53,75,60,67,54,61,60,58,67,71,65,82,100,82],
  [0,66,18,66,30,73,40,63,51,61,65,65,68,72,71,80,100,80],
  [0,90,14,78,26,80,34,77,36,88,55,88,54,77,67,82,75,85,100,85],
  [0,65,15,65,21,71,37,62,47,61,60,65,67,79,100,79],
  [0,91,22,83,32,78,47,92,59,82,68,79,100,85]
 ],[
  [0,96,11,90,18,82,36,75,42,81,49,89,54,80,61,79,64,73,69,81,100,81],
  [0,99,17,88,31,78,39,82,44,75,50,89,57,79,68,82,75,84,100,84],
  [0,94,15,87,25,78,38,80,46,91,50,87,51,80,62,82,67,74,73,84,100,84],
  [0,98,14,84,27,79,38,75,44,79,50,91,56,82,62,79,68,74,72,84,100,84],
  [0,99,17,83,29,79,38,82,46,88,54,80,63,78,100,83]
 ]
];
function runningShot(c,q,m,dx,dy){
 const key=actions[q.tag],im=source[key];
 if(!im?.naturalWidth)return false;
 const [x,y,w,h,waist,size]=sheets[key][q.idx];
 if(!q.release){
   const cut=shotHems[+q.e][q.idx-3].map((v,j)=>v*(j%2?h:w)/100);
   const cv=canvas(w,h),p=cv.getContext('2d');
   p.clip(path([0,0,...cut,w,0]));p.drawImage(im,x,y,w,h,0,0,w,h);
   q.release=cv;
 }
 const scale=q.h/h*(.68+.32*size);
 const anchor=q.b-.34*q.h+dy;
 c.save();c.translate(q.root+dx,anchor);c.rotate(.021*m.run-.025*m.pulse);
 c.scale(scale,scale);c.drawImage(q.release,-waist,-h*.617);c.restore();
 return true
}
// A separate drawing at impact. The swing inherits the same time and
// active hero as the equipped skill, even when wearing another suit.
function strike(c,q,m,move,freeze){
 const key=actions[q.tag],data=sheets[key]?.[q.idx],im=source[key];
 if(!data||!im?.naturalWidth)return false;
 const [x,y,w,h,waist,size]=data;
 const a=(q.h/h)*size;
 const down=(move==='attack'&&m.step===2)||move==='ult';
 const recoil=freeze?0:pulse(m.k,.39,.54,.77);
 const lunge=(m.axis/595+(down?.026:.009)*m.pulse-.015*recoil)*q.h;
 c.save();c.translate(q.root+lunge,q.b-(q.bird?.09*q.h:0)+(move==='evolve'?-.052*q.h*m.pulse:0));
 c.scale(a,a);c.translate(-waist,-h);
 const clip=G.Q19Masks?.[key]?.[q.idx];
 if(clip)c.clip(path(clip));
 c.drawImage(im,x,y,w,h,0,0,w,h);c.restore();
 return true
}
function draw(c,o){
 o=G.Q20Clock.sample(o);
 const q=register(o.skin,!!o.evo);if(!q)return false;
 if(q.e!==!!o.evo)o={...o,evo:q.e};
 const freeze=!!(o.still||G.Q4J?.state?.reduce||media?.matches);
 const move=freeze&&!o.poseOnly?'idle':o.move||'idle';
 const k=freeze&&o.poseOnly?.39:limit(o.progress||0),t=freeze?0:(o.time??G.Q4J?.state?.clock??performance.now()*.001);
 const m={i:o.i,k,t,step:o.step||0,action:move,phase:freeze?.18:((o.cycle??t*1.64)%1+1)%1,run:limit(o.run??1),stride:o.stride,
  striding:move==='run'||move==='walk',planted:['attack','skill','ult','support'].includes(move),
  dash:+(move==='dash'||move==='cloak'),air:+(move==='jump'),hit:move==='hit'?pulse(k,-.15,.19,1):0,
  land:move==='land'?pulse(k,-.12,.22,1):0,axis:0,sink:0,tilt:0,snap:0,wind:0,after:0,pulse:0};
 G.Q15Team.choreograph(m,o,move);
 // Use one articulated silhouette through a stop. Static costume
 // portraits continue to use the uncut drawing.
 if(o.i===2&&!freeze&&move==='idle'){m.striding=true;m.run=0}
 const gait=!freeze&&G.Q20Clock.bowGait(o);
 if(gait){
   m.striding=true;m.action=gait;m.travel=true;
   m.sink*=.22;m.axis*=.4;m.tilt*=.42;
 }
 let size=o.height||(q.e?[75*175/172,84,82,51,84,86]:[75,70,72,75,78,75])[o.i];
 if(o.i===0&&q.e&&(size===84||size===99))size=75*175/172;
 const z=size/(q.h-4);
 c.save();
 try{
  c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  c.scale((o.face||o.dx||1)<0?-z:z,z);
  c.translate(-q.root,-q.b+2-(q.bird?.16*q.h:0));
  // A held poster is a true source cel, including the quiet mode.
  if(freeze&&move==='idle'){plate(c,q);return true}
  const attack=m.planted&&m.snap>.34||move==='evolve'&&k>.28&&k<.7;
  if(attack&&!m.travel&&strike(c,q,m,move,freeze))return true;
  rig(c,q,m,freeze);
  return true
 }finally{c.restore()}
}
function portrait(i,id,evo){
 const q=register(id,!!evo);if(!q)return null;
 if(portraits.has(q.ref))return portraits.get(q.ref);
 const cv=canvas(120,120),c=cv.getContext('2d');
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const pct=q.bird?min(110/q.w,106/q.h):120*(q.ghost?1.82:q.n===11&&q.e?1.86:q.n===5&&q.e?1.84:q.e&&i===0?1.98:2.23)/q.h;
 c.translate(60,q.bird?60:7);c.scale(pct,pct);
 c.translate(-q.face,-q.y-(q.bird?q.h/2:0));plate(c,q);
 portraits.set(q.ref,cv);return cv
}
G.Q19Press=Object.freeze({ready,draw,portrait});
})();
