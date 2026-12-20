'use strict';

// Reproducible input bot. No teleport, stat edits, forced damage or direct
// stage transitions. Feed commands to the game every five simulation steps.
const boot = require('./harness.cjs');
for (let hero = 0; hero < 5; hero++) {
  const { c, run, pressEnter } = boot();
  let now = 9000;
  c.performance = { now: () => now };
  c.nextFrame = () => { now += 1000 / 30; };
  run('chosen=' + hero);
  pressEnter();
  // Starting from the first board, play a real randomly dealt F contract.
  run(`assert.equal(mode, 'board');assert.equal(ldOffers.length,3);
    $('ldOffer'+ldOffers.findIndex(c=>c.rank==='F'&&c.song==null)).click();
    assert.equal(mode,'brief');$('db0').click();assert.equal(mode,'prepare');$('db0').click();`);
  run(`(() => {
    const leader = active, completed = LD.completed;
    assert.equal(leader, ${hero});
    assert.equal(mode, 'play');
    assert.equal(ldContract.rank, 'F');
    assert.equal(Q4.plan.length, 3);
    const rooms = new Set();
    let transformations = 0;
    function act(t) {
      const p = party[active];
      if (p.hp < .5 * p.maxhp && !ldKitUsed) u4UseKit();
      // Close on targets to avoid repeatedly shooting into distant obstacles.
      const target = targets(player, active ? 210 : 72)[0];
      if (target) {
        u4Cancel();
        for (const i of supports()) if (!supportCD[i]) support(i);
        if (combatHits >= 4 && charge >= 100 && !over && p.hp > 55) {
          overload();
          if (over > 0) transformations++;
        }
        if (!scanCD && dist(player, target) < 112) scan();
        if (active === 0 && !over && !Q444Next.state.cool[1] && p.energy > 33) {
          Q444Next.useSkill(1);
        } else {
          attack();
        }
        return;
      }
      const monster = u4Nearest(enemies.filter(e => !e.dead)) || (boss && !boss.dead && boss);
      const sample = archive.length < Q4.spec.needS && u4Nearest(specimens.filter(s => !s.got));
      const crystal = found < Q4.spec.needC && u4Nearest(crystals.filter(c => !c.got));
      const goal = monster || crystal || sample || (ldReady() && EXIT);
      if (monster && active === 0 && !over && dist(player, monster) < 200 &&
          !Q444Next.state.cool[0] && p.energy > 42 && visible(player, monster)) {
        Q444Next.useSkill(0);
      } else if (sample && goal === sample && dist(sample, player) < 66 && !scanCD) {
        scan();
      } else if (goal && (!U4.path || t % 15 === 0 || goal !== U4.pathGoal)) {
        u4Go(goal);
      }
    }
    for (let t = 0; t < 9000; t++) {
      if (mode === 'perk') {
        Q4K.api.choose(0);
        continue;
      }
      if (mode !== 'play') break;
      rooms.add(Q4.idx);
      if (Q61.fighting()) assert(!Q61.canTalk() && !Q61.showing);
      if (t % 5 === 0) act(t);
      nextFrame();
      update(1 / 30);
    }
    assert.equal(mode, 'end', 'stalled in room ' + (Q4.idx + 1) + ', ' + kills + ' kills');
    assert.equal(LD.completed, completed + 1);
    assert(ldRewarded && LD.coins > 0);
    assert.equal(rooms.size, 3);
    assert(kills >= ldContract.k && kills > 0);
    assert(transformations > 0);
    console.log('PASS', chars[leader].name, 'F, 3 rooms,', kills, 'kills,',
      transformations, '× transformation and reward', party[active].hp, 'HP left', Q4J.state.hits, 'hits taken');
  })()`);
}
