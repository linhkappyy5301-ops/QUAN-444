'use strict';
// QUẬN 444 · Alpha 5 "ÂM BẢN" — CẢM GIÁC ĐÁNH, NHỊP, XẾP HẠNG, HƯỚNG DẪN THEO NGỮ CẢNH
// Nạp sau nhac444.js. Chỉ bọc (wrap) hàm có sẵn; không đổi save qt444-living-v1.
//  · Khựng đòn (hit-stop), rung màn, số sát thương, chí mạng, đẩy lùi, chậm thời gian khi sạch ải.
//  · Combo 3 đòn của Lê Duy dạng người, dùng sheet đòn đánh 8 khung do ChatGPT làm (assets/motion/).
//  · NHỊP: hạ dị thể liên tục để nhân điểm; cuối hợp đồng chấm hạng S/A/B/C/D, thưởng thêm xu.
//  · Chết: 1 giây "TÍN HIỆU MẤT" rồi mới hiện bảng; có nút THỬ LẠI NGAY (phím R).
//  · Mẹo hiện đúng lúc cho người mới (lưu riêng ở qt444-hint-v1).
(function(){
const J={stop:0,slow:0,slowK:1,kick:0,clock:0,nums:[],decals:[],combo:0,comboT:0,maxCombo:0,score:0,hits:0,roomHits:0,roomT:0,rooms:0,
 clean:0,fast:0,fin:false,duyStep:0,duyLast:-9,crit:.1,dieT:0,dying:false,stamp:null,hintQ:[],hintEl:null,hintT:0,hintAt:0,beatT:0,lastContract:null,
 sheet:null,sheetOK:false,reduce:false,pickPitch:0,pickT:0,focus:null,focusT:0};
try{J.reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
const rnd=Math.random;

// All three clocks (world, wind-up, cels) must agree on the last fraction of
// an impact pause. The first two readers just sample. Only the world consumes it.
J.simDelta76=function(dt,consume=false){
 const held=Math.min(dt,Math.max(0,J.stop)),slow=Math.min(dt-held,Math.max(0,J.slow));
 if(consume){J.stop=Math.max(0,J.stop-held);J.slow=Math.max(0,J.slow-slow)}
 return dt-.94*held-(1-J.slowK)*slow;
};
function settleLens(){
 J.stop=J.slow=J.kick=J.recoilAge=J.aimX76=J.aimY76=0;
 J.met=0;J.slowK=J.recoilDir=J.giam=1;J.killSoundAt=-1;
}
settleLens();
// 14.7.9: many hits landing together are one nudge, and a long flurry tires:
// every nudge soon after another is weaker, so the picture never keeps rocking.
function nudge(power){
 if(power<=.55||J.recoilAge<.16&&J.kick>.55)return;
 J.giam=1-.8*(J.met||0);J.met=Math.min(1,(J.met||0)+.4);
}
function impulse(power,pause,side){
 // In a crowd the strongest strike owns the direction. Never stack pauses
 // for multiple contacts from one swing or a fan of projectiles.
 J.stop=Math.max(J.stop,pause);
 if(J.reduce)return;
 nudge(power);
 if(power>=J.kick&&(J.recoilAge>=.16||J.kick<=.55)){J.recoilAge=0;J.recoilDir=side}
 J.kick=Math.min(1,Math.max(power,J.kick));
}
function impact(target,dealt,own,crit){
 target.crit98=crit;
 if(!dealt||!player||(!own&&!target.dead))return;
 const dead=target.dead,big=target===boss,fin=J.fin||globalThis.Q444Next?.state.rush?.target===target;
 const heavy=fin||crit||dealt>=Math.max(40,(party[active]?.atk||26)*1.5);
 const power=big&&dead?1:!own?.33:dead?.84:heavy?.78:big?.53:.39;
 const pause=big&&dead?.082:!own?.021:dead?.055:heavy?.046:big?.026:.018;
 const dx=IX*(target.x-player.x)+IY*(target.y-player.y);
 impulse(power,pause,Math.abs(dx)<3?player.face||1:Math.sign(dx));
}
function frameTarget(p){
 // The normal camera still applies movement lead, exponential damping and
 // room bounds once. Lend some lead to the current mark while standing still.
 const f=J.focus;
 if(J.reduce||VW<=VH||!p.ground||p.dash||!f||f.hide||f.dead||!visible(p,f)){
  J.aimX76=J.aimY76=0;return;
 }
 const gate=Math.max(0,1-Math.hypot(p.vx,p.vy)/155)*Math.min(1,J.focusT/.13);
 J.aimX76=clamp((f.x-p.x)*.12,-18,18)*gate;
 J.aimY76=clamp((f.y-p.y)*.12,-10,10)*gate;
}

// ---------- Sheet đòn đánh Duy (dạng người) ----------
J.sheet=new Image();J.sheet.onload=()=>{J.sheetOK=J.sheet.naturalWidth>=1500};J.sheet.src='assets/motion/duy-nguoi-attack.png?v=880';
const FW=192,FH=227,FDRAW=80; // khung 192×227, bàn chân ở đáy; vẽ cao 80 px ≈ chiều cao dáng đứng human-idle (75)
try{for(let k=0;k<8;k++)Q444_SPRITE['duyatk:'+k]=[FDRAW]}catch(e){}
const _sprite=sprite;
sprite=function(name,x,y,h,face=1,alpha=1,stretch=1){
 if(typeof name==='string'&&name.startsWith('duyatk:')){
  if(!J.sheetOK)return _sprite('human-attack',x,y,q444SpriteH('human-attack'),face,alpha,stretch);
  const k=+name.slice(7)||0,w=h*FW/FH;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.globalAlpha=alpha;ctx.drawImage(J.sheet,k*FW,0,FW,FH,Math.round(-w/2),Math.round(-h),Math.round(w),Math.round(h));ctx.restore();return}
 return _sprite(name,x,y,h,face,alpha,stretch)};
const _charPose=charPose;
charPose=function(i,moving,ground,att,evo=over>0){
 if(i===0&&!evo&&att&&J.sheetOK&&player&&ground){const prog=1-clamp((player.attack||0)/.56,0,1),seq=[[1,2,2],[3,4,4],[5,6,6]][player.q4step||0];return 'duyatk:'+seq[Math.min(2,Math.floor(prog*3))]}
 return _charPose(i,moving,ground,att,evo)};

// ---------- Âm thanh nhỏ ----------
function sfx(seq){if(mute||!ac)return;for(const a of seq)try{sound(...a)}catch(e){}}
function noiseHit(v=.05,lp=900,d=.07){if(globalThis.Q59Sound?.hasImpact?.())return;if(mute||!ac||!ac.createBuffer)return;try{const n=Math.floor(ac.sampleRate*d),buf=ac.createBuffer(1,n,ac.sampleRate),c=buf.getChannelData(0);for(let i=0;i<n;i++)c[i]=(rnd()*2-1)*(1-i/n)**2.2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=lp;g.gain.value=v;s.connect(f).connect(g).connect(ac.destination);s.start()}catch(e){}}

// ---------- Số sát thương ----------
// Choose a free label position once on impact. A crowd should not reshuffle
// older damage numbers when a fresh hit, combo or energy award comes in.
const freeLabels=[],nearby=new Float64Array(40*4);
const slots=[[0,0],[0,-23],[1,-6],[-1,-6],[0,-46],[1,-30],[-1,-30],[0,-69],[1,-54],[-1,-54]];
function releaseLabels(){while(J.nums.length)freeLabels.push(J.nums.pop())}
function num(x,y,z,txt,col,big=false){
 const n=J.nums.length===40?J.nums.shift():freeLabels.pop()||{};
 n.x=x+(rnd()-.5)*14;n.y=y;n.z=z;n.txt=txt;n.col=col;n.big=big;n.t=n.dx=n.dy=0;
 n.max=big?.95:.75;n.vx=(rnd()-.5)*26;n.w=Math.min(160,Math.max(24,String(txt).length*(big?12:10)+8));
 if(J.reduce)n.vx=0;
 if(J.nums.length){
  const [a,b]=pr(n.x,y,z);let end=0;
  for(const m of J.nums){
   if(m.t>m.max*.88)continue;
   const q=pr(m.x,m.y,m.z+m.t/m.max*34);
   const u=q[0]+(m.dx||0)-a,v=q[1]+(m.dy||0)-b;
   if(Math.abs(u)<186&&Math.abs(v)<94){
    nearby[end++]=u;nearby[end++]=v;
    nearby[end++]=(n.w+m.w)*.5+4;nearby[end++]=big||m.big?23:19;
   }
  }
  const step=n.w*.5+19;
  let best=Infinity;
  for(const [offset,dy] of slots){
   const dx=offset*step;
   let cost=b+dy<20||a+dx<n.w*.5||a+dx>VW-n.w*.5?2:0;
   for(let k=0;k<end;k+=4)if(Math.abs(dx-nearby[k])<nearby[k+2]&&Math.abs(dy-nearby[k+1])<nearby[k+3])cost++;
   if(cost<best){best=cost;n.dx=dx;n.dy=dy}
   if(!cost)break;
  }
 }
 J.nums.push(n);
}
function knock(e,k){if(!e||e===boss||e.dead||k<=0)return;if(e.c80?.hold||e.qAI==='tank'&&e.qState==='guard')return;const d=dist(e,player)||1;moveO(e,(e.x-player.x)/d*k,(e.y-player.y)/d*k,15)}

// ---------- Trúng đòn ----------
function roomAlive(){let n=enemies.filter(e=>!e.dead).length;try{n+=Q4.spawns.length+Q4.waves.reduce((a,w)=>a+w.length,0)}catch(e){}return n}
// The stamp is an exclamation, not a new key item or a gate condition.
function clearCall(){
 if(Q4.spec?.dem)return 'IM RỒI…';
 if(!Q4.idx)return 'LỤM KEY!';
 const c=party[active];
 if(c.hp<c.maxhp*.25)return 'HÚ HỒN!';
 if(q4Final())return ['CHỐT KÈO!','ĐỦ HÌNH RỒI!','GỌN RỒI NHA!','TAN HỌC!','TẮT ĐÈN…','HẾT BEAT.','CON VỀ RỒI!','CÒN NGHE RÕ HÔNG?'][active];
 if(Q4.idx===1)return ['NGỌT XỚT!','CHÁY MÁY!','TRÚNG PHÓC!','MƯỜI ĐIỂM!','IM RỒI…','VÔ VERSE.','CHỪA GHẾ NHA!','VÔ NHỊP!'][active];
 return Q4.idx%2?'LỤM KEY!':'GỌN HƠ!';
}
// The last hit leaves an afterimage in the puddle. Snapshot just the
// coordinates and ink, so a freed enemy can never become a live target again.
function imprint(e,txt,sub,large=false){
 // An area hit can resolve the last minion after the boss on the same tick.
 // Keep the developing boss plate, without changing either kill's rewards.
 if(!large&&J.stamp?.negative98&&J.stamp.age<1.07)return J.stamp;
 const ink=globalThis.Q59FX?.cosmetic?.(active)?.[0]||['#ff8055','#ffc064','#81dbff','#ffe568','#dc99ff','#8ce9d5','#ff98b2','#9fe9ce'][active];
 const stamp={t:0,age:0,txt,sub,large,hero:active,jet:active===3&&!!globalThis.Q995Jet?.worn(),ink,x:e.x,y:e.y,dir:player.face||1};
 if(large||e.dem!=null&&q4Final())globalThis.Q98Negative?.seal(stamp,e);
 return stamp;
}
const styles=[
 {key:'mark',title:'Hạ quái có dấu',hint:'Hạ 2 quái có dấu',need:2},
 {key:'chain',title:'Hạ nối tiếp',hint:'Chuỗi 3 · Tối đa 2,8 giây mỗi lần hạ',need:3},
 {key:'skill',title:'Dùng cả hai chiêu',hint:'Dùng cả hai chiêu',need:2},
 {key:'clean',title:'Hạ mà không mất máu',hint:'Hạ 3 quái không mất máu',need:3},
 {key:'dodge',title:'Né sát đòn',hint:'Lướt đúng lúc đòn tới',need:1}
];
const stylePoints=500,assigned=new WeakMap();
let lastStyle=-1,round=0;
function assignment(c){
 if(!c?.quick60||c.boss||q4StoryRoute(c))return null;
 if(!assigned.has(c)){
  // A reroll changes the offer, reopening it or retrying keeps its conditions.
  const row=typeof ldOffers!=='undefined'&&ldOffers.includes(c)?ldOffers:[c];
  const count=(LD.completed||0)<2?4:styles.length;
  const used=new Set(row.map(o=>assigned.get(o)?.key));
  for(const offer of row){
   if(assigned.has(offer)||offer.boss||q4StoryRoute(offer))continue;
   const start=round+(LD.completed||0);
   let pick;
   for(let j=0;j<count;j++){
    const i=(start+j)%count;
    if(!used.has(styles[i].key)&&i!==lastStyle){pick=styles[i];break}
   }
   pick??=styles.find(v=>!used.has(v.key))||styles[0];
   assigned.set(offer,pick);used.add(pick.key);
  }
  round++;
 }
 const style=assigned.get(c);
 // Offers survive a changed team on the island. Recheck the current leader.
 return style?.key==='skill'&&globalThis.Q82Combat?.locked(chosen,1)?styles[0]:style;
}
function startStyle(c){
 const a=assignment(c);
 J.style=a?{...a,contract:c,n:0,mask:0,won:false,points:stylePoints}:null;
 if(a)lastStyle=styles.indexOf(a);
}
function progressStyle(event,value=0){
 const a=J.style;
 if(!a||a.won||!ldAccepted||ldRewarded||a.contract!==ldContract||mode!=='play'||globalThis.Q59Tap?.active)return;
 switch(a.key){
  case 'mark': if(event!=='kill'||!value)return; a.n++;break;
  case 'skill': if(event!=='skill')return; a.mask|=1<<value;a.n=a.mask===3?2:1;break;
  case 'chain': if(event!=='kill')return;a.n=J.combo;break;
  case 'clean': if(event==='hurt'){a.n=0;return}if(event!=='kill')return;a.n++;break;
  case 'dodge': if(event!=='dodge')return;a.n=1;break;
 }
 if(a.n<a.need)return;
 a.won=true;a.n=a.need;J.score+=a.points;
 num(player.x,player.y,98,'+'+a.points+' ĐIỂM NHỊP','#92fce1',true);
}
function onKill(e,own,crit){
 J.combo=Math.min(99,J.combo+1);J.comboT=2.8;J.maxCombo=Math.max(J.maxCombo,J.combo);
 globalThis.Q981Ink?.onKill();
 const mult=Math.min(10,J.combo),pts=100*mult+(crit?50:0)+(J.fin?75:0);J.score+=pts;
 progressStyle('kill',e.marked>0);
 if(J.combo>=2)num(e.x,e.y,72,'NHỊP ×'+J.combo,'#ffd36a',true);
 J.decals.push({x:e.x,y:e.y,r:14+rnd()*10,col:e.qKind==='nhieu'||e.type==='fly'?'#3a6a5a':'#5a1a24',a:rnd()*6});if(J.decals.length>30)J.decals.shift();
 burst(e.x,e.y,'#ffe0a8',10);ring(e.x,e.y,'#ffd9a0',46,.3);
 if(J.clock>=J.killSoundAt){
  J.killSoundAt=J.clock+.060;
  sfx([[200+Math.min(8,J.combo)*45,.09,'square',.03],[90,.16,'triangle',.05]]);noiseHit(.06,700,.09);
 }
 if(roomAlive()===0&&(!boss||boss.dead)&&!globalThis.Q64Meteor?.active){J.slow=.55;J.slowK=.28;J.stamp=imprint(e,clearCall(),J.roomHits===0?'KHÔNG TRẦY MIẾNG NÀO · +500':'');if(J.roomHits===0){J.score+=500;J.clean++}if(J.roomT<35){J.score+=300;J.fast++}}
}
const _hitEnemy=hitEnemy;
hitEnemy=function(e,n,own=true){
 if(!e||e.dead)return _hitEnemy(e,n,own);
 let crit=false;if(own&&rnd()<J.crit+(globalThis.Q4K?.crit||0)){n*=1.6;crit=true}
 const hp0=e.hp;_hitEnemy(e,n,own);const dealt=Math.max(0,hp0-Math.max(0,e.hp));
 if(dealt>0)num(e.x,e.y,e.c80?.wing?e.z+29:e.type==='fly'?58:48,String(Math.round(dealt)),crit?'#ffe36a':own?'#fff2dc':'#a9e9d0',crit);
 impact(e,dealt,own,crit);
 if(own&&dealt>0){knock(e,J.fin?26:crit?16:9);if(J.fin)e.stun=Math.max(e.stun||0,.6);noiseHit(crit?.07:.045,crit?1300:850,.06)}
 if(e.dead)onKill(e,own,crit);
 if(own&&dealt>0)globalThis.Q981Ink?.hit(e);
};
const _hitBoss=hitBoss;
hitBoss=function(n,own=true){
 if(!boss||boss.dead)return _hitBoss(n,own);
 let crit=false;if(own&&rnd()<J.crit+(globalThis.Q4K?.crit||0)){n*=1.6;crit=true}
 const hp0=boss.hp;_hitBoss(n,own);const dealt=Math.max(0,hp0-boss.hp);
 if(dealt>0)num(boss.x,boss.y,118,String(Math.round(dealt)),crit?'#ffe36a':'#ffd2c2',crit);
 impact(boss,dealt,own,crit);
 if(own&&dealt>0&&!boss.dead)globalThis.Q981Ink?.hit(boss);
 if(boss.dead){J.slow=1.1;J.slowK=.2;J.score+=2500;J.stamp=imprint(boss,(boss.name||'MỒM CỐNG')+' GỤC',boss.song!=null?'BÀI HÁT ĐÃ GIẢI PHÓNG · +2500':'+2500',true)}
};
const _hurt=hurt;
hurt=function(n){const c=party[active],hp=c?.hp,sh=shield;_hurt(n);if(c&&c.hp<hp){J.hits++;J.roomHits++;globalThis.Q981Ink?.hurt();progressStyle('hurt');J.combo=0;J.comboT=0;impulse(Math.min(.92,.6+(hp-c.hp)/100),.05,-player.face||-1);num(player.x,player.y,70,'−'+Math.round(hp-c.hp),'#ff7a7a',true)}else if(sh&&!shield)num(player.x,player.y,70,'CHẶN','#cfefff',true)};

// ---------- Combo 3 đòn của Duy ----------
const _attack=attack;
attack=function(){
 const c=party[active],can=mode==='play'&&atkCD<=0&&c&&c.energy>=5;
 if(can){J.focus=targets(player,active===0?(over>0?110:86):500)[0]||null;J.focusT=J.focus ? .4 : 0}
 if(!can||active!==0)return _attack();
 const step=player.q60Step??(J.clock-J.duyLast<.96?(J.duyStep+1)%3:0);J.duyStep=step;J.duyLast=J.clock;
 const mult=[1,1.12,1.65][step];c.atk*=mult;J.fin=step===2;
 try{_attack()}finally{c.atk/=mult;J.fin=false}
 player.q4step=step;
 if(step===2){ring(player.x+player.dx*30,player.y+player.dy*30,globalThis.Q59FX?.cosmetic?.(0)?.[0]||(over>0?'#c4ff64':'#ff9a5d'),96,.32);sfx([[120,.16,'sawtooth',.05],[260,.08,'square',.03]])}
 else sfx([[300+step*60,.05,'square',.02]]);
};

// ---------- Hạng & điểm ----------
function resetRun(){
 settleLens();releaseLabels();
 globalThis.Q981Ink?.reset();
 Object.assign(J,{combo:0,comboT:0,maxCombo:0,score:0,hits:0,roomHits:0,roomT:0,rooms:0,clean:0,fast:0,decals:[],stamp:null,dying:false,dieT:0,slow:0,slowK:1,stop:0,kick:0,clock:0,duyStep:0,duyLast:-9,fin:false,pickPitch:0,pickT:0,beatT:0,hintQ:[],hintT:0,hintAt:0,focus:null,focusT:0});
 J.style=null;
 if(J.hintEl)J.hintEl.classList.remove('on');
}
if(typeof Q4!=='undefined')Q4.onEnter.push((s,i)=>{
 // Retry reuses the same contract object; stage zero always starts a fresh run.
 if(i===0||ldContract!==J.lastContract){resetRun();J.lastContract=ldContract;if(!s?.practice)startStyle(ldContract)}
 settleLens();releaseLabels();J.rooms++;J.stamp=null;J.roomHits=0;J.roomT=0;J.decals=[];J.focus=null;J.focusT=0;
});
const cutoffs444=[['S',2400],['A',1650],['B',1000],['C',550],['D',-Infinity]];
function grade(total=J.rooms){const rooms=Math.max(1,total),per=J.score/rooms+(found*120+archive.length*200)/rooms-J.hits*90/rooms;
 return cutoffs444.find(([,floor])=>per>=floor)?.[0]||'D'}
function mark444(g,c){
 const n=cutoffs444.findIndex(([letter])=>letter===g),fmt=x=>x.toLocaleString('vi-VN');
 const score=J.score+found*120+archive.length*200-J.hits*90;
 const goal=n>0?cutoffs444[n-1]:null;
 const title=goal?'Thêm '+fmt(Math.max(1,Math.ceil(goal[1]*Math.max(1,J.rooms)-score)))+' điểm lên '+goal[0]:'Điểm trận cao nhất';
 // Lộ trình đã nằm trong tiền kèo, không cộng vào thưởng hạng lần nữa.
 const path=globalThis.Q140Route?.read(c);
 const extra=path?.delta?'<span>Tiền kèo đã tính '+(path.delta>0?'+':'')+globalThis.QTien999.money(path.delta)+' lộ trình.</span>':'';
 return '<details class="mark444"><summary><b>'+title+'</b></summary>'+
  '<span>Điểm hạng '+fmt(score)+' = nhịp '+fmt(J.score)+' + nhặt '+fmt(found*120)+' + vật chứng '+fmt(archive.length*200)+' − trúng đòn '+fmt(J.hits*90)+'</span>'+extra+'</details>';
}
function lost444(){
 const dash=globalThis.Q76Beat?.count;
 const advice=charge>=100&&combatHits>=4&&over<=0?'Đủ năng lượng. Bật tiến hóa để thoát vây.':
  J.hits>0&&!dash?'Lướt ngang lúc quái ra đòn.':!archive.length?'Đánh trúng để đánh dấu quái.':'Giữ 18 EN cho một lần lướt.';
 return '<b>MẤT SÓNG · ẢI '+Math.max(1,J.rooms)+'</b><span>'+advice+'</span>';
}
const GRADE_BONUS={S:35,A:20,B:10,C:4,D:0},GRADE_COL={S:'#e6f4ff',A:'#ffc93c',B:'#b485f7',C:'#62cf62',D:'#57b6ee'};
function mmss(t){t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
const _ldComplete=ldComplete;
ldComplete=function(win){
 if(ldRewarded||mode==='end')return;
 const was=ldRewarded,c=ldContract,before=LD.completed;_ldComplete(win);
 const ok=win&&ldRewarded&&!was&&LD.completed>before;let g=win?grade():'D',bonus=ok?Math.round((c?.coins||0)*({S:.25,A:.15,B:.08,C:.03,D:0}[g]||0)):0;
 if(ok&&bonus){LD.coins+=bonus;ldSave();try{const pf=$('dialog').querySelector('.ldProfile');if(pf&&typeof ldProfile==='function')pf.outerHTML=ldProfile()}catch(e){}}
 let best={};try{best=JSON.parse(Q98Save.local.getItem('qt444-grade-v1')||'{}')||{}}catch(e){}
 const order='DCBAS';if(ok&&(!best.g||order.indexOf(g)>order.indexOf(best.g))){best.g=g;best.at=Date.now()}if(ok&&J.score>(best.score||0))best.score=J.score;try{Q98Save.local.setItem('qt444-grade-v1',JSON.stringify(best))}catch(e){}
 try{const d=$('dialog');if(d&&d.insertAdjacentHTML){
  const html='<div class="a5grade'+(win?'':' fail')+'"><div class="a5gradeL" style="--g:'+GRADE_COL[g]+'">'+(win?g:'✕')+'</div><div class="a5gradeR">'+(win?mark444(g,c):lost444())+'<span>Nhịp '+J.score.toLocaleString('vi-VN')+' · Chuỗi ×'+J.maxCombo+' · Trúng '+J.hits+' · '+mmss(typeof elapsed==='number'?elapsed:gameTime)+'</span>'+(ok&&bonus?'<span class="a5bonus">Thưởng điểm trận '+g+': +'+globalThis.QTien999.balance(bonus)+'</span>':'')+((J.clean||globalThis.Q76Beat?.count)?'<span>'+[J.clean?'Ải không trúng đòn '+J.clean:'',globalThis.Q76Beat?.count?'Lách nhịp ×'+Q76Beat.count:''].filter(Boolean).join(' · ')+'</span>':'')+(J.style?.won?'<small>✓ '+J.style.title+' · +'+stylePoints+' điểm nhịp</small>':best.g?'<small>Điểm trận tốt nhất · '+best.g+'</small>':'')+'</div></div>';
  const h2=d.querySelector('h2');if(h2)h2.insertAdjacentHTML('afterend',html);
  if(!win&&c){const b=document.createElement('button');b.className='primary a5retry';b.id='a5retry';b.textContent=c.loss68?'THỬ LẠI · THUA −'+c.loss68+' XU':'LÀM LẠI KÈO NÀY (R)';b.onclick=()=>retry(c);const first=d.querySelector('button');if(first)first.before(b);else d.appendChild(b)}
 }}catch(e){}
};
function retry(c){if(!c)return;try{ldContract=c;ldAccepted=false;ldRewarded=false;ldDeploy()}catch(e){try{ldBrief(c)}catch(_){}}}
document.addEventListener('keydown',e=>{if(e.repeat)return;if((e.key||'').toLowerCase()==='r'&&mode==='end'&&document.getElementById('a5retry')){e.preventDefault();document.getElementById('a5retry').click()}});
// Chết: 1 giây chậm + nhiễu "TÍN HIỆU MẤT" rồi mới hiện bảng kết quả.
const _finish=finish;
finish=function(win){if(!win&&mode==='play'&&!J.dying){J.dying=true;J.dieT=0;J.dieFrame=null;mode='dying';clearKeys();sfx([[70,.6,'sawtooth',.06],[45,.9,'triangle',.06]]);return}if(J.dying&&mode==='dying'){J.dying=false;mode='play'}return _finish(win)};

// ---------- Nam châm nhặt đồ ----------
function magnet(dt){
 const p=player,lead=party[active];
 for(const list of [crystals,heals,specimens]){
  if(list===heals&&(!lead||lead.hp<=0||lead.hp>=lead.maxhp))continue;
  if(list===crystals&&p.z>=65)continue;
  const R=list===specimens?(p.z<65&&list.length?globalThis.Q78Album?.evidenceRange()||0:0):70*(globalThis.Q4K?.magnet||1);
  if(!R)continue;
  for(const o of list){
   if(o.got)continue;
   const d=dist(o,p);
   if(d<R&&d>4&&pickupClear1425(o,d)){
    const sp=Math.min(d,(220+(R-d)*4)*dt);
    o.x+=(p.x-o.x)/d*sp;o.y+=(p.y-o.y)/d*sp;
   }
  }
 }
}
const _collect=collect;collect=function(){const f0=found;_collect();if(found>f0){J.pickPitch=J.pickT>0?Math.min(6,J.pickPitch+1):0;J.pickT=1.4;if(!globalThis.Q59Sound?.hasImpact?.())sfx([[660+J.pickPitch*90,.14,'sine',.04]]);J.score+=150}};

// ---------- Khoảng cách trong đám đông ----------
 // Ordinary, mobile ground enemies only. Do not move telegraphs, specialists,
 // frozen enemies, the boss, or the player. Reuse world collision and scale by dt.
const group=[],push=[];
function separateCrowd(dt){
 if(mode!=='play'||!player||dt<=0)return;
 for(const e of enemies){
  if(e.dead||e.type!=='crawler'||e.ai||e.qAI||e.qWarn||e.c80?.hold||e.frozen||e.stun||dist(e,player)>=290)continue;
  const v=push[group.length]??={};v.x=v.y=0;group.push(e);
 }
 for(let i=0;i<group.length;i++)for(let j=i+1;j<group.length;j++){
  const a=group[i],b=group[j],x=b.x-a.x,y=b.y-a.y;
  if(x*x+y*y>=1024)continue;
  const d=Math.hypot(x,y);
  const nx=d>1e-6?x/d:1,ny=d>1e-6?y/d:0,f=(32-d)*2.2;
  push[i].x-=nx*f;push[i].y-=ny*f;push[j].x+=nx*f;push[j].y+=ny*f;
 }
 for(let i=0;i<group.length;i++){const v=push[i],m=Math.hypot(v.x,v.y);if(m>0){const k=Math.min(1,50/m)*Math.min(dt,.05);moveO(group[i],v.x*k,v.y*k,16)}}
 group.length=0;
}
// ---------- Vòng lặp ----------
const _update=update;
update=function(dt){
 if(mode==='play'&&player){
  // Paper and light follow presentation time. Never extend hit stop for
  // the stamp, and never wait for a render to retire it.
  if(J.stamp&&(J.stamp.age+=dt)>2.2)J.stamp=null;
  globalThis.Q981Ink?.tick(dt);
  J.recoilAge+=dt;J.kick=J.reduce?0:Math.max(0,J.kick-dt*4.2);J.met=Math.max(0,J.met-dt*.7);
  dt=J.simDelta76(dt,true);
  J.clock+=dt;J.roomT+=dt;if(J.stamp)J.stamp.t+=dt;if(J.comboT>0&&(J.comboT-=dt)<=0)J.combo=0;if(J.pickT>0)J.pickT-=dt;
  magnet(dt);hintTick(dt);
  if(J.focusT>0)J.focusT=Math.max(0,J.focusT-dt);if(!J.focusT||J.focus?.dead){J.focus=null;J.focusT=0}
  frameTarget(player);
  const c=party[active];if(c&&c.hp>0&&c.hp<c.maxhp*.3){J.beatT-=dt;if(J.beatT<=0){J.beatT=.85;sfx([[52,.14,'sine',.07]]);setTimeout(()=>sfx([[48,.12,'sine',.05]]),170)}}
 }
 const prevPlayer=player;_update(dt);
 if(mode==='play'&&player===prevPlayer)separateCrowd(dt);
 if(J.style?.key==='chain'&&!J.style.won)J.style.n=J.combo;
 let count=0;
 for(const n of J.nums){n.t+=dt;n.x+=n.vx*dt;if(n.t<n.max)J.nums[count++]=n;else freeLabels.push(n)}
 J.nums.length=count;
};
const _drawGround=drawGround;
drawGround=function(t){_drawGround(t);if(mode!=='play'&&mode!=='dying')return;for(const d of J.decals){if(!inView(d.x,d.y,40))continue;const q=pr(d.x,d.y,.5);ctx.fillStyle=d.col+'aa';ctx.beginPath();ctx.ellipse(q[0],q[1],d.r,d.r*.45,0,0,7);ctx.fill();ctx.fillStyle=d.col+'66';for(let k=0;k<4;k++){const a=d.a+k*1.7;ctx.fillRect(q[0]+Math.cos(a)*d.r*1.3,q[1]+Math.sin(a)*d.r*.6,3,2)}}};
const _draw=draw;
draw=function(t){
 // A single squared trauma envelope also covers the native boss and
 // evolution pulses. Its phase advances through the hit pause, not on draw.
 // 14.7.9: ordinary contacts no longer move the picture; spark, number and hit
 // pause carry them. Only heavy blows nudge it once, softly, and it settles
 // without the old twelve-times-a-second rattle.
 const world=Math.min(1,shake*3),drive=Math.max(0,(Math.max(J.kick,world)-.55)/.45);
 const he=globalThis.Q38Rung?.he??1,recoil=mode==='play'&&drive>0&&!J.reduce&&he>0;
 if(recoil){
  const direct=J.kick>=world,m=1.9*he*drive*drive*(direct?J.giam:1),age=direct?J.recoilAge:J.clock,side=direct?J.recoilDir:1;
  ctx.save();ctx.translate(side*m*Math.cos(age*34),m*.35*Math.sin(age*34));
 }
 _draw(t);
 if(mode==='play'){globalThis.Q59FX?.paint();globalThis.Q981Ink?.paint();drawReadability()}
 if(mode==='play'||mode==='dying')drawFX(t);
 if(recoil)ctx.restore();
 if(mode==='play'&&J.stamp)ticket(J.stamp);
 if(mode==='dying')drawDying(t);
};
// Alpha alone still hides a leader behind a stack of overlapping bodies.
// Sort the existing draw just beyond the last body covering the silhouette.
// No second pose sample, footfall, extra canvas pass or physics displacement.
let overlap=false;
function leaderDepth(){
 const base=depth(player.x,player.y),z=player.z||0;
 let front=base;
 overlap=false;
 function consider(e,h){
  if(!e||e.dead)return;
  const dx=e.x-player.x,dy=e.y-player.y;
  const side=Math.abs(IX*dx+IY*dy)*IZOOM;
  if(side>10+h*.51)return;
  const d=depth(dx,dy);
  const lift=e.type==='fly'?32:e.z||0;
  const drop=(ID*d+(z-lift)*IZ)*IZOOM;
  if(drop< -58||drop>h-9)return;
  overlap=true;
  if(d>0)front=Math.max(front,base+d+.01);
 }
 for(const e of enemies)if(!e.dead)consider(e,globalThis.Q59Size?.height(e)||57);
 consider(boss,150);
 for(const e of summons)consider(e,75);
 if(ldRival&&['ally','race','pending'].includes(ldRival.state))consider(ldRival,68);
 consider(globalThis.Q72Duo?.ally,62);
 consider(globalThis.Q444Next?.state.ally,65);
 return front;
}
// Small visual cues in screen space; no new sprites or targeting rules.
function drawReadability(){
 if(!player)return;
 const p=pr(player.x,player.y,player.z||0),g=pr(player.x,player.y);
 ctx.save();ctx.lineCap='round';
 if(J.focus&&J.focusT>0&&!J.focus.dead&&inView(J.focus.x,J.focus.y,40)){
  const q=pr(J.focus.x,J.focus.y),r=J.focus===boss?43:22;
  // Left/right brackets, distinct from warning rings and HP bars.
  for(const [col,w] of [['#100d13',4],['#ffd36a',2]]){
   ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();
   for(const side of [-1,1]){ctx.moveTo(q[0]+side*(r-7),q[1]-9);ctx.lineTo(q[0]+side*r,q[1]);ctx.lineTo(q[0]+side*(r-7),q[1]+9)}
   ctx.stroke();
  }
 }
 if(overlap){
  const col=globalThis.Q59FX?.cosmetic?.(active)?.[0]||chars[active].color;
  for(const [ink,w] of [['#0b1018',5],[col,2.5]]){
   ctx.strokeStyle=ink;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(g[0],g[1],21,10,0,.12*Math.PI,.88*Math.PI);ctx.stroke();
   ctx.beginPath();ctx.moveTo(p[0]-6,p[1]-85);ctx.lineTo(p[0],p[1]-78);ctx.lineTo(p[0]+6,p[1]-85);ctx.stroke();
  }
 }
 ctx.restore();
}
// Hero signatures are rigid shapes with an expanding reflection underneath.
// One event at a time. No gameplay particles, RNG, samples or delayed jobs.
const sat=x=>clamp(x,0,1),open=x=>1-(1-sat(x))**3;
function strokeInk(col,...points){
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(points[0],points[1]);
 for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
 ctx.closePath();ctx.fill();
}
function reflection(s){
 if(s.negative98&&globalThis.Q98Negative?.expose(s))return;
 const t=s.age/(s.large?1.03:.79);
 if(t>=1||J.reduce||!inView(s.x,s.y,140))return;
 const [x,y]=pr(s.x,s.y),grow=open(t*1.7),r=26+grow*68;
 const size=s.large?1.24:1,lit='#fff4d3',ink=s.ink;
 ctx.save();ctx.translate(x,y);ctx.scale(size*s.dir,size);
 ctx.globalAlpha=sat(t*17)*sat((1-t)*1.95);
 ctx.globalCompositeOperation='lighter';
 ctx.save();ctx.scale(1,.47);
 const pool=ctx.createRadialGradient(0,0,0,0,0,r);
 pool.addColorStop(0,ink+'69');pool.addColorStop(.54,ink+'2a');pool.addColorStop(1,ink+'00');
 ctx.fillStyle=pool;ctx.fillRect(-r,-r,r*2,r*2);
 ctx.strokeStyle=ink+'9e';ctx.lineWidth=2.4-1.8*t;
 for(let j=0;j<3;j++){
  const a=j*2.094+t*.3;
  ctx.beginPath();ctx.arc(0,0,r-4,a,a+1.67);ctx.stroke();
 }
 ctx.restore();
 for(let j=0;j<8;j++){
  const a=j*2.4,d=r*(.34+.09*(j%7)),w=(2+3*(j%4))*(1-t);
  ctx.fillStyle=j%3?ink:lit;
  ctx.fillRect(Math.cos(a)*d-w,Math.sin(a)*d*.38,w*2,1.3);
 }
 ctx.translate(0,-5-12*t);
 if(s.hero===0){ // Three hooked claw cuts
  for(let j=-1;j<=1;j++){
   const n=j*15,z=(j?42:58)*grow;
   strokeInk(ink,n-26,8,n-4,-z*.7,n+35,-z,n+5,-z*.56);
   strokeInk(lit,n-26,8,n+5,-z*.56,n+35,-z,n+3,-z*.59);
  }
 }else if(s.hero===1){ // Six closing aperture blades
  ctx.translate(0,-27);ctx.rotate(t*.7);
  const d=28*grow+7;
  for(let j=0;j<6;j++){
   ctx.rotate(Math.PI/3);
   strokeInk(ink,0,-d,d*.81,-d*.51,-4,-7,-12,-17);
   strokeInk(lit,0,-d,5,-d*.88,-4,-7,-6,-8);
  }
 }else if(s.hero===2){ // Split faces of a blue crystal
  for(let j=-2;j<=2;j++){
   ctx.save();ctx.rotate(j*.48);
   const h=(68-14*Math.abs(j))*grow;
   strokeInk(ink,0,0,-6,-h*.57,0,-h,7,-h*.66);
   strokeInk(lit,0,-h,7,-h*.66,0,-h*.4);ctx.restore();
  }
 }else if(s.jet){ // The delta and twin contrails reflected in the puddle
  ctx.translate(51*grow-34,-26*grow);
  strokeInk(ink,-39,-32,26,-3,-39,20,-23,-1);
  strokeInk('#0d3175',-31,-24,14,-3,-31,13,-18,-1);
  strokeInk(lit,26,-3,-8,-7,-19,-3,-8,0);
  for(const y of [-7,2])strokeInk(ink,-20,y-2,-82,y,-20,y+2);
 }else if(s.hero===3){ // Swallow's swept wings and forked tail
  ctx.translate(51*grow-34,-26*grow);
  strokeInk(ink,-73,-13,-9,-4,-34,-36,0,-9,19,-7,5,-3,-26,17,-10,0,-75,7,-24,-3);
  strokeInk(lit,-34,-36,0,-9,19,-7,-2,-6);
 }else{ // Moths lifting away from the lantern
  for(let j=-1;j<=1;j++){
   const w=8+Math.sin(17*t+j)*4;
   ctx.save();ctx.translate(j*36*grow,-(j?35:61)*grow);ctx.rotate(j*.54);
   strokeInk(ink,-w,-9,0,-3,w,-9,w*.76,2,3,6,0,2,-3,6,-w*.76,2);
   ctx.fillStyle='#ffc16a';ctx.fillRect(-1,-4,2,8);ctx.restore();
  }
 }
 ctx.restore();
}
// The same slashed display face as the contract desk, with a narrow fallback
// while the WOFF2 loads. These labels share no clock with the strike itself.
const type96='px "Q444 Ben Tau Punk", "Q444 Ben Tau", QUI, sans-serif';
// A screen-space ticket stays still during camera shake. Cache its placement
// for one room clear, including a resize when a phone turns sideways.
function ticket(s){
 const age=s.age,drop=J.reduce?1:open((age-(s.negative98 ? .74 : .11))/.2);
 if(!drop)return;
 const small=VH<470,scale=Math.min(1,VW/444,small?.84:1);
 const sub=!!s.sub,H=sub?76:58;
 ctx.save();
 ctx.textAlign='center';ctx.font=globalThis.V10Ink.titleFont(28);
 if(!s.layout||s.layout.w!==VW||s.layout.h!==VH){
  const text=ctx.measureText(s.txt).width;
  const width=clamp(text+98,sub?322:244,396);
  const [px,py]=pr(player.x,player.y,player.z||0);
  const y=VH*(VH>VW?.292:small?.355:.308);
  const overlap=py>y-38&&py<y+130&&Math.abs(px-VW*.5)<width*.5+30;
  const x=overlap&&VW>=800?(px<VW/2?VW*.76:VW*.24):VW*.5;
  s.layout={w:VW,h:VH,width,x,y};
 }
 const {width,x,y}=s.layout,h=H/2,w=width/2;
 ctx.globalAlpha=drop*sat((2.2-age)/.39);
 ctx.translate(x,y-(1-drop)*14);ctx.scale(scale,scale);
 if(!J.reduce)ctx.rotate(-.023-(1-drop)*.055);
 // Split corners, torn edge, fine copper rules and a hand-set district seal.
 const ink='#16151a',gold='#eccc93';
 strokeInk('#08080bd9',-w-2,-h+7,w-6,-h+2,w+4,h-3,w-3,h+6,-w+6,h+6);
 strokeInk(ink,-w,-h+5,-w+8,-h,w,-h,w-4,-9,w,4,w-3,h,-w+3,h,-w+6,8,-w,2);
 ctx.fillStyle=gold;ctx.fillRect(-w+9,-h+3,width-16,1);ctx.fillRect(-w+9,h-4,width-17,1);
 ctx.fillStyle=s.ink;ctx.fillRect(-w+9,-h+3,40,2);ctx.fillRect(w-46,h-5,38,2);
 ctx.save();ctx.translate(31-w,0);ctx.rotate(-.16);
 ctx.strokeStyle=s.ink;ctx.lineWidth=2;
 ctx.beginPath();ctx.arc(0,0,19,0,Math.PI*2);ctx.stroke();
 ctx.fillStyle=s.ink;ctx.fillRect(-11,-10,22,1);ctx.fillRect(-11,9,22,1);
 ctx.font='800 15'+type96;ctx.fillText('444',0,5,29);ctx.restore();
 globalThis.V10Ink.title(ctx,s.txt,22,sub?6:12,width-79);
 if(sub){
  ctx.fillStyle=s.ink;ctx.font='700 15px QUI, sans-serif';
  ctx.fillText(s.sub,22,25,width-79);
 }
 ctx.restore();
}
// A torn ticket at the outer edge, away from the leader and the exit arrow.
// The drying ink at the bottom tracks the full 2.8 s window continuously.
function streak96(){
 const inset=typeof U4V!=='undefined'&&U4V.right?U4V.right/(U4V.px||1):0;
 const x=VW-47-inset,y=Math.round(VH*(VH>VW?.354:.395));
 const k=clamp(J.comboT/2.8,0,1);
 const frenzy=globalThis.Q981Ink?.frenzy;
 if(frenzy)globalThis.Q981Ink.fire(x,y);
 const punch=J.combo>=8?'#ff704e':frenzy?'#ffad44':'#acf7d2';
 ctx.save();ctx.translate(x,y);
 strokeInk('#080c13ed',-32,-21,-15,-23,-26,-30,35,-35,29,-21,34,-22,27,10,-32,12,-27,6,-39,7,-28,0);
 strokeInk('#49211b',-26,-18,30,-24,25,1,-28,4);
 strokeInk('#100f16',-19,-18,30,-21,23,3,-34,5);
 strokeInk(punch,-24,-33,24,-35,17,-22,-20,-20,-17,-23,-27,-22);
 ctx.fillStyle='#141019';ctx.font='800 12'+type96;ctx.fillText(frenzy?'FRENZY':'NHỊP',-2,-23,39);
 ctx.font='800 26'+type96;
 ctx.strokeStyle='#100c11';ctx.lineWidth=3.5;
 const txt='×'+J.combo;
 ctx.strokeText(txt,0,0,44);ctx.fillStyle=punch;ctx.fillText(txt,1,1,44);
 ctx.fillStyle='#fff4d6';ctx.fillText(txt,0,-1,44);
 for(let i=0;i<3;i++){
  const a=26+i*4;strokeInk(i===0?'#ff633c':punch,a,-34,a+3,-34,a-2,-25,a-5,-25);
 }
 ctx.fillStyle='#512f2b';ctx.fillRect(-25,5,50,3);
 ctx.fillStyle=punch;ctx.fillRect(-25,5,50*k,3);
 ctx.restore()
}
function drawFX(t){
 if(J.stamp&&mode==='play')reflection(J.stamp);
 ctx.save();ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineJoin='round';
 const phone=VW<VH;
 for(const n of J.nums){
  // hit78 owns the numeric cels. Avoid issuing two empty text draws per hit.
  if(n.txt==='')continue;
  const k=n.t/n.max,q=pr(n.x,n.y,n.z+k*34);
  const size=(n.big?16:12)+(phone?1:0);
  const px=Math.round(size*(!J.reduce&&k<.15?1.2-k:1));
  const maxWidth=Math.max(36,n.w+9),margin=maxWidth/2+3;
  const rawX=q[0]+(n.dx||0);
  const x=Math.round(q[0]<0||q[0]>VW?rawX:clamp(rawX,margin,VW-margin));
  const y=Math.round(q[1]+(n.dy||0));
  ctx.globalAlpha=Math.min(1,(1-k)*1.6);ctx.font='800 '+px+type96;
  ctx.lineWidth=3;ctx.strokeStyle='#090b11';
  ctx.strokeText(n.txt,x,y,maxWidth);ctx.fillStyle=n.col;ctx.fillText(n.txt,x,y,maxWidth);
 }
 ctx.globalAlpha=1;
 if(J.combo>=2)streak96();
 ctx.restore();
 // máu thấp: viền đỏ đập theo nhịp tim
 const c=party[active];if(c&&c.hp>0&&c.hp<c.maxhp*.3){const p=J.reduce?.35:.5+.5*Math.sin(t*7.2),g=ctx.createRadialGradient(VW/2,VH/2,VH*.3,VW/2,VH/2,VW*.62);g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(160,10,30,'+(.25+.2*p)+')');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}
}
function drawDying(t){
 // Use frame time so missing frames on a phone don't trap the player in a slow fade.
 J.dieT+=J.dieFrame==null?1/60:clamp(t-J.dieFrame,0,.15);
 J.dieFrame=t;
 const k=Math.min(1,J.dieT/1.1);ctx.fillStyle='rgba(20,0,6,'+(.35+k*.45)+')';ctx.fillRect(0,0,VW,VH);
 if(!J.reduce)for(let i=0;i<14;i++){const y=rnd()*VH;ctx.fillStyle=rnd()<.5?'rgba(255,60,80,.25)':'rgba(120,255,220,.18)';ctx.fillRect(0,y,VW,1+rnd()*3)}
 ctx.save();ctx.textAlign='center';ctx.font=globalThis.V10Ink.titleFont(40);
 const x=VW/2,y=VH*.46,j=J.reduce?0:(rnd()-.5)*6;
 globalThis.V10Ink.title(ctx,'TÍN HIỆU MẤT',x+j,y,VW*.91);
 ctx.font='800 13px QPunk, sans-serif';ctx.fillStyle='#d9c6a2';ctx.fillText('REC ● '+new Date(Date.UTC(0,0,1,4,44,Math.floor(gameTime))).toISOString().slice(11,19),x,y+30);ctx.restore();
 if(J.dieT>1.15){J.dying=false;mode='play';_finish(false)}}

// ---------- Mẹo cho người mới (mỗi mẹo hiện một lần) ----------
let seen={};try{seen=JSON.parse(Q98Save.local.getItem('qt444-hint-v1')||'{}')||{}}catch(e){}
const touch=()=>document.body&&document.body.classList.contains('u4touch');
const HINTS={
 move:()=>touch()?'Kéo bên trái để đi. Chạm để tự đi.':'WASD hoặc phím mũi tên để đi.',
 attack:()=>touch()?'Giữ ĐÁNH để tự nhắm.':'Giữ J để tự nhắm và đánh.',
 dash:()=>touch()?'Chạm » để lướt né.':'Bấm K để lướt né.',
 warn:()=>'Thấy vệt đỏ? Né ngang liền!',
 scan:()=>'Chạy tới mẫu để tự nhặt.',
 evo:()=>touch()?'Đủ lực rồi! Chạm QUÁ TẢI.':'Đủ lực rồi! Bấm Q để hóa thân.',
 support:()=>touch()?'Chạm chân dung để gọi viện binh.':'Bấm 1 hoặc 2 để gọi đồng đội.',
 skill:()=>globalThis.Q82Combat?.locked(active,1)
  ?(touch()?'Chiêu ở phía trên ĐÁNH.':'U ra chiêu.')+' Mở chiêu 2 ở Xưởng Sắt → Nâng chiêu.'
  :touch()?'Hai chiêu nằm phía trên nút ĐÁNH.':'U / I ra chiêu · B mở hồ sơ',
 door:()=>'Chọn 1 trong 2 lối đi. Ít máu thì ưu tiên hồi phục.',
 exit:()=>'Đến cổng sáng để nhận thưởng và kết thúc hợp đồng.',
 nav:()=>touch()?'Giữ thanh mục tiêu để tự đi.':'Bấm N để tự đi đến mục tiêu.',
 combo:()=>'Hạ liên tiếp để tăng nhịp.',
 low:()=>'Máu thấp. Ưu tiên hồi phục khi chọn đường.',
 perk:()=>'Thẻ hỗ trợ theo đội tới hết kèo này.',
 story:()=>touch()?'Chạm để đọc tiếp.':'Space đọc tiếp · Esc bỏ qua'
};
// The guided morning already shows these controls on the live objective.
const morningTips=new Set(['move','attack','dash','scan','door','exit','nav']);
function hint(id){
 if(globalThis.Q30Coach?.enabled()&&!['combo','low','perk','story','warn'].includes(id))return;
 if(seen[id]||J.hintQ.includes(id)||morningTips.has(id)&&globalThis.Q60Quick?.guided)return;
 J.hintQ.push(id);
}
function hintTick(dt){
 J.hintAt-=dt;if(J.hintAt>0)return;J.hintAt=.3;const p=player,c=party[active];if(!p||!c)return;
 if(gameTime>1.2)hint('move');
 const near=enemies.some(e=>!e.dead&&dist(e,p)<260);if(near)hint('attack');
 if(near&&gameTime>8)hint('dash');
 if(enemies.some(e=>!e.dead&&(e.qState&&e.qState!=='idle'||e.st==='aim'||e.st==='crouch'||e.st==='warn'))||boss&&boss.action==='warn')hint('warn');
 if(closestSample)hint('scan');
 if(globalThis.QHoa1437?.ready())hint('evo');
 if(kills>=2)hint('combo');if(kills>=3)hint('skill');if(gameTime>40&&near&&supports().length)hint('support');
 if(c.hp<c.maxhp*.35)hint('low');
 try{if(Q4.clear)hint(q4Final()?'exit':'door');else if(!near&&gameTime>8&&!U4.path)hint('nav')}catch(e){}
 // hiển thị
 if(!J.hintEl){J.hintEl=document.createElement('div');J.hintEl.id='a5hint';J.hintEl.setAttribute('role','status');($('viewport')||document.body).appendChild(J.hintEl)}
 if(J.stamp||toastTimer>0){
  J.hintEl.classList?.remove('on');return;
 }
 J.hintT-=.3;if(J.hintT>0)return;if(J.hintEl.classList)J.hintEl.classList.remove('on');
 const id=J.hintQ.shift();if(!id||!HINTS[id])return;
 if(id==='low'&&c.hp>=c.maxhp*.35||id==='door'&&(!Q4.clear||q4Final())||id==='exit'&&(!Q4.clear||!q4Final())||id==='nav'&&(near||Q4.clear)||
    id==='warn'&&!near&&!(boss&&!boss.dead)||id==='evo'&&(over>0||charge<100||combatHits<4))return;
 seen[id]=1;try{Q98Save.local.setItem('qt444-hint-v1',JSON.stringify(seen))}catch(e){}
 J.hintEl.innerHTML='<b>MẸO</b> '+HINTS[id]();J.hintEl.classList.add('on');J.hintT=5.2;
}
const _ui=ui;ui=function(v){_ui(v);if(!v&&J.hintEl&&J.hintEl.classList)J.hintEl.classList.remove('on')};

globalThis.Q4J={state:J,stylePoints,assignment,progressStyle,grade,num,resetRun,retry,hint,separateCrowd,leaderDepth,seen:()=>seen,resetHints(){seen={};try{Q98Save.local.removeItem('qt444-hint-v1')}catch(e){}}};
})();
