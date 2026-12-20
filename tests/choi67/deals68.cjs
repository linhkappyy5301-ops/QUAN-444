'use strict';

// Exercise the actual menu buttons, gear selection, deployment, rewards and save.
const boot = require('./harness.cjs');

function openBoard(seed, coins, veteran = false) {
  const game = boot(seed);
  game.run(`
    LD.coins = ${coins};
    LD.upgrades[0] = 5; // 170 HP, so neither wound depends on rounding.
    if (${veteran}) { LD.xp = LD_THRESH[6]; LD.completed = 2; }
    ldSave();
    const wallet = ${coins};
    const wound = () => LD.wound68 || 0;
    const saved = () => JSON.parse(localStorage.getItem('qt444-living-v1'));
    const inspect = (risk, previous) => {
      assert.equal(mode, 'board');
      assert(!ldAccepted);
      assert.equal(ldOffers.length, 3);
      const offers = ldOffers.map(({ title, rank, ri, risk68, loss68 }) =>
        ({ title, rank, ri, risk68, loss68 }));
      assert.equal(new Set(offers.map(c => c.title.trim())).size, 3);
      for (const [index, c] of offers.entries()) {
        assert(c.title.trim().length > 0);
        assert.equal(c.risk68, risk);
        assert.equal(c.loss68, [0, 15, 40][risk]);
        assert(LD_RANKS.includes(c.rank));
        assert.equal(c.rank, LD_RANKS[c.ri]);
        if (previous) {
          assert.equal(c.ri, Math.min(6, previous[index].ri + 1), 'raise each slot by one');
          assert(!previous.some(old => old.title === c.title), 'fresh titles on harder roll');
        }
      }
      return offers;
    };
    const harder = (risk, old) => {
      $('harder68').click();
      const offers = inspect(risk, old);
      assert.equal(LD.coins, wallet);
      assert.equal(wound(), 0);
      return offers;
    };
    const deploy = (slot = 1) => {
      const offer = ldOffers[slot];
      $('ldOffer' + slot).click(); assert.equal(mode, 'brief');
      assert.equal(ldContract.title, offer.title);
      $('db0').click(); assert.equal(mode, 'prepare');
      $('db0').click(); assert.equal(mode, 'play'); assert(ldAccepted && !ldRewarded);
      assert.equal(ldContract.title, offer.title);
      assert.equal(ldContract.risk68, offer.risk68);
      assert.equal(q4Challenge().tier, offer.risk68, 'battle uses the selected risk');
      assert.equal(ldContract.loss68, offer.loss68);
    };
  `);
  game.pressEnter();
  game.run(`
    const first = inspect(0);
    assert.equal(LD.coins, wallet);
    assert(!wound());
  `);
  return game;
}

for (const veteran of [false, true]) {
  const { run } = openBoard(444, 113, veteran);
  run(`(() => {
    const second = harder(1, first);
    const third = harder(2, second);
    assert.equal(new Set([...first,...second,...third].map(c=>c.title)).size,9);
    if (${veteran}) assert(third.some(c => c.rank === 'S'), 'exercise rank cap');
    // Harness clicks also invoke handlers on disabled elements.
    $('harder68').click();
    assert.deepStrictEqual(inspect(2), third, 'cannot raise a third time');
    $('ldOffer0').click(); assert.equal(mode, 'brief');
    $('db1').click(); assert.deepStrictEqual(inspect(2), third, 'back keeps the same offers');
    assert.equal(saved().coins, wallet);
    assert.equal(wound(), 0);
  })()`);
}

for (const [risk, funds] of [[0,113], [1,113], [2,113], [2,7]]) {
  const { run, pressEnter } = openBoard(445 + risk, funds);
  run(`
    const risk = ${risk}, loss = [0,15,40][risk], debit = Math.max(0, wallet - loss);
    let row = first;
    for (let level = 1; level <= risk; level++) row = harder(level, row);
    deploy();
    assert.equal(ldContract.risk68, risk);
    assert.equal(LD.coins, wallet, 'no fee to deploy');
    assert.equal(saved().coins, wallet);
    assert.equal(party[active].hp, party[active].maxhp);
    assert.equal(wound(), 0);
    ldComplete(false);
    assert.equal(mode, 'end'); assert(ldRewarded);
    assert.equal(LD.coins, debit); assert.equal(wound(), risk * 10);
    assert.equal(saved().coins, debit);
    assert.equal(ldRead(saved()).wound68 || 0, risk * 10, 'penalty survives a save reload');
    ldComplete(false);
    assert.equal(LD.coins, debit, 'no double charge on repeated loss callback');
    assert.equal(wound(), risk * 10);
    menu();
    selectHero(); Q59Tap.start(); assert(Q59Tap.active);
    assert.equal(wound(), risk * 10, 'practice cannot consume the wound');
    Q59Tap.exit(); menu();
  `);
  pressEnter();
  run(`
    inspect(0);
    assert.equal(wound(), risk * 10, 'looking at the board is free');
    deploy();
    const maxHP = chars[active].hp + LD.upgrades[active] * 7;
    assert.equal(party[active].maxhp, maxHP);
    assert.equal(party[active].hp, maxHP * (100 - risk * 10) / 100);
    assert.equal(wound(), 0); assert(!saved().wound68);
    ldDeploy();
    assert.equal(party[active].hp, maxHP * (100 - risk * 10) / 100);
    ldComplete(false); menu();
  `);
  pressEnter();
  run(`inspect(0); deploy();
    assert.equal(party[active].hp, maxHP, 'third run starts healthy');
    assert.equal(LD.coins, debit);
  `);
}

// Fast-forward combat and movement. Exercise stage goals, gates and the actual win.
{
  const { run } = openBoard(447, 113);
  run(`(() => {
    harder(2, harder(1, first));
    deploy();
    const move = p => Object.assign(player, { x:p.x, y:p.y, z:0, dash:0 });
    for (let i = 0; i < Q4.plan.length; i++) {
      assert.equal(Q4.idx, i);
      for (let frame = 0; frame < 440 && !Q61.canTalk(); frame++) {
        player.inv = 5;
        if (boss && !boss.dead) boss.awake = true;
        update(.04);
        for (const e of enemies) if (!e.dead) hitEnemy(e, 99999, false);
        if (boss && !boss.dead) hitBoss(99999, false);
        if (Q64Meteor.state?.phase === 'hunt') hitEnemy(Q64Meteor.state.entity, 99999, false);
      }
      assert(Q61.canTalk());
      for (const o of specimens) if (!o.got) { move(o); scanCD = 0; scan(); }
      for (const o of crystals) if (!o.got) { move(o); collect(); }
      assert(ldReady());
      move(EXIT); collect();
      if (mode === 'perk') Q4K.api.choose(0);
    }
    assert.equal(mode, 'end'); assert(ldRewarded); assert.equal(LD.completed, 1);
    assert(LD.coins >= wallet + ldContract.coins, 'full reward after a harder win');
    assert.equal(wound(), 0);
    const paid = LD.coins;
    ldComplete(false);
    assert.equal(LD.coins, paid); assert.equal(wound(), 0);
  })()`);
}
console.log('PASS play entry, 3 offers, 2 harder rolls, S cap, brief return, losses, save, one-use wounds and victory');
