'use strict';

const assert = require('node:assert/strict');
const boot = require('./harness.cjs');

function open(reduced) {
  const game = boot(), { c, el, pressEnter } = game;
  const dialog = el('dialog'), grid = el('grid'), skip = el('skip71');
  const query = dialog.querySelector, events = {}, sounds = [];
  dialog.querySelector = key => key === '.ldContractGrid' ? grid : query(key);
  grid.isConnected = skip.isConnected = true;
  skip.remove = () => { skip.isConnected = false; };
  skip.addEventListener = (type, fn) => { events[type] = fn; };
  const play = c.Q59Sound.play;
  c.Q59Sound.play = (id, ...args) => {
    if (['paper','fan','leaf'].includes(id)) sounds.push(id);
    return play(id, ...args);
  };
  c.matchMedia = () => ({ matches: reduced });
  pressEnter();
  return { ...game, grid, events, sounds, html: () => dialog.innerHTML };
}

const { c, run, el, pressEnter, grid, events, sounds, html } = open(false);
assert.match(html(), /CHÚ BẢY.*một khách.*ba lần/);
assert.match(html(), /id="skip71"/);
assert(!grid.classList.contains('deal71'));
const rand = c.Math.random;
let rolls = 0;
c.Math.random = () => { rolls++; return rand(); };
events.animationstart({ animationName: 'deskImpact71' });
pressEnter(); // Skip only. No auto-selection and no cue from a late completion.
events.animationend({ animationName: 'delivery71' });
assert.equal(run('mode'), 'board');
assert(grid.classList.contains('deal71'));
assert.deepEqual(sounds, ['paper','fan']);
assert.equal(rolls, 0);

const photo = /assets\/ban71\/z\d[ab]\.webp/g;
const labels = ['Có kèo nào khó hơn không?', 'Dễ quá vậy, còn kèo nào căng hơn?', 'Hết cỡ rồi, lựa đi!'];
for (const [tier, label] of labels.entries()) {
  if (tier) el('harder68').click();
  const board = run('ldOffers'), before = rolls;
  const photos = html().match(photo);
  assert.equal(photos.length, 3);
  assert(html().includes(label));
  assert.equal(/id="harder68"[^>]*disabled/.test(html()), tier === 2);
  const clues = [];
  for (const [i, offer] of board.entries()) {
    assert.equal(offer.risk68, tier);
    for (let visit = 0; visit < 2; visit++) {
      el('ldOffer' + i).click();
      assert(html().includes(photos[i]));
      const clue = html().match(/class="clue71">Chú Bảy · “([^”]+)”/)[1];
      if (visit) assert.equal(clue, clues[i]);
      else clues.push(clue);
      el('db1').click();
      assert.equal(run('ldOffers'), board);
      assert.deepEqual(html().match(photo), photos);
      assert(!html().includes('id="skip71"'));
    }
  }
  assert.equal(new Set(clues).size, 3);
  assert.equal(rolls, before, 'reading a case must not advance the gameplay RNG');
}
assert(!open(true).html().includes('id="skip71"'));
console.log('PASS Chú Bảy, keyboard skip, reduced motion, 3 risk levels, persistent photos and clues without rerolls');
