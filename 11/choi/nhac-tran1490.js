// 14.9 · Nhạc nghe theo trận. Vẫn đúng bài của game, không thêm tiếng nào:
// loa kẹo kéo bật thì bài đang phát chạy qua cái loa rè; nổ gần thì ù tai một
// nhịp; gần gục thì nhạc đục lại. Ý từ nhạc thích ứng của Tone.js, viết bằng
// Web Audio sẵn có nên không tải thêm thư viện.
(()=>{
 'use strict';
 const G=globalThis;if(G.QNhac1490)return;
 let bus=null,state='',boomAt=-9,booms=0;
 function wire(){
  const M=G.Q4Music?._M,c=M?.ctx;if(!c||!M.comp||bus?.c===c)return bus;
  try{
   const dry=c.createGain(),low=c.createBiquadFilter(),wet=c.createGain(),band=c.createBiquadFilter(),cut=c.createBiquadFilter(),grit=c.createWaveShaper();
   low.type='lowpass';low.frequency.value=20000;low.Q.value=.3;
   band.type='highpass';band.frequency.value=420;cut.type='lowpass';cut.frequency.value=3100;cut.Q.value=1.4;
   const v=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;v[i]=Math.tanh(x*2.2)/Math.tanh(2.2)}grit.curve=v;
   dry.gain.value=1;wet.gain.value=0;
   // Nối nhánh mới xong mới tháo nhánh cũ: lỗi giữa chừng thì nhạc vẫn nguyên.
   M.comp.connect(low);low.connect(dry).connect(c.destination);
   M.comp.connect(band);band.connect(cut).connect(grit).connect(wet).connect(c.destination);
   M.comp.disconnect(c.destination);
   bus={c,dry,low,wet};
  }catch{bus=null}
  return bus;
 }
 const to=(p,v,s)=>{const t=bus.c.currentTime;p.cancelScheduledValues(t);p.setTargetAtTime(v,t,s)};
 function set(next){
  if(next===state)return;
  if(!wire()){return}
  state=next;
  if(next==='loa'){to(bus.dry.gain,.12,.05);to(bus.wet.gain,1.05,.05);to(bus.low.frequency,20000,.05)}
  else{
   to(bus.wet.gain,0,.18);to(bus.dry.gain,1,.18);
   to(bus.low.frequency,next==='u'?520:next==='nguy'?1500:20000,next==='u'?.015:.3);
  }
 }
 function tick(){
  let next='';
  if(typeof mode!=='undefined'&&mode==='play'&&ldAccepted&&party?.[active]){
   const H=G.QHem1480,c=party[active],n=H?.booms||0;
   if(n!==booms){booms=n;boomAt=elapsed}
   if(H?.things.some(o=>o.kind==='loa'&&o.state==='hat'))next='loa';
   else if(elapsed-boomAt>=0&&elapsed-boomAt<.35)next='u';
   else if(c.hp>0&&c.hp<c.maxhp*.25)next='nguy';
  }else boomAt=-9;
  // Chưa có gì để đổi thì không đụng vào đường tiếng.
  if(next||state)set(next);
 }
 const step=update;
 update=function(){const r=step.apply(this,arguments);tick();return r};
 // Rời trận bằng đường nào cũng trả nhạc về bình thường.
 setInterval(()=>{if(state&&(typeof mode==='undefined'||mode!=='play'))set('')},400);
 G.QNhac1490=Object.freeze({get state(){return state},get wired(){return !!bus},tick});
})();
