'use strict';

// Route integration test. Fast-forward combat with damage calls, but use
// ordinary scans, pickups, gates, perk choices and the game's own rewards.
const { run } = require('./harness.cjs')();
run(`(() => {
  const lengths = { F: 3, E: 3, D: 4, C: 4, B: 4, A: 5, S: 5 };
  const warnings = {
    chase: ['line'], flood: ['ring'], cross: ['line', 'line'],
    signal: ['fan'], embers: ['circle', 'circle', 'circle'],
  };
  const tested = new Set(), bosses = new Set();
  let ordinary = 0, songs = 0, rooms = 0;
  const move = point => Object.assign(player, { x: point.x, y: point.y, z: 0, dash: 0 });

  function checkWarning(room) {
    if (room.boss || room.song != null || tested.has(room.pattern)) return;
    for (let tick = 0; tick < 200 && !Q67Threat.count; tick++) {
      const e = enemies.find(e => !e.dead);
      if (e) move(freeNear(e.x + 28, e.y));
      player.inv = .3;
      update(.04);
    }
    assert(Q67Threat.active && Q61.fighting() && !Q61.canTalk(), room.pattern);
    const cues = Q4B.fx.filter(f => f.room67 && !f.done);
    assert.deepStrictEqual(cues.map(f => f.shape), warnings[room.pattern]);
    assert(cues.every(f => !f.hot && f.t > 0 && f.dmg > 0), 'warning before damage');
    tested.add(room.pattern);
    move(START);
  }

  function enterAndClear(order, i) {
    const s = Q4.spec, last = i === lengths[order.rank] - 1;
    const label = [order.rank, order.zone, order.title, i + 1, s.theme].join(' / ');
    rooms++;
    assert.equal(mode, 'play', label);
    assert.strictEqual(Q4.plan[i], s, label);
    assert.equal(Q4.idx, i);
    assert.equal(s.i, i);
    assert.equal(s.n, lengths[order.rank]);
    assert.equal(!!boss, !!order.boss && last, label);
    assert.equal(Q67Threat.count, 0);
    assert(!ldReady() && !q4StageClear() && !Q61.canTalk(), label);
    const stops = [EXIT, ...crystals, ...specimens, ...heals];
    assert(q4Reach(stops.map(p => [p.x, p.y])), 'unreachable pickup or gate ' + label);
    assert(u4FindPath(player, EXIT)?.length, 'navigation to gate ' + label);
    if (order.song != null) {
      const song = Q4B.SONGS[order.song];
      assert.equal(s.song, order.song);
      if (last) {
        assert.equal(s.theme, 'bai_' + song.id + '_2');
        assert.equal(boss.song, order.song);
        assert.equal(boss.name, song.boss);
        assert.equal(boss.action, 'song');
        bosses.add(boss.name);
      }
    }
    move(EXIT);
    collect();
    assert.equal(mode, 'play', label);
    assert.strictEqual(Q4.spec, s, 'gates stay closed while fighting');
    move(START);
    draw(.05);
    checkWarning(s);
    const priorKills = kills;
    for (let t = 0; t < 420 && !Q61.canTalk(); t++) {
      player.inv = 5;
      if (boss && !boss.dead) boss.awake = true;
      update(.04);
      for (const e of enemies) if (!e.dead) hitEnemy(e, 99999, false);
      if (boss && !boss.dead) hitBoss(99999, false);
      if (Q64Meteor.state?.phase === 'hunt') hitEnemy(Q64Meteor.state.entity, 99999, false);
    }
    assert(Q61.canTalk(), 'safe room after combat ' + label);
    if (!s.boss) assert(kills - priorKills >= s.kill, 'missing wave ' + label);
    for (const sample of specimens) {
      if (sample.got) continue;
      move(sample);
      scanCD = 0;
      scan();
      assert(sample.got, 'scan ' + label);
    }
    for (const crystal of crystals) {
      if (crystal.got) continue;
      move(crystal);
      collect();
      assert(crystal.got, 'pickup ' + label);
    }
    assert(q4StageClear() && ldReady(), 'gate ready ' + label);
    assert(!ldRewarded);
    move(EXIT);
    collect();
    if (mode === 'perk') Q4K.api.choose(0);
    assert.equal(mode, last ? 'end' : 'play', 'gate transition ' + label);
    assert.equal(Q4B.errs.length, 0, Q4B.errs.join(' | '));
  }

  function finishOrder(order) {
    const completed = LD.completed, total = lengths[order.rank];
    chosen = completed % 3;
    ldBrief(order);
    ldDeploy();
    assert.equal(mode, 'play');
    assert.equal(Q4.plan.length, total);
    for (const key of ['theme', 'pattern']) {
      const ids = Q4.plan.map(s => s[key]);
      assert(ids.every(Boolean) && new Set(ids).size === total, 'repeated ' + key + ' in ' + order.title);
    }
    assert(Q4.plan.every(s => warnings[s.pattern] && Q4_THEMES[s.theme]));
    for (let i = 0; i < total; i++) enterAndClear(order, i);
    assert.equal(LD.completed, completed + 1);
    assert(ldRewarded);
    const coins = LD.coins;
    finish(true);
    assert.equal(LD.coins, coins, 'duplicate payment');
    menu();
  }

  // Draw actual contracts, retaining one per district and an extra B3 boss.
  for (const [ri, rank] of LD_RANKS.entries()) {
    LD.xp = LD_THRESH[ri];
    const offers = new Map(), count = rank === 'S' ? 5 : 4;
    for (let i = 0; i < 500 && offers.size < count; i++) {
      const c = ldMake(rank, i);
      offers.set(c.boss ? 'B3' : c.zone, c);
    }
    assert.equal(offers.size, count);
    for (const order of offers.values()) {
      finishOrder(order);
      ordinary++;
    }
  }
  assert.equal(tested.size, Object.keys(warnings).length);
  assert.equal(Q4B.SONGS.length, 9);
  LD.xp = LD_THRESH[6];
  for (let i = 0; i < Q4B.SONGS.length; i++) {
    const song = Q4B.contract(i);
    assert.equal(song.rank, 'S');
    finishOrder(song);
    songs++;
  }
  assert.equal(bosses.size, songs);
  console.log('PASS', ordinary, 'ordinary contracts,', songs, 'song bosses,', rooms,
    'rooms,', tested.size, 'attack patterns, accessible gates and one payout per run');
})()`);
