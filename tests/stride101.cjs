// node tests/stride101.cjs. No canvas, accounts, real saves or network.
'use strict';
const assert = require('node:assert/strict');
const {readFileSync, existsSync} = require('node:fs');
const {resolve} = require('node:path');
const vm = require('node:vm');
const root = resolve(__dirname, existsSync(resolve(__dirname,'../choi')) ? '..' : '../r10');
const G = {V10Preview:true,Q73Rig:{},Q444Skins:{},nb3Pose(){},Q4J:{state:{reduce:false}}};
vm.runInNewContext(readFileSync(resolve(root,'choi/v10-motion.js'),'utf8'), G);
const {pose,stepFoot,armPose,brace} = G.V10Motion;
const close = (a,b) => assert.ok(Math.abs(a-b)<1e-7, a+' vs '+b);
const finite = values => assert.ok(values.every(Number.isFinite), 'invalid joint '+values);
const sides = [0,1];
// Rig: actor, form, in-game and preview heights, hip y, heel, toe, sole thickness.
const rigs = [
 [0,false,[75,180,182],[259,31,31,27],[259,26,52,25]],
 [0,true,[75*175/172,180*175/172,182*175/172],[247,30,30,28],[247,31,44,28]],
 [1,false,[70,150,162,168],[269,38,26,29],[269,25,55,27]],
 [1,true,[84,157,175,184],[266,35,33,28],[268,29,58,29]],
 [2,false,[72,150,162,168],[249,26,23,25],[249,17,53,23]],
 [2,true,[82,157,175,184],[259,24,29,22],[259,18,46,22]],
];
let steps=0, contacts=0;
for (const [i,evo,heights,...feet] of rigs) {
 for(const h of heights) for(const move of ['walk','run']) for(const run of [.2,1]){
  function sample(cycle) {
   // The renderer accepts arbitrary clocks, passes only fractional phase to pose.
   const m={i,evo,move,run,phase:cycle-Math.floor(cycle),travel:[66,60,70][i]*416/h};
   pose(m);
   assert.equal(m.striding,true);
   const joint=[m.sink,m.axis,m.tilt];
   for(const j of sides){
    const foot=stepFoot(m,j,...feet[i===0?1:j]);
    const arm=armPose(m,j,96,170);
    assert.equal(foot.length,7);assert.equal(arm.length,6);
    assert.ok(arm[4]>arm[2],'wrist crossed its own elbow');
    assert.ok(foot[2]>=(foot[0]+foot[4])/2,'knee bent backwards');
    joint.push(...foot,...arm);
   }
   finite(joint);return joint;
  }
  for(let frame=-3;frame<=64;frame++){
   const t=frame/64, a=sample(t), b=sample(t+29);
   a.forEach((v,k)=>close(v,b[k]));steps++;
  }
 }
 for(const step of [0,1,2]) for(const k of [0,.17,.31,.35,.45,.72,1]){
  function strike(phase,run){
   const m={i,evo,move:'attack',phase,run,k,step};
   pose(m);
   assert.equal(m.run,0);assert.equal(m.planted,true);
   if(k===.35||k===.45)close(m.snap,1);
   if(k===0||k===1)close(m.snap,0);
   const joint=[m.axis,m.tilt,m.sink,m.wind,m.snap,m.settle,m.act,m.stance];
   for(const j of sides){
    const [hy,,,thick]=feet[j], f=brace(m,j,hy,thick), arm=armPose(m,j,96,170);
    close(f[4],(j?1:-1)*(i?49:61));close(f[5]+thick,400);close(f[6],0);
    if(k===.35)assert.equal(arm[4]-arm[0]>65,j===(step===1?0:1),'wrong striking arm');
    joint.push(...f,...arm);
   }
   finite(joint);return joint;
  }
  const planted=strike(0,0);
  for(const phase of [.1,.375,.513,.97])assert.deepEqual(strike(phase,1),planted);
  contacts++;
 }
}
// Camera and bow costume hits must use the painted contact cel, never leg cuts.
for(const [i,skin] of [[1,'dung-hao'],[2,'linh-bang']])for(const evo of [false,true]){
 const calls=[];
 G.Q444Skins.linInk=(_c,id,form,frame)=>{calls.push([id,form,frame]);return true};
 const c={save(){},restore(){},globalAlpha:1,scale(){},rotate(){},translate(){}};
 for(const progress of [.31,.35,.45,1])assert.equal(G.V10Motion.draw(c,{i,evo,skin,move:'attack',run:1,cycle:-2.5,progress}),true);
 assert.deepEqual(calls,[0,3,3,0].map(frame=>[skin,evo,frame]));
}
console.log('PASS',steps,'stride samples,',contacts,'planted poses, 4 ranged costume sequences');
