'use strict';
// node tests/am140.cjs · no browser, speaker, player data or dependencies.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require.resolve('../11/choi/am140.js'),'utf8');
const effects=[],vibrations=[],listeners={},pending=[],prefs=new Set();
let ms=0,dialog=null,pin=null;
const listen=(name,fn)=>{listeners[name]=fn};
const doc={
 addEventListener:listen,querySelector:s=>s===dialog,
 body:{classList:{contains:p=>prefs.has(p)}}
};
const G={
 addEventListener:listen,document:doc,mode:'play',player:{},active:0,
 Q4:{R:{}},Q59Sound:{play(k){effects.push(k);return true}},Q75:{pin:()=>pin},
 performance:{now:()=>ms},queueMicrotask:f=>pending.push(f),
 navigator:{vibrate:t=>vibrations.push(t),userActivation:{hasBeenActive:true}}
};
vm.runInNewContext(src,G);
const {weight,side,pulse,cue}=G.Q140Mix;
const c={currentTime:0},play=G.Q59Sound.play;
assert.equal(weight(c,'hit'),1);
assert.equal(weight(c,'attack'),1);
for(let i=0;i<6;i++){c.currentTime+=.06;weight(c,'hit')}
assert.equal(weight(c,'attack'),.4);
assert.equal(weight(c,'hit',true),.88);
assert.equal(weight(c,'hit',false),.64);
assert.equal(weight(c,'danger'),1);
assert.ok(side(c,'detail')<.2);
c.currentTime+=2;
assert.equal(side(c,'foot'),1);
weight(c,'danger');
assert.equal(side(c,'lead'),.38);
c.currentTime+=.25;
assert.equal(side(c,'foot'),.56);
assert.equal(side(c,'lead'),1);
prefs.add('ui57-softCombat');
assert.equal(side(c,'lead'),.52);
G.mode='pause';assert.equal(side(c,'lead'),1);
G.mode='play';prefs.clear();
weight(c,'danger');G.Q4.R={};assert.equal(side(c,'detail'),1);
weight(c,'danger');listeners.blur();assert.equal(side(c,'foot'),1);
cue('evade');play('hit',0,{finish:true});
assert.deepEqual(vibrations,[]);
prefs.add('ui57-responseBuzz');
play('hit',0);play('hit',1,{finish:true});
G.navigator.userActivation.hasBeenActive=false;
cue('evade');G.navigator.userActivation.hasBeenActive=true;
doc.hidden=true;cue('evade');doc.hidden=false;
dialog='dialog[open]';cue('evade');dialog=null;
assert.deepEqual(vibrations,[]);
play('hit',0,{finish:true});play('hit',0,{finish:true});
assert.deepEqual(vibrations,[14]);
ms+=200;cue('evade');prefs.add('ui57-dangerBuzz');
pulse('warning');ms+=205;cue('evade');
assert.deepEqual(vibrations,[14,10,18]);
ms+=100;cue('evade');ms+=700;
prefs.add('ui57-still');play('hit',0,{finish:true});
G.navigator.vibrate=null;ms+=700;cue('evade');
assert.deepEqual(vibrations,[14,10,18,10,7]);
effects.length=0;
function click(next){
 listeners.click({target:{closest:s=>s==='#captain997[aria-pressed]'&&{}}});
 pin=next;pending.shift()();
}
click(null);click(8);click(8);click(null);
play('bell');dialog='dialog[open] #tuongTen30';play('bell');
assert.deepEqual(effects,['pin','unpin','bell','welcome']);
console.log('ok · mix levels, recovery, room transition, warning precedence, haptic permission, UI outcomes');
