'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../11/choi/life72.js'),'utf8');
const story=fs.readFileSync(path.join(__dirname,'../11/choi/dan144.js'),'utf8');
const lead=src.slice(src.indexOf(' function playLead444('),src.indexOf(' function island(alert)'));
const screen=story.slice(story.indexOf(' const btn='),story.indexOf(' function forge(p)'));
const ctx=vm.createContext({G:{Q75:{unlocked:()=>true}},LD:{completed:0}});vm.runInContext(lead+'\n'+screen,ctx);
const L=(p,c,n,night,linh)=>ctx.playLead444(p,c,n,night,linh);
const check=(name,fn)=>{fn();console.log('PASS',name)};
check('first two hunts are never diverted into city management',()=>{for(let n=0;n<2;n++)for(let night of [false,true])assert.equal(L({id:'weeks',left:4},{due:false},n,night).action,'hunt')});
check('night after two wins offers city, day still hunts',()=>{assert.equal(L({id:'heart',left:4},{},2,true).action,'street');assert.equal(L({id:'heart',left:4},{},2,false).action,'hunt')});
check('ready story overrides day/night, not-yet-ready boss does not',()=>{for(const p of [{id:'gate',left:0},{id:'copy',left:0},{id:'first',left:0},{id:'home',left:0}])for(const night of [false,true])assert.equal(L(p,{},8,night).action,'story');assert.equal(L({id:'first',left:1},{},8,true).action,'street');assert.equal(L({id:'heart',left:1},{due:true},8,true).action,'story')});
check('meteor hunt takes precedence over evening suggestion',()=>{assert.match(L({id:'star',left:0},{},8,true).hint,/Sao băng/);assert.equal(L({id:'star',left:0},{},8,true).action,'hunt')});
check('finished/absent campaign still permits both modes without mutation',()=>{const p={id:'heart',left:2},c={due:false},snap=JSON.stringify([p,c]);L(p,c,8,true);assert.equal(JSON.stringify([p,c]),snap);assert.equal(L(null,{},8,true).action,'street');assert.equal(L(null,{},8,false).action,'hunt');assert.equal(L({id:'home',over:true},{},8,true).action,'street');assert.equal(L({id:'gate',left:0},{finished:true,due:true},8,false).action,'hunt');assert.doesNotMatch(L({id:'weeks',left:2},{},1,true,true).hint,/mở Linh/)});
const html=(p,c={day:2,left:54,due:false})=>ctx.goal(p,c);
const count=(s,pattern)=>(s.match(pattern)||[]).length;
check('one primary call selected from real buttons, optional preserved',()=>{
 for(const [p,primary,optional] of [[{id:'weeks',name:'Bốn tuần',chapter:1,left:4},'mission','street99'],[{id:'gate',name:'Kẻ Gác Cổng',chapter:5,left:0},'story-gate','story-drill'],[{id:'copy',name:'Bản sao',chapter:7,left:0},'story-copy',''],[{id:'first',name:'Mắt Xanh',chapter:7,left:0,armor:12},'story-eye','story-eyetry'],[{id:'home',name:'Về nhà',chapter:9,cta:'Đưa cả đội về',todo:'Đấu lại'},'story-home','']]){
  const h=html(p);assert.equal(count(h,/class="hot144"/g),1);assert(h.includes('data-go144="'+primary+'" class="hot144"'));if(optional)assert(h.includes('class="wayOptional444"')&&h.includes('data-go144="'+optional+'"'));
 }
});
check('all original island native buttons remain, including quiz, utility and roster',()=>{const body=src.slice(src.indexOf('function island(alert)'),src.indexOf('// Four successful shifts'));for(const id of ['mission','goals','album','sau444','forge','hq','street99','dan144','guide92','fishmap444','labmap444','more143','book','radio','jobs23','team997','tbc144'])assert(body.includes("'"+id+"'"),id);assert(!body.includes('ldSave()'));assert(!body.includes('spend('));});
console.log('7 play-first logic/source checks passed. No synthetic receipt or shift effect.');
