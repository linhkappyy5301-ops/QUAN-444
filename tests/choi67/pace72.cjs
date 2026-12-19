'use strict';
const boot=require('./harness.cjs');
const {run}=boot();
run(`
  $('story60').click();
  Q59Tap.start();
  // Direction change and braking are independent of draw frequency.
  for(let i=0;i<chars.length;i++){
    Q59Tap.swap(i); Q59Tap.regroup();
    const walking=pace72(party[i]),old=chars[i].speed*.72;
    assert(walking>old*1.30 && walking<old*1.35);
    for(const fps of [30,60,120]){
      Q59Tap.regroup();
      const {x,y}=player; keys.d=true;
      for(let k=0;k<fps/5;k++)update(1/fps);
      const travel=Math.hypot(player.x-x,player.y-y);
      assert(travel>walking*.15 && travel<walking*.21);
      keys.d=false;keys.a=true;
      for(let k=0;k<Math.ceil(fps/60);k++)update(1/fps);
      assert(player.vx<0,'immediate reversal at '+fps);
      keys.a=false;
      for(let k=0;k<fps/10;k++)update(1/fps);
      assert(Math.hypot(player.vx,player.vy)<3);
    }
    Q59Tap.regroup();
    keys.shift=keys.d=true;
    for(let k=0;k<10;k++)update(1/60);
    assert(Math.hypot(player.vx,player.vy)>walking*1.42);
    keys.d=keys.shift=false;
    // Three bodies in front of the leader, without changing their coordinates.
    for(const [idx,e] of enemies.entries())Object.assign(e,{x:player.x,y:player.y+10+idx*6});
    const body=Q4J.leaderDepth();
    for(const e of enemies)assert(body>depth(e.x,e.y));
    const behind=enemies[0];behind.y=player.y-30;enemies=[behind];
    assert.equal(Q4J.leaderDepth(),depth(player.x,player.y));
  }
  const render72=draw; let calls72=0;
  draw=()=>calls72++;
  loop(1000);pause();assert.equal(mode,'pause');
  for(let i=0;i<120;i++)loop(1100+i*16);
  assert.equal(calls72,1);
  play();loop(6100);assert.equal(calls72,2);
  draw=render72;Q59Tap.exit();
  const world=Q444StreetHub.world;
  assert(world.route(218,292,338,394).length);
  // A rejected shop may be replaced by a different one in the same slot.
  const [x,y]=Q4.cells[0];
  assert(clearAt(x,y,1));
  buildings.push({x:x-1,y:y-1,w:4,d:4});assert(!clearAt(x,y,1));
  buildings.pop();buildings.push({x:x-1,y:y-1,w:4,d:4,solid:false});assert(clearAt(x,y,1));
`);
console.log('PASS pace, reversal, brake at 30/60/120 Hz, sprint, crowd visibility, covered frames, pathfinding and shop collisions');
