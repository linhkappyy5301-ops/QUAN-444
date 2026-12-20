// Quận 444 · 7.7 Sổ hộ khẩu. Playwright + Chromium on the local files.
// Login gate, per-account saves, current-season save adoption, switching, wrong name,
// restart with backup, transfer code, typing safety and daily orders.
'use strict';
const {chromium}=require('playwright');const assert=require('assert');
const {pathToFileURL}=require('node:url');const path=require('node:path');
const U=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../index.html'))).href;
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(U);await p.waitForTimeout(1500);
// pre-existing current-season save: write before first login
await p.evaluate(()=>{LD.coins=999;LD.completed=5;ldSave()});
await p.reload();await p.waitForTimeout(1500);
await p.type('.tk77form input[name=email]','a1@x.vn');await p.fill('.tk77form input[name=name]','An');
await p.keyboard.press('Enter');await p.waitForTimeout(800);
assert.equal(await p.evaluate(()=>mode),'menu','typing triggered menu');
let s=await p.evaluate(()=>({c:LD.coins,n:LD.completed,acc:Q77Acc.account.name}));console.log('A adopt',s);assert.equal(s.n,5);
await p.click('#tk77claim');await p.waitForTimeout(900);
// switch to B
await p.evaluate(()=>Q77Acc.logout());await p.waitForTimeout(1800);
await p.fill('.tk77form input[name=email]','b2@x.vn');await p.fill('.tk77form input[name=name]','Bình');await p.click('.tk77form .tk77go');await p.waitForTimeout(1800);
s=await p.evaluate(()=>({c:LD.coins,n:LD.completed,acc:Q77Acc.account?.name,gate:!!document.querySelector('#tk77gate[open]'),day:!!document.querySelector('#tk77day[open]')}));console.log('B fresh',s);assert.equal(s.n,0);
await p.evaluate(()=>{LD.coins=7;ldSave()});
// back to A via quick button
await p.evaluate(()=>Q77Acc.logout());await p.waitForTimeout(1800);
await p.click('.tk77acc[data-id="a1@x.vn"]');await p.waitForTimeout(1800);
s=await p.evaluate(()=>({c:LD.coins,n:LD.completed,acc:Q77Acc.account.name,streak:Q77Acc.daily.streak}));console.log('A back',s);assert.equal(s.n,5);assert.equal(s.c,1199); // 9.9.9: mốc đăng nhập 1 = 200 xu (2m)
// wrong name for existing email
await p.evaluate(()=>Q77Acc.logout());await p.waitForTimeout(1800);
await p.fill('.tk77form input[name=email]','B2@x.vn');await p.fill('.tk77form input[name=name]','Khác');await p.click('.tk77form .tk77go');await p.waitForTimeout(300);
console.log('err',await p.textContent('.tk77err'));
await p.fill('.tk77form input[name=name]','bình');await p.click('.tk77form .tk77go');await p.waitForTimeout(1800);
s=await p.evaluate(()=>({c:LD.coins,acc:Q77Acc.account.name}));console.log('B back',s);assert.equal(s.c,7);
// reload in same session: no gate
await p.reload();await p.waitForTimeout(1500);
assert.equal(await p.evaluate(()=>!!document.querySelector('#tk77gate[open]')),false);
// restart via settings
await p.evaluate(()=>{document.querySelector('#tk77day[open]')?.close()});
await p.click('#prefs57');await p.waitForTimeout(300);
await p.click('#tk77set [data-a=reset]');await p.waitForTimeout(300);
const yes=await p.$('#tk77yes');const bb=await yes.boundingBox();await p.mouse.move(bb.x+20,bb.y+10);await p.mouse.down();await p.waitForTimeout(2100);await p.mouse.up();await p.waitForTimeout(1800);
s=await p.evaluate(()=>({c:LD.coins,n:LD.completed,acc:Q77Acc.account?.name,bak:!!Q98Save.local.getItem('qt444-tk77-bak:b2@x.vn')}));console.log('B reset',s);assert.equal(s.c,120);
await p.evaluate(()=>{document.querySelector('#tk77day[open]')?.close()});
await p.click('#prefs57');await p.waitForTimeout(300);
assert.ok(await p.$('#tk77set [data-a=undo]'));
// transfer code
const code=await p.evaluate(()=>{LD.coins=4444;ldSave();document.getElementById('settings57').close();Q77Acc.transfer();return document.getElementById('tk77text').value});
console.log('code len',code.length);

assert.ok(code.startsWith('Q444-')&&code.length>200,'transfer code');
// paste the code into another account: hold to confirm, then coins arrive
await p.evaluate(()=>document.getElementById('tk77code').close());
await p.evaluate(()=>Q77Acc.logout());await p.waitForTimeout(1500);
await p.click('.tk77acc[data-id="a1@x.vn"]');await p.waitForTimeout(1500);
await p.evaluate(()=>{document.querySelector('#tk77day[open]')?.close();Q77Acc.transfer()});
await p.fill('#tk77text',code);await p.click('#tk77paste');
const hb=await (await p.$('#tk77paste')).boundingBox();await p.mouse.move(hb.x+20,hb.y+10);await p.mouse.down();await p.waitForTimeout(2300);await p.mouse.up();await p.waitForTimeout(1500);
assert.equal(await p.evaluate(()=>LD.coins),4444,'code import');
// Only unique defeats inside accepted contracts count toward daily orders.
await p.evaluate(()=>{
 document.querySelector('#tk77day[open]')?.close();
 menu();chosen=0;
 ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
 ldAccepted=false;ldDeploy();document.getElementById('doi75Confirm').click();
 document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
});
await p.waitForFunction(()=>mode==='play'&&ldAccepted&&Q4.spec&&!Q4.spec.practice);
await p.evaluate(()=>{
 const D=Q77Acc.daily;
 D.orders=['kill','scan','gem'].map(id=>({id,have:0,done:false}));
 for(let i=0;i<30;i++)Q82.defeat({dead:true,hp:0});
});
const o=await p.evaluate(()=>Q77Acc.daily.orders[0]);assert.ok(o.done&&o.have===25,'kill order '+JSON.stringify(o));
assert.equal(await p.evaluate(()=>LD.coins),4694,'order reward'); // 9.9.9: đơn ngày 250 xu (2,5m)
assert.deepEqual(errs,[]);console.log('PASS accounts, adopt, switch, wrong name, restart+backup, transfer code, daily order');
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
