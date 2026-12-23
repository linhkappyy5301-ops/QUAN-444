/* Âm thanh cho cảnh quay Bà Tư chống cổng. Mượn AudioContext của game nếu có; trang xem thử tự mở một cái khi chạm. */
(()=>{
'use strict';
const G=globalThis,goc=new URL('.',document.currentScript.src).href,kho=new Map();
const TEN={save:'nhac/803/save-hook.mp3'},duong=k=>goc+(TEN[k]||'nhac/ba-tu/'+k+'.mp3');
function mo(ctx){
 const tat=()=>typeof mute!=='undefined'&&!!mute;
 const ra=ctx.createGain();ra.gain.value=tat()?0:1;ra.connect(ctx.destination);
 const giu={};let nhacKhoa='',nhac=null,het=false;
 const tai=k=>{let p=kho.get(k);if(!p){p=fetch(duong(k)).then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(b=>new Promise((y,n)=>ctx.decodeAudioData(b,y,n))).catch(e=>{kho.delete(k);console.warn('tiếng',k,e);return null});kho.set(k,p)}return p};
 const phat=(k,g,lap,vao)=>{const o={g:ctx.createGain(),bo:false};o.g.gain.value=vao?0:g;o.g.connect(ra);
  tai(k).then(b=>{if(!b||o.bo||het)return;const s=o.s=ctx.createBufferSource();s.buffer=b;s.loop=lap;s.connect(o.g);s.start();if(vao)o.g.gain.linearRampToValueAtTime(g,ctx.currentTime+vao)});return o};
 const thoi=(o,s)=>{if(!o)return;o.bo=true;const t=ctx.currentTime;o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+s);try{o.s?.stop(t+s+.05)}catch{}};
 return {
  nap:()=>Promise.all(['ba-tu','mat-xanh','not1','not2','not3','sap','dut','nghien','xich','buoc','hat','mua','save'].map(tai)),
  keu(k,g=.6){if(!het)phat(k,g,false,0)},
  nen(k,g){thoi(giu[k],.6);giu[k]=phat(k,g,true,.9)},
  nhac(k,g=.5){if(k===nhacKhoa&&nhac){nhac.g.gain.linearRampToValueAtTime(g,ctx.currentTime+1);return}thoi(nhac,1.6);nhacKhoa=k;nhac=k?phat(k,g,true,k==='save'?.05:1.4):null},
  im(){for(const k in giu)thoi(giu[k],.12);thoi(nhac,.1);nhac=null;nhacKhoa=''}, // đúng lúc cổng sập: mưa cũng tắt
  het(){if(het)return;this.im();setTimeout(()=>{het=true;ra.disconnect()},400)},
  tat(on){ra.gain.setTargetAtTime(on?0:1,ctx.currentTime,.03)}
 };
}
G.Q35Tieng=Object.freeze({mo});
})();
