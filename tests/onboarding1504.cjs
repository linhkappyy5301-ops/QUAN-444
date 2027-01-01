// 15.0.4: guidance reads real progression; only one next action.
// Test disposable fixtures, not claims of gameplay completion or rewards.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../11/choi/dan144.js'),'utf8');
const featureCode=source.slice(source.indexOf(' // ---- Nhà thám hiểm'),source.indexOf(' const pathBar='));
const guide=fs.readFileSync(path.join(__dirname,'../11/choi/huongdan78.js'),'utf8');
const places=fs.readFileSync(path.join(__dirname,'../11/choi/dan-duong1473.js'),'utf8');
const priority=fs.readFileSync(path.join(__dirname,'../11/choi/uu-tien991.js'),'utf8');
function fixture({completed=0,unlocked=[0],review={},garden={},ben={},bike=false,coins=120,food=false,rice=0,stallReady=false,stallOpened=false,card={}}={}){
 const LD={completed,coins,crystals:0,ben444:ben,tbc1500:{cards:card}};
 const G={Q75:{main:0,unlocked:i=>unlocked.includes(i),condition:i=>'Mời '+i,progress:i=>'0/2 · kèo'},
 QReview444:{snapshot:()=>review},QBen444:{snapshot:()=>garden},QDo99:{state:{stage:2}},
 QPho143:{read:()=>[food?{id:'food',lv:1}:null],shops:[{id:'food',cost:120}]},Q72Life:{deliveries:()=>rice},QBike99:{owned:()=>bike,price:()=>140000},
 QQuan1500:{ready:stallReady,opened:stallOpened,N:{least:3}}};
 const ctx=vm.createContext({G,LD,store:{getItem:()=>null},exploring:()=>true});
 vm.runInContext(featureCode+'\nthis.snapshot=()=>features();this.next=()=>nextFeature();this.current=()=>task();',ctx);
 function get(id){return ctx.snapshot().find(o=>o.id===id)}
 return {get,next:ctx.next,current:ctx.current,LD};
}
let n=0;const test=(name,fn)=>{fn();console.log('PASS',++n,name)};
test('first two wins are one clear action, never blocked by management',()=>{
 const a=fixture();assert.equal(a.next().id,'keo');assert.equal(a.current().action,'kham:mission');
 const b=fixture({completed:1,stallReady:true});assert.equal(b.next().id,'nv2');
});
test('a ready stall bridges the hunt and a citizen job once Linh joins',()=>{
 const x=fixture({completed:2,unlocked:[0,2],stallReady:true});
 assert.equal(x.next().id,'sap');assert.equal(x.current().action,'kham:job-quan');assert.match(x.current().advice,/kèo săn sau/);
 const y=fixture({completed:2,unlocked:[0,2],stallReady:false});assert.equal(y.next().id,'nv1');assert.equal(y.get('sap').available,false);
});
test('opening delivery or any other construction is not proof of completing a paid job',()=>{
 const x=fixture({review:{shipper:{phase:'plan',log:[{n:0}]}},food:true});
 assert.equal(x.get('com').done,false);assert.equal(x.get('com').available,false);assert.equal(x.get('pho').done,true);
 const y=fixture({review:{shipper:{phase:'receipt',log:[{n:2}]}},bike:true});
 assert.equal(y.get('com').done,true);
});
test('opening Bơm 08 / striking a vein does not count until its ore is picked up',()=>{
 for(const ore of [[0,0,0],[1,0,0],[2,0,0]])assert.equal(fixture({review:{mine:{ore}}}).get('bom').done,false);
 const x=fixture({review:{mine:{ore:[3,0,0]}}});assert.equal(x.get('bom').done,true);
 assert.match(x.get('bom').note,/hóa chất.*rửa thẻ/);
});
test('a mining consumable cannot mark gardening done; actual planted/hatched item can',()=>{
 const x=fixture({garden:{inventory:[{type:'consumable',id:'tuy-den',quantity:1}]}});
 assert.equal(x.get('vuon').done,false);
 assert.equal(fixture({garden:{ranch:[{species:'cua-kim-sat',count:0}]}}).get('vuon').done,false);
 assert.equal(fixture({garden:{ranch:[{species:'cua-kim-sat',count:1}]}}).get('vuon').done,true);
 assert.equal(fixture({ben:{garden:{plots:[{kind:0,stage:0}]}}}).get('vuon').done,true);
});
test('a real submitted photo counts, a cache or empty receipt does not',()=>{
 assert.equal(fixture({review:{photo:{receipts:{x:{event:'unrelated'}}}}}).get('anh').done,false);
 assert.equal(fixture({review:{photo:{receipts:{x:{event:'photo.evidence',proof:'photo'}}}}}).get('anh').done,true);
});
test('card participation means a played outcome, not opening the card app',()=>{
 assert.equal(fixture({card:{thang:0,thua:0,hoaTran:0}}).get('bai').done,false);
 assert.equal(fixture({card:{thang:0,thua:1,hoaTran:0}}).get('bai').done,true);
 assert.match(fixture().get('bai').note,/ví xu/);
});
test('blocked delivery, unaffordable bike and unaffordable construction stay optional; no forced route',()=>{
 const x=fixture({coins:0});
 assert.equal(x.get('xe').available,false);assert.equal(x.get('com').available,false);assert.equal(x.get('pho').available,false);
 assert.equal(fixture({coins:0,rice:1}).get('pho').available,true);
 assert.equal(fixture({coins:120}).get('pho').available,true);
});
test('Nu CTA is distinct from paid delivery; missing general TB points to hunting, not mining',()=>{
 assert.equal(fixture().get('nu').go,'kham-nu');assert.equal(fixture().get('com').go,'job-2');
 assert.match(source,/gems>0\?'Thiếu '\+gems\+' Tiêu bản\. Đi săn lấy thêm/);
 assert.doesNotMatch(source,/Thiếu '\+gems\+' Tiêu bản\. Ghé Bơm 08/);
});
test('loop language ties rewards to use; no changes in currency arithmetic',()=>{
 assert.match(guide,/Một ví, nhiều cách kiếm/);assert.match(guide,/hóa chất từ mạch/i);
 assert.match(places,/Đấu bài dùng chung ví xu với săn quái/);
 assert.doesNotMatch(featureCode,/ldSave\(|\.setItem\(|\.coins\s*[+-]=|\.crystals\s*[+-]=/);
});
test('objective with missing cash recommends sell, delivery if owned, or hunt, never the blocked job',()=>{
 const bits=priority.slice(priority.indexOf(' const money='),priority.indexOf(' // Every destination'));
 const prepare=priority.slice(priority.indexOf(' function preparedness('),priority.indexOf(' // Story first.'));
 const ctx=vm.createContext({G:{Q78Phong:{level:()=>0,choice:()=>-1},QQuan1500:{ready:true},QBike99:{owned:()=>false}},cast:['QUÁI! lêDUY'],LD:{coins:100,crystals:10},ldForgePrice:()=>({level:0,coins:600,crystals:2})});
 vm.runInContext(bits+'\n'+prepare+'\nthis.guide=()=>preparedness(0,true);',ctx);
 assert.equal(ctx.guide().action,'quan992');
 ctx.G.QQuan1500.ready=false;assert.equal(ctx.guide().action,'mission');
 ctx.G.QBike99.owned=()=>true;assert.equal(ctx.guide().action,'rice992');
 ctx.LD.crystals=0;assert.equal(ctx.guide().action,'mission');
 assert.match(ctx.guide().advice,/Thiếu 2 tiêu bản/);
});
console.log(n+' onboarding guidance checks passed.');
