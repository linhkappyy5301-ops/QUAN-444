// Run with node tests/nhin140.cjs. Does not change local storage or unlock heroes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'../11',f),'utf8');
const expectedVersion=process.env.Q444_VERSION||'14.4.2';
assert.match(expectedVersion,/^14\.\d+\.\d+$/,'Expected release version must be explicit');
for(const file of ['goc.html','index.html']){
 const s=read(file);
 assert.equal(s.match(/<title>QUẬN 444 (14\.\d+\.\d+) · MẮT XANH VÀ MẮT NÂU<\/title>/)?.[1],expectedVersion,file+' version');
 assert.doesNotMatch(s,/epic\/trial\.js|id="trial139"/);
}
assert.doesNotMatch(read('choi/v10-preview.js'),/thu=epic/);
const onEnter=[],flags=new Set();
const g={mode:'play',player:{x:1,y:2},active:0,update(){},draw(){},Q4:{onEnter},
 document:{createElement(){return {}},head:{append(){}},body:{classList:{contains:v=>flags.has(v)}}}};
vm.runInNewContext(read('choi/nhip1393.js'),g);
const n=g.Q1393,t={x:10,y:20};
for(let i=0;i<10;i++){
 g.active=i;g.QEpicFight=i<8?undefined:{state:{form:i===8?'uni':'slime'}};
 for(const fn of onEnter)fn();
 for(let j=0;j<7;j++)n.land(t,4);
 assert.equal(n.groups,1);
 g.update(.10);n.land(t,6);assert.equal(n.groups,2);
 g.update(.10);n.land(t,7);assert.equal(n.groups,2);
 g.update(.43);assert.equal(n.groups,0);
 flags.add('ui57-individualHits');n.land(t,3);assert.equal(n.groups,0);
 flags.clear();
}
g.QEpicFight=undefined;g.active=2;n.land(t,5);g.active=3;g.update(.01);
assert.equal(n.groups,0);
g.mode='pause';assert.equal(n.compact,false);
console.log('14.0 · menu, 10 đội trưởng, chia nhịp, đổi người và tùy chọn tách số đều đạt');
// The player-facing label differs from the stable form and save identifiers.
const packages=[1,2,3].map(i=>read('choi/gom-'+i+'.js')).join('\n');
// Only the migration's old input pattern may contain the previous name.
assert.doesNotMatch(packages.replace(String.raw`/\\bAn & Uni\\b/g`,''),/\b(?:Uni|UNI)\b/);
for(const label of ['An & U Nhi','Gọi U Nhi','Xem U Nhi','U Nhi đọc bài Tarot']){
 assert.ok(packages.includes(label),'Thiếu tên trong bản gom · '+label);
}
assert.ok(read('choi/v27-members.js').includes("key:'anuni'"));
assert.ok(read('choi/epic/actors.js').includes("'uni'"));
console.log('14.0 · tên U Nhi ở Trụ sở, đổi dạng và thông tin Tarot đều đạt');
