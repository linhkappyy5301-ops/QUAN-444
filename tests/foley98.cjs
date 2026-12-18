// Run with CHROMIUM_PATH=... node tests/foley98.cjs [previous/index.html].
// Inspect the browser's actual PCM, source timing, listener position and stop calls.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const previous=process.argv[2],game=path.resolve(previous||path.join(__dirname,'../index.html'));
async function check(b,touch){
 const p=await b.newPage({viewport:touch?{width:390,height:844}:{width:1366,height:768},isMobile:touch,hasTouch:touch});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(45000);
 await p.addInitScript(()=>{
  const next=requestAnimationFrame;
  window.requestAnimationFrame=f=>f.name==='loop'?0:next(f);
  const seen=window.cues=[],links=new WeakMap();
  const positioned=new WeakMap(),at=AudioParam.prototype.setValueAtTime;
  AudioParam.prototype.setValueAtTime=function(x){positioned.set(this,x);return at.apply(this,arguments)};
  const link=AudioNode.prototype.connect,play=AudioBufferSourceNode.prototype.start,stop=AudioBufferSourceNode.prototype.stop;
  AudioNode.prototype.connect=function(to){links.set(this,to);return link.apply(this,arguments)};
  AudioBufferSourceNode.prototype.start=function(){
   if(this.buffer?.sampleRate===22050&&!this.loop){
    const gain=links.get(this),pan=links.get(gain);
    seen.push({n:this,b:this.buffer,side:positioned.get(pan?.pan),volume:gain?.gain?.value||0,stop:false});
   }
   return play.apply(this,arguments)
  };
  AudioBufferSourceNode.prototype.stop=function(){
   const match=seen.find(x=>x.n===this);if(match)match.stop=true;
   return stop.apply(this,arguments)
  };
 });
 await p.goto(pathToFileURL(game).href+'?khach',{waitUntil:'domcontentloaded'});
 if(touch)await p.tap('#prefs57');else await p.click('#prefs57');
 await p.waitForFunction(()=>Q4Music._M.ctx?.state==='running');
 if(!previous){
  // Allow one natural pass of the game's ambience clock before the stamp.
  await p.evaluate(()=>{document.getElementById('settings57').close()});
  await p.waitForFunction(()=>cues.some(x=>Math.abs(x.b.duration-.81)<.001));
 }
 const metrics=await p.evaluate(()=>{
  const c=Q4Music._M.ctx,before=Q444Score.level(),prior=cues.length;
  const t0=performance.now(),ok=Q59Sound.play('negative98',active),first=performance.now()-t0;
  const dupe=Q59Sound.play('negative98',active),emitted=cues.length-prior;
  const result={ok,dupe,emitted,first};
  if(!ok)return result;
  const {b,n,volume}=cues.at(-1),samples=b.getChannelData(0);
  function rms(lo,hi){
   const a=samples.subarray(Math.round(b.sampleRate*lo),Math.round(b.sampleRate*hi));
   return Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length)*volume;
  }
  const sections=[[0,.04],[.05,.086],[.11,.17],[.24,.36],[.6,.64]].map(([a,b])=>rms(a,b));
  const peak=samples.reduce((m,x)=>Math.max(m,Math.abs(x)),0)*volume;
  return {...result,sections,peak,seconds:b.duration,sameContext:c===n.context,level:before===Q444Score.level()};
 });
 console.log(touch?'phone':'desktop',metrics);
 if(previous){await p.close();return}
 assert(metrics.ok&&!metrics.dupe&&metrics.emitted===1,'one victory source');
 assert(metrics.level&&metrics.sameContext);
 assert(metrics.peak>.075&&metrics.peak<.28&&metrics.seconds<=.65);
 const [snap,catch2,mid,brass,fade]=metrics.sections;
 assert(snap>.01&&catch2>.005&&mid<brass*.5&&brass>.004&&fade<brass*.15);
 const details=await p.evaluate(()=>{
  const ok=(x,msg)=>{if(!x)throw Error(msg)};
  const S=Q59Sound,c=Q4Music._M.ctx,f=Q98Foley,stamp=cues.at(-1);
  const level=document.querySelector('#scoreVolume63');
  level.value=35;level.dispatchEvent(new Event('input'));ok(Q444Score.state().volume===35,'slider');
  S.stop();ok(stamp.stop,'stop callback');
  const count=cues.length;
  const btn=document.createElement('button');btn.id='hd78done';document.body.appendChild(btn);
  btn.dispatchEvent(new MouseEvent('click',{bubbles:true}));btn.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  ok(cues.length===count+1,'UI double tap '+[count,cues.length,c.state,mode,mute,document.hidden]);
  S.stop();const ui=cues.length;
  S.play('leaf');btn.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  ok(cues.length===ui,'existing foley owns the click');btn.remove();
  S.stop();ok(S.play('negative98',active),'second stamp');ok(cues.at(-1).b===stamp.b,'PCM cache');
  toggleMute();ok(cues.at(-1).stop&&!S.play('negative98',active),'mute');toggleMute();
  mode='pause';ok(!S.play('negative98',active),'paused cue');
  mode='play';player={x:80,y:180};Q4.R={x0:0,y0:0,x1:960,y1:500};
  const q={c,events:c.createGain(),motion:new Set()};
  const data=[];
  for(const theme of ['ong','cont','cho','mai81','rap88','lo81']){
   S.stop();Q4.spec={theme};const n=cues.length;
   f.space(q,'street',c.currentTime);
   ok(f.space(q,'street',c.currentTime+2),'reserve gap '+theme+' '+c.state+' '+document.hidden+' '+mode+' '+mute);
   ok(cues.length===n+1,'room '+theme);
   const a=cues.at(-1);
   ok(a.volume>0&&a.volume<.06,'spatial gain');
   ok(player.x<500?a.side>0:a.side<0,'listener side');
   data.push([theme,a.b.duration.toFixed(2),a.volume.toFixed(3),a.side.toFixed(2)]);
   player.x=960-player.x;
   f.space(q,'street',c.currentTime+2.1);ok(cues.length===n+1,'no room retrigger');
   mode='pause';f.space(q,'silent',c.currentTime+2.2);ok(a.stop,'pause stops tail');mode='play';
  }
  ok(new Set(data.map(v=>v[1])).size>=5,'different acoustic signatures');
  const n=cues.length;
  f.space(q,'street',c.currentTime);
  q.motion.add(1);f.space(q,'street',c.currentTime+2);
  ok(cues.length===n,'crowd space');
  q.motion.clear();S.play('boss');f.space(q,'street',c.currentTime+1.5);
  ok(cues.length===n,'boss priority');
  S.stop();mode='menu';
  ok(S.play('negative98',active),'unmute');
  Object.defineProperty(document,'hidden',{value:true,configurable:true});
  document.dispatchEvent(new Event('visibilitychange'));
  ok(cues.at(-1).stop&&!S.play('negative98',active),'background stop');
  delete document.hidden;
  document.dispatchEvent(new Event('visibilitychange'));
  ok(Q444Score.state().volume===35,'kept slider');return data;
 });
 console.log('rooms',details);
 assert.deepEqual(errors,[]);
 await p.close();
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{await check(b,false);await check(b,true)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
