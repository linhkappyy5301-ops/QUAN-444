// Run with node tests/threadskins62.cjs from the repository root.
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const {run,c,ctx,store}=Function('require',fs.readFileSync('tests/quick60.cjs','utf8').split('const original=')[0]+';return {run,c,ctx,store}')(require);
const dung=['dung-may','dung-hao','dung-long'],linh=['linh-bang','linh-hoa','linh-hoang','linh-loi'];
const q=c.Q444Skins,draws=[];
c.Image.prototype.complete=true;
let depth=0;
ctx.save=()=>depth++;
ctx.restore=()=>assert(--depth>=0);
ctx.drawImage=(im,...args)=>{
 assert(args.every(Number.isFinite));
 if(im.src?.includes('assets/skins/'))draws.push([im.src,...args]);
};
assert.equal(q.currentDung,'original');assert(q.set('hac-hoa'));
assert(!q.setDung('linh-bang'));assert(!q.setLinh('dung-hao'));assert(!q.setDung('__proto__'));
assert.deepEqual(Object.keys(c.Q444_DUNG_SKIN_DATA).sort(),[...dung].sort());
for(const [i,ids,sheets] of [[1,dung,c.Q444_DUNG_SKIN_DATA],[2,linh,c.Q444_LINH_SKIN_DATA]]){
 for(const id of ids){
  assert((i===1?q.setDung:q.setLinh)(id));
  assert.equal(q.current,'hac-hoa');
  const source='assets/skins/'+id+'.webp';
  assert(fs.existsSync('dist/'+source));
  for(const evo of [false,true]){
   const row=sheets[id][evo?'elf':'human'];
   assert.equal(row.length,4);
   for(const [k,[x,y,w,h]] of row.entries()){
    assert(x>=300*k&&y>=300*evo&&w>0&&h>0&&x+w<=300*(k+1)&&y+h<=300*(1+evo));
   }
   const o={x:80,y:50,face:-1,z:0,vz:100,ground:true,attack:0};
   const pose=(i===1?'dung':'linh')+(evo?'-evo':'-new');
   const expect=(fn,cell)=>{
    draws.length=0;const snap=JSON.stringify(o);fn();
    assert.equal(depth,0);assert.equal(JSON.stringify(o),snap);
    assert(draws.length&&draws.every(a=>a[0]===source),id+' should use its own atlas');
    if(cell!=null)assert.deepEqual(draws[0].slice(1,5),row[cell]);
   };
   const paint=(t,moving,main=true)=>c.actor57(i,o,t,[200,110],pose,72,moving,1,main);
   expect(()=>paint(0,false),0);
   const seen=new Set();
   for(let j=1;j<23;j++){
    o.x+=4;expect(()=>paint(j/30,true,false));seen.add(draws[0][1]);
   }
   assert.equal(seen.size,2);
   o.ground=false;expect(()=>paint(.8,true),1);
   o.ground=true;o.dash=.1;expect(()=>paint(.9,true));o.dash=0;
   for(const face of [-1,1]){
    expect(()=>assert(c.Q60Pose.draw(ctx,{i,skin:id,evo,face,height:75,progress:.35})),3);
    for(const kind of ['skill','support','ult']){
     const fx={kind,duration:.5,age:.18,dir:face};
     expect(()=>assert(c.Duy24.render(ctx,o,[0,0],{i,evo,fx,face,alpha:1,g:{cycle:.2},step:0,stroke:.4,attack:true,t:.18})),kind==='ult'?0:3);
    }
   }
   c.Q4J.state.reduce=true;o.attack=.18;expect(()=>paint(1,false),3);c.Q4J.state.reduce=false;
  }
 }
}
assert.equal(store.get('q444-skin-dung-v1'),'dung-long');assert.equal(store.get('q444-skin-linh-v1'),'linh-loi');
delete c.MutationObserver;
run(fs.readFileSync('dist/skins444.js','utf8'));
assert.equal(c.Q444Skins.currentDung,'dung-long');assert.equal(c.Q444Skins.currentLinh,'linh-loi');assert.equal(c.Q444Skins.current,'hac-hoa');
assert(c.Q444Skins.setDung('original'));assert.equal(c.Q444Skins.currentLinh,'linh-loi');
console.log('PASS 7 paired ranged skins, follower strides, jumps, dashes, attack, cast, ultimate, support, reduced motion, persistence');
