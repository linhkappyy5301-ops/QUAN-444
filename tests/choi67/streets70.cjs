'use strict';

const boot = require('./harness.cjs');

// Every card exposes its objective counts, while the full dispatch lives in the file.
// The shared stakes must survive the move from the board to any of the three briefs.
{
  const { run, pressEnter } = boot();
  pressEnter();
  run(`(() => {
    for (const [tier, loss, wound] of [[0,0,0],[1,15,10],[2,40,20]]) {
      if (tier) $('harder68').click();
      const board = $('dialog').innerHTML;
      assert.equal((board.match(/class="mini70"/g) || []).length, 3);
      const terms = tier ? 'Thua −' + loss + ' xu · Lượt sau −' + wound + '% HP' : 'Không phạt';
      assert(board.includes(terms));
      for (const [i, offer] of ldOffers.entries()) {
        assert(!board.includes(offer.desc));
        $('ldOffer' + i).click();
        assert.equal(mode, 'brief');
        const [front, file] = $('dialog').innerHTML.split('<details class="file60">');
        assert(file && file.includes(offer.desc) && !front.includes(offer.desc));
        for (const { label, need } of ldObjective(offer))
          assert(front.includes(label + '</span><b>' + need + '</b>'));
        assert(front.includes(offer.coins + ' XU') && front.includes(offer.xp + ' XP'));
        if (tier) assert(front.includes(terms));
        $('db1').click();
        assert.equal(mode, 'board');
        assert.equal(ldOffers[i].id, offer.id);
      }
    }
  })()`);
}

// Let the F room spawn naturally. Resolve each wave with real lethal hits in
// one tick, so the gap with no live enemies but a pending wave is exercised.
for (let hero = 0; hero < 3; hero++) {
  const { run, pressEnter } = boot();
  run('chosen=' + hero);
  pressEnter();
  run(`(() => {
    const i = ldOffers.findIndex(c => c.rank === 'F' && c.song == null && !c.a5 && !c.dem);
    assert(i >= 0);
    $('ldOffer' + i).click();
    $('db0').click();
    assert.equal(mode, 'prepare');
    $('db0').click();
    assert.equal(mode, 'play');
    assert.equal(active, ${hero});
    assert.equal(Q4.idx, 0);
    let living = false, waiting = false, cleared = false;
    for (let frame = 0; frame < 500 && !cleared; frame++) {
      player.inv = 5;
      update(.035);
      assert(!Q4J.state.stamp);
      if (Q4.spawns.length || enemies.some(e => !e.dead && e.lwSpawn > 0)) continue;
      for (const e of enemies.filter(e => !e.dead)) {
        hitEnemy(e, 99999, true);
        assert(e.dead);
        if (enemies.some(o => !o.dead)) living = true;
        else if (Q4.waves.length || Q4.spawns.length) waiting = true;
        else cleared = true;
        if (cleared) assert.equal(Q4J.state.stamp?.txt, 'LỤM KEY!');
        else assert(!Q4J.state.stamp, 'no premature room clear');
      }
    }
    assert(living && waiting && cleared, 'exercise every clear boundary');
  })()`);
}
console.log('PASS 9 compact offers and briefs, shared penalties, three F leaders, LỤM KEY! only after the last wave');
