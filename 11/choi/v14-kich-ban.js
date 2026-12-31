// A chapter belongs to this private session. Leave score, the calendar and account data alone.
(()=>{
 'use strict';
 const G=globalThis;
 let crossing=null,seen=false,skippedOpening=false,won=false,helped=false,cleared=0,focus='',trial='',armed=null,prior=0,time=0;
 function enter(k){
   focus=k;clearKeys();document.documentElement.dataset.scene14=k;
 }
 function leave(){
   delete document.documentElement.dataset.scene14;focus=trial='';prior=0;clearKeys();
 }
 function watch(key,done){
   const part=key==='open'?G.Q14Open:key==='train'?G.Q14Train:key==='fall'?G.Q14Fall:G.Q14Gate;
   const play=key==='gate'?part?.preview:part?.start;
   let finished=false;
   function finish(outcome){
     if(finished)return;finished=true;
     leave();done(outcome);
   }
   if(!play){console.warn('Thiếu cảnh',key);finish();return}
   enter(key);
   try{play(finish)}catch(err){console.error(err);finish()}
 }
 function begin(done){
   if(focus)return true;
   if(G.Q25Campaign?.started()){seen=true;skippedOpening=true;G.QCompass991?.skip()}
   if(seen||mode!=='menu')return false;
   seen=true;G.Q4Music?.beginOpening?.();audioStart();G.QCompass991?.skip();
   // Only the campaign can skip the first landing. Preview exits return to the reel.
   function arrive(outcome){
     G.Q4Music?.endOpening?.();
     skippedOpening=outcome==='skip';
     G.Q25Campaign?.start();
     if(skippedOpening&&G.Q27Skip?.arrive())return;
     done();
   }
   if(G.Q25Lines&&G.Q25Campaign){
     enter('open')
     const seq=['boat','eye','sau']
     function next(out){
       if(out==='skip'){leave();arrive('skip');return}
       if(seq.length){G.Q25Lines.play(seq.shift(),next);return}
       leave();watch('train',arrive)
     }
     // 12.0: mở màn là Ngày 29 nhìn qua khe tôn. Bỏ qua cảnh này vẫn vào bến ghe như cũ.
     next() // kể thẳng từ lúc bị hút vào Quận; bỏ flash-forward Ngày 29
     return true
   }
   watch('open',outcome=>{
     if(outcome==='skip')arrive(outcome);
     else watch('train',arrive);
   });
   return true;
 }
 function contract(c){
   G.Q25Campaign?.prepare(c);
   crossing=null;
   armed=(G.Q25Campaign?G.Q25Campaign.meteor():!helped&&cleared>0)&&!c?.arena999&&!c?.do99&&c&&!c?.practice?c:null;
   prior=time=0;
 }
 function tick(ms){
   if(focus)return true;
   if(!armed){G.Q25Campaign?.witness(ms);return false}
   if(mode!=='play'||document.hidden||!ldAccepted||ldRewarded||lost72||!player||party[active]?.hp<=0||ldContract!==armed){
     prior=0;return false
   }
   if(prior)time+=Math.min(80,ms-prior);
   prior=ms;
   const star=G.Q64Meteor;
   if(!crossing){
     if(time<5500||!star||U4.expanded||document.querySelector('dialog[open]'))return false;
     if(!star.story22())return false;
     crossing=star.state;
   }
   if(crossing.active&&!crossing.rescue22)return false;
   star.release22();crossing=null;
   armed=null;
   const saved=player;
   watch('fall',()=>{
     helped=true;G.Q25Campaign?.rescue();
     // Resume the exact street and party with a short safe window.
     if(mode==='play'&&saved===player){
       saved.inv=Math.max(2,saved.inv||0);
       G.Q14Open?.tip('Nhớ quay lại gặp Bà Tư.');
     }
     refresh();
   });
   return true
 }
 function refresh(){
   const b=document.getElementById('story111');
   if(b)b.dataset.history=won?'done':helped?'gate':cleared?'sky':'new';
 }
 function goi(m,p={}){
   if(trial)return;
   if(m==='xongKeo'){
     if(crossing)G.Q64Meteor?.release22();crossing=null;armed=null;
     if(p.win)cleared++;
   }
   if(m==='haBayMoc'){won=true;G.Q25Campaign?.gateWin()}
   refresh();
 }
 G.Q14KichBan=Object.freeze({goi});
 G.Q14Story=Object.freeze({begin,tick,contract,skipIntro(skipped=false){seen=true;if(skipped)skippedOpening=true;else G.QDanDuong?.all()},get skippedOpening(){return skippedOpening},
   get pending22(){return !!armed&&armed===ldContract},get active(){return !!focus||!!G.Q25Lines?.active||!!G.Q25Campaign?.active}, get rescued(){return trial==='gate'||(G.Q25Campaign?G.Q25Campaign.gateReady():helped)},
   get won(){return won||!!G.Q25Campaign?.gateDone()},get clears(){return cleared},get previewing(){return !!trial},
   preview(key,done){
     if(focus||mode!=='menu'||!['open','train','fall','gate'].includes(key))return;
     trial=key;audioStart();watch(key,done)
   }
 });
})();
