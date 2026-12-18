// Shared short status channel. Never open a modal or interrupt the current input.
(()=>{
 'use strict';
 const G=globalThis;
 function notice(text,seconds=2.5){
  if(mode!=='play'||!text||G.Q59Tap?.active||G.Q80Training?.active||U4.expanded||document.hidden)return false;
  if(document.getElementById('print789')||document.getElementById('wire790')||
    (seconds>=3&&toastTimer>.4))return false;
  toast(text);toastTimer=seconds;return true;
 }
 G.Q80=Object.freeze({notice});
})();
