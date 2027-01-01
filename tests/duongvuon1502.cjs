// Use the shipping collision and movement code without timers or canvas.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.resolve(__dirname,'../11/choi/farm1445.js'),'utf8');
const slice=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)};
const test=src.slice(0,src.indexOf('const preview=new Image()'))+
 `const axisX=0,axisZ=0,keys=new Set(),player={x:0,z:330,cycle:0,face:1};let routePath=[],target;`+
 slice(' function walkTo(', ' function visit(')+slice(' function step(dt)', ' function label(')+`
 for(const coord of [[713,785],[728,795],[927,794],[972,792],[740,800],[715,810],[917,820]]){
  const q=worldAt(...coord);assert(onEstate(...q));assert(blocked(...q),'Hở chân cổng '+coord)
 }
 assert.equal(map.size,22);assert(free(...arrival(6)));
 let total=0;
 for(const a of [-1,...map.keys()])for(const b of map.keys())if(a!==b){
  const start=a===-1?[0,330]:arrival(a),end=arrival(b),msg=a+' → '+b;
  assert(free(...start),msg+' start');assert(free(...end),msg+' end');assert.equal(nearby(...end),b,msg+' station');
  const pts=routeTo(start,end);assert(pts.length,msg+' no path');
  for(const fps of [24,30,60]){
   [player.x,player.z]=start;[target,...routePath]=pts;
   for(let i=0;target&&i<fps*24;i++){
    step(1/fps);
    assert(free(player.x,player.z),msg+' xuyên vật cản');
   }
   assert(!target,msg+' kẹt '+fps);
   assert.equal(nearby(player.x,player.z),b,msg+' sai trạm');
   total++;
  }
 }
 keys.add('a');player.x=0;player.z=330;player.face=1;step(1/60);assert.equal(player.face,-1);
 console.log('PASS',total,'lượt qua 22 trạm, 24/30/60 fps, chân cổng và quay mặt');
})();`;
vm.runInNewContext(test,{document:{},assert,console});
