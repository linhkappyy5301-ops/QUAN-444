const assert=require('node:assert/strict'),R=require('../dist/q444-rules.js');
assert.equal(R.cards.length,20);
assert.equal(Object.keys(R.beats).length,9);
for(const c of R.cards){
 assert.ok(c.atk>0&&c.def>0&&c.cost>=2&&c.cost<=7);
 assert.ok(c.elements.every(e=>R.beats[e]),c.id+' unknown element');
}
for(const [system,targets] of Object.entries(R.beats))assert.equal(Object.values(R.beats).flat().filter(x=>x===system).length,1);
const starters=['duy','dung','linh'];const m=R.makeMatch(starters,starters,'Ống cống');
assert.equal(m.p.hand.length,6);assert.equal(m.loans.length,3);
assert.ok(R.aiPlan(m));assert.equal(R.aiPlan(m),m.plan,'enemy plan committed before player');
assert.equal(R.resolve(m,'hoa','attack'),null,'unowned card blocked');
assert.equal(m.turn,1);
let result=R.resolve(m,'dung','attack');assert.ok(result);assert.ok(!m.p.hand.includes('dung'));assert.ok(m.p.energy<=R.cap);
assert.equal(R.resolve(m,'dung','attack'),null,'cannot reuse consumed card');
const c=R.byId.bo,opp=R.byId.trang;
const s={history:[{id:'bao',stance:'guard'}],mask:false,lastLost:false};
const v=R.calculate(c,'attack',opp,'guard',s,'Ống cống');
assert.ok(v.notes.some(n=>n.includes('Cùng nguồn gốc'))&&v.notes.some(n=>n.includes('Cộng hưởng hệ'))&&v.notes.some(n=>n.includes('Phục kích'))&&v.notes.some(n=>n.includes('Khắc hệ')));
const cost=R.byId.hoa.cost;assert.equal(R.legal({hand:['hoa'],energy:cost},'hoa','attack',true),false);
assert.equal(R.legal({hand:['hoa'],energy:cost+1},'hoa','attack',true),true);
for(let i=0;i<150;i++){
 const owned=R.cards.filter((c,k)=>(k+i)%3!==0).map(c=>c.id);
 const match=R.makeMatch(owned,owned,R.terrains[i%R.terrains.length]);
 while(!match.finished){
  const available=match.p.hand.filter(id=>R.legal(match.p,id,'attack'));
  assert.ok(R.resolve(match,available[0]||null,available.length?'attack':'pass'));
  assert.ok(match.p.energy>=0&&match.p.energy<=R.cap&&match.e.energy>=0&&match.e.energy<=R.cap);
 }
 assert.equal(match.log.length,5);assert.ok(match.p.points+match.e.points<=5);assert.equal(R.resolve(match,null,'pass'),null);
}
console.log('PASS 150 five-round duels, nine counter elements, energy, loan cards, synergy, hidden AI plan and no duplicate usage');
