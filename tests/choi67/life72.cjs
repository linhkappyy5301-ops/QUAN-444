'use strict';

// A separate VM simulates each reload. Drive combat through the same offer,
// preparation and room entry callbacks as a real player.
const boot = require('./harness.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const key = 'qt444-life-v1', oldKey = 'qt444-living-v1';
const profile = JSON.stringify({coins:183,crystals:2,upgrades:[2,0,1]});
function load(save, prepare) {
  const game = boot(444, (c,el) => {
    c.localStorage.setItem(oldKey,profile);
    if (save != null) c.localStorage.setItem(key,save);
    prepare?.(c,el);
  });
  game.run(`
    const life=Q72Life, state=()=>life.read(), token=()=>state().week+'/'+state().slot;
    const lifeSave=()=>localStorage.getItem('qt444-life-v1');
    const offer=()=>{
      assert.equal(mode,'board');assert.equal(ldOffers.length,3);
      $('ldOffer0').click();assert.equal(mode,'brief');
      $('db0').click();assert.equal(mode,'prepare');
    };
    const deployLife=()=>{offer();$('db0').click();assert.equal(mode,'play');assert(ldAccepted)};
  `);
  return game;
}

const first=load();
const {heroes,locals,jobs,tracks,sounds,chapters}=first.c.Q72Days;
assert.deepEqual([heroes.length,locals.length,jobs.length,tracks.length,sounds.length],[6,7,5,5,6]);
assert(chapters.length>=3);
for (const chapter of chapters) {
  assert.equal(chapter.days.length,7);
  assert.equal(chapter.end.length,3);
}
for (const actor of [...heroes,...jobs,...locals]) {
  assert(actor.scenes.length>=2);
  for (const scene of actor.scenes) {
    assert.equal(scene.choices.length,2);
    for (const choice of scene.choices) {
      assert(sounds[choice.sound]);
      assert(['clue','cash','bond','art'].includes(choice.kind));
    }
  }
}
for (const file of [...heroes,...locals,...jobs].map(o=>o.face)
  .concat(tracks.flatMap(t=>[t.beat,t.vocal].filter(Boolean)))) {
  assert(fs.existsSync(path.join(__dirname,'../../choi',file.split('?')[0])),file);
}
first.run(`
  const old=localStorage.getItem('qt444-living-v1'), initial=JSON.stringify(state());
  assert.equal(token(),'1/0');
  for(const args of [['unknown',0,0],['local',-1,0],['job',0,2],['hero',6,0],['job',0,1,'2/0']])
    assert.strictEqual(life.choose(...args),false,'invalid activity '+args);
  assert(!life.record(38,0,0,false));
  assert(!life.record(0,0,27,false));
  assert(!life.record(0,0,1,false),'locked sound');
  assert(!life.record(0,0,0,false,token(),true),'unfunded guest');
  assert(!life.nextWeek());
  assert.equal(JSON.stringify(state()),initial);
  const morning=token();
  assert(life.choose('job',0,0,morning));
  const afterJob=lifeSave();
  assert(!life.choose('job',0,0,morning));
  assert(!life.record(0,0,0,false,morning));
  assert.equal(lifeSave(),afterJob,'a stale tap changed the save');
  assert.equal(token(),'1/1');
  assert(life.choose('local',1,1));
  assert.equal(token(),'1/2');
  const beforeMix=state();
  assert(life.record(0,0,0,true,token(),true));
  assert.equal(state().cash,beforeMix.cash-12);
  assert.equal(state().art,beforeMix.art+1);
  assert.equal(token(),'1/3');
  assert.equal(state().journal.length,3);
  assert.equal(localStorage.getItem('qt444-living-v1'),old);
`);
const reloaded=load(first.run('lifeSave()'));
assert.equal(reloaded.run('JSON.stringify(state())'),first.run('JSON.stringify(state())'));
reloaded.run(`
  for(let i=3;i<14;i++){
    assert(life.choose('hero',i%6,i%2));assert.equal(state().slot,i+1);
  }
  assert.equal(state().journal.length,14);assert.equal(state().tapes.length,1);
  assert(state().tapes[0].guest && state().tapes[0].vocal && state().tapes[0].cover);
  const sunday=lifeSave();
  assert(!life.choose('job',1,1));assert(!life.record(0,0,0,false));
  assert.equal(lifeSave(),sunday,'Sunday broadcast duplicated');
  assert(life.nextWeek());assert.equal(token(),'2/0');
  assert.equal(state().journal.length,0);assert.equal(state().tapes.length,1);
  assert(!life.nextWeek());assert(!life.choose('job',0,0,'1/0'));
`);
assert.equal(reloaded.c.localStorage.getItem(oldKey),profile);
assert.equal(load(reloaded.run('lifeSave()')).run('token()'),'2/0');
assert.equal(load('{bad json').run('token()'),'1/0');

// If another tab saved first, a stale action must never replace that tab's work.
const stale=load();
stale.c.localStorage.setItem(key,first.run('lifeSave()'));
stale.run(`
  const other=lifeSave();
  assert(!life.choose('job',2,1,'1/0'));
  assert.equal(lifeSave(),other);assert.equal(token(),'1/3');
`);

// Preview, cancel, practice and direct play never use a calendar slot.
load().run(`
  life.contract(5);offer();assert.equal(token(),'1/0');
  menu();selectHero();Q59Tap.start();assert(Q59Tap.active);
  Q59Tap.exit();menu();$('start').click();deployLife();
  ldComplete(false);assert.equal(mode,'end');
  assert.equal(token(),'1/0');assert.equal(state().journal.length,0);
`);

// Real prologue with a stub film. A repeat click, settlement or retry must
// neither spend another slot nor repeat an earlier calendar reward.
load().run(`
  document.defaultView=globalThis;
  let film72;
  Q69Film.start=()=>film72={skip:document.createElement('button'),root:document.createElement('div'),
    duration:3,frame(){},stop(){}};
  life.contract(5);$('ldOffer0').click();$('db1').click();$('harder68').click();
  offer();$('db0').click();assert.equal(mode,'entry69');assert.equal(token(),'1/0');
  film72.skip.click();film72.skip.click();assert.equal(mode,'play');
  assert.equal(active,5);assert.equal(token(),'1/1');
  ldDeploy();assert.equal(token(),'1/1');
  ldComplete(false);assert.equal(mode,'end');
  const loss=lifeSave();ldComplete(false);assert.equal(lifeSave(),loss);
  assert.equal(LD.coins,183-ldContract.loss68);
  Q4J.retry(ldContract);film72.skip.click();assert.equal(mode,'play');
  ldComplete(false);assert.equal(token(),'1/1');assert.equal(state().journal.length,1);
`);

// Sunday night is a full multi-room contract. Fast-forward the enemies, then
// collect real specimens and crystals and exit through each real gate.
load().run(`
  for(let i=0;i<13;i++)assert(life.choose('job',i%5,0));
  life.contract(1);deployLife();assert.equal(active,1);assert(Q4.plan.length>=3);
  const travelTo=p=>Object.assign(player,{x:p.x,y:p.y,z:0,dash:0});
  for(let room=0;room<Q4.plan.length;room++){
    assert.equal(Q4.idx,room);assert.equal(token(),'1/14');
    assert.equal(state().tapes.length,0,'Sunday ended before the contract settled');
    assert(!life.nextWeek());
    for(let f=0;f<440&&!Q61.canTalk();f++){
      player.inv=5;
      if(boss&&!boss.dead)boss.awake=true;
      update(.04);
      for(const e of enemies)if(!e.dead)hitEnemy(e,99999,false);
      if(boss&&!boss.dead)hitBoss(99999,false);
      if(Q64Meteor.state?.phase==='hunt')hitEnemy(Q64Meteor.state.entity,99999,false);
    }
    assert(Q61.canTalk());
    for(const s of specimens)if(!s.got){travelTo(s);scanCD=0;scan()}
    for(const c of crystals)if(!c.got){travelTo(c);collect()}
    assert(ldReady());travelTo(EXIT);collect();
    if(mode==='perk')Q4K.api.choose(0);
  }
  assert.equal(mode,'end');assert.equal(LD.completed,1);
  assert.equal(state().tapes.length,1);assert.equal(state().journal.length,14);
  const paid=LD.coins,done=lifeSave();
  ldComplete(true);ldComplete(false);
  assert.equal(LD.coins,paid);assert.equal(lifeSave(),done);
  menu();assert(life.nextWeek());assert.equal(token(),'2/0');
`);
// Reloading after deployment keeps the spent shift, never the unfinished loot.
const interrupted=load();
interrupted.run(`
  for(let n=0;n<13;n++)assert(life.choose('local',n%7,n%2));
  life.contract(2);deployLife();assert(state().run);
`);
const recovered=load(interrupted.run('lifeSave()'));
assert.equal(recovered.run('lifeSave()'),interrupted.run('lifeSave()'),'opening a second tab wrote over a live match');
assert.equal(recovered.run('state().rep'),interrupted.run('state().rep'));
assert.equal(recovered.c.localStorage.getItem(oldKey),profile);
recovered.run(`
  assert(!state().run);assert.equal(token(),'1/14');assert.equal(state().tapes.length,1);
  assert(life.nextWeek());
`);

// The base harness intentionally lacks native dialogs. Enable just this one
// to exercise the primary menu route as well as the quick-play fallback above.
{
  const events = {};
  const game = load(null, (c,el) => {
    const d = el('life72');
    d.open = false;
    d.showModal = () => { assert(!d.open); d.open = true; };
    d.close = () => { d.open = false; events.close?.(); };
    d.addEventListener = (name,fn) => { events[name] = fn; };
    d.contains = b => d.innerHTML.includes(`data-life="${b.dataset.life}"`);
  });
  const d = game.el('life72');
  const screen = name => {
    assert(d.open, 'weekly dialog should be open');
    assert(d.innerHTML.includes(`data-screen="${name}"`), 'missing screen '+name);
  };
  const tap = life => {
    const b = {dataset:{life}};
    assert(d.open && d.contains(b), 'unavailable action '+life);
    events.click({target:{closest:()=>b}});
  };

  game.pressEnter();
  screen('arrival');
  tap('home');
  screen('home');
  tap('eye');
  assert.match(d.innerHTML,/Mắt đảo · Sóng lạ/);
  assert.match(d.innerHTML,/echo72/);
  tap('eye');
  assert.doesNotMatch(d.innerHTML,/Mắt đảo · Sóng lạ/);
  for (const pin of ['mission','job-0','local-0','crew','studio']) {
    assert(d.innerHTML.includes(`data-life="${pin}"`), 'missing island destination '+pin);
    tap(pin);
    tap('home');
  }
  assert.equal(game.run('lifeSave()'),null,'preview wrote a turn to storage');
  d.close();
  game.el('life72Open').click();
  assert(!d.open);
  game.run(`
    deployLife();ldComplete(false);assert.equal(mode,'end');menu();
    assert.equal(token(),'1/0');assert.equal(lifeSave(),null);
    assert(life.contract(1));assert.equal(mode,'board');
    assert(!$('life72').open);deployLife();assert.equal(token(),'1/1');
    ldComplete(false);assert.equal(mode,'end');$('db0').click();
    assert.equal(mode,'menu');assert.equal(token(),'1/1');
  `);
  screen('home');
  d.close();
  game.el('start').click();
  screen('home');
  d.close();
  game.run(`for(let i=1;i<14;i++)assert(life.choose('job',i%5,0))`);
  game.pressEnter();
  screen('radio');
  tap('week');
  screen('arrival');
  tap('home');
  screen('home');
  assert.equal(game.run('token()'),'2/0');
  assert.equal(game.run('state().tapes.length'),1);
}
console.log('PASS main Enter, island previews, quick combat, mission return, resume and next week');
console.log('PASS 2 shifts × 7 days, studio, reload, duplicate taps, preview, quick play, retry and Sunday contract');
