// node tools/map103.cjs <output.tmj> — review only. No tiles, collision or player data.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function inspect(){
 const src=fs.readFileSync(path.join(__dirname,'../choi/chuyen-do99.js'),'utf8');
 const key=' G.QDo99=Object.freeze(';
 if(!src.includes(key))throw Error('Update the street probe for the current game');
 // Evaluate the real zone, cast and interaction functions without starting the UI.
 const ctx={document:{getElementById:()=>({classList:{toggle(){}}})},Q98Save:{local:{}},Q72Life:{read:()=>({slot:0})}};
 vm.runInNewContext(src.slice(0,src.indexOf(key))+`
  save=fx=walk=set=()=>{};
  G.snapshot=(id,stage,found=0)=>{
   s={stage,found};g={};h={x:0,z:0};
   if(!openZone(id))return null;
   zone(id);cast();
   return {id,stage:s.stage,npcs:g.npcs,spots:g.spots};
  };
  G.cross=p=>{interact(p);return {to:g.zone,next:s.stage,spawnX:h.x,spawnZ:h.z}};
 })();`,ctx,{timeout:1000});
 return ctx;
}
const names=['Phố dân cư','Bến máy','Hầm B3','Chợ đêm','Hẻm cơ khí'];
const props=values=>Object.entries(values).map(([name,value])=>({name,type:Number.isInteger(value)?'int':'string',value}));
function build(){
 const game=inspect();
 let id=1,oid=1;
 const layer=(type,name,visible=true)=>({id:id++,name,type,x:0,y:0,opacity:1,visible});
 const layers=names.map((name,zone)=>{
  const group={...layer('group',name,!zone),properties:props({zone})};
  const buckets=['Exits','Triggers','NPC'].map(name=>({...layer('objectgroup',name),draworder:'topdown',objects:[]}));
  const points=new Map();
  function add(n,label,p,stage,extra={}){
   const values={sourceX:p.x,sourceZ:p.z,heightHint:p.h||0,...extra};
   const key=JSON.stringify([n,label,values]);
   if(!points.has(key))points.set(key,{n,label,values,stages:[]});
   points.get(key).stages.push(stage);
  }
  for(let stage=0;stage<=7;stage++){
   const s=game.snapshot(zone,stage);
   // Entering zone 1 from stage 2 advances to 3 before the first frame.
   if(!s||s.stage!==stage)continue;
   for(const npc of s.npcs)add(2,npc.kind,npc,stage,{artIndex:npc.index??-1});
   for(const p of s.spots){
    if(p.id==='gate'||p.marker==='passage'){
     game.snapshot(zone,stage);const link=game.cross(p);
     if(link.next===stage)delete link.next;
     add(0,p.id==='gate'?'gate':'passage',p,stage,link);
    }else add(1,p.extra?'collectible':p.marker,p,stage,{trigger:String(p.id),...(p.extra?{absentWhenFound:1<<zone}:{})});
   }
  }
  for(const {n,label,values,stages} of points.values()){
   buckets[n].objects.push({id:oid++,name:label,type:label,point:true,visible:true,
    x:values.sourceX+1030,y:values.sourceZ+245,width:0,height:0,rotation:0,
    properties:props({...values,stages:stages.join(',')})});
  }
  return {...group,layers:buckets};
 });
 // All five areas have their own local X/Z frame. Toggle groups, do not
 // infer a physical layout between zones from the editor's coordinates.
 return {type:'map',version:'1.10',orientation:'orthogonal',renderorder:'right-down',
  infinite:false,width:2071,height:481,tilewidth:1,tileheight:1,tilesets:[],
  properties:props({originX:1030,originZ:245}),layers,nextlayerid:id,nextobjectid:oid};
}
module.exports={build,inspect};
if(require.main===module){
 const out=process.argv[2];
 if(!out?.endsWith('.tmj'))throw Error('Specify a destination .tmj');
 fs.writeFileSync(out,JSON.stringify(build())+'\n');
}
