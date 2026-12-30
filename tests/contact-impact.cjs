const vm=require('vm'),fs=require('fs'),assert=require('assert'),path=require('node:path');
const now=fs.readFileSync(path.join(__dirname,'../11/choi/nhip1393.js'),'utf8');
function run(source,still=false){
 const tags=[],strokes=[];
 const ctx={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},stroke(){strokes.push(1)},strokeText(){},fillText(txt,x,y){tags.push({txt,x,y,font:this.font})},measureText(txt){return {width:txt.length*11}}};
 const v={document:{createElement:()=>({}),head:{append(){}},body:{classList:{contains:k=>still&&k==='ui57-still'}}},mode:'play',player:{x:80,y:210},active:0,party:[{atk:26}],Q4:{onEnter:[]},update:()=>{},draw:()=>{},ctx,pr:(x,y,z)=>[x,y-z],u4CanvasBox:()=>null,VW:540,VH:260,U4:{expanded:false},QHard991:{counterLeft:0}};
 v.globalThis=v;vm.runInNewContext(source,v);
 v.Q1393.land({x:140,y:210,z:0,hp:50,dead:false},20);
 v.Q1393.land({x:405,y:210,z:0,hp:0,dead:true},80);
 assert.equal(v.Q1393.groups,1);v.update(.042);v.draw();
 return {tags,strokes};
}
const b=run(now),reduced=run(now,true);
assert(b.tags.some(t=>t.x===405&&t.txt.includes('100')));
assert(b.tags.some(t=>t.x>405&&t.txt==='×2'));
assert(reduced.tags.some(t=>t.x===405&&t.txt.includes('100')));assert.equal(reduced.strokes.length,0);
console.log('PASS aggregate still 100, x2, real target x405 vs midpoint x272.5, reduced motion no contact strokes');
