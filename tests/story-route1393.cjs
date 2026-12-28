// Full collection, reward shortcut, chapter menu, replay and save/reload.
'use strict'
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../11/choi'), prior=path.resolve(__dirname,'../../old1392/11/choi')
function campaign(branch,base=root,save){
 const storage=new Map([['qt444-mvs25',JSON.stringify(save||{
    v:1,picks:[branch],pending:'reward',seen:[],branch,gate:true,won:false,final:0,round:30,next:32
 })]])
 const history=[], pending=[]
 let frame=null,listener,grants=0
 const dialog={setAttribute(){},open:false,showModal(){this.open=true},close(){this.open=false},
  querySelector(){return null},classList:{add(){}},replaceChildren(){this.innerHTML=''},prepend(f){frame=f}}
 const play=(id,done)=>{history.push(id);pending.push(done);return true}
 const env={document:{createElement:k=>k==='iframe'?{contentWindow:{},remove(){frame=null}}:dialog,body:{append(){}}},
   LD:{},Q25Clock:{read:()=>({finished:true,turn:56,day:29})},
   Q25Awards:{collection:()=>({full:true}),grant:()=>{grants++;return {granted:true,name:'Đã mở'}}},
   Q25Lines:{play},Q36Canh:{has:id=>['n29a','n29b','rescue','baTu','morning','home'].includes(id),play},
   Q37Ngay:{play:cb=>play('control',cb)},Q98Save:{local:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}},
   addEventListener:(k,f)=>{listener=f},removeEventListener(){}}
 vm.runInNewContext(fs.readFileSync(path.join(base,'v25-campaign.js'),'utf8'),env)
 return {api:env.Q25Campaign,history,dialog,get frame(){return frame},get grants(){return grants},
   save:()=>JSON.parse(storage.get('qt444-mvs25')),
   press(k){assert.ok(dialog.innerHTML.includes('data-event="'+k+'"'),k);dialog.onclick({target:{closest:()=>({dataset:{event:k}})}})},
   advance(...ids){for(const id of ids){assert.equal(history.at(-1),id);pending.shift()()}},
   win(){listener({source:frame.contentWindow,data:{channel:'mat-xanh',type:'settled',won:true,trace:{version:1}}})}}
}
function shortcut(c,id){
 c.api.island()
 c.advance(id)
 c.press('a')
}
const watch=['n29a','control','n29b']
for(const id of ['hold','rush']){
 if(fs.existsSync(prior)){
  const old=campaign(id,prior)
  shortcut(old,id)
  old.advance('return')
  assert.deepEqual(old.history,[id,'return'])
  old.win();old.advance('rescue','baTu','home','morning','credits')
  assert.ok(old.frame,'13.9.2 starts replay automatically')
 }
 for(const skip of [false,true]){
  const c=campaign(id)
  shortcut(c,id)
  assert.match(c.dialog.innerHTML,/Ngày 29/)
  c.press(skip?'b':'a')
  if(!skip)c.advance(...watch)
  c.advance('return')
  assert.ok(c.frame)
  assert.equal(c.grants,1)
  const reloaded=campaign(id,root,c.save())
  reloaded.api.go('home');reloaded.advance('return')
  assert.deepEqual(reloaded.history,['return'])
  c.win();c.advance('rescue','baTu','home','morning','credits')
  assert.equal(c.frame,null)
  assert.ok(c.api.owned()&&c.api.watched())
  assert.match(c.dialog.innerHTML,/Đổi vai/)
  c.press('a');c.press('n29b');c.advance(...watch)
  assert.equal(c.grants,1)
  c.press('again')
  assert.ok(c.frame,'explicit replay still works')
 }
 const manual=campaign(id)
 manual.api.island();manual.advance(id);manual.press('b')
 manual.api.island();manual.advance(...watch)
 manual.api.go('home');manual.advance('return')
 assert.deepEqual(manual.history,[id,...watch,'return'])
}
console.log('PASS — both endings, island, full collection, Day 29 now/later, journal, reload, reward and explicit replay.')

// An idle player sees the involuntary-action cue. Continuing the story never
// requires attacking the child, and the skip button remains outside inert controls.
function day29(hz,skip) {
 let next,done=0,quit,signalled=false,locked=false,arrow=false
 const nothing=()=>{},ctx=new Proxy({}, {get:(t,k)=>t[k]??(()=>ctx)})
 const controls={style:{},inert:false},announce={style:{},setAttribute:nothing}
 const root={dataset:{},style:{},clientWidth:960,clientHeight:540,append:nothing,focus:nothing,
   showModal:nothing,close:nothing,remove:nothing,setAttribute:nothing,querySelectorAll:()=>[],
   addEventListener:nothing,querySelector:s=>s==='.cam37'?controls:s==='canvas'?root:{addEventListener:(k,fn)=>{quit=fn}},
   getContext:()=>ctx}
 const env={document:{body:{append:nothing,classList:{contains:()=>false}},getElementById:()=>null,
      createElement:k=>k==='span'?announce:root},V10Residents:{draw:nothing},Q15Team:{draw:nothing},Image:class{},
      devicePixelRatio:1,matchMedia:()=>({matches:true}),requestAnimationFrame:f=>{next=f;return 1},
      cancelAnimationFrame:nothing,addEventListener:nothing,removeEventListener:nothing,
      console:{warn:(_,e)=>{throw e}}}
 vm.runInNewContext('Math.random=()=>0.41;\n'+fs.readFileSync(path.join(rootPath,'v37-ngay29.js'),'utf8'),env)
 assert.ok(env.Q37Ngay.play(()=>done++))
 for(let n=0;!done&&n<hz*65;n++){
   next(1000+n*1000/hz)
   if(!announce.hidden&&announce.textContent.includes('bước tới'))signalled=true
   if(controls.inert){
     locked=true
     if(skip){quit();break}
   }
   if(env.Q37Ngay.xem?.ket>=1.55)arrow=true
 }
 assert.ok(signalled&&locked)
 assert.equal(arrow,!skip);assert.equal(done,1)
 assert.equal(env.Q37Ngay.active,false)
}
const rootPath=root
for(const hz of [30,60])for(const skip of [false,true])day29(hz,skip)
console.log('PASS — Day 29 forced movement, control transfer, intervention and skip at 30 and 60 fps.')
