const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../11/choi/',f),'utf8');
function boot({coins=150000,rank=0,bike=null,commit=true}={}){
 const LD={coins};if(bike)LD.bike99=bike;
 let d={v:1,rev:0,receipts:[]},commits=0;
 const G={LD,ldSave:()=>true,QReview444:{price:n=>Math.ceil(n*(rank>=5?.9:rank>=4?.95:1)),snapshot:()=>JSON.parse(JSON.stringify(d)),commitPatch:f=>{if(!commit)return false;Object.assign(LD,f);d=f.review444;commits++;return true}}};
 vm.runInNewContext(read('bike99.js'),G);return {G,LD,commits:()=>commits};
}
class Canvas{};Canvas.prototype.fillText=Canvas.prototype.strokeText=function(){};
const moneyContext={CanvasRenderingContext2D:Canvas,MutationObserver:class{observe(){}},document:{body:{nodeType:0}},addEventListener(){}};
vm.runInNewContext(read('tien999.js'),moneyContext);
let t=boot();const {QBike99:q}=t.G;
assert.equal(q.price(),120000);assert.equal(moneyContext.QTien999.money(q.price()),'1,2b');assert.equal(q.buy(80),'changed');assert.equal(t.LD.coins,150000);
assert.equal(q.buy(120000),'ok');assert.equal(t.LD.coins,30000);assert.equal(q.buy(120000),'owned');assert.equal(t.commits(),1);
for(const [rank,expected,name] of [[4,114000,'1,14b'],[5,108000,'1,08b'],[6,108000,'1,08b']]){const x=boot({rank});assert.equal(x.G.QBike99.price(),expected);assert.equal(moneyContext.QTien999.money(expected),name)}
t=boot({coins:119999});assert.equal(t.G.QBike99.buy(120000),'short');assert.equal(t.LD.coins,119999);assert(!t.G.QBike99.owned());
t=boot({commit:false});assert.equal(t.G.QBike99.buy(120000),'conflict');assert.equal(t.LD.coins,150000);assert(!t.G.QBike99.owned());
t=boot({bike:{v:1,id:'quai.motor.01',receipt:'vehicle:buy:quai.motor.01',paid:80,form:'quai'}});assert(t.G.QBike99.owned());assert.equal(t.G.QBike99.buy(120000),'owned');assert.equal(t.LD.coins,150000);
console.log('PASS price 1.2b, rank discounts, stale quote, balance, exact-once ownership, rollback, prior owners preserved');
