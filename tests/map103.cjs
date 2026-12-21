// node tests/map103.cjs [existing.tmj]
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {build,inspect}=require('../tools/map103.cjs');
const game=inspect(),expected=build();
const map=JSON.parse(process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):JSON.stringify(expected));
assert.deepEqual(map,expected);
assert.equal(map.type,'map');assert.equal(map.layers.length,5);
const props=o=>Object.fromEntries(o.properties.map(p=>[p.name,p.value]));
const ids=new Set(),layers=new Set(),counts=[0,0,0];
const {originX,originZ}=props(map);
let snapshots=0;
for(const [zone,group] of map.layers.entries()){
 layers.add(group.id);
 assert.equal(group.type,'group');assert.equal(props(group).zone,zone);
 assert.deepEqual(group.layers.map(l=>l.name),['Exits','Triggers','NPC']);
 for(const [n,l] of group.layers.entries()){
  layers.add(l.id);assert.equal(l.type,'objectgroup');
  for(const o of l.objects){
   ids.add(o.id);counts[n]++;
   const p=props(o);
   assert.ok(o.point&&o.x>=0&&o.y>=0&&o.x<map.width&&o.y<map.height);
   assert.equal(o.x-originX,p.sourceX);assert.equal(o.y-originZ,p.sourceZ);
   assert.ok(!('text' in o)&&!('story' in p)&&!('title' in p)&&!('verb' in p));
  }
 }
 for(let stage=0;stage<8;stage++){
  const snapshot=game.snapshot(zone,stage);
  const at=group.layers.map(l=>l.objects.filter(o=>props(o).stages.split(',').includes(String(stage))));
  assert.equal(!snapshot,zone===2&&stage<5);
  if(!snapshot||snapshot.stage!==stage){assert.equal(at.flat().length,0);continue}
  snapshots++;
  const coords=values=>values.map(([x,z])=>[x,z].join(',')).sort();
  for(const [objects,source] of [[at[2],snapshot.npcs],[at[0].concat(at[1]),snapshot.spots]]){
   assert.deepEqual(coords(objects.map(o=>[props(o).sourceX,props(o).sourceZ])),
                    coords(Array.from(source,p=>[p.x,p.z])));
  }
  for(const o of at[0]){
   const p=props(o);assert.ok(game.snapshot(p.to,p.next??stage));
   if(p.to===2)assert.ok(zone===1&&stage>=4);
  }
  if(zone===1){
   const ferry=at[0].find(o=>props(o).to===2);
   assert.equal(ferry?.name,stage<4?undefined:stage===4?'passage':'gate');
   if(stage===4)assert.equal(props(ferry).next,5);
  }
  if(zone<3){
   assert.equal(at[1].filter(o=>props(o).absentWhenFound===1<<zone).length,1);
   assert.ok(!game.snapshot(zone,stage,1<<zone).spots.some(p=>p.extra));
  }
 }
}
assert.equal(game.snapshot(1,2).stage,3);
assert.equal(ids.size+1,map.nextobjectid);assert.equal(layers.size+1,map.nextlayerid);
assert.equal(snapshots,34);
console.log('PASS',snapshots,'zone/stage states, exits/triggers/NPC',counts.join('/'));
