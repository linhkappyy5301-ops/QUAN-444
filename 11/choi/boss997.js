/* 9.9.7 · Five original ranked encounters. The existing save and mode are unchanged. */
(()=>{
'use strict';
const G=globalThis,D=document;
const defs={
 ret:{rank:'A',name:'Rết Ngàn Đốt',col:'#f5a36d',h:150,zone:1,tip:'Giáp trước cứng. Vòng ra đuôi sáng hoặc chờ nó trồi lên.'},
 nhan:{rank:'S',name:'Thiên Nhãn',col:'#ce9fff',h:148,zone:3,tip:'Né tia ngắm. Nhảy đánh hoặc chờ mắt hạ xuống.'},
 mieu:{rank:'B',name:'Ông Miếu',col:'#e4c47d',h:154,zone:0,tip:'Nhử cú đập rồi phản công lúc lõi nứt sáng.'},
 guong:{rank:'S',name:'Kẻ Phản Chiếu',col:'#e2b4ff',h:178,zone:2,tip:'Đổi đòn sau hai lần lặp. Né vòng phản chiếu.'},
 rap:{rank:'B',name:'Rạp Nuốt Phim',col:'#ffad54',h:132,zone:0,tip:'Lướt ngang né tia chiếu. Áp sát lúc đèn tắt.'},
 tre:{rank:'C',name:'Cá Trê Điện',col:'#c4f26b',h:130,zone:1,tip:'Né vũng điện. Đánh mạnh lúc nó xả hết điện.'}
};
const imgs={};for(const id of Object.keys(defs)){const img=new Image();img.src=id==='rap'?'v21-rap.png':'assets/boss997/'+id+'.webp';imgs[id]=img}
const roll=ldRoll;
ldRoll=function(){
 const offers=roll.apply(this,arguments)||ldOffers;
 if(LD.completed<2||!Array.isArray(offers))return offers;
 // At most one new encounter per board. Songs and scripted hunts retain their bosses.
 const candidates=offers.filter(c=>c&&!c.do99&&!c.special&&!c.dem&&!c.a5&&c.song==null&&Object.values(defs).some(d=>d.rank===c.rank&&d.zone===c.zone));
 if(candidates.length&&Math.random()<.75){
  const c=candidates[Math.floor(Math.random()*candidates.length)],pool=Object.keys(defs).filter(id=>defs[id].rank===c.rank&&defs[id].zone===c.zone),id=pool[Math.floor(Math.random()*pool.length)],d=defs[id];
  Object.assign(c,{boss997:id,boss:true,cat:'Săn boss',title:'Truy săn '+d.name,desc:d.tip,condition:'Dị thể đặc biệt · '+d.name});
 }
 return offers;
};
const load=loadLevel;
loadLevel=function(){const r=load.apply(this,arguments);if(boss?.boss997)boss.qKind=boss.boss997;return r};
const objective=ldObjective;
ldObjective=function(c=ldContract,progress=false){
 const out=objective.apply(this,arguments),d=defs[c?.boss997];if(d)for(const o of out)if(o.label==='Hạ Mồm Cống')o.label='Hạ '+d.name;return out;
};
const target=u4ObjTarget;
u4ObjTarget=function(label){if(defs[ldContract?.boss997]&&label==='Hạ '+defs[ldContract.boss997].name)return boss&&!boss.dead?boss:null;return target.apply(this,arguments)};
function install(b,id){
 const d=defs[id];if(!b||!d)return;
 Object.assign(b,{boss997:id,name:d.name,kind:id,action:'song',phase:1,qKind:id,awake:false,z:id==='nhan'?67:0,hide:false,
  intro99:{serial:20+Object.keys(defs).indexOf(id),name:d.name.toUpperCase(),tag:d.tip,ink:d.col,glow:d.col,h:d.h},
  ai997:{wait:1.1,step:0,age:0,state:'ready',recovery:0,dir:1,repeat:0,last:'',lastHit:-10,notice:-10,pools:[]}});
}
Q4.onEnter.push(s=>{if(s.boss&&!s.do99&&s.song==null&&boss&&defs[ldContract?.boss997])install(boss,ldContract.boss997)});
const strike=(b,o)=>G.Q4B.strike({source:b,col:defs[b.boss997].col,...o});
const ang=(b,p)=>Math.atan2(p.y-b.y,p.x-b.x);
function recovery(b,n){const a=b.ai997;if(n>=2.6)n=Math.max(1.8,n*(b.phase===2?.7:.81));a.state='recover';a.recovery=n;a.wait=n;b.hide=false;b.z=0}
function act(b,p){
 if(G.Q23Tactics?.special(b,p,recovery))return;
 const a=b.ai997,id=b.boss997,phase=b.phase>1,aim=ang(b,p),t=phase?.75:1.05;
 a.step++;a.state='cast';a.dir=player.x<b.x?1:-1;
 if(id==='ret'){
  if(a.step%2){a.state='burrow';b.hide=true;const spot=freeNear(p.x,p.y);strike(b,{x:spot.x,y:spot.y,r:76,t,dmg:22,big:1,go:()=>{if(!b.dead){b.x=spot.x;b.y=spot.y;recovery(b,2.8)}}});a.wait=t+.15}
  else{strike(b,{shape:'fan',x:b.x,y:b.y,a:aim,r:190,span:2.3,t,dmg:19});a.wait=t+.4}
 }else if(id==='nhan'){
  b.z=67;for(let k=0;k<(phase?3:2);k++)strike(b,{shape:'line',x:b.x,y:b.y,a:aim+(k-(phase?1:.5))*.45,L:700,w:46,t,delay:k*.44,dmg:23,beam:1,go:k===(phase?2:1)?()=>recovery(b,3.1):undefined});a.wait=t+(phase?1:.6)
 }else if(id==='rap'){
  const go=()=>{if(!b.dead)recovery(b,phase?1.8:2.3)};
  if(a.step%2)strike(b,{shape:'line',x:b.x,y:b.y,a:aim,L:580,w:54,t,dmg:22,beam:1,go});
  else strike(b,{shape:'fan',x:b.x,y:b.y,a:aim,r:182,span:1.57,t,dmg:18,go});
  a.wait=t+.25;
 }else if(id==='mieu'){
  strike(b,{x:b.x,y:b.y,r:125,t:t+.2,dmg:24,big:1,go:()=>recovery(b,3.3)});a.wait=t+.35
 }else if(id==='guong'){
  strike(b,{shape:'fan',x:b.x,y:b.y,a:aim,r:230,span:1.5,t,dmg:20});
  if(phase)strike(b,{x:p.x,y:p.y,r:53,t:t+.5,dmg:17});a.wait=t+.8
 }else{
  // Separate puddles have finite life. Space between them remains safe ground.
  const r=Q4.R;for(let k=0;k<(phase?4:3);k++){
   const x=Math.max(r.x0+45,Math.min(r.x1-45,p.x+Math.cos(k*2.4+a.step)*115)),
    y=Math.max(r.y0+45,Math.min(r.y1-45,p.y+Math.sin(k*2.4+a.step)*95));
   strike(b,{x,y,r:46,t:t+k*.16,dur:2.2,dmg:13,bolt:1});}
  strike(b,{x:b.x,y:b.y,r:108,t:t+1.2,dmg:20,big:1,go:()=>recovery(b,3.2)});
  a.wait=t+1.35
 }
}
function tick(b,p,dt){
 if(!b||b.dead||!b.ai997||!p)return;
 const a=b.ai997;a.age+=dt;a.recovery=Math.max(0,a.recovery-dt);
 if(!b.awake)return;
 if(b.hp<b.max*.5)b.phase=2;
 if(b.stun>0||b.frozen>0){if((b.stun>.18||b.frozen>0)&&(a.state==='burrow'||a.state==='cast')){recovery(b,2)}return}
 if(a.recovery>0)return;
 if(a.state==='recover'){a.state='ready';a.wait=.45;if(b.boss997==='nhan')b.z=67}
 a.wait-=dt;
 if(a.wait<=0){if(a.state==='burrow'||(a.state==='cast'&&['nhan','mieu','tre','rap'].includes(b.boss997))){recovery(b,2.6);return}act(b,p);return}
 if(a.state==='ready'&&G.Q23Tactics?.approach(b,p,dt))return;
 if(a.state==='ready'&&b.boss997!=='mieu'&&b.boss997!=='nhan'){
  const d=Math.hypot(p.x-b.x,p.y-b.y);if(d>125)moveO(b,(p.x-b.x)/d*40*dt,(p.y-b.y)/d*40*dt,26);
 }
}
const update0=update;
update=function(dt){const out=update0.apply(this,arguments);if(mode==='play')tick(boss,player,dt);return out};
function verdict(b,p,own,kind,now){
 const a=b.ai997,id=b.boss997;if(a.state==='burrow'||b.hide)return 'Lặn xuống đất';
 if(a.recovery>0)return '';
 if(id==='ret'&&(p.x-b.x)*a.dir<=0)return 'Giáp trước · đánh đuôi';
 if(id==='nhan'&&p.z<38&&![1,2,4].includes(active))return 'Bay cao · nhảy hoặc chờ hạ';
 if(id==='mieu'&&(p.x-b.x)*a.dir<=0&&kind==='attack')return 'Giáp đá · nhử cú đập';
 if(id==='guong'&&own){
  if(kind!==a.last||now-a.lastHit>2.5){a.last=kind;a.repeat=0}
  if(now-a.lastHit>.10){a.repeat++;a.lastHit=now}
  if(a.repeat>=3){
   if(!a.reflect||now-a.reflect>2.2){a.reflect=now;strike(b,{x:p.x,y:p.y,r:65,t:.9,dmg:23,col:'#e8a8ff'})}
   return 'Phản chiếu · đổi chiêu';
  }
 }
 return '';
}
const hit=hitBoss;
hitBoss=function(n,own=true){
 const b=boss;if(!b?.ai997||b.dead||!(n>0))return hit.apply(this,arguments);
 b.awake=true;const a=b.ai997,kind=G.Q59FX?.pose(active)?.kind||(over?'over':'attack'),why=verdict(b,player,own,kind,elapsed);
 if(why){if(elapsed-a.notice>.65){a.notice=elapsed;G.Q4J?.num(b.x,b.y,90,why,'#ffe0a5',true)}return}
 const out=hit.apply(this,arguments);
 if(b.dead){for(const f of G.Q4B.fx)if(f.source===b){f.done=true;f.life=0;f.dmg=0}toast(b.name+' ĐÃ GỤC · VỀ LỐI THOÁT')}
 return out;
};
function paint(img,x,y,h,flip=1,alpha=1){
 if(!img?.complete||!img.naturalWidth)return false;
 const w=h*img.naturalWidth/img.naturalHeight;ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=false;ctx.drawImage(img,-w/2,-h,w,h);ctx.restore();return true
}
const draw=drawBoss25;
drawBoss25=function(b,t){
 if(!b?.ai997)return draw.apply(this,arguments);
 const d=defs[b.boss997],a=b.ai997,q=pr(b.x,b.y,b.z||0),h=d.h;
 shadow3(b.x,b.y,49);
 if(b.hide){label(b.x,b.y,25,'DƯỚI ĐẤT','#f7a76d',12);return}
 const lift=a.recovery>0?0:Math.sin(t*4)*3;
 const flip=b.boss997==='rap'?1:a.dir; // source art faces left, direction 1 is left
 if(!paint(imgs[b.boss997],q[0],q[1]+lift,h,flip,b.flash?.65:1))return draw.apply(this,arguments);
 if(a.recovery>0){light(q[0],q[1]-h*.45,55,d.col+'55');label(b.x,b.y,h+18+(b.z||0),'SƠ HỞ', '#a8ffc1',13)}
 else if(b.boss997==='ret'){const tail=pr(b.x+58*a.dir,b.y,4);ctx.save();ctx.fillStyle='#ffe47b';ctx.beginPath();ctx.arc(tail[0],tail[1],5,0,Math.PI*2);ctx.fill();ctx.restore()}
 label(b.x,b.y,h+5+(b.z||0),d.name,d.col,13);
};
const hud=updateHUD;
updateHUD=function(){const out=hud.apply(this,arguments);if(boss?.ai997&&!boss.dead){
 const nm=D.getElementById('bossbar')?.querySelector('div'),ph=D.getElementById('bossphase');if(nm)nm.textContent=boss.name;
 if(ph)ph.textContent=(boss.phase>1?'PHA 2 · ':'')+(boss.ai997.recovery>0?'SƠ HỞ · PHẢN CÔNG':defs[boss.boss997].tip);
 }return out};
const gate=drawGate25;
function darkRift(s){
 // Dark tiles still receive a distinct torn gateway.
 const colors=s?.song!=null?G.Q4B.SONGS[s.song]?.tiles:Q4_THEMES[s?.theme]?.tiles;
 if(!colors?.length)return false;
 return colors.filter(v=>{const n=parseInt(v.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;return b>g+3&&b>r+5&&Math.max(r,g,b)<100}).length>=Math.ceil(colors.length/2)
}
drawGate25=function(t){
 if(G.Q16Gates&&G.Q90Block?.live()&&darkRift(Q4.spec))
  return G.Q16Gates.battle(t,G.Q90Block.still(),true);
 return gate.apply(this,arguments)
};
function difficultyBar(){
 if(!D.defaultView)return;
 const el=D.getElementById('dialog'),anchor=el?.querySelector('.briefHero,.ldSquad,h2');if(!anchor||el.querySelector('.mode997'))return;
 const row=D.createElement('div');row.className='mode997';
 const btn=D.createElement('button');btn.type='button';const caption=D.createElement('small');row.append(btn,caption);
 if(el.classList.contains('ldBoard')){
  const wanted=D.createElement('button');
  wanted.type='button';wanted.id='story111';wanted.setAttribute('aria-keyshortcuts','t');
  const title=G.Q14Story?.rescued&&!G.Q14Story.won?'Truy nã':'Đấu tập';
  if(G.Q14Story?.rescued)wanted.dataset.history=G.Q14Story.won?'done':'gate';
  wanted.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 22V5M12 22V3M20 22V5M1 10Q12 6 23 10M1 16H23" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M4 2 1 7h6zm8-2L9 5h6zm8 2-3 5h6z"/></svg><span>'+title+' · </span>Bảy Móc';
  wanted.setAttribute('aria-label',title+' · Bảy Móc · Kẻ Gác Cổng');
  wanted.title=title+' · Bảy Móc · Kẻ Gác Cổng';
  if(G.Q444Wanted?.cleared)wanted.setAttribute('data-cleared','');
  wanted.onclick=()=>G.Q444Wanted.open();
  row.append(wanted);
 }
 const refresh=()=>{
  const hard=G.QHard991.enabled;
  btn.textContent=hard?'Thử thách Huyền Thoại ⇄':'Tiêu chuẩn ⇄';
  btn.title=hard?'Phá giáp, né rồi phản đòn. Mở nhiệm vụ skin Huyền Thoại.':'Độ khó theo hạng. Có thể đổi trước khi vào trận.';
  caption.textContent=el.classList.contains('ldBoard')?(hard?'Phá giáp, né rồi phản đòn.':'Độ khó theo hạng.'):btn.title;
 };
 btn.onclick=()=>{G.QHard991.set(!G.QHard991.enabled);refresh()};refresh();anchor.after(row);
}
for(const name of ['board','brief']){
 if(name==='board'){const f=ldBoard;ldBoard=function(){const r=f.apply(this,arguments);difficultyBar();return r}}
 else{const f=ldBrief;ldBrief=function(){const r=f.apply(this,arguments);difficultyBar();return r}}
}
G.QBoss997=Object.freeze({defs,install,tick,verdict,darkRift});
})();
