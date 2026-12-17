// Reuse the block tests' minimal DOM and load the actual shipped scripts in order.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const dom=fs.readFileSync('tests/khoi444.cjs','utf8').split('const ORDER=')[0];
const c=vm.runInNewContext(dom+'\nc',{require,console,performance,structuredClone});
for(const [,p] of fs.readFileSync('dist/index.html','utf8').matchAll(/<script src="([^"]+\.js)(?:\?[^"]*)?"><\/script>/g))
 vm.runInContext(fs.readFileSync('dist/'+p,'utf8'),c,{filename:p});
const create=c.document.createElement;
const rects=[];
c.document.createElement=tag=>{
 if(tag!=='canvas')return create(tag);
 const tex={fillRect(...rect){assert(rect.every(Number.isFinite));rects.push(rect)},
  createRadialGradient(){return this.createLinearGradient()},createLinearGradient(){return {addColorStop(){}}}};
 return {getContext:()=>tex};
};
c.rects=rects;
c.assert=assert;
vm.runInContext(`(()=>{
 const {visualHeight,DOOR}=Q4KHOI;
 const px=z=>pr(330,320)[1]-pr(330,320,z)[1];
 assert(Math.abs(px(DOOR)-75*2.1/1.72)<1,'height of entrance');
 stage=0;mode='play';player={x:430,y:460,z:0};ixCam=400;iyCam=400;
 const boxes=[],base=box3;
 box3=(x,y,z,w,d,h,...args)=>{boxes.push({z,w,d,h});return base(x,y,z,w,d,h,...args)};
 for(const [id,h,n,sg] of [['nha-pho',180,2,true],['com-tam',78,1,true],
  ['chot-bao-ve',55,1,true],['bai-xe',133,2,true],['sua-xe',69,1,true],
  ['house',98,2],['radio',70,1],['chungcu',150,3],['photo',105,2],
  ['pawn',89,2],['stall',76,1],['hall',103,1],['warehouse',94,1]]){
  const b=Object.freeze({kind:sg?'sg':id,sgId:sg?id:null,x:330,y:320,w:148,d:80,h,seed:2,k:0,name:'444'});
  const H=visualHeight(b);
  assert(px(H/n)>=110&&px(H/n)<170,id+' storey');
  boxes.length=0;rects.length=0;drawBuilding(b,.25);
  if(['com-tam','house','nha-pho','photo','chungcu','pawn'].includes(id))
   assert(rects.some(([x,y,w,h])=>h===DOOR&&y+h===H&&w>=40),id+' painted door');
  assert(boxes.some(box=>box.z+box.h>=H-10),id+' projected geometry');
  assert.strictEqual(b.h,h);
  assert(q4Fade(b)===false,id+' actor in front');
 }
 const block={x:320,y:300,w:150,d:80,h:140,kind:'house'};
 player.x=465;player.y=130;
 assert(q4Fade(block),'fade behind tall building');
 player.x=150;assert(!q4Fade(block),'no overlap off to the side');
 boxes.length=0;q4Bike(400,400,'#883333',0,130);
 assert(boxes.length>0&&boxes.every(box=>box.z>=130),'parking garage elevation');
 box3=base;
})()`,c);
console.log('PASS scale59: entrance, 13 buildings, stationary footprints, occlusion and elevated motorcycles.');
