'use strict';

// Exercise the deployment transaction using the real menu and controls.
// Only the cinematic renderer and RAF clock are fakes.
const assert = require('node:assert/strict');
const boot = require('./harness.cjs');

function prepare(hero = 0) {
  const { c, el, run, pressEnter, pageEvents, docListeners } = boot();
  assert(c.Q69Entry, 'load entry69.js after the deployment wrappers');
  c.document.defaultView = c;
  el('app').inert = false;
  let now = 1000, id = 0;
  const raf = new Map(), films = [];
  c.performance = { now: () => now };
  c.requestAnimationFrame = f => { raf.set(++id, f); return id; };
  c.cancelAnimationFrame = n => raf.delete(n);
  const step = ms => {
    now += ms;
    const queue = [...raf.values()];
    raf.clear();
    queue.forEach(f => f(now));
  };
  function send(type, key, repeat = false) {
    const e = { key, repeat, preventDefault() {}, stopImmediatePropagation() { this.halt = true; } };
    for (const fn of [...pageEvents[type] || [], ...docListeners[type] || []]) {
      fn(e);
      if (e.halt) break;
    }
    return e.halt;
  }
  c.Q69Film = {
    start(props) {
      const frames = [];
      const f = {
        props, frames, duration: 3, root: c.document.createElement('div'),
        skip: c.document.createElement('button'), stops: 0,
        frame(t) { frames.push(t); }, stop() { this.stops++; },
      };
      films.push(f);
      return f;
    },
  };
  run(`
    chosen=${hero}; LD.coins=123; LD.wound68=20; ldSave();
    let starts69=0, unlocks69=0;
    Q4.onEnter.push(()=>starts69++);
    const audio69=audioStart;
    audioStart=()=>{unlocks69++;audio69()};
  `);
  pressEnter();
  run(`
    assert.equal(mode, 'board');
    $('ldOffer0').click(); $('db0').click();
    assert.equal(mode, 'prepare');
    const order69 = ldContract, oldTime69 = areaTime, oldElapsed69 = elapsed;
    const before69 = JSON.stringify(LD), oldAudio69 = unlocks69;
    keys.j=true; U4.stick.id=7; U4.stick.x=U4.stick.mag=1;
  `);
  const launch = () => el('db0').click();
  return { c, el, run, films, step, send, launch };
}

for (const [hero, key] of ['Enter', ' ', 'Escape'].entries()) {
  const { c, el, run, films, launch, send, step } = prepare(hero);
  c.Q4J.state.reduce = hero === 1;
  c.matchMedia = q => ({matches: hero === 2 && q.includes('reduced-motion')});
  launch();
  const [f] = films;
  assert.equal(f.props.hero, hero);
  assert.equal(f.props.contract, run('order69'));
  assert.equal(f.props.reduced, hero !== 0);
  assert(el('app').inert && c.Q69Entry.active);
  assert.deepEqual(f.frames, [0]);
  run(`
    assert.equal(mode,'entry69'); assert(!ldAccepted && !keys.j);
    assert(U4.stick.id===null && !U4.stick.mag);
    assert.equal(unlocks69,oldAudio69+1);
    ldDeploy(); loop(1600);
  `);
  for (const k of ['j', 'd', 'h', '1', 'q', '?']) assert(send('keydown', k));
  assert(send('keydown', key, true));
  step(500);
  run(`
    assert.equal(mode,'entry69'); assert.equal(starts69,0);
    assert.equal(areaTime,oldTime69); assert.equal(elapsed,oldElapsed69);
    assert.equal(before69,JSON.stringify(LD)); assert(!keys.j && !keys.d);
  `);
  assert(send('keydown', key));
  assert(!el('app').inert && !c.Q69Entry.active);
  assert(send('keydown','j',true));
  assert(send('keydown','d',true));
  send('keyup','j'); send('keyup','d');
  run(`
    assert.equal(mode,'play'); assert(ldAccepted && ldContract===order69);
    assert.equal(active,${hero});assert.equal(starts69,1);assert.equal(Q4.idx,0);
    assert(!keys.j && !keys.d);assert(!ldKitUsed && !LD.wound68);
    assert.equal(party[active].hp,Math.round(.8*party[active].maxhp));
    assert.equal(LD.coins,123); assert.equal(last,0);
    ldDeploy(); q4Enter(1);
  `);
  f.skip.click();
  assert.equal(f.stops, 1);
  assert.equal(films.length, 1);
  send('keydown','d');
  run("assert(keys.d);assert.equal(Q4.idx,1);ldComplete(false);Q4J.retry(order69)");
  assert.equal(films.length, 2);
  f.skip.click();
  assert(c.Q69Entry.active, 'stale click cannot skip retry');
  films[1].skip.click();
  run("assert.equal(mode,'play');assert.equal(Q4.idx,0);menu();selectHero();Q59Tap.start();assert(Q59Tap.active)");
  assert.equal(films.length, 2, 'training stays instant');
}

{
  const { c, run, films, launch, send, step } = prepare();
  run('if(!mute)toggleMute()');
  launch();step(500);
  run('assert(mute)');
  assert(send('keydown','m'));
  run('assert(!mute)');
  assert(send('keydown','m',true));
  run('assert(!mute)');
  send('keyup','m');
  const [f] = films;
  send('blur');step(60000);send('focus');step(16);
  assert.equal(f.frames.at(-1), .5);
  c.document.hidden = true;send('visibilitychange');send('pagehide');
  step(180000);f.skip.click();
  assert.deepEqual(f.frames, [0, .5, .5]);
  assert(c.Q69Entry.active);
  c.document.hidden = false;send('pageshow');send('visibilitychange');
  step(16);step(2000);
  assert.equal(f.frames.at(-1), 2.5);
  step(501);
  assert.equal(f.stops, 1);
  run("assert.equal(mode,'play');assert.equal(starts69,1);assert.equal(areaTime,0)");
}

{
  const { run, launch, step, films, el } = prepare();
  launch();run('menu();const menuStarts69=starts69;');step(30);
  assert.equal(films[0].stops, 1);
  assert(!el('app').inert);
  run("assert.equal(mode,'menu');assert.equal(starts69,menuStarts69);assert.equal(LD.wound68,20)");
}

for (const fault of ['unavailable', 'start', 'frame', 'stop']) {
  const { c, run, launch, step, films, el } = prepare();
  const fail = () => { throw Error('expected ' + fault); };
  c.console = { ...console, warn() {} };
  if (fault === 'unavailable') c.Q69Film.start = () => null;
  if (fault === 'start') c.Q69Film.start = fail;
  launch();
  if (films.length) films[0][fault] = fail;
  step(50);step(3200);
  assert(!el('app').inert && !c.Q69Entry.active);
  run("assert.equal(mode,'play');assert.equal(starts69,1)");
}
console.log('PASS prologues, all three heroes, skip and held keys, touch release, motion settings, hidden tab, retry, practice, errors');
