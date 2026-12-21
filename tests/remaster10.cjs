// Run: node tests/remaster10.cjs. No browser, assets, network or player profile.
// The nine original suites run from a throwaway tree. Eight load the preview
// as index.html, while the calendar suite imports its source files directly.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const src = path.join(root,'choi');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const original = read('index.html'), preview = read('play10.html');
const additions = file => /^v10-/.test(file);
const scripts = html => Array.from(html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi),m=>m[1]);
const sheets = html => Array.from(html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*href="([^"]+)"/gi),m=>m[1]);
const ids = html => Array.from(html.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
const fileName = file => file.split('?')[0];
function compare(page, privateArt) {
 const js = scripts(page), css = sheets(page);
 assert.match(page,/<base href="\.\/choi\/">/);
 assert.deepEqual(ids(page), ids(original), 'Existing element IDs and order must match');
 assert.deepEqual(js.filter(f=>!additions(f)), scripts(original), 'Original script order must match');
 assert.deepEqual(css.filter(f=>!additions(f)), sheets(original), 'Original stylesheet order must match');
 assert.equal(fileName(js[0]),'v10-preview.js','Storage isolation must run first');
 assert.equal(page.match(/<script\b[^>]*>/gi).length, js.length, 'Unexpected inline script');
 assert.equal(page.match(/<script\b[^>]*v10-preview\.js[^>]*>/i)[0].includes('data-art'), privateArt);
 assert.equal(page.includes('v10-private/'), privateArt);
 for (const file of [...js,...css]) {
   const key = fileName(file);
   assert.match(key,/^[\w./-]+$/);
   assert(!key.includes('..')&&!key.startsWith('/'));
   assert(fs.statSync(path.join(src,key)).isFile(),key);
 }
 const extras=js.filter(additions).map(fileName);
 assert.equal(new Set(extras).size, extras.length, 'Duplicated script');
 for (const key of extras) new vm.Script(read('choi/'+key),{filename:key});
 console.log(privateArt?'private':'public',scripts(original).length,'original scripts,',sheets(original).length,'stylesheets,',ids(page).length,'IDs,',extras.length,'preview scripts');
}
compare(preview,false);
if (fs.existsSync(path.join(root,'Duy-10.html'))) compare(read('Duy-10.html'),true);

// Simulate real window accessors independently of the game suites' mock DOM.
// The pre-existing persistent stores must never be read, cleared or written.
function bootstrap(art,locked=false) {
 const touched=[], classes=new Set(), attrs=new Set();
 let url,stopped=false,warning='';
 const win = {};
 for (const key of ['localStorage','sessionStorage']) {
   Object.defineProperty(win,key,{configurable:!locked,get(){touched.push(key);throw Error('Unexpected access to persistent data')}});
 }
 win.stop=()=>{stopped=true};
 const document = {defaultView:win,currentScript:{hasAttribute:name=>name==='data-art'&&art},
   documentElement:{classList:{add:x=>classes.add(x)},setAttribute:k=>attrs.add(k)},
   open(){},write:s=>{warning+=s},close(){}};
 const location=new URL('https://example.test/preview.html?token=fake&touch=1');
 vm.runInNewContext(read('choi/v10-preview.js'), {window:win,document,location,URLSearchParams,
   history:{replaceState(a,b,next){url=next}}},{filename:'v10-preview.js'});
 assert.deepEqual(touched,[]);
 if (locked) {
   assert(stopped&&warning&&!win.V10Preview,'Unsafe launch should stop before game scripts');
   return;
 }
 assert(!stopped&&win.V10Preview&&classes.has('preview10'));
 assert.equal(win.V10Private,art);
 assert.equal(attrs.has('data-masters'),art);
 assert.equal(url,'/preview.html?khach=1&touch=1');
 const a=win.localStorage,b=win.sessionStorage;
 assert.equal(a.length,0);assert.equal(b.length,0);
 a.setItem('qt444-living-v1',444);
 assert.equal(a.getItem('qt444-living-v1'),'444');
 assert.equal(b.getItem('qt444-living-v1'),null);
 b.setItem('trial','yes');a.clear();assert.equal(b.key(0),'trial');
 b.removeItem('trial');assert.equal(b.length,0);
 a.setItem('trial','discard on reload');
 assert.deepEqual(touched,[]);
}
bootstrap(false);bootstrap(true);bootstrap(false);bootstrap(false,true);
console.log('Storage: isolated, fresh on reload, closed on failure');
const ctx = {document:{}};
vm.runInNewContext(read('choi/v10-world.js'),ctx,{filename:'v10-world.js'});
const {palette}=ctx.V10World;
const samples={lanh:'ice',da88:'ice',ong:'drain',cho:'bazaar',lo81:'foundry',kenh:'tide',
 doc:'rain',thanchet:'eclipse',do99_king:'orchard',bong88:'dawn',unknown:'alley',bai_saobang_2:'foundry'};
const hues = new Set();
for (const [id,family] of Object.entries(samples)) {
 const p=palette(id);
 assert.equal(p.name,family,id);
 for (const k of ['ink','bounce','glass','rust','sky']) assert.match(p[k],/^#[a-f\d]{6}$/i);
 hues.add(p.sky);
}
assert.equal(hues.size,10);
const rgb=x=>x.slice(1).match(/../g).map(v=>parseInt(v,16));
const [coldR,,coldB]=rgb(palette('lanh').bounce),[hotR,,hotB]=rgb(palette('lo81').bounce);
assert(coldB>coldR && hotR>hotB, 'Cold and hot zones must retain their own light');
console.log('Palettes:',Object.keys(samples).length,'theme samples,',hues.size,'distinct skies');
const cases=['ngaytuan992','gia995','boss997','combat992','rank992','ap-luc992','thu-thach993','thu-thach995','thu-thach994'];
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'q444-review-'));
try {
 const games=path.join(dir,'choi'),tests=path.join(dir,'tests');
 fs.mkdirSync(games);fs.mkdirSync(tests);
 fs.writeFileSync(path.join(dir,'index.html'),preview);
 for(const file of scripts(preview).map(fileName)){
   const dest=path.join(games,file);
   fs.mkdirSync(path.dirname(dest),{recursive:true});
   fs.copyFileSync(path.join(src,file),dest);
 }
 for(const name of cases) fs.copyFileSync(path.join(__dirname,name+'.cjs'),path.join(tests,name+'.cjs'));
 const failures=[];
 for(const name of cases) {
   const r=spawnSync(process.execPath,[path.join(tests,name+'.cjs')],{cwd:dir,encoding:'utf8',timeout:120000});
   if (r.status!==0) {
     failures.push(name);console.error(name,r.error||r.stderr||r.stdout);
   } else console.log('PASS',name,r.stdout.trim().split('\n').at(-1));
 }
 assert.deepEqual(failures,[],'Regression suite failed');
 console.log('PASS',cases.length,'isolated game suites');
} finally {
 fs.rmSync(dir,{recursive:true,force:true});
}
