'use strict';
// Projection and dispatch only. Inspect rendered artwork separately.
const boot=require('./harness.cjs');
const {run}=boot();
run(`
(()=>{
  const moves=['idle','walk','run','jump','land','dash','attack','skill','ult','support','hit','evolve'];
  const pen=document.createElement('canvas').getContext('2d');
  let depth=0,calls=0;
  const c=new Proxy(pen,{get(target,key){
    if(key==='save')return ()=>depth++;
    if(key==='restore')return ()=>assert(--depth>=0);
    if(key==='drawImage')return (im,...coords)=>{assert(im);assert(coords.every(Number.isFinite));calls++};
    if(['translate','scale','rotate','transform'].includes(key))return (...a)=>assert(a.every(Number.isFinite));
    return target[key];
  }});
  for(let sector=0;sector<8;sector++){
    const angle=Math.PI*sector/4,dx=Math.sin(angle),dy=Math.cos(angle);
    for(const kind of ['idle','walk','run']){
      const home=nb3Pose(kind,0,dx,dy);
      assert.deepStrictEqual(nb3Pose(kind,8,dx,dy),home);
      assert.deepStrictEqual(nb3Pose(kind,-.5,dx,dy),nb3Pose(kind,7.5,dx,dy));
      assert.notDeepStrictEqual(home,nb3Pose(kind,3,dx,dy));
    }
    for(let i=0;i<5;i++)for(const evo of [false,true])for(const move of moves){
      for(const k of [.17,.39,.74]){
        const before=calls;
        assert(Q73Rig.draw(c,{i,evo,move,progress:k,time:k+1,dx,dy,cycle:k,face:dx<0?-1:1,step:2}));
        assert.strictEqual(depth,0);
        assert(calls>before,'missing draw '+[i,evo,move]);
      }
    }
  }
  for(let i=0;i<3;i++)assert(!Q73Rig.draw(c,{i,skin:'custom'}));
  console.log('PASS 10 forms × 8 directions × 12 states × 3 phases, finite transforms, costume fallback');
})();
`);
