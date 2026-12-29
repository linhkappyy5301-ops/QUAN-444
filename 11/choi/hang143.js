// 14.3 · The team rank follows XP, independently of the grade for one fight.
// No device clock checks. A quick rematch and a hunt from the board share this rule.
(()=>{
 'use strict';
 const G=globalThis;
 const base={hp:.94,atk:.92};
 function multiplier(stat){
  const bonus=G.QPho143?.bonus()?.[stat];
  return base[stat]*(1+(Number.isFinite(bonus)?Math.max(0,Math.min(.05,bonus)):0));
 }
 function progress(lead=G.Q75?.main??chosen){
  const r=ldRank(),rank=LD_RANKS[r],next=LD_RANKS[r+1]||null;
  const xp=LD.xp,start=LD_THRESH[r],total=LD_THRESH[r+1]??xp;
  const left=total-xp,pct=next?Math.floor(100*(xp-start)/(total-start)):100;
  const branches=G.QRank992.progress(lead).count,missing=G.QRank992.min-branches;
  const hint=!next&&missing>0?'Xưởng Sắt · Luyện thêm '+missing+' nhánh để săn S':
   next?'Thắng kèo '+rank+' · Còn '+left+' XP lên '+next:'Đủ sức nhận kèo S';
  return {rank,next,xp,total,left,pct,branches,hint};
 }
 // Base amounts, before extra objectives, events, rival splits or grade bonuses.
 function preview(c){
  if(!c||c.practice||c.arena999||c.gate22)return {xp:0,coins:0,samples:0};
  return {xp:c.xp||0,coins:c.coins||0,samples:(c.c||0)+(c.s||0)+ldBossPay23(c)};
 }
 G.QHang143=Object.freeze({multiplier,progress,preview});
})();
