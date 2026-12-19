'use strict';
// Verify facing, stride and rig dispatch. Inspect rendered artwork separately.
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
  for(const kind of ['idle','walk','run']){
    const home=nb3Pose(kind,0);
    assert.deepStrictEqual(nb3Pose(kind,8),home);
    assert.deepStrictEqual(nb3Pose(kind,-.5),nb3Pose(kind,7.5));
    assert.notDeepStrictEqual(home,nb3Pose(kind,3));
  }
  assert.equal(chars.length,6);
  for(const face of [-1,1])for(let i=0;i<chars.length;i++){
    let t=1;
    const actor={x:210,y:165,ground:true,face};
    function sample(x,y,aim=face,shot=false,reduce=false){
      // Invert the camera rotation to supply a known on-screen displacement.
      actor.x+=IX*x-IY*y;actor.y+=IY*x+IX*y;actor.face=aim;
      const g=sample59(i,actor,t+=1/60,!!(x||y),true,aim,reduce,false,shot);
      assert.equal(actor.face,aim);
      if(x||y){
        assert(Math.abs(g.dx-x/Math.hypot(x,y))<1e-8);
        assert(Math.abs(g.dy-y/Math.hypot(x,y))<1e-8);
      }
      return g;
    }
    sample(0,0);
    const start=sample(3*face,0).stride;
    assert(start>0&&start<1);
    for(let j=0;j<12;j++){
      assert.equal(sample(-face*.3,j%2?3:-3,-face).side,face);
    }
    const turn=sample(-face*3,0);
    assert.equal(turn.side,-face);assert.equal(turn.stride,1);
    const cycle=turn.cycle;
    const retreat=sample(-face*3,0,face,true);
    assert.equal(retreat.side,face);
    assert(Math.abs((cycle-retreat.cycle+1)%1-3/retreat.span)<1e-8);
    const end=retreat.cycle;
    let amount=1;
    for(let j=0;j<6;j++){
      const stop=sample(0,0,-face);
      assert.equal(stop.side,face);
      assert.equal(stop.cycle,end);
      assert(stop.stride<=amount);
      if(!j)assert(stop.stride>0&&stop.stride<1);
      amount=stop.stride;
    }
    assert.equal(amount,0);
    assert.equal(sample(3,0,face,false,true).stride,0);
    for(const evo of [false,true])for(const move of moves){
      for(const k of [.17,.39,.74]){
        const before=calls;
        assert(Q73Rig.draw(c,{i,evo,move,progress:k,time:k+1,cycle:k,face,step:2}));
        assert.strictEqual(depth,0);
        assert(calls>before,'missing draw '+[i,evo,move]);
      }
    }
  }
  for(let i=0;i<3;i++)assert(!Q73Rig.draw(c,{i,skin:'custom'}));
  console.log('PASS 12 forms × 2 profiles × 12 states × 3 phases, vertical stability, backpedal, braking, costume fallback');
})();
`);
