'use strict';
// Run with Node, no installs or writes. Only run against a trusted local checkout.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const game = path.resolve(__dirname,'../11/choi');
const prior = process.argv[2] || path.resolve(__dirname,'../../old1392/11/choi');
const baseline = fs.existsSync(prior);
if(process.argv[2] && !baseline)throw Error('Missing 13.9.2 baseline directory');
if(!baseline) console.log('Testing current version only. Pass a path to old1392/11/choi for comparative runs.');
const files = ['v35-chong-cong.js','v36-doi-thuong.js'];
const noop = () => {};
const cap = '(quiet?min(1.6,b.giay):b.giay)';
function replaceOnce(src,needle,value) {
  assert.equal(src.split(needle).length,2,'Unexpected version near '+needle);
  return src.replace(needle,()=>value);
}
function compile(file,mode) {
  let src = fs.readFileSync(path.join(mode==='old'?prior:game,file),'utf8');
  // Diagnostic hooks mark shot boundaries. The shipped advance/tick code still runs.
  src = replaceOnce(src,'if(++i>=ds.length)', 'if(b)report.end();if(++i>=ds.length)');
  src = replaceOnce(src,'b=ds[i];','b=ds[i];report.start(i,b);');
  assert.equal(src.includes(cap),mode==='old');
  return new vm.Script(src,{filename:file});
}
function run(id,script,mode,hz) {
  const quiet = mode!=='normal', gate=id==='gate';
  let frame=0,finished=false,raf,shot,film;
  const shots=[], step=1/hz;
  const report={
    start(i,b) {
      shot={i,frame,b,beats:[],music:[],tug:0,evo:0,angles:new Set()};
      shots.push(shot);
    },
    end(){shot.duration=(frame-shot.frame)*step}
  };
  const audio={nen:noop,im:noop,het:noop,
    keu(name){if(name==='tim')shot.beats.push((frame-shot.frame)*step)},
    nhac(name){if(name==='save')shot.music.push((frame-shot.frame)*step)}};
  // Real scene loop, mock browser and audio destinations. No rasterization.
  const ctx = new Proxy({}, {get:(t,k)=>t[k]??(()=>ctx)});
  let click;
  const root={setAttribute:noop,querySelector:()=>root, getContext:()=>ctx,
    addEventListener:(s,fn)=>{if(s==='click')click=fn},showModal:noop,append:noop,focus:noop,close:noop,remove:noop,
    dataset:{},style:{setProperty:noop},classList:{contains:()=>false},
    clientWidth:960,clientHeight:540,getBoundingClientRect:()=>({left:0,width:960,height:540,bottom:540})};
  const env=vm.createContext({report,document:{createElement:()=>root,getElementById:()=>null,body:root},
    Q15Team:{draw:noop},V10Residents:{draw:noop,print:noop},Q35Tieng:{mo:()=>audio},
    Q4Music:{_M:{ctx:{resume:noop}}},matchMedia:()=>({matches:quiet}),Image:class {},DOMMatrix:class {},
    innerWidth:960,innerHeight:540,addEventListener:noop,removeEventListener:noop,
    requestAnimationFrame:fn=>{raf=fn;return 1},cancelAnimationFrame:noop,console:{warn:(_,e)=>{throw e}}});
  script.runInContext(env);
  const done=()=>{finished=true};
  if(gate)film=env.Q35Cong.play({root,ctx,arena:{paint:noop},s:{clock:0},size:()=>540,quiet,tieng:audio,done});
  else {
    assert.ok(env.Q36Canh.play(id,done));
    raf(1000); // establish the first timestamp
  }
  while(!finished){
    assert.ok(frame<180*hz,'scene timeout '+id);
    frame++;
    if(gate){
      if(film.canGiu)film.giu(true);
      film.frame(step);
      if(!finished && shot.b.giay===5.6) {
        const actors=film._f.a;
        if(Math.abs(actors.nho.nga)>.01){shot.tug++;shot.angles.add(actors.nho.nga)}
        if(actors.duy.evo)shot.evo++;
      }
    } else raf(1000+frame*1000/hz);
    if(!finished && shot.b.w && !shot.b.ngan && frame-shot.frame>=hz/2){
      if(gate)film.next();
      else click({target:{closest:()=>false}});
    }
  }
  return shots;
}
const fmt=s=>s.toFixed(2);
for(const hz of [30,60]) {
  console.log('\n'+hz+' fps. Seconds since each shot began. Pose columns count frames.');
  for(const mode of baseline?['old','normal','reduced']:['normal','reduced']){
    const [gate,main]=files.map(f=>compile(f,mode));
    const scenes=Object.fromEntries(['mo','xoi3','n29b','morning'].map(id=>[id,run(id,main,mode,hz)]));
    const last=run('gate',gate,mode,hz).at(-1);
    const intro=scenes.mo.find(x=>x.beats.length);
    const stall=scenes.xoi3.at(-1), empty=scenes.n29b.at(-1);
    const end=scenes.morning.slice(-3).reduce((s,x)=>s+x.duration,0);
    const show=s=>fmt(s.duration)+' s, beats '+s.beats.map(fmt).join(' ');
    console.log(mode.padEnd(9)+'opening '+show(intro)+' | breakfast '+show(stall));
    console.log('         gate '+fmt(last.duration)+' s, tug '+last.tug+', evolved '+last.evo+', music '+last.music.map(fmt)+' | empty stall '+fmt(empty.duration)+' s | last 3 shots '+fmt(end)+' s');
    const capped=mode==='old';
    assert.equal(intro.beats.length,6);
    assert.equal(stall.beats.length,3);
    assert.equal(last.music.length,1);
    assert.equal(intro.beats.filter(t=>t===intro.duration).length,capped?4:0);
    assert.equal(stall.beats.at(-1)===stall.duration,capped);
    assert.equal(last.tug===0,capped);
    assert.equal(last.evo===0,capped);
    if(mode==='reduced') {
      assert.equal(last.angles.size,1);
      assert.ok(Math.abs(last.tug/hz-1.5)<.05);
    }
    assert.equal(last.music[0]===last.duration,capped);
    for(const x of [empty,stall,last,intro,...scenes.morning.slice(-3)]){
      assert.ok(Math.abs(x.duration-(capped?1.6:x.b.giay))<=1/hz+1e-6);
    }
  }
}
console.log('\nPASS — all timing and event assertions held.');
