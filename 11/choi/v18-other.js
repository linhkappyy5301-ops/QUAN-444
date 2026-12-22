// Dũng and Linh. Each pair has its own backpack, boots, hair, weapon
// and exact action cels. The standard party rigs and game clocks stay intact.
(()=>{
'use strict';
const G=globalThis,{abs,min,max,sin,cos,PI}=Math;
const {canvas,leg,legPiece,pivot,crop,point}=G.Q18Tailor.parts;
const T='thien-dieu-xuan-ve',J='en-sieu-thanh',B='bach-kim',K='tiet-thanh-minh';
const ids=['dung-may','dung-hao','dung-long','linh-bang','linh-hoa','linh-hoang','linh-loi','trang-non'];
const source=(n,e)=>ids[n===7?e?5:3:n],sheets=new Map(),jobs=[];
const quiet=G.matchMedia?.('(prefers-reduced-motion: reduce)');
for(const id of ids.slice(0,7)){
 const im=new Image();im.v10Inked=true;im.decoding='async';
 sheets.set(id,im);
 jobs.push(new Promise(done=>{
  im.onload=()=>done(true);im.onerror=()=>done(false);im.src='assets/skins/'+id+'.webp'
 }))
}
jobs.push(G.Q995Jet?.loaded);
const ready=Promise.all(jobs);
const rects=(n,e)=>(n<3?G.Q444_DUNG_SKIN_DATA:G.Q444_LINH_SKIN_DATA)[source(n,e)][e?'elf':'human'];
const clamp=x=>min(1,max(0,x)),beat=(x,a,b,c)=>clamp((x-a)/(b-a))*clamp((c-x)/(c-b));
// Scale and pivots exclude the lens barrel, the steamer, the dragon
// banner, quivers and moon ribbons. Origins remain on the combat floor.
const hips=[
 [[.48,.48,.48,.423],[.49,.49,.52,.41]],
 [[.50,.48,.48,.44],[.44,.46,.46,.4]],
 [[.45,.46,.48,.425],[.525,.53,.53,.49]],
 [[.48,.48,.48,.416],[.50,.49,.5,.426]],
 [[.56,.54,.545,.44],[.53,.52,.52,.44]],
 [[.475,.48,.48,.42],[.542,.52,.52,.441]],
 [[.46,.48,.48,.421],[.47,.49,.49,.421]],
 [[.48,.48,.48,.416],[.542,.52,.52,.441]]
];
const faceX=[[.57,.535],[.565,.455],[.56,.59],[.47,.48],[.54,.55],[.48,.53],[.49,.55],[.47,.54]];
const fire=['#8ffaff','#ffdf78','#ffbb5b','#a5f5ff','#ff944b','#ffe48e','#6dfaff','#e7c6ff'];
// Long hair, fins, wing sleeves and hanging straps stay with the torso.
// Each row stores the far and near hip, knee, ankle in source-cell percent.
const legs=[
 [[46,63,29,79,10,89],[51,64,65,74,77,91]],
 [[46,66,31,78,15,86],[53,66,67,78,76,92]],
 [[46,65,33,78,13,88],[52,64,64,74,73,90]],
 [[46,65,32,77,11,91],[53,65,63,75,77,91]],
 [[50,68,34,82,21,91],[57,69,69,78,80,92]],
 [[46,66,34,76,15,90],[55,66,64,76,79,90]],
 [[46,68,33,80,14,91],[52,67,66,78,81,91]],
 [[46,65,32,77,11,91],[53,65,63,75,77,91]]
];
const cache=new Map();
function assemble(n,e,k){
 const id=n*8+e*4+k;
 if(cache.has(id))return cache.get(id);
 const im=sheets.get(source(n,e)),r=rects(n,e)[k],w=r[2],h=r[3],img=canvas(w,h);
 const g=img.getContext('2d');g.drawImage(im,...r,0,0,w,h);
 const q={img,w,h};
 if(k===1){
  const [far,near]=legs[n];
  const robe=e&&n>=3,short=e&&n===0,hip=robe?68:short?56:61;
  const backEdge=robe?71:70;
  const F=[-1,backEdge,19,backEdge,40,hip,51,hip,55,76,42,89,26,101,-1,101];
  const N=[48,hip+1,58,hip-3,71,hip+6,78,81,101,85,101,101,53,101,51,81,45,72];
  q.near=legPiece(g,w,h,near,N);
  q.far=legPiece(g,w,h,far,F)
 }else if(k===0&&n>=3){
  const x=n===4?85:n===6?80:85,y=59;
  const pts=[x-5,22,x+16,20,101,99,x-8,99,x-7,68,x-8,60,x-4,54,x-2,50];
  q.held=crop(g,w,h,pts,x,y,4.1)
 }else if(k===0&&n<3){
  const x=n===2&&e?72:69,y=n===0&&e?40:44;
  const pts=[x-2,y-9,83,y-20,101,y-21,101,y+13,80,y+14,x-2,y+8];
  q.held=crop(g,w,h,pts,x,y,6)
 }else if(k===3){
  if(n>=3)q.held=crop(g,w,h,[69,4,101,-1,101,99,76,99,73,63,62,53,65,41,73,34],72,51,5)
 }
 if(cache.size>=24)cache.delete(cache.keys().next().value);
 cache.set(id,q);return q
}
function movement(o,move,freeze){
 const k=freeze&&o.poseOnly?.385:clamp(o.progress||0);
 const t=freeze?0:(o.time??G.Q4J?.state?.clock??performance.now()*.001);
 const m={i:o.i,k,t,step:o.step||0,action:move,phase:freeze?.18:((o.cycle??t*1.64)%1+1)%1,run:1,
  striding:move==='run'||move==='walk',planted:['attack','skill','ult','support'].includes(move),
  dash:+(move==='dash'||move==='cloak'),air:+(move==='jump'),hit:move==='hit'?beat(k,-.12,.19,1):0,
  land:move==='land'?beat(k,-.12,.22,1):0,axis:0,sink:0,tilt:0,snap:0,wind:0};
 G.Q15Team.choreograph(m,o,move);
 return m
}
function print(c,n,e,k,m,freeze){
 const r=rects(n,e)[k],w=r[2],h=r[3],im=sheets.get(source(n,e));
 const x=hips[n][e][k],{snap,wind,after,breath,flow,t}=m;
 if(n===7){
  G.Q83Moon.paint(c,{im,r,k,evo:!!e,w,h,anchor:x,time:t,still:freeze});return
 }
 c.save();
 c.translate(-w*x,-h);
 if(freeze||k===2||k===1&&!m.striding){
  c.drawImage(im,...r,0,0,w,h)
 }else{
  const q=assemble(n,e,k);
  if(m.striding){
   const p=(m.phase+.037)%1,far=(p+.5)%1,depth=m.action==='walk'?.63:.95;
   const floor=h*(1+m.drop),sole=max(leg(null,q.far,far,h,depth,floor),leg(null,q.near,p,h,depth,floor));
   c.translate(0,floor-sole);
   leg(c,q.far,far,h,depth,floor);leg(c,q.near,p,h,depth,floor)
  }
  c.drawImage(q.img,0,0);
  if(q.held){
   const a=k===0?(n<3?.032:.083)*flow+.042*wind:k===3?-.12*wind+.046*snap+.094*after:0;
   pivot(c,q.held,a);
  }
 }
 if(n<3&&k===3&&snap>.1){
  const x=(n===2&&e?.91:.934)*w,y=(n===2&&e?.327:.371)*h;
  point(c,x,y,h*.036,fire[n],m.pulse*.88)
 }
 c.restore()
}
function draw(c,o){
 const {skin:id}=o,n=ids.indexOf(id),e=+!!o.evo;
 const freeze=!!(o.still||G.Q4J?.state?.reduce||quiet?.matches);
 const move=freeze&&!o.poseOnly?'idle':o.move||'idle';
 if(id===T||id===J){
  const rig=id===T?G.Q444Spring:G.Q995Jet;
  const m=movement(o,move,freeze);
  const h=o.height||(e?51:75);
  return !!rig?.rig(c,{...o,move,progress:m.k,time:m.t,cycle:m.phase,height:h,still:freeze,noFX:true})
 }
 if(n<0||!sheets.get(source(n,e))?.naturalWidth)return false;
 const m=movement(o,move,freeze),{snap,wind,hit,land,phase,air,dash,k}=m;
 const jumping=air||dash,moon=n===7;
 let cel=0;
 if(m.striding)cel=moon?(phase<.5?1:2):1;
 else if(m.planted)cel=k>.21&&k<(move==='attack'?.73:.83)?3:0;
 else if(jumping)cel=2;
 else if(move==='evolve')cel=k>.15&&k<.58?3:0;
 const r=rects(n,e)[cel],height=o.height||(e?o.i===1?84:82:o.i===1?70:72);
 const h=height/r[3]*(moon?.94:1);
 const angle=m.tilt*.48-.09*hit+.062*land-.046*wind+(m.striding?.027*sin(phase*2*PI):0);
 const press=.043*wind+.055*land+.033*hit-(freeze?0:.009*m.breath);
 m.drop=m.striding?.021+.018*sin(4*PI*phase):0;
 const y=move==='evolve'?-.065*sin(PI*k):-.03*air*sin(PI*k)-m.drop;
 c.save();
 try{
  c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  c.scale((o.face||o.dx||1)<0?-h:h,h);
  c.translate(r[3]*(m.axis/450-.025*snap),r[3]*y);c.transform(1,0,-Math.tan(angle),1-press,0,0);
  print(c,n,e,cel,m,freeze);
  return true
 }finally{c.restore()}
}
function portrait(id,evo){
 const n=ids.indexOf(id),e=+!!evo;
 if(n<0||!sheets.get(source(n,e))?.naturalWidth)return null;
 const cv=canvas(120,120),c=cv.getContext('2d');
 const r=rects(n,e)[0],s=120*(e&&n===2?1.86:n===7?2:2.17)/r[3];
 c.translate(60+(hips[n][e][0]-faceX[n][e])*r[2]*s,59+.804*r[3]*s);c.scale(s,s);
 print(c,n,e,0,{t:0},true);return cv
}
G.Q18Other=Object.freeze({draw,portrait,ready,has:id=>ids.includes(id),handles:id=>id===T||id===J||ids.includes(id)});
})();
