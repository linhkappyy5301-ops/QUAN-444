'use strict';

// Use the actual selectors and deployment pipeline. Each save starts with the
// three original upgrade slots, just like a returning player's profile.
const boot = require('./harness.cjs');

function select(hero) {
  const { c, run, pageEvents, docListeners } = boot();
  c.tapKey = key => {
    for (const type of ['keydown','keyup']) {
      const e = { key, preventDefault(){}, stopImmediatePropagation(){this.halt=true;} };
      for (const fn of [...pageEvents[type] || [], ...docListeners[type] || []]) {
        fn(e);
        if (e.halt) break;
      }
    }
  };
  run(`
    const hero = ${hero}, area = hero < 3 ? 0 : hero - 2;
    const saved = () => ldRead(JSON.parse(localStorage.getItem('qt444-living-v1')));
    const checkText = () => assert.doesNotMatch($('dialog').innerHTML, /undefined|NaN/);
    assert.deepStrictEqual(chars.map(c => c.key), ['duy','dung','linh','thien','khang','ghost']);
    LD = ldRead({upgrades:[2,1,3],coins:170,crystals:4});
    assert.deepStrictEqual(LD.upgrades,[2,1,3,0,0,0]);
    assert.deepStrictEqual(ldRead({upgrades:[2,1,3,4,5]}).upgrades,[2,1,3,4,5,0]);
    if (hero >= 3) {
      ldUpgrade(); checkText();
      $('upgrade-' + hero).click();
      assert.equal(LD.coins,120);
      assert.equal(LD.crystals,2);
      LD = saved();
      assert.equal(LD.upgrades[hero],1);
      assert.deepStrictEqual(LD.upgrades.slice(0,3), [2,1,3]);
      menu();
    }
    $('story60').click(); assert.equal(mode,'select');
    const [inside,outside] = regions72;
    assert.equal(inside.name,'Quận 444'); assert.equal(outside.name,'Ngoài Quận 444');
    assert.deepStrictEqual(inside.zones.map(z => [z.title,z.heroes]),
      [['Trụ sở Xuân Về',[0,1,2]],['Chợ Mối',[3]]]);
    const [sewer,bridge] = outside.zones;
    assert.deepStrictEqual([sewer.title,sewer.sub,sewer.heroes],['Cống ngầm','Vùng hoang vắng',[4]]);
    assert.deepStrictEqual([bridge.title,bridge.sub,bridge.heroes],['Thủ Thiêm','Quận 2',[5]]);
    $('area72-' + area).click();
    assert.equal(chosen,hero < 3 ? 0 : hero);
    assert($('dialog').innerHTML.includes('id="pick' + hero + '"'));
    $('pick' + hero).click(); checkText();
    assert.equal(chosen,hero);
    assert.equal($('pick' + hero).getAttribute('aria-pressed'),'true');
    assert($('read72').innerHTML.includes(chars[hero].name));
    assert.equal($('dacolSkin72').hidden,hero!==5);
    if (hero === 5) {
      assert(Q444Skins.setDacol('bach-kim'));
      assert($('actor72').innerHTML.includes('ghost/bk-idle.webp'));
    }
    const normal = $('actor72').innerHTML;
    $('form72').click(); assert.equal($('job72').textContent,chars[hero].evolution);
    assert.notEqual($('actor72').innerHTML,normal);
    if (hero === 5) assert($('actor72').innerHTML.includes('ghost/bk-evolve.webp'));
    $('form72').click(); assert.equal($('actor72').innerHTML,normal);
    const team = supportsForChosen();
    assert.equal(team.length,2);
    assert(team.every(i => [0,1,2].includes(i)));
    assert.equal(new Set([hero,...team]).size,3);
    if (hero < 3) assert.deepStrictEqual(team,[0,1,2].filter(i => i !== hero));
    $('enterHero').click();
    // Let the real entry controller hold deployment until the skip button.
    document.defaultView = globalThis;
    let film;
    Q69Film.start = props => film = {
      props, skip:document.createElement('button'), root:document.createElement('div'),
      duration:3, frame(){}, stop(){}
    };
    const deploy = () => {
      assert.equal(mode,'board'); checkText();
      assert.equal(ldOffers.length,3);
      $('ldOffer0').click(); assert.equal(mode,'brief'); checkText();
      $('db0').click(); assert.equal(mode,'prepare'); checkText();
      assert($('dialog').innerHTML.includes(chars[hero].name));
      const injury = LD.wound68;
      $('db0').click(); assert.equal(mode,'entry69');
      assert.equal(film.props.hero,hero); assert.strictEqual(film.props.contract,ldContract);
      assert.equal(LD.wound68,injury); assert(!ldAccepted);
      film.skip.click(); assert.equal(mode,'play');
      assert(ldAccepted && !ldRewarded);
      assert.equal(active,hero); assert.equal(chosen,hero);
      assert.deepStrictEqual(supports(),team);
      const lead = party[active];
      assert.equal(lead.maxhp, chars[hero].hp + LD.upgrades[hero] * 7);
      assert.equal(lead.atk, chars[hero].atk + LD.upgrades[hero] * 2);
      assert.equal(lead.hp, Math.round(lead.maxhp * (100 - injury) / 100));
      ldDeploy(); assert.strictEqual(party[active], lead, 'second click cannot redeploy');
      assert(!Q72Duo.hidden() && !Q72Duo.ally);
    };
  `);
  return run;
}

for (let i = 0; i < 3; i++) {
  select(i)(`
    deploy();
    assert.match(Q444Next.skillSpec(1).name, [/Thiết Trảo/, /Đổi dị thể/, /Đổi tinh thể/][hero]);
  `);
}

for (const i of [3,4]) {
  const run = select(i);
  run(`
    $('harder68').click(); deploy();
    const lead = party[hero], thien = hero === 3;
    if (thien) {
      assert(!Q444Next.useSkill(1), 'cannot dive without a target');
      assert.equal(Q444Next.state.cool[1],0);
      assert.equal(lead.energy,100);
    }
    const foe = q4Enemy('mai',player.x + 96,player.y,0);
    Object.assign(foe,{stun:5,hp:2000,max:2000,lwSpawn:0});
    enemies.push(foe);
    const cast = index => {
      const spec = Q444Next.skillSpec(index), energy = lead.energy;
      assert.equal(spec.name, (thien ? ['Ẩn mình','Xuyên ảnh'] : ['Lên đèn','Gọi xác'])[index]);
      tapKey(index ? 'v' : 'r');
      assert.equal(lead.energy,energy - spec.cost);
      assert.equal(Q444Next.state.cool[index],spec.cd);
      assert(!Q444Next.useSkill(index));
      assert.equal(lead.energy,energy - spec.cost, 'cooldown cannot consume energy twice');
    };
    if (thien) { cast(0); assert(Q72Duo.hidden()); }
    let shot;
    for (let f=0; f<90 && foe.hp===foe.max; f++) {
      if (!shot) attack(true); // hold through the cloak's startup animation
      update(1/60);
      shot ||= projectiles.find(p => p.duo === hero);
    }
    assert.equal(shot?.type, thien ? 'knife' : 'moth');
    assert(foe.hp < foe.max && (thien ? foe.marked : foe.curse72) > 0);
    assert(!Q72Duo.hidden());
    const hp = foe.hp;
    if (!thien) { cast(0); assert(!foe.curse72, 'lamp consumes the curse'); }
    cast(1);
    assert(thien ? !Q72Duo.ally : Q72Duo.ally);
    for (let f=0; f<30 && foe.hp===hp; f++) update(1/60);
    assert(foe.hp < hp);
    for (const [slot,mate] of team.entries()) {
      tapKey(String(slot+1)); tapKey(String(slot+1));
      assert(supportCD[mate]>0);
      assert.equal(summons.filter(s => s.i===mate).length,1);
    }
    charge=100; combatHits=3; overload(); assert.equal(over,0);
    combatHits=4; tapKey('q'); assert(over>0 && !charge && !combatHits);
    // Step through evolution recovery. The lantern fans three moths, while a
    // single evolved knife jumps from its first victim to another enemy.
    Object.assign(foe,{x:player.x+84,y:player.y,stun:4});
    const second = q4Enemy('mai',player.x+126,player.y,1);
    Object.assign(second,{stun:4,lwSpawn:0});
    enemies.push(second);
    let fan = [];
    for (let f=0; f<120 && !fan.length; f++) {
      attack(true); update(1/60);
      fan = projectiles.filter(p => p.duo===hero && p.evo);
    }
    assert.equal(fan.length,thien ? 1 : 3);
    draw(gameTime);
    if (thien) {
      for (let f=0; f<30 && second.hp===second.max; f++) update(1/60);
      assert(second.hp < second.max);
    }
    assert(Number.isFinite(lead.hp) && Number.isFinite(lead.energy));
    for (let hit=0; hit<15 && mode==='play'; hit++) { player.inv=0; hurt(999); }
    assert.equal(mode,'dying');
    Q4J.state.dieT=1.15; draw(gameTime);
    assert.equal(mode,'end'); assert.equal(lead.hp,0);
    ldComplete(false); checkText();
    assert.equal(saved().coins,105); assert.equal(saved().wound68,10);

    // Swapping in practice must clear the cloak or ally and preserve the wound.
    menu(); selectHero(); Q59Tap.start(); assert(Q59Tap.active);
    assert.equal(active,hero); assert(Q444Next.useSkill(thien ? 0 : 1));
    assert(thien ? Q72Duo.hidden() : Q72Duo.ally);
    tapKey('3'); assert.equal(active,0);
    assert(!Q72Duo.hidden() && !Q72Duo.ally);
    tapKey(String(hero+3)); assert.equal(active,hero);
    Q59Tap.exit(); assert.equal(mode,'select');
    assert.equal(saved().wound68,10);
    $('enterHero').click(); deploy(); assert.equal(saved().wound68,0);
    assert(!over && !combatHits);

    // Resolve waves quickly, then pass through real objective checks and gates.
    const move = p => Object.assign(player,{x:p.x,y:p.y,z:0,dash:0});
    for (let room=0; room<Q4.plan.length; room++) {
      assert.equal(Q4.idx,room); assert.equal(active,hero);
      for (let f=0; f<440 && !Q61.canTalk(); f++) {
        player.inv=5;
        if (boss && !boss.dead) boss.awake=true;
        update(.04);
        for (const e of enemies) if (!e.dead) hitEnemy(e,99999,false);
        if (boss && !boss.dead) hitBoss(99999,false);
        if (Q64Meteor.state?.phase==='hunt') hitEnemy(Q64Meteor.state.entity,99999,false);
      }
      assert(Q61.canTalk());
      if (Q4J.state.stamp) assert(Q4J.state.stamp.txt?.trim(), 'room clear line must fit the leader');
      for (const s of specimens) if (!s.got) { move(s); scanCD=0; scan(); }
      for (const c of crystals) if (!c.got) { move(c); collect(); }
      assert(ldReady()); move(EXIT); collect();
      if (mode==='perk') Q4K.api.choose(0);
    }
    assert.equal(mode,'end'); assert(ldRewarded); checkText();
    const paid = saved().coins;
    assert(paid > 105);
    ldComplete(true); ldComplete(false);
    assert.equal(saved().coins,paid); assert.equal(saved().completed,1);
    assert.equal(saved().upgrades[hero],1);
  `);
}
select(5)(`
  deploy();
  assert.deepStrictEqual(team,[0,2]);
  assert.equal(Q444Next.skillSpec(0).name,'Mất Sóng');
  assert.equal(Q444Next.skillSpec(1).name,'Siết Bóng');
  assert(!Q444Next.useSkill(1), 'binding requires a fang mark');
  assert(Q444Next.useSkill(0));
  assert(player.dash>0 && QGhost.veil>0);
  draw(gameTime);
  charge=100; combatHits=4; overload();
  assert(over>0 && summons.some(s=>s.i===0));
  draw(gameTime);
  assert(Q444Skins.setDacol('original'));
  draw(gameTime);
`);
console.log('PASS 6 leaders, original teams, legacy saves, new skills, Dacol skins, practice, deployment and single settlement');
