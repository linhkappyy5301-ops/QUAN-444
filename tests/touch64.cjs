// Run the real controls and guard against a mock visual viewport (Safari gestures).
const fs=require('node:fs'),assert=require('node:assert/strict');
const harness=fs.readFileSync('tests/quick60.cjs','utf8').split('pressEnter();')[0];
const init=`
 const vv={},hooks={};
 c.visualViewport={width:390,height:844,scale:1,offsetLeft:0,offsetTop:0,
  addEventListener:(k,f)=>(vv[k]??=[]).push(f)};
 c.innerWidth=390;c.innerHeight=844;c.location={search:'?touch=1'};
 for(const id of ['u4pad','u4attack']){
  hooks[id]={};
  el(id).addEventListener=(k,f)=>(hooks[id][k]??=[]).push(f);
 }
`;
const {run,c,el,docListeners,pageEvents,vv,hooks,pressEnter}=Function('require',
 harness.replace('for(const p of files){',init+'for(const p of files){')+
 ';return {run,c,el,docListeners,pageEvents,vv,hooks,pressEnter}')(require);
function send(bus,type,props={}){
 let prevented=false;
 for(const f of bus[type]||[])f({type,target:{closest:()=>true},cancelable:true,
  preventDefault(){prevented=true},stopPropagation(){},...props});
 return prevented;
}
const pinch=(n=2)=>send(docListeners,'touchmove',{touches:Array(n)});
assert(!pinch());assert(!send(docListeners,'gesturestart'));
run('u4Bind()');pressEnter();
assert.equal(run('mode'),'play');
assert(pinch());assert(!pinch(1));
assert(send(docListeners,'gesturestart'));assert(send(docListeners,'gesturechange'));
assert(send(docListeners,'dblclick'));assert(!send(docListeners,'dblclick',{target:{closest:()=>null}}));
const point=(id,type,pointerId,x=10)=>send(hooks[id],type,{pointerId,button:0,clientX:x,clientY:85});
function hold(){
 point('u4pad','pointerdown',1);point('u4pad','pointermove',1,47);
 point('u4attack','pointerdown',2);
 assert(run('keys.attack&&U4.stick.id===1&&U4.stick.mag>.4'));
}
const released=()=>assert(run('!keys.attack&&U4.stick.id===null&&!U4.stick.mag'));
hold();assert(pinch());assert(run('keys.attack&&U4.stick.id===1'));
point('u4pad','pointercancel',1);assert(run('keys.attack'));
point('u4attack','lostpointercapture',2);released();
hold();send(pageEvents,'orientationchange');released();
hold();send(pageEvents,'pagehide');released();
hold();c.visualViewport.scale=1.7;send(vv,'resize');released();
assert(c.document.documentElement.classList.contains('q64-zoomed'));
assert(!pinch());assert(!send(docListeners,'gesturechange'));
c.visualViewport.scale=1;send(vv,'resize');
assert(!c.document.documentElement.classList.contains('q64-zoomed'));assert(pinch());
run('mode="menu"');assert(!pinch());
c.Q444StreetHub={active:true};assert(pinch());assert(!pinch(1));
const css=fs.readFileSync('dist/touch64.css','utf8');
assert(css.includes('#shDrawer{touch-action:pan-y'));assert(css.includes('touch-action:auto!important'));
assert(!fs.readFileSync('dist/index.html','utf8').includes('user-scalable=no'));
console.log('PASS pinch, simultaneous attack and movement, zoom recovery, interruption, street and menu');
