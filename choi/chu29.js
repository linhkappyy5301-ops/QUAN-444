// Warm up the existing HUD aliases before Canvas caches a street sign.
// No input hooks or rendering loop. letters96 already remeasures on loadingdone.
(()=>{
 'use strict';
 const fonts=document.fonts;
 if(!fonts?.load)return;
 const faces=['400 16px BangDo444','700 12px BuiSat','800 28px MauKho',
  '700 14px QUI','700 16px QPunk','800 19px Hem444Panel','800 19px "Q444 Ben Tau Punk"'];
 for(const face of faces)fonts.load(face,'Quận 444 · Vãng lai').catch(()=>{});
})();
