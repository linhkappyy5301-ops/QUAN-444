'use strict';

const assert = require('node:assert/strict');
const boot = require('./harness.cjs');

// A combat canvas can be offset by the surrounding page, then letterboxed
// inside its own bounds. Use CSS coordinates, never canvas pixels, for taps.
const rect = { left: 21, top: 18, width: 1280, height: 800 };
const { c, el, run, pageEvents } = boot(444, (win, get) => {
  win.innerWidth = rect.width;
  win.innerHeight = rect.height;
  Object.assign(get('game'), { width: 960, height: 540 });
  for (const id of ['game', 'viewport', 'u4']) {
    get(id).getBoundingClientRect = () => ({
      ...rect, right: rect.left + rect.width, bottom: rect.top + rect.height
    });
  }
});

run(`
  assert(Q72Life.contract(0));
  $('ldOffer0').click(); $('db0').click(); $('db0').click();
  assert(mode==='play' && ldAccepted && Q72Life.read().slot===1);
  const snapshot73 = () => JSON.stringify([
    mode, ldContract, Q4.idx, Q4.plan, Q4.R, buildings, crystals, enemies,
    active, player, party, Q72Life.read()
  ]);
  const near73 = (x,y) => assert(Math.abs(x-y)<1e-6, x+' != '+y);
  function project73(){
    const r=$('game').getBoundingClientRect();
    const scale=Math.min(r.width/VW,r.height/VH);
    const x0=r.left+(r.width-VW*scale)/2, y0=r.top+(r.height-VH*scale)/2;
    const [ax,ay]=u4W2S(ixCam,iyCam);
    near73(ax, r.left+r.width/2);
    near73(ay, y0+VH*scale*(U4V.port ? .44 : .55));
    for(const x of [x0+1, x0+VW*scale-1])for(const y of [y0+1, y0+VH*scale-1]){
      const w=u4S2W(x,y), [sx,sy]=u4W2S(w.x,w.y);
      near73(x,sx); near73(y,sy);
    }
    for(const {x,y} of [player,EXIT,...crystals]){
      const w=u4S2W(...u4W2S(x,y));
      near73(x,w.x); near73(y,w.y);
    }
  }
`);

const saved = run('snapshot73()');
let randomCalls = 0, writes = 0;
const random = c.Math.random;
c.Math.random = () => { randomCalls++; return random(); };
for (const op of ['setItem', 'removeItem']) {
  const original = c.localStorage[op];
  c.localStorage[op] = (...args) => { writes++; return original(...args); };
}
function resize(width, height) {
  rect.width = c.innerWidth = width;
  rect.height = c.innerHeight = height;
  for (const listener of pageEvents.resize) listener();
  const [w,h,hero] = run("project73(); [VW,VH,q444SpriteH('human-idle')]");
  assert.equal(el('game').width,w);
  assert.equal(el('game').height,h);
  assert.equal(hero,75);
  assert.equal(run('snapshot73()'),saved);
  assert.equal(randomCalls,0,'resize consumed a random roll');
  assert.equal(writes,0,'resize wrote to storage');
  return {w,h,fraction:hero/h};
}

const desktop = resize(1280,800);
assert.equal(desktop.w,1120);
assert.equal(desktop.h,630);
assert(desktop.fraction>.11 && desktop.fraction<.13);
const phone = resize(844,390); // Former 959 × 443 frame with 12–15% more context.
assert(phone.w>=1072 && phone.w<=1106, 'phone framing '+phone.w);
assert(Math.abs(phone.w-phone.h*844/390)<1.2);
assert(phone.fraction>.14 && phone.fraction<.16);
const portrait = resize(390,844);
assert.equal(portrait.w,520);
assert.equal(portrait.h,1125);
assert.deepEqual(resize(844,390),phone);
assert.deepEqual(resize(1280,800),desktop);
assert.deepEqual(resize(390,844),portrait);

run(`
  // A moving camera must still keep the jumping leader between the HUD
  // and controls at all four room corners.
  const r73=$('game').getBoundingClientRect();
  for(const x of [Q4.R.x0+16,Q4.R.x1-16])for(const y of [Q4.R.y0+16,Q4.R.y1-16]){
    Object.assign(player,{x,y,z:40});
    u4KeepActorVisible();
    const [sx,sy]=u4W2S(x,y,player.z);
    assert(sx>=r73.left+45 && sx<=r73.right-45);
    assert(sy-75*U4V.px>=r73.top+158 && u4W2S(x,y)[1]<=r73.bottom-240);
    project73();
  }
  // Tap the rendered crystal rather than a projected ground point behind it.
  const crystal73=crystals[0];
  Object.assign(player,{x:START.x,y:START.y,z:0});
  ixCam=crystal73.x; iyCam=crystal73.y;
  u4Tap(...u4W2S(crystal73.x, crystal73.y,14));
  assert.strictEqual(U4.pathGoal,crystal73);
`);
console.log('PASS desktop and phone framing, resize isolation, world taps, letterboxing and portrait clearance');
