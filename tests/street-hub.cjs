const vm=require('vm'),fs=require('fs'),assert=require('assert');
const c=vm.createContext({window:{addEventListener(){}},document:{getElementById(){return{}}},ldHQ(){},ldBoard(){},Math});
vm.runInContext(fs.readFileSync('dist/street-hub.js','utf8'),c);
const w=c.Q444StreetHub.world,pts=[...w.landmarks,...w.missionLoc.map(([x,y])=>({x,y}))];
assert.equal(w.zones.length,4);assert.equal(w.landmarks.length,9);assert.equal(w.missionLoc.length,7);
assert(w.W<2400&&w.H<1440);assert.equal(w.W,2*w.ZW);assert.equal(w.H,2*w.ZH);
assert.equal(new Set(w.zones.map(z=>z.road)).size,4);
for(const z of w.zones){
 const local=pts.filter(p=>w.zoneAt(p.x,p.y)===z);
 assert(local.some(p=>p.kind==='service'));assert(local.some(p=>!p.kind));
 assert.equal(z.gates.length,2);
 for(const g of z.gates){
  const dest=w.zones[g.to],other=dest.gates.find(q=>q.to===z.i);
  assert(other&&other.x===g.x&&other.y===g.y);
  // Hold a key through an opening at the centre or at either side.
  for(const off of [-74,0,74]){
   let x=g.x-g.dx*70+g.dy*off,y=g.y-g.dy*70+g.dx*off;
   assert.equal(w.zoneAt(x,y),z);
   for(let step=0;step<20;step++)({x,y}=w.slide(x,y,g.dx*7,g.dy*7));
   assert.equal(w.zoneAt(x,y),dest);
  }
  assert(!w.clearAt(g.x+g.dy*140,g.y+g.dx*140));
 }
 let open=0,total=0;
 for(let x=10;x<z.w;x+=20)for(let y=10;y<z.h;y+=20){total++;if(w.clearAt(z.x+x,z.y+y))open++}
 assert(open/total>.74,z.name+' must have open side passages');
}
for(const a of pts){
 assert(w.clearAt(a.x,a.y),a.name||a.x);
 for(const b of pts){
  const r=w.route(a.x,a.y,b.x,b.y);
  assert(r.length);assert.equal(r.at(-1).x,b.x);assert.equal(r.at(-1).y,b.y);
  for(let i=0;i<r.length;i++){
   const p=r[i],q=r[i-1]||a;
   assert(w.pass(q.x,q.y,p.x,p.y));
   const steps=Math.ceil(Math.hypot(p.x-q.x,p.y-q.y)/4)||1;
   for(let n=0;n<=steps;n++)assert(w.clearAt(q.x+(p.x-q.x)*n/steps,q.y+(p.y-q.y)*n/steps),'route crosses solid');
  }
 }
}
assert(!w.clearAt(218,180));assert(!w.clearAt(-1,0));assert(w.clearAt(500,500));
assert.equal(w.route(440,300,500,360).length,1);
assert.deepEqual({...w.slide(150,154,14,12)},{x:150,y:166});
assert.deepEqual({...w.slide(440,300,9,-8)},{x:449,y:292});
assert(!w.pass(110,300,110,560));
console.log('PASS district: 4 compact scenes, 8 reciprocal gates, 24 manual crossings, 16 destinations, 256 obstacle-safe routes and corner sliding');

// Drive the real input listeners and animation loop, without a browser or atlas.
const noop=()=>{},els={},keys={},events={},callbacks=[];
const pen=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:64})},{get:(t,k)=>t[k]||noop});
let seq=0,t=0,frame;
function el(key){return els[key]??={
 clientWidth:900,clientHeight:600,offsetWidth:155,offsetHeight:102,firstElementChild:{style:{}},
 dataset:{},style:{setProperty:noop},classList:{toggle:noop},setAttribute:noop,children:[],focus:noop,
 appendChild(v){this.children.push(v)},append:noop,querySelector:el,remove:noop,getContext:()=>pen,
 addEventListener(k,f){events[key+k]=f},getBoundingClientRect(){return{left:0,top:0,width:900,height:600}},setPointerCapture:noop
}}
const stub={document:{body:el('body'),getElementById:el,querySelector(){return null},createElement(k){return el(k+seq++)}},
 Image:class{},Path2D:class{},window:{addEventListener(k,f){keys[k]=f}},requestAnimationFrame(f){frame=f},cancelAnimationFrame:noop,
 ldHQ(){callbacks.push('hq')},ldUpgrade(){callbacks.push('upgrade')},ldInventory(){callbacks.push('gear')},ldBoard(){callbacks.push('board')},
 ldBrief(v){callbacks.push(v.rank)},Q444Skins:{current:'original',open(){callbacks.push('skin')}},chosen:0,clearKeys:noop,atlases57:[{}],assets:{},chars:[{}],
 ldOffers:[...'FEDCBAS'].map(rank=>({rank,title:'Hợp đồng '+rank,npc:0})),ldNPC(){return{name:'Ông Sáu'}},ldAccepted:false};
vm.runInNewContext(fs.readFileSync('dist/street-hub.js','utf8'),stub);
const hub=stub.Q444StreetHub,tick=(n=1)=>{for(let i=0;i<n;i++)frame(t+=68)};
const arrive=()=>{tick();let n=0;while(hub.position.remaining&&n++<240)tick();assert.equal(hub.position.remaining,0)};
hub.enter();tick();
const key={key:'d',stopImmediatePropagation:noop,preventDefault:noop};
keys.keydown(key);tick(80);keys.keyup(key);assert.equal(hub.position.zone,1);
const pointer={pointerId:1,clientX:330,clientY:345,button:0};
events['#shCanvaspointerdown'](pointer);
events['#shCanvaspointermove']({...pointer,clientX:250});tick(32);
events['#shCanvaspointerup'](pointer);tick();assert.equal(hub.position.zone,0);assert(!hub.position.walking);
events['#shMappointerdown']({clientX:1110/w.W*900,clientY:804/w.H*600});arrive();
assert.equal(hub.position.zone,3);assert.equal(hub.position.x,1110);
for(let i=0;i<16;i++){
 if(!hub.active)hub.enter();
 el(i<9?'#shStores':'#shMissions').children[i<9?i:i-9].onclick();arrive();
 assert.equal(hub.position.x,pts[i].x);assert.equal(hub.position.y,pts[i].y);
 el('#shAct').onclick();
 if(i>=4&&i<9){assert.equal(el('#shTalk p').textContent,pts[i].line);el('#shTalk button').onclick()}
}
assert.deepEqual(callbacks,['hq','skin','upgrade','gear',...'FEDCBAS']);
console.log('PASS street controls: actual WASD, drag joystick, minimap route, 4 service callbacks, 5 conversations and 7 mission handoffs');
