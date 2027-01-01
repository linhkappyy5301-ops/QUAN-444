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
// Explicit RC02 patch manifest. Only verified, registered cels are listed.
// A patch is a local crop, not an edited copy of a whole sheet. This keeps
// all unmodified atlas bytes unchanged and avoids allocating eight duplicate
// full-size canvases on a phone.
// Duy rejected the wide-face RC02 human cels. Restore native v19 standing
// and strike, without modifying their pixels or proportions. Keep monster patches.
const patchManifest={quai:[5],howl:[5]};
const reverseAction={strike:'human',howl:'quai',aim:'ally',rise:'evo'};
const patchInfo=new Map();
const patchKey=(key,idx)=>key+'/'+idx;
function patchFor(key,idx){
 const rec=patchInfo.get(patchKey(key,idx));
 // Reading naturalWidth promotes a requested Image in the existing idle
 // queue. A slow or missing optional patch never blocks the native sheet.
 if(rec?.state==='pending')void rec.im.naturalWidth;
 return rec?.state==='ready'?rec.im:null;
}
function rectFor(key,idx){
 const row=sheets[key]?.[idx];if(!row)return null;
 const [x,y,u,v]=row;
 return actions[key]?[x,y,u-x,v-y]:[x,y,u,v];
}
let noticeTimer=0;
function invalidatePatch(key,idx){
 const tag=reverseAction[key]||key;
 const n=idx+(tag==='ally'||tag==='evo'?9:0),e=tag==='quai'||tag==='evo';
 const ref=n*2+Number(e);
 cache.delete(ref);portraits.delete(ref);
 // Coalesce rapid file arrivals, so the outer wardrobe/standing cache can
 // safely repaint without touching choices, inventory or animation clocks.
 if(!noticeTimer)noticeTimer=setTimeout(()=>{
  noticeTimer=0;D.dispatchEvent(new Event('q19patch'));
 },0);
}
function loadPatch(key,idx){
 const rect=rectFor(key,idx);if(!rect)return Promise.resolve(false);
 const im=new Image();im.decoding='async';im.v10Inked=true;
 const rec={key,idx,im,rect,state:'pending'};
 patchInfo.set(patchKey(key,idx),rec);
 return G.Q30Img(im,'assets/thay/skin-rc02/'+key+'-'+idx+'.webp?v=paper-cut02',1).then(ok=>{
  if(!ok||im.naturalWidth!==rect[2]||im.naturalHeight!==rect[3]){
   rec.state='fallback';return false
  }
  rec.state='ready';invalidatePatch(key,idx);return true
 }).catch(()=>{rec.state='fallback';return false});
}
const patchReady=Promise.all(Object.entries(patchManifest).flatMap(([key,ids])=>ids.map(idx=>loadPatch(key,idx))));
// Thiên Mệnh Anh Hùng S+ • Sáu Sắc. Approved reference separated along
// its actual ink seams; six distinct rear mechanical arms, each with an
// upper linkage and elbow-forearm linkage, plus two natural hands and feet.
// Independent optional images: legacy Q19 atlases still provide fallback.
const SUN='thien-menh-anh-hung';
const sunParts={"gold":{"pivot":[471,419],"elbow":[394,360],"tip":[272,121],"color":"#f7bd5e"},"orange":{"pivot":[422,522],"elbow":[354,490],"tip":[125,316],"color":"#ef8d3d"},"red":{"pivot":[405,625],"elbow":[320,627],"tip":[75,519],"color":"#d94f45"},"green":{"pivot":[784,419],"elbow":[872,361],"tip":[994,119],"color":"#9bc16a"},"cyan":{"pivot":[842,523],"elbow":[912,496],"tip":[1135,331],"color":"#7bcfd1"},"violet":{"pivot":[865,620],"elbow":[927,625],"tip":[1180,520],"color":"#b49bd0"},"leftHand":{"xy":[409,569],"pivot":[483,600],"size":[172,281],"rect":[254,1095,129,211]},"rightHand":{"xy":[773,581],"pivot":[825,597],"size":[156,272],"rect":[387,1095,117,204]},"leftLeg":{"xy":[426,783],"pivot":[581,823],"size":[237,396],"rect":[642,2,178,297]},"rightLeg":{"xy":[654,781],"pivot":[747,813],"size":[262,396],"rect":[824,2,196,297]},"core":{"xy":[68,4],"pivot":[675,760],"size":[848,1097],"rect":[2,2,636,823]},"gold-upper":{"xy":[312,326],"pivot":[471,419],"size":[170,106],"rect":[398,1329,128,80]},"gold-fore":{"xy":[151,51],"pivot":[394,360],"size":[281,350],"rect":[2,829,211,262]},"orange-upper":{"xy":[296,456],"pivot":[422,522],"size":[106,115],"rect":[238,1329,80,86]},"orange-fore":{"xy":[44,244],"pivot":[354,490],"size":[345,311],"rect":[744,829,259,233]},"red-upper":{"xy":[282,583],"pivot":[405,625],"size":[96,107],"rect":[322,1329,72,80]},"red-fore":{"xy":[0,445],"pivot":[320,627],"size":[355,261],"rect":[508,1095,266,196]},"green-upper":{"xy":[767,327],"pivot":[784,419],"size":[185,118],"rect":[95,1329,139,88]},"green-fore":{"xy":[830,52],"pivot":[872,361],"size":[273,348],"rect":[217,829,205,261]},"cyan-upper":{"xy":[859,451],"pivot":[842,523],"size":[107,126],"rect":[1053,1095,80,94]},"cyan-fore":{"xy":[878,248],"pivot":[912,496],"size":[331,307],"rect":[2,1095,248,230]},"violet-upper":{"xy":[852,582],"pivot":[865,620],"size":[119,122],"rect":[2,1329,89,92]},"violet-fore":{"xy":[893,445],"pivot":[927,625],"size":[361,261],"rect":[778,1095,271,196]},"lining":{"xy":[453,553],"pivot":[675,760],"size":[419,322],"rect":[426,829,314,242]}};
const sunNames=['red','orange','gold','green','cyan','violet'];
const sunGems=[[210,615],[239,447],[316,281],[966,286],[1036,448],[1054,613]];
const sunAtlas=new Image(),sunStill=new Image();
sunAtlas.decoding=sunStill.decoding='async';sunAtlas.v10Inked=sunStill.v10Inked=true;
let sunReady=false;
const sunLoad=Promise.all([
 G.Q30Img(sunAtlas,'assets/thay/sun-legend/rig.webp?v=sau-sac01',1),
 G.Q30Img(sunStill,'assets/thay/sun-legend/still.webp?v=sau-sac01',1)
]).then(ok=>{
 sunReady=ok.every(Boolean)&&sunAtlas.naturalWidth===1160&&sunAtlas.naturalHeight===1423&&sunStill.naturalWidth===1254&&sunStill.naturalHeight===1254;
 if(sunReady)invalidatePatch('quai',5);return sunReady
}).catch(()=>false);
const sunRoot=675,sunFoot=1178,sunHip=760;
const sunAction={hit:'attack',rush:'skill',claw:'ult',sample:'support',cloak:'dash'};
const sunPeak=(p,begin,at,end)=>pulse(p,begin,at,end);
function sunPose(o,freeze=false){
 const raw=o.kind||o.action||o.move||'idle',move=sunAction[raw]||raw;
 const p=limit(o.progress??o.p??0),t=freeze?0:(o.time??0),k=o.cycle??t*1.64;
 const stride=freeze?0:(move==='run'||move==='walk'?limit(o.run??1)*(move==='walk'?.5:1):0);
 const phase=TAU*k,step=o.step||0;
 const rush=move==='skill'||move==='dash',ult=move==='ult',ev=move==='evolve',support=move==='support';
 const hit=move==='attack',wind=hit?sunPeak(p,.03,.16,.34):rush?sunPeak(p,.03,.16,.37):ult?sunPeak(p,.03,.13,.29):0;
 const impact=hit?sunPeak(p,.13,.33,.76):rush?sunPeak(p,.17,.36,.86):ult?sunPeak(p,.18,.48,.91):support?sunPeak(p,.15,.28,.79):0;
 const ascend=ev?sunPeak(p,.07,.43,.95):0;
 const breath=freeze?0:sin(t*3.2);
 const dx=32*impact-14*wind+8*stride*sin(phase);
 const dy=freeze?0:-(ascend*13)+stride*(3+4*cos(phase*2))-2*breath;
 const tilt=freeze?0:.026*breath*(1-stride)+.09*stride+.065*impact-.028*wind;
 const rear=sunNames.map((name,j)=>{
  const side=j<3?-1:1,level=j<3?2-j:j-3;
  let fl=freeze?0:.022*sin(t*2.9+j*.59)+.034*stride*sin(phase+j*.72);
  let elbow=freeze?0:.023*cos(t*3.4+j*.8);
  if(hit){
   const selected=3+(step%3);
   if(j===selected){fl+=.24*impact-.14*wind;elbow+=.19*impact-.10*wind}
   else {fl+=side*(level-1)*.15*impact;elbow+=side*(level-1)*.11*impact}
  }
  if(rush||support){
   const k=sunPeak(p,.11+level*.03,.36+level*.035,.83+level*.03);
   fl+=side*((level-1)*.18*k-.04*wind);elbow+=side*((level-1)*.16*k+.05*k);
  }
  if(ult){
   // Each actual linkage chambers, snaps into one of six staggered
   // strike bands, and retracts. No scaling of bones or fists.
   const at=.28+j*.06;
   const chamber=sunPeak(p,at-.17,at-.09,at-.015);
   const thrust=sunPeak(p,at-.065,at,at+.15);
   const turns=[-.15,.19,.24,.22,.16,.12];
   const folds=[-.12,-.16,-.18,.20,.18,.23];
   // Chamber travels much farther than contact: the fist snaps from a
   // compact folded arm into its original clear, extended fan band.
   const load=[.15,-.19,-.24,-.20,-.17,-.12];
   const foldLoad=[.58,-.57,-.62,-.60,-.62,-.65];
   fl+=turns[j]*thrust+load[j]*chamber;
   elbow+=folds[j]*thrust+foldLoad[j]*chamber;
   // Top/middle arms leave clearance for the adjacent moving linkage.
   const before=j>0?sunPeak(p,at-.145,at-.06,at+.04):0;
   const after=j<5?sunPeak(p,at-.025,at+.06,at+.16):0;
   fl+=side*(level-1)*(.13*before+.13*after)
  }
  if(ev){fl+=side*(level-1)*.19*ascend;elbow+=side*(level-1)*.16*ascend}
  return {name,j,angle:fl,fold:elbow,reach:Math.max(impact,ascend)}
 });
 const left=freeze?0:.024*breath+.23*stride*sin(phase+.2)+.30*wind+.20*impact;
 const right=freeze?0:-.019*breath-.24*stride*sin(phase+.2)+.23*wind-(hit?1.1*impact:rush||ult?.78*impact:support?.4*impact:.1*impact);
 const legA=freeze?0:stride*.28*sin(phase)-.035*impact;
 const legB=freeze?0:-stride*.28*sin(phase)+.025*impact;
 const liftA=stride*max(0,sin(phase))*33,liftB=stride*max(0,-sin(phase))*33;
 return {move,p,t,dx,dy,tilt,rear,left,right,legA,legB,liftA,liftB,impact,ascend,freeze}
}
function sunPiece(c,key){
 const a=sunParts[key];c.drawImage(sunAtlas,...a.rect,...a.xy,...a.size)
}
function sunRotate(c,p,a,paint){
 c.save();c.translate(...p);c.rotate(a);c.translate(-p[0],-p[1]);paint();c.restore()
}
function sunBody(c,v,paint){
 c.save();c.translate(sunRoot+v.dx,sunHip+v.dy);c.rotate(v.tilt);c.translate(-sunRoot,-sunHip);paint();c.restore()
}
function sunBoot(c,key,ang,lift){
 // Foot placement is on the existing floor; lift only swinging boot.
 const a=sunParts[key],x=key==='leftLeg'?532:763,ankleY=1047;
 const ankle=sunRot([x,ankleY],a.pivot,ang);
 // The shin tracks the hip; the shoe follows the translated ankle but
 // stays flat. The overlapping original cuff hides the ankle seam.
 c.save();c.translate(0,ankleY-ankle[1]-lift);
 sunRotate(c,a.pivot,ang,()=>{c.save();c.beginPath();c.rect(0,0,1254,1064);c.clip();sunPiece(c,key);c.restore()});c.restore();
 c.save();c.translate(ankle[0]-x,-lift);c.beginPath();c.rect(0,1034,1254,220);c.clip();sunPiece(c,key);c.restore()
}
function sunPaint(c,o,freeze,sz){
 const v=sunPose(o,freeze),z=sz/sunFoot;
 c.save();
 try {
  c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  c.scale((o.face||o.dx||1)<0?-z:z,z);c.translate(-sunRoot,-sunFoot);
  if(freeze&&v.move==='idle'){c.drawImage(sunStill,0,0);return true}
  sunBody(c,v,()=>{
   for(const a of v.rear){
    const q=sunParts[a.name];
    sunRotate(c,q.pivot,a.angle,()=>{
     sunPiece(c,a.name+'-upper');
     sunRotate(c,q.elbow,a.fold,()=>sunPiece(c,a.name+'-fore'));
    });
   }
  });
  sunBoot(c,'leftLeg',v.legA,v.liftA);
  sunBoot(c,'rightLeg',v.legB,v.liftB);
  sunBody(c,v,()=>{
   if(abs(v.left)>.05||abs(v.right)>.05||v.move==='run'||v.move==='walk')sunPiece(c,'lining');
   sunPiece(c,'core');
   sunRotate(c,sunParts.leftHand.pivot,v.left,()=>sunPiece(c,'leftHand'));
   sunRotate(c,sunParts.rightHand.pivot,v.right,()=>sunPiece(c,'rightHand'));
  });
  return true
 }finally{c.restore()}
}
function sunRot(pt,p,a){const x=pt[0]-p[0],y=pt[1]-p[1];return [p[0]+x*cos(a)-y*sin(a),p[1]+x*sin(a)+y*cos(a)]}
function sunWorld(v,xy){
 const p=sunRot(xy,[sunRoot,sunHip],v.tilt);
 return {x:(p[0]+v.dx-sunRoot)*100/sunFoot,y:(p[1]+v.dy-sunFoot)*100/sunFoot}
}
// FX follows the same articulated hands in 100-high units: order red,
// orange, gold, green, cyan, violet. No extra game physics or effect state.
function sunPoints(o={}){
 const freeze=!!(o.still||G.Q4J?.state?.reduce||media?.matches),v=sunPose(o,freeze);
 const hands=v.rear.map(a=>{
  const q=sunParts[a.name],xy=sunRot(sunRot(q.tip,q.elbow,a.fold),q.pivot,a.angle);
  const gem=sunRot(sunRot(sunGems[a.j],q.elbow,a.fold),q.pivot,a.angle);
  return {...sunWorld(v,xy),gem:sunWorld(v,gem),color:q.color,name:a.name}
 });
 const core=sunWorld(v,[721,529]);
 const natural=[sunWorld(v,sunRot([510,790],sunParts.leftHand.pivot,v.left)),sunWorld(v,sunRot([868,790],sunParts.rightHand.pivot,v.right))];
 return {hands,gems:hands.map(a=>({...a.gem,color:a.color,name:a.name})),core,natural,reach:v.impact}
}
G.QSunLegend=Object.freeze({ready:sunLoad,isReady:()=>sunReady,points:sunPoints,handles:(o)=>sunReady&&o?.skin===SUN&&!!o.evo});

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
 // A slow sheet must never turn the wearer into the other form.
 if(!img?.naturalWidth)return null;
 const [x,y,r,b]=sheets[tag][idx],w=r-x,h=b-y;
 const [root,face,hip,lo,hi]=marks[tag][idx],bird=e&&(n===17||n===18),ghost=e&&n===19;
 // Keep atlas destination coordinates for native masks/feet/hinges.
 // Only the source rectangle changes to (0,0,w,h) for a registered patch.
 const rec={n,e,tag,idx,img,x,y,w,h,b,r,root,face,hip,lo,hi,bird,ghost,ref};
 rec.paint=c=>plate(c,rec);
 if(actions[tag])patchFor(actions[tag],idx);
 patchFor(tag,idx);
 // Moving layers are made only for the actors present in a scene.
 if(cache.size>=12)cache.delete(cache.keys().next().value);
 cache.set(ref,rec);return rec
}
function paintCel(c,key,idx,img,x,y,w,h,dx,dy,dw,dh){
 const patch=patchFor(key,idx);
 c.drawImage(patch||img,patch?0:x,patch?0:y,w,h,dx,dy,dw,dh)
}
function plate(c,q){paintCel(c,q.tag,q.idx,q.img,q.x,q.y,q.w,q.h,q.x,q.y,q.w,q.h)}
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
   p.clip(path([0,0,...cut,w,0]));paintCel(p,key,q.idx,im,x,y,w,h,0,0,w,h);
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
 paintCel(c,key,q.idx,im,x,y,w,h,0,0,w,h);c.restore();
 return true
}
function draw(c,o){
 o=G.Q20Clock.sample(o);
 const q=register(o.skin,!!o.evo);if(!q)return false;
 if(q.e!==!!o.evo)o={...o,evo:q.e};
 const freeze=!!(o.still||G.Q4J?.state?.reduce||media?.matches);
 const move=freeze&&!o.poseOnly?'idle':o.move||'idle';
 if(sunReady&&o.skin===SUN&&o.evo){
  let sz=o.height||75*175/172;if(sz===84||sz===99)sz=75*175/172;
  return sunPaint(c,{...o,move,action:move,kind:move,progress:freeze&&o.poseOnly?.39:o.progress},freeze,sz)
 }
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
 if(sunReady&&id===SUN&&evo){
  // Exact approved eye/mouth/head and chest in the usual HUD framing.
  c.drawImage(sunStill,380,12,480,480,0,0,120,120);
  portraits.set(q.ref,cv);return cv
 }
 const pct=q.bird?min(110/q.w,106/q.h):120*(q.ghost?1.82:q.n===11&&q.e?1.86:q.n===5&&q.e?1.84:q.e&&i===0?1.98:2.23)/q.h;
 c.translate(60,q.bird?60:7);c.scale(pct,pct);
 c.translate(-q.face,-q.y-(q.bird?q.h/2:0));plate(c,q);
 portraits.set(q.ref,cv);return cv
}
G.Q19Press=Object.freeze({ready,patchReady,draw,portrait,
 patchStatus:()=>[...patchInfo.values()].map(({key,idx,rect,state})=>({key,idx,rect:[...rect],state}))
});
})();
