// Ảnh thẻ, bình và dị thể đã nở phải cùng loài. Chỉ dùng ví thử.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../11');
const origin = 'http://127.0.0.1';

async function run(browser, width, height) {
  const page = await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    const file = path.resolve(root, '..'+decodeURIComponent(url.pathname));
    if (url.origin !== origin || !file.startsWith(root + path.sep)) return route.abort();
    if (url.pathname.endsWith('/q444/foe-vo.png')) errors.push('Ảnh Vồ Mái Tôn cũ');
    try { await route.fulfill({path:file}); }
    catch (err) { errors.push(err.message); await route.abort(); }
  });
  await page.addInitScript(() => {
    const prefix = 'mvs-trial-binh/q98/';
    localStorage.setItem(prefix+'qt444-tk77-v1', JSON.stringify({cur:'khach'}));
    localStorage.setItem(prefix+'qt444-living-v1', JSON.stringify({coins:311066}));
  });

  const ready = () => page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  const shot = name => process.env.Q444_QA && page.screenshot({path: path.join(process.env.Q444_QA, 'binh-'+width+'-'+name+'.png')});
  const checkArt = async (selector, name, folder='the') => {
    const src = await page.locator(selector).evaluate(async img => {
      await img.decode();
      return new URL(img.src).pathname;
    });
    assert.equal(src, '/11/tieu-ban-chien/asset/'+folder+'/'+name+'.webp', selector);
  };
  async function checkLabels(selector) {
    const issues = await page.locator(selector).evaluateAll(labels => labels.filter(el => {
      if (!el.offsetWidth) return false;
      const rect = el.getBoundingClientRect();
      return rect.left < -1 || rect.right > innerWidth + 1 ||
        el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2 ||
        el.classList.contains('ten') && el.dataset.full !== el.textContent;
    }).map(el => [el.className,el.innerText]));
    assert.deepEqual(issues, [], width+'px '+selector);
  }

  await page.goto(origin+'/11/tieu-ban-chien/index.html?trial=binh');
  for (const [team,arena,hero,rival] of [['linh','tru-so','tre','ret'],['dung','cho-mu','nhan','guong'],['duy','ca-phe','foe-vo','bat']]) {
    await page.locator('.homeTeamPick444 [data-bo="'+team+'"]').tap();
    await page.selectOption('#arena444', arena);
    await ready();
    await checkArt('.near1503 .sample1503',hero);
    await checkArt('.far1503 .sample1503',rival);
    await checkArt('.live1503 .actor1503',hero);
    await checkArt('.leaf1503:last-child .the img.t',hero,'tranh');
    await checkLabels('.fan1503 .ten,.homeMoney444,.homeIdentity444 p,#arenaNote444');
    await shot(team);
  }
  await page.locator('#arenaStart444').tap();
  const guide = page.locator('[data-guide]');
  for (let step=0; step<13; step++) {
    await guide.waitFor();
    await ready();
    const action = await guide.getAttribute('aria-label');
    if ([0,2,5,9].includes(step)) await shot(step);
    await checkLabels('.hud strong small,.hudSide444,.lessonV5>header,.lessonButton,.lessonCopy,.lanc,.nth0 .hoat,.tag[data-full],.con .tag [data-full]');
    if (step<9) await checkLabels('.tay .ten');
    if (step===2) await checkArt('[data-cho="o:0:1"] .v .q','foe-vo');
    if (step===4) await checkArt('[data-cho="o:0:0"] .v .q','banh-mi-rang');
    if (step===9) await checkArt('.con0 .q[src$="/foe-vo.webp"]','foe-vo');
    await guide.tap();
    if (step===12) break;
    await page.waitForFunction(last => {
      const next = document.querySelector('[data-guide]')?.getAttribute('aria-label');
      return next && next!==last;
    }, action);
  }
  // Một vài lượt đánh tay còn lại sau nút hướng dẫn cuối.
  for(let beat=0; beat<10; beat++) {
    const next=page.locator('#ve,#vongtiep,.dau.xong [data-het]:enabled');
    await next.first().waitFor();
    if (await page.locator('#ve').isVisible()) break;
    if (await page.locator('#vongtiep').isVisible()) {
      await page.locator('#vongtiep').tap();
      break;
    }
    await page.locator('[data-het]').tap();
  }
  await page.locator('#ve').tap();
  await page.locator('.homeStage444').waitFor();
  assert.deepEqual(errors, []);
  await page.close();
  console.log('✓', width+'×'+height, '3 bộ thẻ, 2 bình, 7 bước hướng dẫn và tạo hình ra sân');
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  try {
    for (const [w,h] of [[320,568],[355,635],[568,320],[667,375]]) await run(browser,w,h);
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode=1; });
