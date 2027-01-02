'use strict';
// 2.5D: explicit world-space X/Y/Z meshes, orthographic oblique camera, billboard pixel sprites.
const IW=1840,IH=1200,IX=.9888,IY=.14925,IZ=.91,IZOOM=1.04;
let ID=.555; // Depth scale. The low camera changes it only while painting a frame.
const START={x:425,y:373},EXIT={x:1760,y:1100};
let ixCam=START.x,iyCam=START.y,buildings=[],joy={x:0,y:0,id:null},hudAt=0;
const SHOP_POS=[[260,333],[685,333],[1130,333],[1575,333],[235,793],[680,793],[1145,793]];
const C_POS=[[418,315],[878,419],[1360,405],[429,833],[900,855],[1345,860]];
const S_POS=[[500,430,'HOA HUYẾT','Máu','Hoa phát nhịp đập bất thường.'],[900,313,'MẢNH SẮT SỐNG','Sắt','Kim loại tự chuyển động trong mưa.'],[1325,790,'BÀO TỬ CỐNG','Thủy','Bào tử nhiễm trường dị thể.'],[1720,885,'THẠCH ANH TRẮNG','Tinh thể','Tinh thể khúc xạ ánh trăng.']];
const E_POS=[[635,405],[865,345],[1135,425],[1370,380],[1740,420],[420,615],[890,660],[1325,650],[390,880],[720,850],[1150,885],[1710,855],[910,1090],[1370,1100]];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function depth(x,y){return -IY*x+IX*y}
function pr(x,y,z=0){let dx=x-ixCam,dy=y-iyCam;return [VW*.5+(IX*dx+IY*dy)*IZOOM,VH*(VH>VW?.55:.59)+(-IY*dx+IX*dy)*ID*IZOOM-z*IZ*IZOOM]}
function clearAt(x,y,r=15){return x>r+6&&y>r+6&&x<IW-r-6&&y<IH-r-6&&!buildings.some(b=>x>b.x-r&&x<b.x+b.w+r&&y>b.y-r&&y<b.y+b.d+r)}
function moveO(o,dx,dy,r=14){if(clearAt(o.x+dx,o.y,r))o.x+=dx;if(clearAt(o.x,o.y+dy,r))o.y+=dy}
function visible(a,b){let d=dist(a,b),n=Math.ceil(d/25);for(let j=1;j<n;j++)if(!clearAt(a.x+(b.x-a.x)*j/n,a.y+(b.y-a.y)*j/n,2))return false;return true}
function freeNear(x,y){for(let r=0;r<300;r+=24)for(let a=0;a<Math.PI*2;a+=Math.PI/4){let px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(clearAt(px,py,23))return {x:px,y:py}}return {...START}}
function initBuildings(i){
 let base=[[130,75,230,210,180],[560,78,240,205,215],[1010,88,245,197,173],[1450,65,260,215,230],[100,545,250,190,144],[560,535,230,205,180],[1000,535,240,200,157],[1460,530,230,210,184],[120,966,240,155,128],[555,965,235,156,148],[1015,962,228,165,156],[1450,960,245,160,143]];
 buildings=base.map(([x,y,w,d,h],k)=>({x,y,w,d,h:i?Math.round(h*.62):h,k,shop:k<7?LD_LOCATIONS[k]:null,seed:k+1}));
}
function loadLevel(i,carry=true){stage=i;initBuildings(i);level={...LEVELS[i],width:IW,height:IH,required:ldContract?.c||4,exit:EXIT.x,specimens:S_POS};
 if(carry){let c=party[active];c.hp=Math.min(c.maxhp,c.hp+45);c.energy=100;buffs=[];shield=0;summons=[];supportCD=chars.map(()=>0)}
 player={...START,z:0,vz:0,vx:0,vy:0,face:1,dx:1,dy:0,inv:0,dash:0,attack:0,ground:true,jumps:0,frame:0,trail:[]};ixCam=player.x;iyCam=player.y;checkpoint={...START};platforms=[];
 crystals=C_POS.map(([x,y],k)=>({x,y,type:(k+i)%2?'iron':'blood',got:false}));
 specimens=S_POS.map(([x,y,name,type,desc])=>({x,y,name,type,desc,got:false}));
 heals=[[470,470],[840,790],[1360,460],[1750,795]].map(([x,y])=>({x,y,got:false}));
 enemies=E_POS.map(([x,y],k)=>{let type=k%4===2?'fly':'crawler',hp=Math.round((type==='fly'?42:60)*ldDifficulty());return {x,y,baseX:x,baseY:y,type,hp,max:hp,hit:0,stun:0,marked:0,frozen:0,dead:false,atk:0,dir:1,phase:k}});
 boss=ldContract?.boss?{x:1580,y:850,hp:Math.round(390*ldDifficulty()),max:Math.round(390*ldDifficulty()),timer:2,action:'idle',flash:0,marked:0,stun:0,frozen:0,dead:false,awake:false}:null;
 projectiles=[];particles=[];slash=[];areaTime=0;found=0;dashCD=0;atkCD=0;scanCD=0;shake=0;closestSample=null;nearExit=false;hudAt=0;buildParty();updateHUD()
}
function ldPlaceLocations(){ldLocations=LD_LOCATIONS.map((l,k)=>({...l,x:SHOP_POS[k][0],y:SHOP_POS[k][1]}))}
function ldNearby(){
 if(!globalThis.Q61?.canTalk())return null;
 const selected=globalThis.Q444LivingWorld?.selected;
 if((!selected||selected===ldRival)&&ldRival?.state==='pending'&&dist(player,ldRival)<75)return ldRival;
 return ldLocations.find(l=>(!selected||l===selected)&&dist(player,l)<72)
}
function ldTryInteract(force=false){if(mode!=='play')return false;if(!force&&specimens.some(s=>!s.got&&dist(s,player)<(ldHas('photo')||ldHas('lens')?130:82)))return false;let n=ldNearby();if(!n)return false;n===ldRival?ldRivalDialog():ldShop(n);return true}
function ldChooseEvent(){let r=Math.random();ldEvent={type:LD.completed===0?'rival':r<.30?'rival':r<.48?'cache':r<.64?'mutation':r<.76?'radio':r<.86?'hazard':'none',done:false}}
function ldFireEvent(){if(!ldEvent||ldEvent.done)return;let type=ldEvent.type;
 if((type==='rival'||type==='radio')&&!globalThis.Q61?.canTalk())return;
 ldEvent.done=true;
 if(type==='rival'){ldRival={...freeNear(player.x+110,player.y+65),state:'pending',face:-1,time:0,split:false};toast('ẢI SẠCH · CÓ THỂ GẶP KÍNH GỈ')}
 else if(type==='cache'){ldSecret+=2;toast('MẠCH TIÊU BẢN ẨN · +2 KHI RÚT VỀ')}
 else if(type==='mutation'){let m=enemies.filter(e=>!e.dead).sort((a,b)=>dist(a,player)-dist(b,player))[0];if(m){m.max=Math.round(m.max*1.45);m.hp=m.max;m.mutated=true;toast('DỊ THỂ ĐỘT BIẾN · CẨN THẬN')}}
 else if(type==='radio'){ldResearch++;toast('RADIO 444 · +1 TIÊU BẢN');ldSpeak('RADIO 444','Đã thu được tín hiệu trong hẻm.',-1,true)}
 else if(type==='hazard'&&!ldHas('hazard')){party[active].energy=Math.max(0,party[active].energy-25);toast('NHIỄU ĐIỆN · −25 NĂNG LƯỢNG')}
}
// Share the cooldown with the manual buttons. Use the run clock, not the
// room clock, so crossing a gate cannot delay a call by an entire room.
let nextSlot75=0;
function aid75(){
 if(!globalThis.Q75||!LD.aid||!ldAccepted||ldRewarded||mode!=='play'||!player||
    globalThis.Q59Tap?.active||elapsed<ldAIAt||elapsed<1.2)return;
 if(ldAIAt===0)nextSlot75=0;
 ldAIAt=elapsed+.2;
 const ids=supports();
 if(!ids.length||summons.length||globalThis.Q72Duo?.hidden?.()||globalThis.QGhost?.veil>0)return;
 const defensive=ids.indexOf(2);
 const first=defensive>=0&&party[active].hp<party[active].maxhp*.65?defensive:nextSlot75;
 for(let k=0;k<ids.length;k++){
  const slot=(first+k)%ids.length,i=ids[slot];
  if(supportCD[i]>0||i===2&&shield>0)continue;
  const r=Math.min(155,assists75[i].r);
  const close=e=>e&&!e.dead&&!e.hide&&dist(player,e)<r+(e===boss?40:0)&&visible(player,e);
  if(!enemies.some(close)&&!(boss?.awake&&close(boss)))continue;
  support(i);
  if(supportCD[i]>0){nextSlot75=slot+1;ldAIAt=elapsed+7.5}
  return;
 }
}
function ldTick(dt){for(let k of Object.keys(ldTemp)){ldTemp[k]-=dt;if(ldTemp[k]<=0)delete ldTemp[k]}if(areaTime>=ldCaptionUntil)$('ldRadio').classList.add('hidden');
 if(ldEvent&&!ldEvent.done&&(['rival','radio'].includes(ldEvent.type)?globalThis.Q61?.canTalk():areaTime>7&&dist(player,START)>100))ldFireEvent();let r=ldRival;
 // An alliance or a race accepted after combat starts counting in the next fight.
 if(r&&['ally','race'].includes(r.state)&&globalThis.Q61?.canTalk()){
  if(ldRace&&!ldRace.done&&kills-ldRace.start<2)ldRace.end+=dt;
  r.time+=dt;
 }
 if(r&&['ally','race'].includes(r.state)){r.time-=dt;if(r.time<=0)r.state='departed';else{let tx=player.x+(r.state==='race'?70:-55),ty=player.y+25,dx=tx-r.x,dy=ty-r.y,dd=Math.hypot(dx,dy);if(dd>20){r.face=dx<0?-1:1;moveO(r,dx/dd*125*dt,dy/dd*125*dt,12)}if(r.state==='ally'&&areaTime>=ldRivalAt){let m=enemies.find(e=>!e.dead&&dist(e,r)<145&&visible(r,e));if(m){hitEnemy(m,16,false);ldRivalAt=areaTime+1.45;slash.push({x:m.x,y:m.y,t:.3,max:.3,color:'#73ecd6',r:36})}}}}
 if(ldRace&&!ldRace.done){if(kills-ldRace.start>=2){ldRace.done=true;ldEventBonus+=25;LD.rival=Math.min(5,LD.rival+1);ldSave();toast('THẮNG KÍNH GỈ · +25 XU KHI RÚT VỀ')}else if(areaTime>=ldRace.end){ldRace.done=true;toast('KÍNH GỈ · HẾT THỜI GIAN ĐUA')}}
 aid75();
}
function burst(x,y,color,count){for(let i=0;i<count;i++){let a=Math.random()*Math.PI*2,v=20+Math.random()*75;particles.push({x,y,z:18+Math.random()*35,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:15+Math.random()*70,color,life:.2+Math.random()*.55,max:.75,size:1+Math.random()*3})}if(particles.length>350)particles.splice(0,particles.length-350)}
function ring(x,y,color,r=90,t=.5){slash.push({x,y,t,max:t,color,r})}
function hitEnemy(e,n,own=true){if(e.dead)return;const before=e.hp;e.hp-=n*(e.marked>0?1.25:1);if(before>0&&e.hp<before){globalThis.tbcImpact144?.(own);globalThis.Q78Album?.strike?.(e,own)}e.hit=.18;e.stun=Math.max(e.stun,.12);if(own)combatCharge(20);burst(e.x,e.y,'#ffae70',8);if(!globalThis.Q59Sound?.hasImpact?.())sound(135,.06,'square',.025);if(e.hp<=0){e.dead=true;kills++;globalThis.Q82?.defeat(e,own);if(own)gainCharge(6);burst(e.x,e.y,'#da5276',20);const pressure=typeof q4Challenge==='function'&&q4Challenge();if(Math.random()<(pressure?.drop??.40))heals.push({x:e.x,y:e.y,got:false,dropped:true,heal:pressure?.heal})}}
function hitBoss(n,own=true){if(!boss||boss.dead)return;boss.awake=true;const before=boss.hp;boss.hp=Math.max(0,boss.hp-n*(boss.marked>0?1.25:1));if(before>0&&boss.hp<before){globalThis.tbcImpact144?.(own);globalThis.Q78Album?.strike?.(boss,own)}boss.flash=.18;if(own)combatCharge(18);burst(boss.x,boss.y,'#ff6f5e',14);if(!boss.hp){boss.dead=true;kills++;globalThis.Q82?.defeat(boss,own);shake=.3;burst(boss.x,boss.y,'#b7f096',52);toast((boss.name||'Mồm Cống').toLocaleUpperCase('vi')+' ĐÃ GỤC · VỀ CỔNG THOÁT')}}
function targets(p,range){return [...enemies.filter(e=>!e.dead&&!e.c80?.buried),...(boss&&!boss.dead?[boss]:[])].filter(e=>dist(p,e)<range+(e===boss?40:0)&&visible(p,e)).sort((a,b)=>dist(a,p)-dist(b,p))}
// Input may acquire a slightly more distant mark. Contact is still resolved
// against the original melee radius, from Duy's actual position.
function basicTarget75(i){
 const range=i!==0?500:player.ground?(over>0?184:154):(over>0?110:86);
 const list=targets(player,range);
 if(i===0&&globalThis.Q80Combat)return list.find(e=>!e.hide&&Q80Combat.reachable(e));
 return list.find(e=>!e.hide);
}
// Only player basics use this rate. Skills, enemies and simulation clocks keep their own timing.
const BASIC_RATE95=1.2;
function basicPeriod95(c){
 const base=Math.max(.58,c.cd*1.32)*(active===0?.72:.76);
 return base*(ldHas('haste')?.75:1)/(1+buffs.length*.17+(over>0?.25:0))/BASIC_RATE95;
}
function attack(){if(mode!=='play'||atkCD>0)return;let c=party[active],p=player;if(c.energy<5)return;let buff=1+buffs.length*.19;c.energy-=5;atkCD=basicPeriod95(c);p.attack=.56/BASIC_RATE95;let n=c.atk*buff*(over>0?1.8:1),range=active===0?(over>0?110:86):500;let list=targets(p,range),t=list[0],dx=p.dx,dy=p.dy;if(t){let d=dist(p,t)||1;dx=(t.x-p.x)/d;dy=(t.y-p.y)/d;p.face=IX*dx+IY*dy<0?-1:1}
 if(active>=3)return globalThis.Q72Duo.fire(active,n);
 if(active===0&&globalThis.Q18Duy?.basic(list,n))return;
 if(active===0){ring(p.x+dx*28,p.y+dy*28,globalThis.Q59FX?.cosmetic?.(0)?.[0]||(over>0?'#c4ff64':'#ffb25d'),over>0?87:60,.25);for(let e of list)if(e===boss)hitBoss(n);else hitEnemy(e,n);sound(240,.13,'sawtooth',.045)}
 else{let a=Math.atan2(dy,dx),angles=over>0&&active===2?[-.14,0,.14]:[0];for(let off of angles){let speed=active===1?360:460;projectiles.push({x:p.x+dx*17,y:p.y+dy*17,z:p.z+31,aim80:t?.c80?.wing?t:null,vx:Math.cos(a+off)*speed,vy:Math.sin(a+off)*speed,life:1.25,color:globalThis.Q59FX?.cosmetic?.(active)?.[0]||(over&&active===2?'#e4f7ff':c.color),enemy:false,dmg:n*(angles.length>1?.68:1),evo:over>0,type:active===1?'scan':'arrow'})}sound(active===1?510:650,.1,'triangle',.055);if(active===1&&over>0){flash=.08;ring(p.x,p.y,c.color,110,.35)}}
}
function support(i){
 if(mode!=='play'||!player||!assists75[i]||i===active||supportCD[i]>0||!supports().includes(i))return;
 const p=player;
 supportCD[i]=supportDelay(i)*(ldHas('summon')?.7:1);
 // Stage the two guests on opposite sides in screen space, even when the
 // leader is moving along the depth axis. Attack ranges stay player-centred.
 const side=supports().indexOf(i)===1?1:-1;
 let point;
 for(const z of [-34,52,-80]){
  const x=p.x+side*IX*58-IY*z,y=p.y+side*IY*58+IX*z;
  if(clearAt(x,y,23)&&!enemies.some(e=>!e.dead&&dist(e,{x,y})<48)){
   point={x,y};break;
  }
 }
 point??=freeNear(p.x+side*IX*58-IY*52,p.y+side*IY*58+IX*52);
 summons.push({i,...point,face:p.face,t:0,max:1.3});
 if(i===0&&globalThis.Q18Duy?.support())return;
 if(i>=6)return globalThis.Q27Fight?.support(i);
 if(i>=3)return globalThis.Q72Duo.support(i);
 if(i===1){if(buffs.length<3)buffs.push(6);else buffs[buffs.indexOf(Math.min(...buffs))]=6;if(combatHits)gainCharge(11);for(let e of targets(p,175))e.marked=Math.max(e.marked,3);ring(p.x,p.y,'#8bf8d8',120,.5);flash=.14;toast('FLASH ×'+buffs.length+' · SỨC MẠNH / TỐC ĐÁNH');sound(780,.12,'square',.035)}
 else if(i===2){const tint=globalThis.Q59FX?.cosmetic?.(i);shield=5;for(let e of targets(p,190)){e.stun=e.frozen=e===boss?1.8:3.4;Q30He.tag(e);burst(e.x,e.y,tint?.[2]||Q30He.color('#d7f6ff'),12)}ring(p.x,p.y,tint?.[0]||Q30He.color('#d8f3ff'),170,.75);toast('THẠCH ANH TRẮNG · KHIÊN + '+Q30He.words());sound(880,.27,'sine',.06)}
 else{for(let e of targets(p,145))e===boss?hitBoss(48,false):hitEnemy(e,39,false);ring(p.x,p.y,globalThis.Q59FX?.cosmetic?.(0)?.[0]||'#bdff64',135,.4);toast('QUÁI! lêDUY · ĐỘT KÍCH');sound(210,.17,'sawtooth',.05)}
}
function hurt(n){if(globalThis.Q18Duy?.guard(n))return;if(player.dash>0&&n>0)globalThis.Q76Beat?.contact();if(player.inv>0||player.dash>0||mode!=='play'||player.z>38)return;if(shield){shield=0;player.inv=.65;ring(player.x,player.y,'#e7f6ff',50,.4);toast('KHIÊN ĐÃ CHẶN ĐÒN');return}if(n>0&&globalThis.QCanh144?.block())return;let p=party[active];n=Math.round(n*ldDifficulty()*(ldHas('armor')?.7:1)*(globalThis.QCanh144?.taken()??1));globalThis.Q75?.enemyDamage(n);
 const before=p.hp;
 p.hp=Math.max(0,before-n);
 globalThis.Q1393HP?.record(p,before,'hit');
 player.inv=.8;shake=.17;burst(player.x,player.y,'#ff647d',12);sound(90,.15,'sawtooth',.06);if(ldGear==='medkit'&&!ldKitUsed&&p.hp&&p.hp<p.maxhp*.4){const low=p.hp;
 p.hp=Math.min(p.maxhp,low+35);ldKitUsed=true;
 globalThis.Q1393HP?.record(p,low,'kit');
 toast('TÚI CỨU THƯƠNG · +'+Math.round(p.hp-low)+' HP')}else toast('−'+n+' HP');if(!p.hp)finish(false)}
function jump(){if(mode!=='play'||player.jumps>=2)return;player.vz=player.ground?248:210;player.ground=false;player.jumps++;sound(280,.1,'triangle')}
function dash(){if(mode!=='play'||dashCD>0||party[active].energy<18)return;dashCD=.8*(ldHas('haste')?.72:1);party[active].energy-=18;globalThis.Q76Beat?.begin();globalThis.Q78Hem?.dash();player.dash=.20;player.inv=Math.max(player.inv,.26);ring(player.x,player.y,globalThis.Q59FX?.cosmetic?.(active)?.[0]||'#b4e8bc',35,.28);sound(170,.13,'sawtooth',.04)}
function overload(){if(mode!=='play'||charge<100||combatHits<4||over>0)return;charge=0;combatHits=0;over=EVOTIME;player.inv=1.1;shake=.3;const tint=globalThis.Q59FX?.cosmetic?.(active)?.[0]||chars[active].color;ring(player.x,player.y,tint,145,.7);burst(player.x,player.y,tint,48);sound(100,.55,'sawtooth',.06);toast(duyForm994(active)?.title.toUpperCase()||'TIẾN HÓA · '+chars[active].evolution.toUpperCase());if(active===5)globalThis.QGhost.evolve()}
// Only mission evidence belongs in the contract archive.
function recordEvidence1425(s){
 if(s.got)return false;
 s.got=true;
 archive.push({name:s.name,type:s.type,desc:s.desc});
 globalThis.Q82?.event('scan');
 if(ldHas('lens'))ldResearch++;
 gainCharge(8);burst(s.x,s.y,'#d4edff',17);
 return true;
}
// Short rays can slip past thin walls between visible()'s 25-unit samples.
// Check the full path at 4-unit spacing for both contact and attraction.
function pickupClear1425(o,d){
 if(!visible(player,o))return false;
 const n=Math.ceil(d/4);
 for(let i=1;i<n;i++){
  if(!clearAt(player.x+(o.x-player.x)*i/n,player.y+(o.y-player.y)*i/n,2))return false;
 }
 return true;
}
function pickupReach1425(o){
 const d=dist(o,player);
 return player.z<65&&d<29&&pickupClear1425(o,d);
}
// Legacy action binding. Evidence and combat never invoke an NPC interaction.
function scan(){return mode==='play'&&ldTryInteract(true)}
function collect(){let p=player;for(let c of crystals)if(!c.got&&pickupReach1425(c)){c.got=true;found++;totalCrystals++;globalThis.Q98Song?.wake(c);globalThis.Q82?.event('gem');ldOnCrystal();c.type==='blood'?blood++:iron++;gainCharge(8);burst(c.x,c.y,c.type==='blood'?'#ff6380':'#b5fc74',16);if(!globalThis.Q59Sound?.play('pickup',active,{x:c.x,y:c.y,kind:c.type,count:found}))sound(700,.2,'sine',.06);toast('TIÊU BẢN · '+found+'/'+level.required)}
 const lead=party[active];
 for(const h of heals){
  if(h.got||!lead||lead.hp<=0)continue;
  const missing=lead.hp<lead.maxhp;
  // Enemy drops heal at range. On contact, take the kit even if a previous
  // pickup topped us off in this same frame.
  if(!h.dropped||!missing){
   const d=dist(h,p);
   if(d>=28||!pickupClear1425(h,d))continue;
  }
  h.got=true;
  if(missing){
   const before=lead.hp;
   lead.hp=Math.min(lead.maxhp,before+Math.round((h.heal||30)*(globalThis.QCanh144?.aid()||1)));
   globalThis.Q1393HP?.record(lead,before,'pickup');
   toast('HỒI PHỤC +'+Math.round(lead.hp-before)+' HP');
  }else globalThis.Q4J?.num(h.x,h.y,68,'ĐẦY MÁU','#88e5bb',false);
  burst(h.x,h.y,'#88e5bb',12);
  globalThis.Q59Sound?.play('pickup',active,{x:h.x,y:h.y,kind:'health'});
 }
 closestSample=specimens.find(s=>!s.got&&dist(s,p)<(ldHas('lens')||ldHas('photo')?130:82)&&visible(p,s));nearExit=dist(p,EXIT)<83;let el=$('prompt');el.classList.toggle('hidden',!closestSample&&!nearExit);if(closestSample)el.textContent='ĐẾN GẦN ĐỂ NHẶT · '+closestSample.name;else if(nearExit)el.textContent=ldReady()?'ĐÃ ĐỦ MỤC TIÊU · TIẾN VÀO CỔNG':'CỔNG KHÓA · '+ldGoal();ldPrompt();if(dist(p,EXIT)<42&&ldReady())finish(true)
}
// Continuous contact on the existing 2.5D ground plane. Times in [0,1]
// cover exactly one remaining segment, including the last fraction of life.
const sweepShots76=(()=>{
 const miss=Infinity;
 const fallback={x0:6,y0:6,x1:IW-6,y1:IH-6};
 // The same two-unit padding as clearAt(x,y,2). Slab clipping catches
 // even a one-unit wall, and never divides by a stationary component.
 function wall(x,y,dx,dy){
  const r=typeof Q4==='undefined'?fallback:Q4.R;
  if(x<=r.x0+2||x>=r.x1-2||y<=r.y0+2||y>=r.y1-2)return 0;
  let at=miss;
  const X=x+dx,Y=y+dy;
  if(X<=r.x0+2||X>=r.x1-2)at=((dx>0?r.x1-2:r.x0+2)-x)/dx;
  if(Y<=r.y0+2||Y>=r.y1-2)at=Math.min(at,((dy>0?r.y1-2:r.y0+2)-y)/dy);
  const left=Math.min(x,X),right=Math.max(x,X),top=Math.min(y,Y),bottom=Math.max(y,Y);
  for(let i=0;i<buildings.length;i++){
   const b=buildings[i];
   if(b.solid===false||b.x-2>right||b.x+b.w+2<left||b.y-2>bottom||b.y+b.d+2<top)continue;
   let enter=0,exit=Math.min(1,at);
   if(dx){
    enter=Math.max(enter,((dx>0?b.x-2:b.x+b.w+2)-x)/dx);
    exit=Math.min(exit,((dx>0?b.x+b.w+2:b.x-2)-x)/dx);
   }
   if(dy){
    enter=Math.max(enter,((dy>0?b.y-2:b.y+b.d+2)-y)/dy);
    exit=Math.min(exit,((dy>0?b.y+b.d+2:b.y-2)-y)/dy);
   }
   if(enter<=exit){at=enter;if(!at)break}
  }
  return at;
 }
 function circle(q,dx,dy,len2,t,r,limit){
  const x=t.x-q.x,y=t.y-q.y;
  if(Math.abs(x)>Math.abs(dx)+r||Math.abs(y)>Math.abs(dy)+r)return miss;
  const c=x*x+y*y-r*r;
  let at=0;
  if(c>=0){
   const dot=x*dx+y*dy;
   if(dot<=0)return miss;
   const disc=dot*dot-len2*c;
   if(disc<=0)return miss;
   at=c/(dot+Math.sqrt(disc));
  }
  if(at>1||at>=limit)return miss;
  // A large radius can protrude through a thin wall. Check the short
  // line to the actual centre as well as the path travelled to contact.
  const u=q.x+dx*at,v=q.y+dy*at;
  return wall(u,v,t.x-u,t.y-v)<=1?miss:at;
 }
 function sweep(dt){
  const list=projectiles;
  if(!list.length||!(dt>0))return;
  const world=globalThis.Q444LivingWorld,npcs=world?.state.npcs;
  const hunt=globalThis.Q64Meteor;
  const star=hunt?.active&&hunt.state.phase==='hunt'&&!document.hidden?hunt.state.entity:null;
  let kept=0;
  for(let i=0;i<list.length;i++){
   const q=list[i];
   if(!(q.life>0))continue;
   const span=Math.min(dt,q.life),dx=q.vx*span,dy=q.vy*span,len2=dx*dx+dy*dy;
   if(!Number.isFinite(len2+q.x+q.y)){q.life=0;continue}
   // Tilt only the height of an aimed shot. Keep its original planar
   // heading so misses, walls and interception still use the same sweep.
   if(q.aim80&&!q.aim80.dead){
    const t=q.aim80,goal=Math.min(83,t.z+Q59Size.height(t)*.46);
    q.z+=(goal-q.z)*Math.min(1,Math.sqrt(len2)/Math.max(1,dist(q,t)-24));
   }
   let at=wall(q.x,q.y,dx,dy),victim=null,intercept=false;
   // World contacts keep their original priority on exact ties. A moth
   // passes civilians; an elevated shot clears their heads.
   if(at>0&&npcs&&q.duo!==4&&!(q.z>85))for(let j=0;j<npcs.length;j++){
    const b=npcs[j];if(b.lw.gripped64)continue;
    const k=circle(q,dx,dy,len2,b,15,at);
    if(k<at){at=k;victim=b;intercept=true}
   }
   // Only opposing units are damage candidates. Supports and allied
   // summons remain outside both lists, even when standing at the muzzle.
   if(q.enemy){
    if(player.z<35){
     const k=circle(q,dx,dy,len2,player,23,at);
     if(k<at){at=k;victim=player;intercept=false}
    }
   }else{
    if(star&&!star.dead){
     const k=circle(q,dx,dy,len2,star,28,at);
     if(k<at){at=k;victim=star;intercept=true}
    }
    for(let j=0;j<=enemies.length;j++){
     const e=j===enemies.length?boss:enemies[j];
     if(!e||e.dead||e.hide||e.c80?.buried)continue;
     // At point-blank range several hitboxes can already contain the
     // muzzle. Choose the nearest centre, independent of spawn order.
     if(at===0){
      if(!victim||intercept)break;
      if((e.x-q.x)**2+(e.y-q.y)**2>=(victim.x-q.x)**2+(victim.y-q.y)**2)continue;
     }
     const k=circle(q,dx,dy,len2,e,e===boss?59:24,at||miss);
     if(k<at||k===0){at=k;victim=e;intercept=false}
    }
   }
   const travel=Math.min(1,at);
   q.x+=dx*travel;q.y+=dy*travel;
   if(at===miss){
    q.life-=dt;
    if(q.life>0)list[kept++]=q;
    continue;
   }
   if(victim){
    // Resident, meteor and debt hooks use strict interior tests and
    // inspect the live projectile before its lifetime is consumed.
    if(intercept||q.enemy){
     q.x+=(victim.x-q.x)*1e-7;q.y+=(victim.y-q.y)*1e-7;
     if(intercept)world.projectile(q);else hurt(q.dmg);
    }else if(q.duo)globalThis.Q72Duo.collide(q,victim);
    else if(victim===boss){
     hitBoss(q.dmg);
     if(q.evo&&q.type==='arrow'){victim.stun=victim.frozen=1.2;Q30He.tag(victim)}
    }else{
     hitEnemy(victim,q.dmg,true,q);
     if(q.evo&&q.type==='arrow'){victim.stun=victim.frozen=2.1;Q30He.tag(victim)}
     if(q.type==='scan')victim.marked=Math.max(victim.marked||0,3);
    }
   }
   q.life=0;
   if(projectiles!==list)return;
  }
  list.length=kept;
 }
 return Object.assign(sweep,{wall});
})();
// Use the same stride in manual, tap-to-walk and grid modes. Sprint and
// snare modifiers are applied to c.speed by the movement wrappers.
function pace72(c){return c.speed*1.36*(over?1.16:1)*(ldHas('speed')?1.16:1)}
function update(dt){elapsed+=dt;areaTime+=dt;gameTime+=dt;let p=player,c=party[active];ldTick(dt);if(mode!=='play')return;
 if(toastTimer>0&&(toastTimer-=dt)<=0)$('notice').style.opacity=0;for(let k of ['inv','dash','attack'])p[k]=Math.max(0,p[k]-dt);dashCD=Math.max(0,dashCD-dt);atkCD=Math.max(0,atkCD-dt);scanCD=Math.max(0,scanCD-dt);let prev=over;over=Math.max(0,over-dt);if(prev&&!over)toast('TRỞ VỀ DẠNG CƠ BẢN');buffs=buffs.map(t=>t-dt).filter(t=>t>0);shield=Math.max(0,shield-dt);flash=Math.max(0,flash-dt);supportCD=supportCD.map(t=>Math.max(0,t-dt));summons=summons.filter(s=>(s.t+=dt)<s.max);shake=Math.max(0,shake-dt);c.energy=Math.min(100,c.energy+dt*(18*(ldHas('energy')?1.6:1)+(globalThis.QCanh144?.regen()||0)));supports().forEach((i,k)=>{if(i===1&&(keys['support'+k]||keys[String(k+1)]))support(i)});
 let sx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,sy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;let mag=Math.hypot(sx,sy);
 let dx=IX*sx-IY*sy,dy=IY*sx+IX*sy,dd=Math.hypot(dx,dy);if(dd>.08){dx/=Math.max(1,dd);dy/=Math.max(1,dd);if(!p.dash){p.dx=dx/(Math.hypot(dx,dy)||1);p.dy=dy/(Math.hypot(dx,dy)||1);if(Math.abs(sx)>.08)p.face=sx<0?-1:1}}else{dx=dy=0}// Only the held repeat needs a target. A fresh key/touch and a buffered tap
 // still go through the normal wind-up, even in an empty street.
 if((keys.j||keys.attack)&&atkCD<=0&&!globalThis.Q444LivingWorld?.state?.pending&&basicTarget75(active))attack(true);
 let speed=pace72(c)*(globalThis.Q81Weather?.pace(dx,dy)??1);if(p.dash){dx=p.dx;dy=p.dy;speed=510;if(Math.random()<.4)burst(p.x,p.y,'#aaf1bd',2)}
 // Reverse on the next simulation step at normal phone rates. Brake after
 // dashes and on release so momentum cannot push a thumb past a pickup.
 const instant=p.dash||(typeof U4!=='undefined'&&U4.grid);
 const turning=p.vx*dx+p.vy*dy<0;
 const response=dd<=.08?48:turning?66:38;
 const blend=instant?1:1-Math.exp(-dt*response);
 if(p.attack>0&&!p.dash)speed*=.89;
 p.vx+=(dx*speed-p.vx)*blend;p.vy+=(dy*speed-p.vy)*blend;if(Math.abs(p.vx)<.4)p.vx=0;if(Math.abs(p.vy)<.4)p.vy=0;moveO(p,p.vx*dt,p.vy*dt,16);if(!p.ground){p.vz-=580*dt;p.z+=p.vz*dt;if(p.z<=0){p.z=0;p.ground=true;p.jumps=0;p.vz=0}}p.frame+=dt*(mag>.1?12:3);// Lend a little space to the approaching threat without snapping to a dash.
 const look=!globalThis.Q4J?.state.reduce&&VW>VH&&p.ground&&!p.dash ? .107 : 0;
 const ease=1-Math.exp(-dt*7.7);
 ixCam+=(p.x+clamp(p.vx*look,-18,18)+(globalThis.Q4J?.state.aimX76||0)-ixCam)*ease;
 iyCam+=(p.y+clamp(p.vy*look,-13,13)+(globalThis.Q4J?.state.aimY76||0)-iyCam)*ease;
 for(let e of enemies){if(e.dead)continue;for(let k of ['hit','stun','marked','frozen','atk'])e[k]=Math.max(0,(e[k]||0)-dt);if(e.qAI||e.c80?.hold)continue;if(globalThis.Q23Tactics?.pack(e,p,dt))continue;if(e.ai&&typeof q4AI==='function'&&q4AI(e,p,dt))continue;if(e.frozen>0)continue;let d=dist(e,p);if(!e.stun&&d<286&&visible(e,p)){let ex=(p.x-e.x)/(d||1),ey=(p.y-e.y)/(d||1);if(!e.c80?.armour)e.dir=IX*ex+IY*ey<0?-1:1;let reach=e.type==='fly'?105:35;if(d>reach)moveO(e,ex*dt*(e.type==='fly'?70:92)*ldDifficulty(),ey*dt*(e.type==='fly'?70:92)*ldDifficulty(),16);else if(!e.atk){e.atk=e.type==='fly'?2.1:1.15;if(e.type==='fly')projectiles.push({x:e.x,y:e.y,z:28,vx:ex*175,vy:ey*175,life:1.6,enemy:true,dmg:12,color:'#fa5a8b'});else if(Q76Danger.open(e,p))hurt(14)}}else if(!e.stun&&!e.march68&&d>320){let a=Math.sin(areaTime*.55+e.phase)*.5,tx=e.baseX+Math.sin(areaTime*.45+e.phase)*22,ty=e.baseY+Math.cos(areaTime*.45+e.phase)*20;moveO(e,(tx-e.x)*dt,(ty-e.y)*dt,13)}}
 if(boss&&!boss.dead){
  const b=boss;
  if(b.action==='warn'&&(b.frozen>0||b.stun>.18)){b.action='idle';b.timer=.55}
  for(const k of ['stun','frozen','marked','flash'])b[k]=Math.max(0,(b[k]||0)-dt);
  const d=dist(p,b);
  if(d<340)b.awake=true;
  if(b.awake&&!b.stun&&!b.frozen){
   b.timer-=dt;
   if(b.action==='warn'&&b.timer<=0){
    const a=b.aim76??Math.atan2(p.y-b.y,p.x-b.x),count=b.count76??(b.hp<b.max*.45?12:8);
    for(let i=0;i<count;i++){
     const k=a+i*Math.PI*2/count;
     projectiles.push({x:b.x,y:b.y,z:35,vx:Math.cos(k)*205,vy:Math.sin(k)*205,life:2.3,enemy:true,dmg:20,color:'#ff665b'});
    }
    if(d<125&&Q76Danger.open(b,p))hurt(24);
    b.action='idle';b.timer=2.4;
   }else if(b.action==='idle'&&b.timer<=0){
    if(!globalThis.Q23Tactics?.maw(b,p)){
    b.action='warn';b.timer=.85;
    // Commit to the shown spokes, including across a phase change.
    b.aim76=Math.atan2(p.y-b.y,p.x-b.x);b.count76=b.hp<b.max*.45?12:8;
    }
   }else if(b.action==='idle'&&d<250&&d>90)moveO(b,(p.x-b.x)/d*48*dt,(p.y-b.y)/d*48*dt,42);
  }
 }
 sweepShots76(dt);
 particles=particles.filter(e=>(e.life-=dt)>0);for(let e of particles){e.x+=e.vx*dt;e.y+=e.vy*dt;e.z=Math.max(0,e.z+e.vz*dt);e.vz-=210*dt}slash=slash.filter(e=>(e.t-=dt)>0);if(mode!=='play')return;collect();if(areaTime>=hudAt){updateHUD();hudAt=areaTime+.075}
}
// Geometry renderer: world polygons have explicit height; sorting follows the viewing vector.
function poly(v,fill,stroke=null){ctx.beginPath();for(let k=0;k<v.length;k++){let [x,y]=pr(...v[k]);k?ctx.lineTo(Math.round(x),Math.round(y)):ctx.moveTo(Math.round(x),Math.round(y))}ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function ground(x,y,w,d,col,edge){poly([[x,y,0],[x+w,y,0],[x+w,y+d,0],[x,y+d,0]],col,edge)}
function front(x,y,z,w,h,col,edge){poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],col,edge)}
function side(x,y,z,d,h,col,edge){poly([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],col,edge)}
function roof(x,y,z,w,d,col,edge){poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],col,edge)}
function box3(x,y,z,w,d,h,a,b,c){side(x,y,z,d,h,b,'#0a1118');front(x,y+d,z,w,h,a,'#11151b');roof(x,y,z+h,w,d,c,'#11151b')}
function hash(a,b){return ((Math.imul(a+41,1103515245)^Math.imul(b+17,2654435761))>>>0)%997/997}
function inView(x,y,pad=100){let a=pr(x,y);return a[0]>-pad&&a[0]<VW+pad&&a[1]>-pad&&a[1]<VH+pad}
function light(x,y,r,col){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function label(x,y,z,s,col='#d9c6a2',n=12){let a=pr(x,y,z);ctx.font='bold '+n+'px QPunk, sans-serif';ctx.textAlign='center';if(typeof s==='string'&&s.length>1&&/\p{L}/u.test(s))globalThis.V10Ink.title(ctx,s,a[0],a[1]);else{ctx.strokeStyle='#101018';ctx.lineWidth=3;ctx.strokeText(s,a[0],a[1]);ctx.fillStyle=col;ctx.fillText(s,a[0],a[1])}}
function drawGround(t){
 ctx.fillStyle=stage?'#081715':'#0b101a';ctx.fillRect(0,0,VW,VH);let bg=stage?'sewer':'city';if(loaded(bg)){let im=assets[bg];ctx.globalAlpha=.32;ctx.drawImage(im,0,0,VW,VH);ctx.globalAlpha=1}
 ground(0,0,IW,IH,stage?'#1c3434':'#272b35','#59615a');
 let x0=Math.max(0,Math.floor((ixCam-850)/44)*44),y0=Math.max(0,Math.floor((iyCam-650)/44)*44);
 for(let x=x0;x<IW&&x<ixCam+850;x+=44)for(let y=y0;y<IH&&y<iyCam+650;y+=44){if(!inView(x+22,y+22,65))continue;let v=hash(x,y);ground(x,y,Math.min(44,IW-x),Math.min(44,IH-y),stage?['#243d3a','#213632','#283f3d','#203331'][Math.floor(v*4)]:['#282d39','#30313a','#2b303b','#242a35'][Math.floor(v*4)],'#20262c80');if(v>.78){ground(x+7,y+7,20,9,stage?'#508b803d':'#b66b543b');ground(x+9,y+8,13,1,'#c9c6a64b')}if(v<.13)ground(x+5,y+16,32,2,'#71817d50');for(let j=0;j<3;j++){let u=hash(x+j,y+7),v2=hash(y+j,x+2);ground(x+u*37,y+v2*37,3+u*5,1,stage?'#77938b36':'#ba9b8539')}}
 for(let y of [368,840])for(let x=25;x<IW-25;x+=95){if(inView(x,y,60)){ground(x,y,35,4,stage?'#9fb77960':'#b5aa815f');ground(x,y+5,35,1,'#72512e55')}}
 for(let b of buildings)if(inView(b.x+b.w/2,b.y+b.d/2,350)){ground(b.x-13,b.y-13,b.w+26,b.d+31,stage?'#394c44':'#535058','#81796a');for(let x=b.x-10;x<b.x+b.w+12;x+=25)ground(x,b.y+b.d+9,22,6,'#777064','#24282c')}
 // Puddles, drains and small alley details.
 for(let k=0;k<45;k++){let x=70+hash(k,3)*(IW-140),y=60+hash(k,7)*(IH-120);if(clearAt(x,y,8)&&inView(x,y,50)){ground(x-18,y-9,36,18,stage?'#174d494f':'#283e584f','#96969828');ground(x-10,y-3,12,2,k%2?'#ffa16245':'#74dccd4f')}}
}
function drawBuilding(b,t){
 let {x,y,w,d,h,k}=b,Y=y+d;let c=pr(x+w/2,y+d/2,h);if(c[0]<-380||c[0]>VW+380||c[1]<-350||c[1]>VH+250)return;
 let close=player&&depth(player.x,player.y)<depth(x,Y)&&player.x>x-55&&player.x<x+w+55&&player.y>y-155&&player.y<Y;
 ctx.save();if(close&&mode==='play')ctx.globalAlpha=.40;
 let f=stage?['#36483f','#3f5045','#3b4844'][k%3]:['#504448','#61504b','#435052','#5c5056'][k%4],s=stage?'#253931':'#342e39',r=stage?'#54635a':'#5b565b';
 box3(x,y,0,w,d,h,f,s,r);
 for(let xx=x+12;xx<x+w-9;xx+=20){roof(xx,y+11,h+.2,1,d-20,'#a18b7450');for(let i=0;i<3;i++){let yy=y+hash(xx,i)*d;roof(xx,yy,h+.3,7,3,stage?'#98c9b240':'#b3a69c55')}}
 for(let yy=y+20;yy<Y-10;yy+=27)roof(x+10,yy,h+.3,w-20,1,'#28232d78');
 // horizontal concrete tracks and chipped plaster.
 for(let z=19;z<h-5;z+=30){front(x,Y+.2,z,w,3,'#151d27b0');front(x,Y+.4,z+3,w,1,'#a0968450');side(x-.2,y,z,d,2,'#a79e8050')}
 for(let j=0;j<25;j++){let q=hash(k,j),zz=8+hash(j,k)*(h-14),xx=x+q*(w-12);front(xx,Y+.6,zz,3+hash(j,k+8)*12,2,stage?'#84958a35':'#d0aa8d40')}
 // facade windows: recessed frames, glass panes, security grilles and balcony slabs.
 for(let z=68;z<h-23;z+=43)for(let xx=x+18;xx<x+w-29;xx+=49){let lit=hash(xx,z)>.48,col=stage?(lit?'#75a89b':'#1d3034'):(lit?(hash(z,xx)>.5?'#d9a46a':'#b47764'):'#233b4c');front(xx-3,Y+1,z-3,34,31,'#1d222a','#978e7850');front(xx,Y+2,z,28,25,col,'#161e26');if(lit){front(xx+2,Y+2.5,z+2,8,20,stage?'#bbf4ce70':'#ffe3a77a');front(xx+24,Y+2.5,z+1,3,23,'#f0c78d66')}front(xx+13,Y+3,z,3,25,'#252c35');front(xx,Y+3,z+13,28,2,'#383334');if(k%2===1){box3(xx-5,Y+1,z-7,38,12,5,'#77635c','#403c43','#9f8776');for(let a=0;a<=32;a+=8)front(xx-2+a,Y+13,z-1,2,16,'#221e24');front(xx-5,Y+13,z+14,38,2,'#8d7869')}}
 for(let z=45;z<h-22;z+=43)for(let yy=y+16;yy<Y-30;yy+=54){side(x-.4,yy,z,28,26,'#192b34','#69605a');side(x-.7,yy+4,z+4,19,18,hash(yy,z)>.7?'#7b8f83':'#344d52')}
 // ground floor shutter, signage, shop awning.
 for(let xx=x+15;xx<x+w-38;xx+=65){front(xx,Y+1,3,52,48,k%3?'#242d35':'#343536','#86796f');for(let z=6;z<48;z+=5)front(xx,Y+2,z,52,1,'#87817d70')}
 let shop=b.shop,sign=shop?shop.name:stage?(k===7?'MÁY BƠM B3':'ỐNG ÁP SUẤT '+(k+1)):(k===7?'CHUNG CƯ 444':k===8?'HẺM RỈ SÉT':k===9?'TẠP HÓA':k===10?'KHU TẬP THỂ':'QUẬN 444');
 let sc=shop?.color||(stage?'#a1c4a3':'#ed8b6b');front(x+17,Y+3,54,w-34,22,'#151d24',sc);label(x+w/2,Y+4,61,sign,sc,Math.min(13,w/sign.length*1.25));if(shop){if(!stage){let q=pr(x+w*.5,Y+12,56);light(q[0],q[1],75,sc+'26');ground(x+15,Y+14,w-30,36,sc+'0c');}roof(x+18,Y+1,48,w-36,23,stage?'#52695b':'#934c43','#342b2d');for(let xx=x+21;xx<x+w-20;xx+=23)roof(xx,Y+3,48,9,21,stage?'#9ca07e':'#c1805c');front(x+18,Y+24,43,w-36,5,'#35292c')}
 // parapets, rooftop tanks and machinery are full 3D volumes.
 box3(x+3,y+3,h,w-6,9,9,'#8b7770','#534950','#9d8b80');box3(x+3,y+d-12,h,w-6,9,9,'#8b7770','#534950','#9d8b80');box3(x+3,y+12,h,9,d-24,9,'#76625d','#534950','#9d8b80');
 box3(x+w-74,y+28,h,48,49,12,'#554b4f','#32383c','#81756c');box3(x+w-66,y+36,h+12,34,34,42,stage?'#47685c':'#55696e','#313e43','#809894');for(let j=0;j<4;j++)front(x+w-66,y+70,h+15+j*9,34,2,'#a2a295');
 box3(x+24,y+42,h,65,42,15,'#4e6162','#36484c','#97a5a1');for(let j=0;j<5;j++)roof(x+27+j*12,y+45,h+15.2,7,34,'#243b42');
 if(k%3===0){box3(x+w*.5,y+d*.46,h,28,25,22,'#453a40','#332929','#78655d');box3(x+w*.5+8,y+d*.46+7,h+22,10,10,35,'#544747','#282f33','#ad9a82')}
 // Different urban silhouettes: roof laundry, overhead rails, balcony planters, underground pipe manifolds.
 if(!stage){
  if(k%3===0){for(let a=0;a<2;a++)box3(x+18+a*90,y+15,h+7,3,3,32,'#b2a795','#514b48','#c3b3a1');front(x+18,y+16,h+34,94,2,'#1b2024');for(let a=0;a<4;a++){let xx=x+26+a*22;front(xx,y+17,h+13,16,21,['#a97873','#cabeb1','#778baf','#8fbdad'][a],'#4c4651')}}
  if(k%2===1){for(let a=0;a<3;a++){let xx=x+20+a*42;box3(xx,Y+15,1,19,13,13,'#825749','#493b36','#ad8060');for(let j=0;j<6;j++){let zz=14+hash(j,xx)*16;front(xx+hash(j,k)*18,Y+18,zz,5,9,['#6e975b','#86af66','#427655'][j%3])}}}
  if(k%2===0){box3(x+13,y+20,h,51,70,18,'#72534e','#4b3c43','#88756a');for(let j=0;j<7;j++)roof(x+15+j*7,y+22,h+18,3,66,'#c08c7366')}
 }else{
  // Broad service ducts, ribbed reservoirs and warning lights replace rooftop domestic props in B3.
  for(let j=0;j<3;j++){let xx=x+17+j*37;box3(xx,y+90,h,25,76,15,'#4c7066','#29433e','#7b9d8a');for(let zz=0;zz<5;zz++)roof(xx,y+93+zz*14,h+15,25,2,'#b4b29b')}
  for(let j=0;j<5;j++)front(x+9+j*17,Y+2,h-13,12,9,j%2?'#a58d4c':'#222829')
  let g=pr(x+9,Y+5,48);light(g[0],g[1],30,'#ff562f44');
 }
 if(k%3===1){front(x+6,Y+4,80,10,h-86,'#9e6652','#33191a');front(x+10,Y+5,81,2,h-87,'#d5a17e');}
 if(k===7||k===11){label(x+w*.5,Y+4,h-38,'444','#c75049',38)}
 ctx.restore()
}
function shadow3(x,y,r=20){
 const [u,v]=pr(x,y),dawn=globalThis.Q4Street?.scene?.()===2;
 const shade=(dx,dy,w,h,angle,ink)=>{
  ctx.fillStyle=ink;ctx.beginPath();ctx.ellipse(u+dx,v+dy,w,h,angle,0,Math.PI*2);ctx.fill()
 };
 // The low sun projects down the same diagonal as the canal rail.
 if(dawn)shade(r*.93,r*.51,r*1.53,r*.43,.52,'#140e2866');
 shade(0,1,r*1.24,Math.max(4,r*.43),-.05,'#03051551');
 shade(0,0,r*.85,Math.max(3,r*.28),-.05,'#020611ad')
}
function streetProp(x,y,k){if(!inView(x,y,80))return;let q=pr(x,y),col=stage?'#7ce3a3':'#ffc180';box3(x-4,y-4,0,8,8,65,'#605748','#332f2b','#aaa18a');box3(x-4,y-4,62,34,8,5,'#6c6154','#3b3931','#b3baa4');let g=pr(x+25,y+3,62);light(g[0],g[1],65,stage?'#63e8bb30':'#ffb26032');ground(x-14,y-18,57,33,stage?'#6bf0bd13':'#ffb56a15');ctx.fillStyle=col;ctx.fillRect(g[0]-4,g[1]-2,8,4)}
// Small street objects use the same oblique projection as their collision footprint.
// Rasterize their static detail once. The lamps, glints and pickup motion stay live.
const streetKit60=(()=>{
 const cache=new Map(),ink='#15141e',brass='#bc7143',glint='#ffd391';
 const col=(c,h,x,y,w,hgt)=>{c.fillStyle=h;c.fillRect(x,y,w,hgt)};
 function face(c,h,...p){
  c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
  c.closePath();c.fillStyle=h;c.fill();
 }
 function oval(c,h,x,y,w,d){
  c.beginPath();c.ellipse(x,y,w,d,0,0,Math.PI*2);c.fillStyle=h;c.fill();
 }
 function bolt(c,x,y){
  oval(c,ink,x+.15,y+.2,1.44,1.44);oval(c,'#ba804c',x,y,1.04,1.04);
  col(c,glint,x-.7,y-.86,.95,.9);
 }
 function sprite(c,id,draw){
  let cell=cache.get(id);
  if(!cell&&typeof document!=='undefined'&&document.createElement){
   const node=document.createElement('canvas');node.width=204;node.height=216;
   const pen=node.getContext?.('2d');
   if(pen&&typeof pen.transform==='function'&&typeof pen.ellipse==='function'){
    pen.scale(3,3);pen.translate(34,51);draw(pen);cache.set(id,node);cell=node;
   }
  }
  if(!cell){c.save();draw(c);c.restore();return}
  c.imageSmoothingEnabled=true;c.drawImage(cell,-34,-51,68,72);
 }
 function chest(c,id){
  const [base,dark,high]=[['#655452','#392e36','#a98368'],['#405355','#25323e','#698585'],['#72423a','#412633','#b96b4f']][id];
  const a=IX*IZOOM,b=-IY*ID*IZOOM,u=IY*IZOOM,v=IX*ID*IZOOM,z=IZ*IZOOM;
  const L=-20*a-16*u,T=-20*b-16*v-z*29;
  oval(c,'#06061146',-.8,1.4,31,14.7);oval(c,'#07071199',0,1.1,27,12);
  // End plate and carry loop.
  c.save();c.transform(u,v,0,z,L,T);
  col(c,ink,-.8,-.4,34,30.7);col(c,dark,1,1,30,26);
  col(c,'#141423',1,8,30,2.4);col(c,brass,1,6.5,30,1.3);
  for(const x of [2,27]){col(c,'#814831',x,1,3,26);col(c,'#c47947',x,1,1,25)}
  col(c,ink,8,12,16,8);col(c,'#646467',10,13,12,5);col(c,dark,11,13,10,4);col(c,brass,9,13,14,1.4);
  c.restore();
  // Riveted shutter front, rain streaks, worn lacquer and a backed iron lock.
  c.save();c.transform(a,b,0,z,L+32*u,T+32*v);
  col(c,ink,-.5,-.4,41.4,30.8);col(c,base,1,1,38,26);
  for(let y=10;y<26;y+=5.6){col(c,dark,1,y,38,1);col(c,high,2,y+1,36,.55)}
  for(let j=0;j<24;j++)col(c,j%3?dark:high,1+hash(j,id)*34,2+hash(id,j+7)*24,1+hash(j,4)*3,.65);
  col(c,ink,0,7,40,2.3);col(c,'#19152670',0,9.3,40,2);col(c,brass,1,6.4,38,.85);
  col(c,'#38363c',1,25,38,2.2);col(c,'#8b7c67',1,25,38,.64);
  for(const x of [3,31]){
   col(c,ink,x,0,6,28);col(c,'#7b422e',x+1,0,4,27);col(c,brass,x+1,0,2.8,24);
   col(c,glint,x+1,0,.74,22);col(c,ink,x,7.5,6,1.35);
   for(const y of [4,12,23])bolt(c,x+3,y);
  }
  face(c,ink,14,5,26,5,26,15,23,19,17,19,14,15);
  col(c,'#55555b',15,6,10,8);col(c,'#918979',15,6,10,1.2);
  col(c,ink,16,9,8,7);col(c,brass,17,10,6,6);col(c,glint,17,10,6,1);
  oval(c,ink,20,12.7,1.25,1.35);col(c,ink,19.4,13,1.2,2.3);
  col(c,ink,13,20,14,4);for(let j=14;j<25;j+=4)face(c,'#e4a348',j,23,j+1.5,21,j+4,21,j+2.5,23);
  c.restore();
  // Raised lid. Separate top and end colours keep it readable at phone scale.
  c.save();c.transform(a,b,u,v,L,T);
  col(c,ink,-.8,-.85,41.7,33.7);col(c,high,.5,.6,39,31);col(c,base,1.8,2.3,36.7,28.5);
  for(let y=5;y<28;y+=5){col(c,dark,2,y,36,.9);col(c,high,2,y+1,36,.8)}
  for(let j=0;j<29;j++)col(c,j%3?high:dark,2+hash(j,12)*32,3+hash(21,j)*25,1+hash(0,j)*4,.85);
  for(const x of [3,31]){
   col(c,ink,x,0,6,32);col(c,brass,x+1,0,4,32);col(c,glint,x+1,1,1,31);
   col(c,'#e5a260',x+1,30,4,2);for(const y of [4,27])bolt(c,x+3,y);
  }
  col(c,ink,12,10,16,10);col(c,'#635a56',13,11,14,8);col(c,ink,14,12,12,4);
  col(c,'#d4b181',14,17,12,1.4);col(c,'#15141c',16,10,8,3);col(c,'#b8956c',16,10,8,1);
  c.restore();
 }
 function aid(c){
  oval(c,'#05051255',0,1,17,6);oval(c,'#060611aa',0,.6,14,4);
  face(c,ink,-14,-11,-11,-17,-7,-19,9,-21,14,-18,15,-3,12,0,-9,3,-14,0);
  face(c,'#582233',-13,-11,-11,-16,-7,-15,-7,1,-12,-1);
  face(c,'#e78059',-11,-16,-7,-18,9,-20,13,-17,-6,-14);
  c.save();c.transform(1,-.145,0,1,-7,-14);
  col(c,'#8e2932',0,0,20,15);col(c,'#621e2d',0,11,20,4);
  col(c,'#cc3c39',0,0,20,7);col(c,'#f7895b',0,0,20,1);
  for(let x of [1,16]){
   col(c,'#3c2932',x,-.5,3,15.4);col(c,'#98633c',x+.5,0,1.5,11);
   col(c,'#edbf7b',x,7.5,3,3.5);col(c,ink,x+.6,8.2,1.8,1.7);
  }
  col(c,'#701c2e',5,3,10,10);col(c,'#fff7d7',8.25,2,3.5,10.5);col(c,'#fff7d7',5,5.5,10,3.5);
  c.restore();
  face(c,ink,-5,-17,-5,-22,-3,-24,5,-25,7,-23,8,-19,5,-18,4,-22,-2,-21,-2,-17);
  face(c,'#bf8c63',-4,-22,-3,-23,5,-24,6,-23);
  col(c,'#ffd89d',-11,-12,1.3,4);col(c,'#aa704c',-11,-7,1.3,4);
 }
 function crate(b,t){
  const x=b.x+b.w/2,y=b.y+b.d/2;
  if(!inView(x,y,Math.max(b.w,b.d)+45))return;
  const q=pr(x,y),id=(b.seed>>>0)%3;
  ctx.save();ctx.translate(q[0],q[1]);ctx.scale(b.w/40,b.d/32);
  sprite(ctx,id,c=>chest(c,id));
  const p=.88+.12*Math.sin(t*1.8+id);
  light(13,-18,6,'#ffa64e68');col(ctx,'#301f21',10,-20,5,4);
  ctx.globalAlpha*=p;col(ctx,'#ffba51',11,-19,3,2);col(ctx,'#fff7c2',11,-19,2,1);
  ctx.restore();
 }
 function heal(h,t){
  const q=pr(h.x,h.y);
  ctx.save();ctx.translate(q[0],q[1]);
  light(0,-7,22+Math.sin(t*3)*2,'#72ffd544');sprite(ctx,'aid',aid);ctx.restore();
 }
 function crystal(o,t){
  const red=o.type==='blood',gem=red?'#ff6987':'#80efb1',shade=red?'#812046':'#135542',lite=red?'#ffcca9':'#e1ffb5';
  const time=globalThis.V10Camera?.still?.()?0:Math.floor(t*24)/24;
  const u=time*3+o.x,q=pr(o.x,o.y,21+Math.sin(u)*2);
  shadow3(o.x,o.y,11);light(q[0],q[1],26,gem+'42');
  ctx.save();ctx.translate(Math.round(q[0]),Math.round(q[1]));
  face(ctx,ink,-6,-13,6,-13,6,-8,10,-4,10,11,7,14,-7,14,-10,11,-10,-4,-6,-8);
  face(ctx,gem,-4,-11,4,-11,4,-7,8,-3,8,10,6,12,-6,12,-8,10,-8,-3,-4,-7);
  col(ctx,shade,-6,-4,12,14);col(ctx,gem,-6,0,12,9);
  col(ctx,ink,-8,-16,16,7);col(ctx,'#a35b33',-6,-15,12,4);
  col(ctx,'#f2c47c',-6,-15,12,1);for(let i=-5;i<6;i+=3)col(ctx,'#df9952',i,-14,1,3);
  // A live specimen curled up inside the glass.
  ctx.save();ctx.translate(0,Math.round(Math.sin(u*1.6)));
  col(ctx,ink,-3,1,5,4);col(ctx,lite,-2,2,2,1);col(ctx,shade,1,4,3,2);
  col(ctx,ink,0,6,4,1);col(ctx,shade,-1,6,2,2);col(ctx,shade,Math.sin(u)>0?-3:0,7,2,1);ctx.restore();
  col(ctx,lite,-8,-2,2,7);col(ctx,'#fffee5',-6,-5,2,2);col(ctx,lite,-5,11,9,1);
  col(ctx,lite,3,-2-Math.floor((time*3)%4),1,1);ctx.restore();
 }
 function sample(s,t){
  const q=pr(s.x,s.y),hue=s.type==='Máu'?'#ff639b':s.type==='Sắt'?'#75efc3':'#9bddff';
  shadow3(s.x,s.y,15);ctx.save();ctx.translate(q[0],q[1]);
  light(0,-13,30,hue+'46');
  oval(ctx,ink,0,-3,11,4);oval(ctx,brass,0,-5,10,3);oval(ctx,ink,0,-6,9,2.8);
  col(ctx,ink,-9,-26,18,20);col(ctx,hue+'4b',-7,-23,14,15);
  col(ctx,hue,-6,-21,1,11);col(ctx,'#fff9db',-5,-20,1,4);
  for(let i=0;i<3;i++){
   const a=t*2.35+2.09*i,x=3*Math.sin(a),y=-15.5+4.3*Math.cos(a);
   face(ctx,i===1?'#fff4b1':hue,x-2,y,x,y-3,x+2,y,x,y+3);
  }
  oval(ctx,ink,0,-25,10,4);oval(ctx,brass,0,-26,9,2.7);oval(ctx,'#47313a',0,-26.5,7,1.9);
  for(const x of [-9,7]){col(ctx,brass,x,-24,2,18);col(ctx,glint,x,-24,1,5);bolt(ctx,x+.65,-7)}
  col(ctx,hue,-12,-15+Math.sin(t*2.8)*7,24,1);
  for(const x of [-1,1])for(const y of [-1,1]){
   col(ctx,hue,13*x,-15+16*y,1,-5*y);col(ctx,hue,13*x,-15+16*y,-5*x,1);
  }
  ctx.restore();
 }
 return {crate,heal,crystal,sample};
})();
function drawGate25(t){let q=pr(EXIT.x,EXIT.y);let ready=ldReady(),col=ready?'#b0f69b':'#f97768';ground(EXIT.x-35,EXIT.y-25,70,50,'#202c2d',col);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(q[0],q[1],33,17,0,0,7);ctx.stroke();light(q[0],q[1]-6,47,ready?'#94fd9c44':'#ff554433');label(EXIT.x,EXIT.y,30,ready?'CỔNG THOÁT · MỞ':'CỔNG THOÁT',col,12)}
function drawCrystal(c,t){streetKit60.crystal(c,t)}
function drawSample(s,t){streetKit60.sample(s,t)}
function mob25(e,t){
 const size=globalThis.Q59Size,z=e.c80?.wing?e.z:e.type==='fly'?32+Math.sin(t*5+e.phase)*8:0,q=pr(e.x,e.y,z);
 const h=size?.height(e)??(e.mutated?72:e.type==='fly'?44:55);
 shadow3(e.x,e.y,h*.42);
 const recoil=globalThis.Q59FX?.recoil(e,q,h);
 if(recoil)ctx.save();
 if(recoil){
  ctx.translate(q[0]+recoil.dx,q[1]+recoil.dy);ctx.rotate(recoil.angle);
  ctx.translate(-q[0],-q[1]);
 }
 if(!e.sg&&globalThis.Q67Art?.frame(e.qKind||e.type)){
  Q67Art.paint(e.qKind||e.type,q[0],q[1],h,e.dir,size?.alpha(e,q,h)??1);
 }else sprite('crawler',q[0],q[1],h,e.dir,(size?.alpha(e,q,h)??1),e.type==='fly'?.78:1);
 if(recoil)ctx.restore();
 if(e.frozen>0){light(q[0],q[1]-h*.5,h*.57,'#c0edff88');ctx.strokeStyle='#d5f4ff';ctx.strokeRect(q[0]-h*.45,q[1]-h,h*.9,h)}
 if(e.marked>0)label(e.x,e.y,z+(size?.z(h,e.qKind?31:17)??61),'⌖','#83fddd');
 if(size)return size.bar(e,q,h);
 ctx.fillStyle='#1c141a';ctx.fillRect(q[0]-18,q[1]-57,36,4);ctx.fillStyle=e.hp>0?'#d6736e':'#222';ctx.fillRect(q[0]-18,q[1]-57,36*clamp(e.hp/e.max,0,1),3)}
function drawBoss25(b,t){const size=globalThis.Q59Size,h=size?.height({type:'boss'})??132,q=pr(b.x,b.y);shadow3(b.x,b.y,h*.42);if(b.action==='warn')Q76Danger.bossFan(b);sprite('boss',q[0],q[1],h,player.x<b.x?-1:1,(b.flash?.65:1)*(size?.alpha(b,q,h)??1));if(b.frozen)light(q[0],q[1]-h*.46,h*.52,'#ceefff77');label(b.x,b.y,size?.z(h,9)??143,'MỒM CỐNG','#fa9e83',14)}
// 5.7 · Animation uses distance traveled, never controls speed, damage or collision.
const gait57=new WeakMap();
const atlases57=['duy','dung','linh'].map((id,i)=>{
 const file=name=>{const im=new Image();im.decoding='async';im.src='assets/motion/'+id+'-'+name+'.webp'+(id==='duy'?'?v=880':'');return im};
 return {run:file('run57'),rest:i?file('idle'):assets['human-idle']};
});
// Axis through the pelvis and bottom of each boot, in quarter-sheet coordinates.
const soles57=[
 [[.47,.914],[.48,.928],[.47,.934],[.431,.944]],
 [[.53,.905],[.443,.947],[.53,.94],[.404,.956]],
 [[.45,.938],[.407,.937],[.45,.934],[.405,.96]]
];
// A contact stays on its original piece of pavement as the camera tracks the
// actor. Keep just two recent shoe prints per actor, independent of particles,
// gameplay RNG and the collision object. The spray follows a short ballistic arc.
function shoePrint57(g,o,t,impact,wet,dash,spray){
 g.next=1-g.next;
 const mark=g.prints[g.next];
 mark.time=t;mark.x=o.x;mark.y=o.y;mark.z=o.z||0;
 mark.dx=g.dx;mark.dy=g.dy;mark.impact=impact;mark.wet=wet;
 mark.ripple=globalThis.Q67Street?.contact?.(mark,!!dash);mark.spray=spray;
}
function shoeSpray57(g,t,alpha){
 for(const mark of g.prints){
  const p=(t-mark.time)/(mark.impact?.245:.17);
  if(!(p>=0&&p<1))continue;
  const q=pr(mark.x,mark.y,mark.z),wet=mark.wet;
  const reach=mark.impact?20:12,fade=(1-p)*alpha;
  ctx.globalAlpha=fade*.56;ctx.strokeStyle=wet?'#a0e1ec':'#deb68a';ctx.lineWidth=1;
  if(!mark.ripple){
   ctx.beginPath();ctx.ellipse(q[0],q[1],3+reach*p,1+reach*p*.31,0,.25,2.95);ctx.stroke();
  }
  if(!mark.spray)continue;
  for(let k=0;k<(mark.impact?8:4);k++){
   const side=k%2?1:-1,spread=(3+k%4*2.6)*p;
   const back=mark.impact?(k<4?1:-1)*reach*p:reach*p;
   const x=q[0]-mark.dx*back-mark.dy*side*spread;
   const y=q[1]-(mark.dy*back+mark.dx*side*spread)*ID;
   const lift=(wet?7:4)*(1+(k*3%5)*.18)*4*p*(1-p);
   ctx.globalAlpha=fade*(k%2?.76:.96);
   ctx.fillStyle=wet?(k%2?'#6bced8':'#dbf3e9'):(k%2?'#ac886c':'#ffd7a1');
   ctx.fillRect(Math.round(x),Math.round(y-lift),wet?2:3,k%2?1:2);
  }
 }
}
// A short accent on the contact frame. A burst of light for the shutter,
// a released string for Linh, and the direction of Duy's three strikes.
function strike57(i,step,beast,h,p,face,alpha){
 const power=1-Math.abs(p-.4)/.26;
 if(power<=0)return;
 ctx.save();ctx.scale(face,1);ctx.globalAlpha=alpha*power;
 if(i===0){
  const up=step===2;
  ctx.translate(beast?35:26,-h*(beast?.31:.58));
  ctx.rotate(up?-1.06:step===1?-.18:.13);
  ctx.fillStyle=beast?'#bdff74':'#ffb65c';
  for(let k=-1;k<=1;k++){
   const len=k?14:24,y=k*6;
   ctx.beginPath();ctx.moveTo(-5,y);ctx.lineTo(4,y-1.6);
   ctx.lineTo(len,y*1.4);ctx.fill();
  }
  ctx.fillStyle='#fff5d6';ctx.fillRect(1,-1,11,2);
 }else{
  const flash=i===1;
  ctx.translate(flash?25:27,-h*(flash?.65:.61));
  light(0,0,flash?19:13,flash?'#ffdf96cd':'#94e4ffcc');
  ctx.fillStyle=flash?'#fff7de':'#d7f5ff';
  ctx.fillRect(-5,-1,flash?12:18,2);ctx.fillRect(-1,-5,2,10);
 }
 ctx.restore();
}
// 5.9 · A stride is two footfalls. Lengths are world units. The camera, feet
// and effects share the same ground reference, even on a diagonal.
const stride59=[
 {span:68,lift:3.4,pitch:.056,brake:.059,breath:2.9}, // Duy drives forward
 {span:61,lift:2.6,pitch:.031,brake:.048,breath:3.3}, // Dũng steadies the lens
 {span:71,lift:4.1,pitch:.042,brake:.052,breath:2.5}  // Linh springs off the toe
];
function ease59(k){k=clamp(k,0,1);return k*k*(3-2*k)}
function pulse59(k,peak,end){return k<peak?ease59(k/peak):1-ease59((k-peak)/(end-peak))}
function sample59(i,o,t,moving,isPlayer,face,still,dash,acting,evo=false){
 let g=gait57.get(o);
 if(!g||g.hero!==i||t<g.time||t-g.time>.25||(o.x-g.x)**2+(o.y-g.y)**2>1600){
  g={hero:i,x:o.x,y:o.y,cycle:.25,time:t,air:false,run:false,lean:0,dx:face,dy:0,
     side:face,blend:0,stride:0,fast:false,speed:0,land:-1,started:-1,stopped:-1,moveAt:t,next:0,prints:[{time:-1},{time:-1}]};
  gait57.set(o,g);
 }
 const dt=Math.min(.07,t-g.time),dx=o.x-g.x,dy=o.y-g.y,travel=Math.hypot(dx,dy);
 const landing=isPlayer&&o.ground&&g.air,oldCycle=g.cycle,style=stride59[i]||stride59[0];
 g.air=isPlayer&&!o.ground;g.x=o.x;g.y=o.y;g.time=t;
 if(travel>.01){
  g.dx=(IX*dx+IY*dy)/travel;g.dy=(IX*dy-IY*dx)/travel;g.moveAt=t;
 }
 // One three-quarter profile. Ignore thumb drift near vertical. The weapon
 // follows the committed shot, even when retreating in the other direction.
 // Keep g.dx/g.dy in camera space for spray and leave o.face to combat.
 if(acting)g.side=face;
 else if(travel>.01&&Math.abs(g.dx)>.22)g.side=g.dx<0?-1:1;
 if(isPlayer){
  const hp=party?.[i]?.hp;
  if(g.hp>hp)g.hurt=t;
  g.hp=hp;
 }
 g.hurt??=-1;
 // Use resolved movement, so walking into a solid wall plants a foot. Keep
 // small gaps in the follower's sampled trail from resetting the cycle.
 // Feet keep time under a moving attack. Holding the attack button should
 // never reset the stride on each shot or silence the next landing.
 const running=moving&&!g.air&&!dash&&t-g.moveAt<.067;
 // Use elapsed world time for the distance clock. Browser RAF intervals
 // jitter independently of the 60 Hz simulation, particularly at 90 Hz.
 const world=globalThis.Q4J?.state?.clock,elapsed=world-g.world;
 const advanceTime=elapsed>0&&elapsed<=.125?elapsed:dt;
 g.world=world;
 const speed=advanceTime>0?travel/advanceTime:g.speed;
 if(!running)g.speed=0;
 else if(travel>.01)g.speed+=(!g.run||!g.speed?1:1-Math.exp(-16*advanceTime))*(Math.min(speed,410)-g.speed);
 const pace=g.speed/(.72*chars[i].speed);
 g.sprint=ease59((pace-1.05)/.60);g.weight=ease59(pace/.92);
 // World distance is measured before the camera, and foot travel after
 // projection. Convert the span back to world space once. Frame .25 of
 // this legacy clock is frame zero (near heel down) on the new rigs.
 const motion=globalThis.Q20Clock;
 // Linh's original crystal form hovers. Her five tailored costumes
 // have articulated boots and still touch the ground.
 const floating=evo&&(i===3||i===4||i===2&&(globalThis.Q16Skins?.current(i)??'original')==='original');
 if(!g.gait20||running&&travel>.01){
   // A short bird crosses the same ground as the teacher. Wings have
   // their own timing and do not generate boot sounds or ground spray.
   const h=floating?Math.max(86,motion.height(i,evo)):motion.height(i,evo);
   g.gait20=motion.distance(o,h,g.speed*IZOOM,g.dx,g.fast);
 }
 const span=g.gait20.span/IZOOM;
 // Blend back from the actual foot position, including on short taps.
 // Keep distance, sound triggers and the contact phase independent of easing.
 g.blend=still||g.air||dash?0:clamp(g.blend+dt*(running?12:-14),0,1);
 g.stride=ease59(g.blend);
 if(running||!g.stride){
  g.span=span;
  g.fast=g.gait20.fast;
 }
 // Backpedal during a committed shot so the planted foot travels against
 // the screen motion. Mirror the stride clock only, never the aim vector.
 const advance=running?(acting&&g.dx*g.side<-.22?-travel:travel)/span:0;
 const nextCycle=oldCycle+advance;
 g.cycle=nextCycle-Math.floor(nextCycle);
 if(landing)g.land=t;
 if(running&&!g.run){g.started=t;g.stopped=-1}
 if(!running&&g.run){
  g.stopped=g.air||acting||dash?-1:t;
  g.started=-1;
 }
 g.run=running;
 // Use the same 24 Hz exposure crossing as the visible contact. Repeated
 // paints of the same tick never play a second sound or stamp another ring.
 const tick=motion.frame(world??t);
 let step=false;
 if(tick!==g.tick20){
  const fraction=elapsed>0&&elapsed<=.125?clamp(1-(world-tick/motion.rate)/elapsed,0,1):1;
  const u=(oldCycle+advance*fraction+1.75)%1;
  const side=u<.5?0:1;
  step=!floating&&running&&g.tick20!=null&&side!==g.planted20;
  g.tick20=tick;g.planted20=side;g.contact20=u-.5*side;
 }
 if(still||floating)g.prints[0].time=g.prints[1].time=-1;
 if(isPlayer&&!floating){
  const slide=dash&&travel>.1&&t-g.prints[g.next].time>.085;
  if(landing||!g.air&&(step||slide)){
   // Offset the ripple to the forward heel. Transform the short offset
   // back from the camera axes so it stays on the pavement during a pan.
   const lead=step&&!landing?span*(.48*(g.fast?.325:.56)-g.contact20)*g.stride:0;
   const vx=g.dx*lead,vy=g.dy*lead;
   const foot={x:o.x+IX*vx-IY*vy,y:o.y+IY*vx+IX*vy,z:o.z,speed};
   if(mode==='play'&&(landing||step))globalThis.Q59Sound?.play?.(landing?'land':'step',i,foot);
   if(!still)shoePrint57(g,foot,t,landing,stage===1||hash(Math.floor(foot.x/68),Math.floor(foot.y/52))>.54,
    slide,landing||slide||speed>146);
  }
 }
 // Contact -> compression -> push-off -> flight. Pass poses are cells 1,3.
 g.phase=(g.cycle*2+.5)%1;
 const start=1-ease59((t-g.started)/.126),stop=pulse59(t-g.stopped,.052,.187);
 const land=pulse59(t-g.land,.038,.166);
 const intent=dash?.138*g.dx:g.air?clamp((o.vz||0)/3800,-.075,.075)*face:
  (running?style.pitch*(g.weight+.95*start+.51*g.sprint):-style.brake*stop)*g.dx+land*.068*face;
 g.lean=still?0:g.lean+(intent-g.lean)*(1-Math.exp(-34*dt));
 return g;
}
function actor57(i,o,t,q,pose,h,moving,alpha,isPlayer=false,ally=false){
 if(i===5&&!isPlayer&&o.max>0){
  // Siết Bóng uses the same strike cel and selected skin as the leader.
  ctx.save();ctx.translate(q[0],q[1]);
  const ok=globalThis.QGhost.rig(ctx,{evo:pose===chars[i].evo,move:'ult',progress:Math.min(1,o.t/.52),
   time:t,face:o.face,alpha:alpha*clamp((o.max-o.t)*5,0,1)});
  ctx.restore();return ok;
 }
 if(i===5)return globalThis.QGhost.actor(ctx,o,t,q,moving,alpha,isPlayer,pose===chars[i].evo);
 if(i===3||i===4)return globalThis.Q72Art?.actor(ctx,i,o,t,q,moving,alpha,isPlayer,pose===chars[i].evo);
 const still=!!globalThis.Q4J?.state?.reduce,base=atlases57[i],style=stride59[i];
 const assist=!isPlayer&&!ally&&o.max>0;
 const fx=(isPlayer||assist)&&globalThis.Q59FX?.pose?.(i);
 const special=fx&&(fx.kind==='skill'||fx.kind==='ult'||fx.kind==='support');
 const rush=isPlayer&&i===0&&globalThis.Q444Next?.state?.rush;
 const dash=isPlayer&&(o.dash>0||rush);
 const evo=i===0?pose.startsWith('duy-'):pose===chars[i].evo;
 const called=assist&&o.t<.41;
 const acting=!dash&&(called||special||isPlayer&&o.attack>0);
 const timing=isPlayer&&!special&&!dash&&globalThis.Q444LivingWorld?.attackPose(o);
 const stroke=timing?timing.progress:acting?clamp(special&&fx.duration>0?fx.age/fx.duration:called?o.t/.41:1-(o.attack||0)/.56,0,1):0;
 // When moving, blend out through the next real stride instead of a held
 // guard pose. The hit and recoil still play in full.
 const attack=acting&&(!moving||assist||stroke<.8);
 const step=timing?timing.step:called||special?2:o.q4step||0;
 const aim=timing?.face||(acting&&fx?.dir)||o.face||1;
 const g=sample59(i,o,t,moving&&!assist,isPlayer,aim,still,dash,acting,evo);
 const face=g.side;
 if(!still&&isPlayer&&t-g.prints[g.next].time<.245){
  ctx.save();shoeSpray57(g,t,alpha);ctx.restore();
 }
 if(still&&globalThis.Q73Rig){
  ctx.save();ctx.translate(q[0],q[1]);
  try{
   const skin=globalThis.Q16Skins?.current(i)??'original';
   if(Q73Rig.draw(ctx,{i,skin,evo,face,alpha:assist?alpha*clamp((o.max-o.t)/.22,0,1):alpha,still:true,move:'idle',poseOnly:true}))return;
  }finally{ctx.restore()}
 }
 if(!still&&globalThis.Q73Rig?.render(ctx,o,q,{i,evo,g,t,face,alpha,attack:acting,step,stroke,dash,fx,called,isPlayer,assist,timing}))return;
 if(!still&&attack&&timing&&i>0&&globalThis.Q60Pose){
  const skin=(i===2?globalThis.Q444Skins?.currentLinh:globalThis.Q444Skins?.currentDung)||'original';
  ctx.save();ctx.translate(q[0],q[1]);
  const ok=globalThis.Q60Pose.draw(ctx,{i,evo,skin,height:evo?(i===2?82:84):i===1?70:72,face,alpha,progress:stroke,step,t,duration:timing.duration});
  ctx.restore();if(ok)return;
 }
 if(!still&&globalThis.Duy24?.render(ctx,o,q,{i,g,t,evo,face,alpha,attack,step,stroke,dash,fx,called})){
  if(attack&&!rush&&!globalThis.Q60Ink){
   ctx.save();ctx.translate(q[0],q[1]);strike57(i,step,evo,h,stroke,face,alpha);ctx.restore();
  }
  return;
 }
 const landing=t-g.land,planting=!still&&!g.air&&!attack&&!dash&&!g.run&&t-g.stopped<.065;
 // Roll from heel to toe around the point of contact. Rotating back about
 // the sole cancels the horizontal offset at shoulder level.
 const running=g.run||planting,phase=g.phase;
 let x=0,lift=0,angle=g.lean;
 if(!still){
  if(g.run){
   const stride=.48+.52*g.weight+.25*g.sprint;
   const roll=Math.cos(phase*Math.PI*2)*stride*3.6;
   x=roll*g.dx;
   lift=style.lift*stride*Math.sin(Math.PI*clamp((phase-.43)/.57,0,1))**2-roll*g.dy*ID;
   angle-=x/(h*.81);
   angle+=Math.sin(g.cycle*Math.PI*2)*.013*face;
  }else if(!attack&&!dash&&!g.air){
   const breath=t*style.breath+i*1.97;
   angle+=(.011*Math.sin(breath)+.004*Math.sin(breath*.42))*face;
  }
  if(!g.air&&landing<.18)lift+=1.9*pulse59(landing,.105,.18);
  if(evo&&i===2&&!g.air){
   // Wings carry the archer between steps.
   lift=4+1.65*Math.sin(t*5.3)+lift*.46;
  }
  if(attack){
   // An accelerating wind-up, a held contact and a quieter recovery.
   // The draw clock follows the combat timer through hit-stop.
   const wind=pulse59(stroke,.15,.31),release=pulse59(stroke,.39,.75),settle=pulse59(stroke,.75,1);
   if(i===0){
    const heavy=step===2;
    x+=face*(-2.7*wind+(heavy?6.4:4.9)*release-.7*settle);
    angle+=face*(-.082*wind+(heavy?.031:.085)*release-.025*settle);
    if(heavy)lift+=pulse59(stroke,.49,.86)*4.2;
   }else if(i===1){
    // Brace the camera, absorb the shutter kick and recover over the tripod foot.
    x+=face*(1.2*wind-2.6*release+.65*settle);
    angle+=face*(.032*wind-.061*release+.018*settle);
   }else{
    x+=face*(-1.2*wind-2.7*release+.5*settle);
    angle+=face*(.038*wind-.086*release+.021*settle);
    if(special)lift+=pulse59(stroke,.38,.96)*6;
   }
  }
  if(isPlayer&&fx?.kind==='evolve'&&fx.duration>0){
   const k=fx.age/fx.duration;
   lift+=9*pulse59(k,.41,.88);angle-=face*.08*pulse59(k,.34,.69);
  }
 }
 if(assist)alpha*=Math.min(1,(o.max-o.t)/.22);
 const strideCell=Math.floor(g.cycle*4);
 // Use Duy's tucked knee at the peak of the running bound in monster form.
 const bound=!still&&evo&&i===0&&g.run&&phase>.55&&phase<.91;
 if(bound)lift+=4;
 const guard=i===0&&!evo&&attack&&stroke>.8;
 if(i===0){
  if(attack){
   if(!evo&&globalThis.Q4J?.state?.sheetOK)
    pose='duyatk:'+(guard?7:step*2+(stroke<.29?1:2));
   else pose=evo?'duy-attack':'human-attack';
  }else{
   pose=(evo?'duy-':'human-')+(bound||g.air?'jump':running||dash?'run':'idle');
  }
  h=q444SpriteH(pose);
 }
 ctx.save();ctx.translate(q[0]+x,q[1]-lift);
 if(!still)ctx.rotate(angle);
 const skins=globalThis.Q444Skins;
 let painted=false;
 const equipped=skins&&(i===1?skins.currentDung:i===2?skins.currentLinh:skins.current);
 if(equipped&&equipped!=='original'){
  const move=attack?'attack':g.air||bound?'jump':running||dash?'run':'idle';
  if(i===0){
   const k=guard?2:skins.frame(evo,move,g.cycle,step,stroke);
   painted=skins.ink(ctx,skins.current,evo,k,0,0,skins.duyHeight(evo),face,alpha);
  }else{
   const k=skins.linFrame(move,phase);
   painted=skins.linInk(ctx,equipped,evo,k,0,0,h,face,alpha,Infinity,t);
  }
 }
 if(!painted){
  const airborne=g.air&&i!==0;
  const stride=running||airborne||dash;
  const frame=!evo&&!attack&&(!g.air||airborne)?(stride?base.run:base.rest):null;
  if(frame&&frame.complete&&frame.naturalWidth>0){
   ctx.save();ctx.globalAlpha=alpha;ctx.scale(face,1);
   const height=[75,70,72][i];
   ctx.imageSmoothingEnabled=true;
   if(stride){
    const k=dash?0:airborne?(o.vz>85?1:o.vz<-108?3:2):strideCell;
    const [ax,ay]=soles57[i][k],size=height*(i===0?1.035:1.055);
    if(isPlayer)globalThis.Q802Quay?.rim(frame,face,k,-size*ax,-size*ay,size,size);
    ctx.drawImage(frame,k%2*256,(k>>1)*256,256,256,-size*ax,-size*ay,size,size);
   }else{
    const w=height*frame.naturalWidth/frame.naturalHeight;
    if(isPlayer)globalThis.Q802Quay?.rim(frame,face,-1,-w/2,-height,w,height);
    ctx.drawImage(frame,-w/2,-height,w,height);
   }
   ctx.restore();
  }else sprite(pose,0,0,h,face,alpha);
 }
 if(!still&&attack&&!rush)strike57(i,step,evo,h,stroke,face,alpha);
 ctx.restore();
}

function drawPerson(i,o,t,isPlayer=false){let q=pr(o.x,o.y,o.z||0);const infant=i===6;shadow3(o.x,o.y,infant?11:isPlayer?19:16);if(isPlayer){globalThis.Q802Quay?.key(q,i);if(shield)light(q[0],q[1]-(infant?16:30),infant?26:45,i===2?Q30He.color('#afe9ff')+'65':'#afe9ff65');const tint=globalThis.Q59FX?.cosmetic?.(i)?.[0]||(i===2?Q30He.color(chars[2].color):chars[i].color);if(over)light(q[0],q[1]-30,54,tint+'55');let gp=pr(o.x,o.y);const chop=o.inv>0&&Math.floor(t*19)%2;ctx.strokeStyle=chop?'#fff6d8':tint;ctx.lineWidth=chop?3:1.7;ctx.beginPath();ctx.ellipse(gp[0],gp[1],infant?15:21,infant?7:10,0,0,7);ctx.stroke()} // 13.2: lúc miễn đòn thì vòng chân chớp, người không mờ đi
 let moving=isPlayer?Math.hypot(o.vx,o.vy)>8:true,pose=charPose(i,moving,isPlayer?o.ground:true,isPlayer&&o.attack>0,isPlayer&&over>0),h=q444SpriteH(pose);actor57(i,o,t,q,pose,h,moving,1,isPlayer);if(!isPlayer)label(o.x,o.y,h/IZOOM+8,chars[i].name,chars[i].color,9)}
// Keep parked bikes visible as cover, but ease them back under a nearby fighter.
function streetCover60(b,t){
 if(globalThis.Q90Block?.lot(b,t))return;
 if(b.kind!=='bike'&&b.sgId!=='xe-may')return drawBuilding(b,t);
 const a=pr(b.x+b.w/2,b.y+b.d),p=pr(player.x,player.y,player.z||0);
 const fade=clamp((78-Math.abs(a[0]-p[0]))/40,0,1)*clamp((71-Math.abs(a[1]-p[1]+19))/35,0,1);
 ctx.save();ctx.globalAlpha*=1-.75*fade;drawBuilding(b,t);ctx.restore();
}
// Reject only off-screen static lots. Leave space for signs, pools of
// light and roof projections. Street actors can move away from their anchor.
function lotInView72(b){
 if(b.lw||b.sgActor||b.kind==='sgnpc'||b.kind==='lwNPC')return true;
 const [x,y]=pr(b.x+b.w*.5,b.y+b.d*.5);
 const w=(b.w*IX+b.d*IY)*IZOOM*.5+70;
 const d=(b.w*IY+b.d*IX)*ID*IZOOM*.5+75;
 return x>=-w&&x<=VW+w&&y>=-d&&y<=VH+d+Math.max(90,b.h||0)*IZ*IZOOM;
}
function draw(t){if(!player)return;q444MusicTick(t);globalThis.Q90Lens?.begin();drawGround(t);globalThis.Q98Song?.floor();globalThis.Q18Duy?.floor(ctx);let queue=[];const add=(x,y,fn)=>{if(inView(x,y,180))queue.push({d:depth(x,y),fn})};
 // Keep the leader in front of a faded roof. Sample the same pose only once.
 const quay=globalThis.Q802Quay;
 let leader=globalThis.Q4J?.leaderDepth?.()??depth(player.x,player.y);
 for(const b of buildings)if(lotInView72(b)){
  const d=depth(b.x,b.y+b.d);
  const behind=quay?.occludes(b);
  const veiled=!behind&&globalThis.Q90Lens?.cover(b);
  if((behind||veiled)&&d>=leader&&d<leader+260)leader=d+.01; // nhà đã làm mờ thì không phủ lên người chơi
  queue.push({d,fn:()=>{
   if(veiled){ctx.save();ctx.globalAlpha*=.28}
   try{streetCover60(b,t);if(!behind&&!veiled){quay?.frontage(b,t);globalThis.Q94Ward?.foundation(b)}}
   finally{if(veiled)ctx.restore()}
  }});
 }
 for(let k=0;k<8;k++){let x=80+(k%4)*450,y=k<4?316:779;add(x,y,()=>streetProp(x,y,k));}
 for(let c of crystals)if(!c.got)add(c.x,c.y,()=>drawCrystal(c,t));for(let s of specimens)if(!s.got)add(s.x,s.y,()=>drawSample(s,t));
 globalThis.Q78Album?.draw(add,t);
 globalThis.QCanh144?.draw(add,t);globalThis.QHem1480?.draw(add,t);globalThis.QDoPho1600?.draw(add,t);
 for(let h of heals)if(!h.got)add(h.x,h.y,()=>streetKit60.heal(h,t));
 if(globalThis.Q61?.canTalk())for(let l of ldLocations)add(l.x,l.y,()=>{let q=pr(l.x,l.y,5);shadow3(l.x,l.y,15);ctx.strokeStyle=ldUsed.has(l.id)?'#89847a':l.color;ctx.lineWidth=1.5;ctx.strokeRect(q[0]-9,q[1]-9,18,18);label(l.x,l.y,19,ldUsed.has(l.id)?'✓':'E',l.color,11);if(dist(l,player)<115)label(l.x,l.y,34,l.name,l.color,12)});
 if(ldAccepted)add(EXIT.x,EXIT.y,()=>drawGate25(t));
 for(let e of enemies)if(!e.dead)add(e.x,e.y,()=>mob25(e,t));
 if(boss&&!boss.dead)add(boss.x,boss.y,()=>drawBoss25(boss,t));
 if(ldRival&&ldRival.state!=='departed'&&(ldRival.state!=='pending'||globalThis.Q61?.canTalk())){let r=ldRival;add(r.x,r.y,()=>{let q=pr(r.x,r.y);shadow3(r.x,r.y);sprite('rival',q[0],q[1],68,r.face);label(r.x,r.y,81,r.state==='ally'?'ĐỒNG MINH':r.state==='race'?'ĐỐI THỦ':'KÍNH GỈ · E','#ffd090',11)})}
 globalThis.Q72Duo?.queueAlly?.(add);globalThis.h77queue?.(add);globalThis.QPetFollow444?.hunt(add,t);
 for(let a of summons)add(a.x,a.y,()=>drawPerson(a.i,a,t));queue.push({d:leader,fn:()=>drawPerson(active,player,t,true)});
 globalThis.Q90Canal?.border(queue,t);
 globalThis.Q21Street?.gantry(queue);
 queue.sort((a,b)=>a.d-b.d);for(let e of queue)e.fn();
 globalThis.Q94Ward?.near();
 globalThis.Q95Ben?.overhead();
 // Some epic attacks cross the entire viewport with both endpoints offscreen.
 // Draw their projected paths in world space, before lens, weather and HUD.
 globalThis.QEpicFight?.paint?.();
 globalThis.Q90Lens?.finish(t);globalThis.Q18Duy?.hud(ctx);globalThis.Q27Skins?.hud(ctx);
 for(let s of slash){let q=pr(s.x,s.y,4),progress=1-s.t/s.max,r=s.r*(.28+progress*.72);ctx.save();ctx.globalAlpha=s.t/s.max;ctx.strokeStyle=s.color;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(q[0],q[1],r,r*.61,0,0,7);ctx.stroke();ctx.restore()}
 // Cull only paint commands, never physics or hitboxes. The margin covers
 // the largest native glow, recoil, and edge antialiasing. Large epic beams
 // remain in QEpicFight.paint() above (their endpoints can both be offscreen).
 const visibleFX=(q,pad)=>q[0]>=-pad&&q[0]<=VW+pad&&q[1]>=-pad&&q[1]<=VH+pad;
 for(let p of projectiles){let q=pr(p.x,p.y,p.z);if(!visibleFX(q,96))continue;ctx.fillStyle=p.color;ctx.fillRect(q[0]-3,q[1]-2,6,4);light(q[0],q[1],12,p.color+'66')}
 if(globalThis.QHat1490)globalThis.QHat1490.draw(ctx,particles,pr,visibleFX);else{for(let p of particles){let q=pr(p.x,p.y,p.z);if(!visibleFX(q,96+Math.max(0,p.size||0)))continue;ctx.globalAlpha=clamp(p.life/p.max,0,1);ctx.fillStyle=p.color;ctx.fillRect(q[0],q[1],p.size,p.size)}ctx.globalAlpha=1;}
 if(globalThis.Q4Street){globalThis.Q4Street.weather(t);globalThis.Q81Scenery?.weather(t)}
 else {ctx.fillStyle=stage?'#8cc4b732':'#d0c8cc35';for(let i=0;i<75;i++){let x=(i*137.8+t*(18+i%5*3))%VW,y=(i*73.7+t*(95+i%7*6))%VH;ctx.fillRect(x,y,1,4)}}
 if(!globalThis.Q73Quay?.grade()){let v=ctx.createRadialGradient(VW*.5,VH*.55,145,VW*.5,VH*.55,VW*.62);v.addColorStop(0,'transparent');v.addColorStop(1,'#02040d82');ctx.fillStyle=v;ctx.fillRect(0,0,VW,VH);}
 globalThis.Q94Ward?.grade();
 if(flash>0){ctx.fillStyle='rgba(199,245,255,'+flash*.65+')';ctx.fillRect(0,0,VW,VH)}
}
function drawMinimap(){let w=150,h=96,sx=w/IW,sy=h/IH;mini.fillStyle='#101a20';mini.fillRect(0,0,w,h);for(let b of buildings){mini.fillStyle='#655b51';mini.fillRect(b.x*sx,b.y*sy,b.w*sx,b.d*sy);mini.strokeStyle='#998775';mini.strokeRect(b.x*sx,b.y*sy,b.w*sx,b.d*sy)}function point(o,c,r=2){mini.fillStyle=c;mini.fillRect(o.x*sx-r/2,o.y*sy-r/2,r,r)}for(let e of enemies)if(!e.dead)point(e,'#e96669');for(let c of crystals)if(!c.got)point(c,'#d5e886',3);for(let s of specimens)if(!s.got)point(s,'#8fd3ff',3);for(let l of ldLocations)point(l,'#b8f0da',2);if(boss&&!boss.dead)point(boss,'#ff535f',5);if(ldRival&&ldRival.state==='pending')point(ldRival,'#ffca7a',4);point(EXIT,ldReady()?'#aafb91':'#e79477',4);point(player,'#fff0b4',5)}
const stick=$('joystick'),knob=$('joyKnob');
function joyMove(e){let r=stick.getBoundingClientRect(),radius=r.width*.34,dx=(e.clientX-r.left-r.width/2)/radius,dy=(e.clientY-r.top-r.height/2)/radius,m=Math.max(1,Math.hypot(dx,dy));joy.x=dx/m;joy.y=dy/m;knob.style.transform='translate(calc(-50% + '+joy.x*radius+'px),calc(-50% + '+joy.y*radius+'px))'}
function joyReset(){joy.x=joy.y=0;joy.id=null;knob.style.transform='translate(-50%,-50%)'}
stick.addEventListener('pointerdown',e=>{if(mode!=='play')return;e.preventDefault();joy.id=e.pointerId;stick.setPointerCapture(e.pointerId);joyMove(e)});stick.addEventListener('pointermove',e=>{if(joy.id===e.pointerId)joyMove(e)});for(let name of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(name,joyReset);
const oldClear=clearKeys;clearKeys=function(){oldClear();joyReset()};$('transform').onclick=()=>overload();$('tult').onclick=()=>overload();
// ===== v4.1 · Cân tỉ lệ chiều cao nhân vật (chỉ đổi kích thước vẽ, không vẽ lại art) =====
// Chiều cao "đỉnh đầu → bàn chân" theo canon: Duy 1m72 > Linh 1m65 > Dũng ~1m60.
// Số dưới đây là chiều cao vẽ của CẢ ẢNH (gồm mũ, cung, gai...). Các tư thế của cùng một bộ
// (human-*, duy-*) được vẽ cùng mật độ điểm ảnh nên chia theo chiều cao gốc của từng ảnh,
// để nhân vật không "phình to" khi chuyển sang tư thế đánh/chạy.
const Q444_SPRITE={
 'human-idle':[75,514],'human-run':[75,514,482],'human-jump':[75,514,495],'human-attack':[75,514,451],
 'duy-idle':[84,668],'duy-run':[84,668,613],'duy-jump':[84,668,533],'duy-attack':[84,668,522],
 'dung-new':[70],'dung-evo':[84],'linh-new':[72],'linh-evo':[82]
};
function q444SpriteH(pose){const d=Q444_SPRITE[pose];if(!d)return 72;return d[2]?d[0]*d[2]/d[1]:d[0]}

// ===== v4.1 · Nhạc nền đa dạng: menu, trụ sở, 2 bài mỗi khu (chọn ngẫu nhiên mỗi lần vào), nhạc trùm =====
const Q444_MUSIC={menu:['assets/hem-444-midnight.mp3'],hq:['assets/hq-ca-phe-4-gio-sang.mp3'],
 zone0:['assets/hem-444-midnight.mp3','assets/mai-ton-uot.mp3'],zone1:['assets/cong-b3-low-frequency.mp3','assets/ong-thep-b3.mp3'],
 boss:['assets/mom-cong-thuc-giac.mp3']};
const Q444_TITLE={'assets/hem-444-midnight.mp3':'Hẻm 444 Lúc Nửa Đêm','assets/cong-b3-low-frequency.mp3':'Cống B3 Tần Số Thấp',
 'assets/hq-ca-phe-4-gio-sang.mp3':'Cà Phê 4 Giờ Sáng','assets/mai-ton-uot.mp3':'Mái Tôn Ướt','assets/ong-thep-b3.mp3':'Ống Thép B3',
 'assets/mom-cong-thuc-giac.mp3':'Mồm Cống Thức Giấc'};
let q444Pick={},q444Ctx='',q444NextCheck=0;
function q444MusicContext(i){if(mode==='play'){if(boss&&boss.awake&&!boss.dead)return 'boss';return 'zone'+(i?1:0)}return mode==='menu'?'menu':'hq'}
function ldStartMusic(i){if(mute)return;try{const m=$('music'),c=q444MusicContext(i),list=Q444_MUSIC[c];if(!c.startsWith('zone')&&c!=='boss')q444Pick={};
 if(q444Pick[c]==null)q444Pick[c]=Math.floor(Math.random()*list.length);const src=list[q444Pick[c]]||list[0];
 if(m.getAttribute('src')!==src){m.src=src;if(mode==='play'&&c!==q444Ctx)try{toast('♪ '+Q444_TITLE[src])}catch{}}
 q444Ctx=c;m.loop=true;m.volume=c==='boss'?.4:.36;m.play()?.then(()=>{ldAudioUnlocked=true;ldMusicLabel()}).catch(()=>ldMusicLabel())}catch{}}
function q444MusicTick(t){if(t<q444NextCheck)return;q444NextCheck=t+.6;if(mode!=='play'||mute||!ldAudioUnlocked)return;if(q444MusicContext(stage)!==q444Ctx)ldStartMusic(stage)}

menu();requestAnimationFrame(loop);
