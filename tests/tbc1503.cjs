// Tiêu Bản Chiến · dùng trang thật và ví tạm, không gắn vào hồ sơ trên máy.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../11');
const origin = 'http://127.0.0.1';
const entry = origin + '/11/tieu-ban-chien/index.html?fresh=1';

// Đọc font của từng nhóm ký tự đã vẽ, kể cả khi CSS có khai báo fallback.
async function fonts(page, cdp, title, copy) {
  await page.evaluate(() => document.fonts.ready);
  const { root } = await cdp.send('DOM.getDocument');
  for (const [family, selectors] of [['Chu De 1477', title], ['Chu Hem 1477', copy]]) {
    for (const selector of selectors) {
      const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector });
      assert(nodeIds.length, 'Thiếu ' + selector);
      for (const nodeId of nodeIds) {
        const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
        assert(fonts.some(f => f.glyphCount), 'Không thấy chữ ở ' + selector);
        for (const f of fonts) assert(f.isCustomFont && f.familyName === family, selector + ' dùng ' + f.familyName);
      }
    }
  }
}

// Sảnh cuộn dọc. Trong trận, thẻ và nút cần nằm trong màn hình ở cả hai chiều.
async function layout(page, selectors, battle = false) {
  const bad = await page.locator(selectors).evaluateAll((nodes, battle) => nodes.filter(n => {
    const r = n.getBoundingClientRect();
    return !r.width || !r.height || r.left < -1 || r.right > innerWidth + 1 ||
      n.scrollWidth > n.clientWidth + 1 || (battle && (r.top < -1 || r.bottom > innerHeight + 1));
  }).map(n => n.id || n.className || n.innerText), battle);
  assert.deepEqual(bad, [], 'Tràn khung ở ' + page.viewportSize().width + 'px: ' + bad.join(', '));
}

async function run(browser, width, height, mobile, reduce) {
  const page = await browser.newPage({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile,
    reducedMotion: reduce ? 'reduce' : 'no-preference' });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    const file = path.resolve(root, '..' + decodeURIComponent(url.pathname));
    if (url.origin !== origin || !file.startsWith(root + path.sep)) return route.abort();
    if (/\/asset\/replay(1454|1462)\//.test(url.pathname)) errors.push('Tải lại nền sân cũ ' + url.pathname);
    try { await route.fulfill({ path: file }); }
    catch (err) { errors.push(err.message); await route.abort(); }
  });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const hit = selector => page.locator(selector)[mobile ? 'tap' : 'click']();
  const shot = name => process.env.Q444_QA && page.screenshot({ path: path.join(process.env.Q444_QA, 'tbc-' + width + '-' + name + '.png') });
  await page.goto(entry);
  const stage = page.locator('.homeStage444');
  const table = stage.locator('.table1503');
  await fonts(page, cdp, ['.homeTitle444'], ['.homeMoney444', '.homeBack444', '.homeTeamPick444 span',
    '.homeIdentity444 strong', '.homeIdentity444 p', '#arena444', '#arenaNote444', '#arenaStart444 span', '.homeUtility444 button']);
  assert.equal(await table.getAttribute('data-table'), 'ca-phe');
  assert.equal(await stage.locator('.fan1503 .leaf1503:visible').count(), 3);
  assert(await table.evaluate(el => {
    const depth = sel => Number.parseInt(getComputedStyle(el.querySelector(sel)).zIndex, 10) || 0;
    return depth('.view1503') < depth('.desk1503');
  }), 'Ảnh phía sau che mặt bàn');
  const moving = await stage.evaluate(n => n.getAnimations({ subtree: true }).some(a =>
    a.playState === 'running' && a.effect.getComputedTiming().duration > 1));
  assert.equal(moving, !reduce, 'Sai cài đặt giảm chuyển động của nền');
  await shot('sanh');
  const r = await stage.boundingBox();
  await (mobile ? page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2) :
    page.mouse.click(r.x + r.width / 2, r.y + r.height / 2));
  assert(await stage.isVisible(), 'Bấm hình nền tự mở trận');
  const wallet = await page.locator('.homeMoney444').textContent();
  const hands = new Set();
  const views = new Set();
  for (const [team, arena] of [['linh', 'tru-so'], ['dung', 'cho-mu'], ['duy', 'ca-phe']]) {
    await hit('.homeTeamPick444 [data-bo="' + team + '"]');
    assert.equal(await page.locator('.homeTeamPick444 [aria-pressed=true]').getAttribute('data-bo'), team);
    await page.selectOption('#arena444', arena);
    assert.equal(await table.getAttribute('data-table'), arena);
    assert.equal(await page.locator('#arenaStart444').getAttribute('data-ban'), arena);
    await stage.evaluate(n => Promise.all([...n.querySelectorAll('img[src]')].map(img => img.decode())));
    hands.add(await table.locator('.leaf1503 .the .ten').evaluateAll(nodes => nodes.map(n => n.dataset.full).join('/')));
    views.add(await table.locator('.view1503').getAttribute('src'));
    await layout(page, '.homeCinema444,.homeTitle444,.homeTeamPick444 span,.homeIdentity444 strong,.homeIdentity444 p,#arena444,#arenaNote444,#arenaStart444,.homeUtility444 button');
    if (width > height) {
      assert(await page.evaluate(() => {
        const rect = selector => document.querySelector(selector).getBoundingClientRect();
        return rect('.homeIntro444').right <= rect('.homePlay444').left &&
          rect('#arenaStart444').bottom + document.querySelector('.homeCinema444').scrollTop <= innerHeight + 1;
      }), 'Nền đè ô chọn hoặc khuất nút vào trận ở ' + width + '×' + height);
    }
  }
  assert.equal(hands.size, 3, 'Đổi đội nhưng không đổi thẻ xem trước');
  assert.equal(views.size, 3, 'Đổi bàn nhưng không đổi cảnh');
  await hit('.homeUtility444 [data-di=bo]');
  await hit('[data-di=chu]');
  await hit('#arenaStart444');
  await page.waitForSelector('[data-guide]');
  await fonts(page, cdp, [], ['.lessonCopy p', '.lessonButton', '.tay .the .ten', '.het']);
  await layout(page, '.lessonV5,.lessonButton,.tay .the .ten,.het,.menu,.tocUX', true);
  await shot('tap');
  await hit('[data-guide]');
  await hit('[data-guide][aria-label*="BÌNH 2"]');
  await page.waitForSelector('[data-guide][aria-label*="BÁNH"]');
  await hit('[data-thoat]');
  await hit('#roi');
  assert.equal(await page.locator('.homeMoney444').textContent(), wallet);
  assert.equal(await stage.locator('.fan1503 .leaf1503:visible').count(), 3);
  assert.deepEqual(errors, []);
  await page.close();
  console.log('✓ Tiêu Bản Chiến', width + '×' + height, mobile ? 'chạm' : 'chuột', reduce ? 'giảm chuyển động' : 'có chuyển động');
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox', '--mute-audio'] });
  try {
    for (const args of [[390, 695, true, false], [320, 568, true, true], [568, 320, true, false], [844, 390, true, true], [1366, 768, false, false]]) {
      await run(browser, ...args);
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
