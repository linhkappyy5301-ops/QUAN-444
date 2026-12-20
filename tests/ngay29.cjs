// Run with node tests/ngay29.cjs. No browser, network, or profile required.
'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,'..','choi',n),'utf8');
const source=['story444.js','life72-data.js','beats61.js','bang29.js','ngay29.js'];
let now=300;
class Node29 {
 constructor(){this.parts={};this.children=[];this.dataset={}}
 querySelector(k){
  if(k==='[data-primary]')return this.children.find(x=>Object.hasOwn(x.dataset,'primary'));
  return this.parts[k]??=new Node29();
 }
 append(child){child.parentElement=this;this.children.push(child)}
 get firstElementChild(){return this.children[0]}
 addEventListener(){}
 replaceChildren(){this.children.forEach(x=>x.parentElement=null);this.children=[]}
 showModal(){this.open=true}
 close(){this.open=false}
 focus(){}
 setAttribute(){}
}
function boot(saved){
 const s=JSON.parse(JSON.stringify(saved)),body=new Node29();
 let hits=0,committed;
 const ctx={mode:'menu',ldContract:{},LD:{completed:23},console,document:{body,getElementById(){return null},createElement:()=>new Node29()},
  ldOffers:[],ldRoll:()=>[{},{}],ldHQ(){},update(){},areaTime:8,clearKeys(){},addEventListener(){},performance:{now:()=>now},
  Q29Burst:{ready:()=>true,begin(fn){hits++;fn({applied:true,civilians:7});return true}}};
 ctx.window=ctx;
 vm.createContext(ctx);
 for(const file of source)vm.runInContext(read(file),ctx,{filename:file});
 const q=ctx.Q29,box=body.firstElementChild,actions=box.querySelector('nav');
 q.bind(()=>s,()=>{committed=JSON.stringify(s);return true},()=>{});
 assert.equal(q.read(),s);assert.equal(committed,undefined);
 assert.equal(ctx.BEATS61.length,4);assert(ctx.BEATS61.every(b=>b.length===3&&b.every(v=>v.actions.length===2)));
 for(const c of ctx.Q72Days.chapters){assert.equal(c.days.length,7);assert.equal(c.nights.length,7);assert.equal(c.broadcast.length,3)}
 function click(label){
  const b=actions.children.find(b=>b.textContent===label);assert(box.open&&b,'Missing button '+label);
  now+=210;b.onclick();
 }
 function play(k){
  const [title,lines]=ctx.Bang29[k];
  assert.equal(box.querySelector('h2').textContent,title);
  for(let i=0;i<lines.length;i++){
   assert.equal(box.querySelector('p').textContent,lines[i][1]);
   click(i===lines.length-1?'Xong':'Tiếp');
  }
 }
 return {s,q,ctx,box,click,play,hits:()=>hits,save:()=>JSON.parse(committed)};
}
const old={week:6,slot:10,run:false,items:['áo cũ'],art:2,tapes:[{week:5,ending:0}],bonds:{hero1:7}};
let t=boot(old);
t.q.arrive();t.click('Để sau');assert.deepEqual(t.s,old);
t.q.open();t.click('Hẹn tuần tới');assert.equal(t.q.state().start,7);assert.equal(t.q.active(),false);
assert.equal(t.q.start(),false);assert.equal(t.q.index(),0);
t=boot(t.save());assert.deepEqual(t.s.items,old.items);assert.deepEqual(t.s.bonds,old.bonds);assert.deepEqual(t.s.tapes,old.tapes);
Object.assign(t.s,{week:7,slot:0});t.q.arrive();t.play('roll');
assert.equal(t.q.active(),true);assert(!t.box.open);
t.ctx.Q4S.remember(0,2,1);assert.equal(t.q.state().trail.length,1);
t.s.week++;t.q.arrive();t.play('ferry');assert.equal(t.q.index(),1);
t.s.week++;t.q.arrive();t.play('radio');
const before=t.save();assert.equal(t.q.finish('pass'),false);
t.ctx.mode='play';t.ctx.update();assert(!t.box.open,'Quick play entered story');
t.s.run=true;t.s.slot=2;t.ctx.update();assert.equal(t.ctx.mode,'dialog29');
t.play('siege');t.play('after');assert.equal(t.ctx.mode,'play');assert.equal(t.hits(),1);assert.equal(t.q.pop(),4437);
t.ctx.update();assert.equal(t.hits(),1);t.s.run=false;t.ctx.mode='menu';t.q.arrive();assert(!t.box.open);
t.s.slot++;t.q.arrive();t.play('truth');assert.equal(t.q.next(),'');
const snap=t.save();t.q.open();t.click('Còn người dưới sân');t.play('siege');t.click('Đóng');assert.deepEqual(t.save(),snap);
const fallback=boot(before);fallback.s.slot=14;assert(fallback.q.pending());
fallback.q.arrive();for(const name of ['siege','after','truth'])fallback.play(name);assert(!fallback.q.pending());assert.equal(fallback.q.pop(),null);
for(const end of ['pass','erase','stay']){
 t=boot(snap);t.s.week++;t.s.slot=0;t.q.arrive();t.play('last');
 assert.equal(t.ctx.ldRoll()[0].a5,'fin');
 t.s.slot=14;t.s.run=true;t.q.arrive();assert(!t.box.open);assert(!t.q.pending());
 if(end!=='stay')t.q.victory();
 t.s.run=false;assert(t.q.pending());t.q.arrive();
 if(end!=='stay'){
  t.click('Giải tỏa');t.click('Quay lại');assert(!t.q.state().end);
  if(end==='pass'){t.click('Chuyền máy');t.click('Trao máy')}
  else {t.click('Giải tỏa');t.click('Xác nhận giải tỏa')}
 }
 t.play(end);assert(!t.q.pending());assert.equal(t.q.state().end,end);assert(!t.q.active());
 const restored=boot(t.save());restored.q.arrive();assert(!restored.box.open);assert(!restored.q.finish('pass'));
 assert.equal(restored.q.pop(),end==='erase'?0:4437);
}
console.log('OK · existing calendar, opt-in, encounter, replay, deadline, interruption, three endings');
