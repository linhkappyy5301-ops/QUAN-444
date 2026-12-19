'use strict';

// Exercise the real hit wrappers and game clock in training. Only Canvas is
// instrumented. Never infer hitboxes or damage from the position of artwork.
const {run}=require('./harness.cjs')();
run(`
(()=>{
  $('story60').click();Q59Tap.start();
  const fx=Q59FX,J=Q4J.state;
  // q4Enemy may roll a special variant with a different drawing path.
  const mob=dx=>({type:'crawler',x:player.x+dx,y:player.y,dir:1,
    max:48,hp:48,hit:0,stun:0,marked:0,frozen:0,dead:false});
  const count=()=>fx.counts().effects;
  let depth=0,angle=0,fall=null;
  ctx.save=()=>depth++;
  ctx.restore=()=>assert(--depth>=0,'unmatched restore');
  ctx.rotate=a=>{assert(Number.isFinite(a));angle=a};
  ctx.drawImage=(art,...args)=>{
    assert(args.every(Number.isFinite));
    if(art===assets.crawler)fall=angle;
  };
  const blocked=()=>assert.fail('VFX must not write a save or consume combat RNG');
  function frame(...targets){
    const snapshot=()=>JSON.stringify([player,party,targets,boss,LD,charge,combatHits,
      kills,supportCD,atkCD,dashCD,J.stop,J.slow,J.score,fx.counts()]);
    const before=snapshot(),random=Math.random,{setItem,removeItem}=localStorage;
    Math.random=localStorage.setItem=localStorage.removeItem=blocked;
    fall=null;
    try{
      fx.paint();
      const recoil=targets.map(t=>fx.recoil(t,pr(t.x,t.y),Q59Size.height(t)));
      assert.equal(depth,0);
      assert.equal(snapshot(),before,'paint changed gameplay');
      return recoil;
    }finally{
      Math.random=random;Object.assign(localStorage,{setItem,removeItem});
    }
  }
  const light=mob(42),heavy=mob(-60),ice=mob(80);
  heavy.sg='than-bep-than';ice.frozen=1;
  hitEnemy(light,0,false);
  assert.equal(count(),0,'zero damage emitted an impact');
  hitEnemy(light,2,true);hitEnemy(heavy,2,false);hitEnemy(ice,2,false);
  boss=Object.assign(mob(95),{type:'boss'});
  hitBoss(2,false);
  assert.equal(count(),4);
  J.stop=0;update(1/30);
  const [a,b,c,d]=frame(light,heavy,ice,boss);
  assert(a.dx>0&&b.dx<0,'recoil must follow the hit');
  assert(a.dx<=9&&-b.dx<a.dx,'heavy targets must resist recoil');
  assert(!c&&!d,'frozen enemies and bosses must stay put');
  J.reduce=true;
  assert(!frame(light)[0]);
  J.reduce=false;boss=null;
  for(let i=0;i<40;i++)hitEnemy(mob(55),1,false);
  assert.equal(count(),32,'crowd effects exceeded budget');
  frame();
  Q59Tap.regroup();assert.equal(count(),0);

  // Ground projection changes as the camera follows the player. The local
  // rotation still has to advance between two old 24 Hz animation cells.
  const victim=mob(55),before=kills;
  hitEnemy(victim,999,false);hitEnemy(victim,999,false);
  assert(victim.dead);assert.equal(kills,before+1);assert.equal(count(),1);
  J.stop=J.slow=0;
  update(1/120);frame(victim);
  const first=fall;
  update(1/120);frame(victim);
  assert(first!==null&&fall!==null&&first!==fall,'stepped fall');
  const second=fall;
  frame(victim);assert.equal(fall,second,'render advanced the clock');
  J.reduce=true;frame(victim);assert.equal(fall,null);
  J.reduce=false;
  for(let i=2;i<34;i++)update(1/120);
  frame(victim);assert.notEqual(fall,null);
  update(1/60);frame(victim);assert.equal(fall,null,'fall outlived 7/24 s');
  for(let i=0;i<4;i++)update(1/60);
  assert.equal(count(),0);

  // Use identical colors and timing to catch Dacol falling through to
  // Linh's crystal geometry, independent of either character's skin.
  function trace(i,kind,strong=false){
    const out=[],pal=['#8ce9d5','#1d3846','#e6fff7'];
    const pen=new Proxy(ctx,{get(t,key){
      if(['moveTo','lineTo','arc','translate','scale','bezierCurveTo','quadraticCurveTo'].includes(key)){
        return (...xy)=>{assert(xy.every(Number.isFinite));out.push([key,...xy])};
      }
      return t[key];
    }});
    assert(Q60Ink.paint(pen,{kind,i,strong,dir:1,lift:22,duration:kind==='attack'?.31:.88,pal},.31));
    assert.equal(depth,0);assert(out.length>0);
    return out;
  }
  for(const kind of ['attack','skill','ult'])assert.notDeepStrictEqual(trace(5,kind),trace(2,kind));
  assert.notDeepStrictEqual(trace(0,'hit'),trace(0,'hit',true));
  console.log('PASS directional impact, heavy/frozen/boss response, bounded crowd, smooth fall, reduced motion, Dacol and render isolation');
})();
`);
