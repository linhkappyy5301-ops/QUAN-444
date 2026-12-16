// Motion contract. Execute the game renderer with a strict Canvas recorder.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sounds=[],pictures=[],angles=[];
let stack=0,fx=null;
const finite=(...args)=>assert(args.every(Number.isFinite));
const ctx=new Proxy({
 createRadialGradient(){return {addColorStop(){}}},save(){stack++},restore(){assert(--stack>=0)},translate:finite,scale:finite,rotate(v){finite(v);angles.push(v)},
 drawImage(im,...args){finite(...args);pictures.push([im.src,...args])}
},{get:(obj,k)=>obj[k]||(()=>{})});
class Image {complete=true;naturalWidth=512;naturalHeight=512}
const assets={'human-idle':new Image(),'dung-evo':{naturalWidth:1101,naturalHeight:1118,src:'hunter'}};
const chars=['human-idle','dung-new','linh-new'].map((normal,i)=>({normal,speed:[150,136,159][i]}));
const s=vm.createContext({ctx,chars,assets,Image,mode:'play',stage:1,over:0,VW:960,VH:540,light(){},clearKeys(){},menu(){},requestAnimationFrame(){},loop(){},
 $:()=>({addEventListener(){}}),loaded:name=>name==='dung-evo',clamp:(x,l,r)=>Math.max(l,Math.min(r,x)),
 sprite(name,x,y,h,d,alpha){finite(x,y,h,d,alpha);pictures.push([name])},Q59FX:{pose:()=>fx},
 Q59Sound:{play(kind,i,p){finite(i,p.x,p.y,p.speed);sounds.push(kind)}},Q4J:{state:{reduce:false,sheetOK:true}}
});
for(const name of ['district25','skins444-data','skins444'])vm.runInContext(fs.readFileSync('dist/'+name+'.js','utf8'),s);
const pose=(i,evo=false)=>evo?['duy-run','dung-evo','linh-evo'][i]:i?chars[i].normal:'human-run';
const model=()=>({x:0,y:0,face:1,z:0,vz:0,ground:true,attack:0});
function draw(i,o,t,moving=true,evo=false,main=true){
 pictures.length=angles.length=0;
 const before=JSON.stringify(o);
 s.actor57(i,o,t,[400,240],pose(i,evo),75,moving,1,main);
 assert.equal(JSON.stringify(o),before);
 assert.equal(stack,0);assert(pictures.length);
 return pictures[0][0];
}
function stride(i,fps,speed,evo=false){
 sounds.length=0;
 const o=model(),frames=new Set();
 for(let n=0;n<=fps;n++){
  o.x=n/fps*speed;
  draw(i,o,n/fps,true,evo);
  frames.add(pictures[0].slice(0,3).join(':'));
  if(s.Q4J.state.reduce)assert(!angles.length);
 }
 const count=sounds.length;
 for(let n=1;n<=fps;n++)draw(i,o,1+n/fps,true,evo);
 assert.equal(sounds.length,count,'blocked path cannot make footsteps');
 o.x+=300;draw(i,o,2.1);
 assert.equal(sounds.length,count,'no footsteps on teleport');
 o.ground=false;
 for(let n=1;n<15;n++){o.x+=4;o.vz=260-37*n;draw(i,o,2.1+n/60,true,evo)}
 assert.equal(sounds.length,count,'no footsteps in flight');
 o.ground=true;draw(i,o,2.35,false,evo);
 assert.equal(sounds.length,count+1);assert.equal(sounds.at(-1),'land');
 return {count,frames:frames.size};
}
for(let i=0;i<3;i++){
 for(const speed of [92,206,286]){
  const a=stride(i,30,speed),b=stride(i,120,speed);
  assert.equal(a.frames,4);assert.equal(b.frames,4);
  assert(Math.abs(a.count-b.count)<=1&&a.count>=2,'footfalls per distance');
  const evolved=stride(i,60,speed,true);if(i===0)assert.equal(evolved.frames,2);
 }
 const shooter=model();sounds.length=0;
 for(let n=0;n<=60;n++){
  shooter.attack=.24-(n%14)/60;shooter.x=n*3.5;
  draw(i,shooter,n/60,true);
 }
 assert(sounds.length>=5,'attack spam cannot freeze the gait');
 s.Q4J.state.reduce=true;stride(i,60,245);s.Q4J.state.reduce=false;
 for(const kind of ['skill','ult','support']){
  const o=model();o.face=-1;if(kind==='support')o.max=1.3;
  for(let n=0;n<24;n++){o.t=n/60;fx={kind,duration:.41,age:o.t,dir:1};
   draw(i,o,o.t,false,false,kind!=='support');
  }
  fx=null;
 }
}
for(const id of Object.keys(s.Q444_SKIN_DATA)){
 s.Q444Skins.set(id);assert.equal(stride(0,60,206).frames,4);assert.equal(stride(0,60,206,true).frames,2);
}
for(const id of Object.keys(s.Q444_LINH_SKIN_DATA)){
 s.Q444Skins.setLinh(id);
 for(const evo of [false,true])assert.equal(stride(2,60,209,evo).frames,2);
}
console.log('PASS stride59: 3 heroes and all skins, 30–120 Hz, land/stop/warp, casts, reduced motion, immutable actors.');
