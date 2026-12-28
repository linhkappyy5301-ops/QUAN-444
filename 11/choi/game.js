'use strict';
const $=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d'),mini=$('minimap').getContext('2d');
ctx.imageSmoothingEnabled=false;mini.imageSmoothingEnabled=false;
let VW=960,VH=540; // v3: máy cảm ứng đổi kích thước khung theo màn hình (ui444.js u4Fit)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sgn=v=>v<0?-1:1;
// Keep the original IDs so the HUD, flash effects, story and roster share a single revision.
const hunterArt74=Object.freeze({
 'dung-evo':'assets/dung74/dung-evo.webp',
 'dung-evo-face':'assets/dung74/dung-evo-face.png'
});
const assets={};
function loadArt(name){
 const im=new Image();im.decoding='async';
 im.src=hunterArt74[name]||(name==='linh-new'?'assets/motion/linh-action.webp':'assets/'+name+(name==='city'||name==='sewer'?'.webp?v=1402':'.png')+(name.startsWith('human-')?'?v=880':''));
 return im;
}
for(const name of ['city','sewer','duy-idle','duy-attack','crawler','boss','duy-face','dung-face','linh-face','human-idle','human-face','dung-evo','linh-evo','dung-evo-face','linh-evo-face','dung-new','linh-new','rival'])assets[name]=loadArt(name);
// The profile rig runs on the idle art. Keep standalone legacy cels for
// cutscenes, fallback and reduced motion without decoding them on every boot.
for(const name of ['duy-run','duy-jump','human-run','human-jump','human-attack','dung','linh']){
 let image;
 Object.defineProperty(assets,name,{enumerable:true,get:()=>image??=loadArt(name)});
}
if(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
 for(const name of ['duy-run','duy-jump','human-run','human-jump','human-attack'])void assets[name];
}
const loaded=n=>assets[n]&&assets[n].complete&&assets[n].naturalWidth>0;

// Resolve the equipped outfit at display time. Wardrobe previews never change
// the name of an ability, and no costume state is copied into the save.
const duyForm994=(()=>{
 const forms=new Map();
 function add(id,name,outfit,portrait,sixArms=false){
  forms.set(id,{name,upper:name.toUpperCase(),title:name+' · '+outfit,portrait,sixArms});
 }
 add('thien-menh-anh-hung','Hóa thân','Thiên Mệnh Anh Hùng','sunPortrait',true);
 add('khong-ngay-tro-ve','Đọa quỷ','Không Ngày Trở Về','fallenPortrait');
 return i=>i===0?forms.get(globalThis.Q444Skins?.current):undefined;
})();
const chars=[
 {name:'QUÁI! lêDUY',key:'duy',role:'Cận chiến · Máu / Sắt',height:'1m72',get evolution(){return duyForm994(0)?.name||'Quái thể'},support:'Đột kích',normal:'human-idle',evo:'duy-idle',hp:135,energy:100,color:'#b7f764',atk:24,cd:.34,speed:150},
 {name:'KHỨA DŨNG',key:'dung',role:'Nhiếp ảnh · Điện / Dữ liệu',height:'1m60',evolution:'Thợ Săn Khung Hình',support:'Flash liên hoàn',normal:'dung-new',evo:'dung-evo',hp:115,energy:100,color:'#e3b269',atk:23,cd:.44,speed:136},
 {name:'PHƯƠNG LINH',key:'linh',role:'Cung thủ · Tinh thể',height:'1m65',evolution:'Tiên Nữ F',support:'Thạch Anh Trắng',normal:'linh-new',evo:'linh-evo',hp:110,energy:100,color:'#addfff',atk:26,cd:.45,speed:159},
 {name:'THIỆN TORI',key:'thien',role:'Thầy giáo · Phi dao',height:'1m72',get evolution(){return globalThis.Q444Skins?.currentGuest?.(3)==='en-sieu-thanh'?'Én Siêu Thanh':'Én Chớp'},support:'Xuyên ảnh',normal:'thien.idle',evo:'thien.swallow',hp:91,energy:100,color:'#ffdb76',atk:26,cd:.37,speed:169},
 {name:'LÂM DI KHANG',key:'khang',role:'Pháp sư Cống Ngầm · Ký sinh',height:'',evolution:'Đêm Ký Sinh',support:'Thiêu thân',normal:'khang.idle',evo:'khang.ritual',hp:98,energy:100,color:'#d49aff',atk:23,cd:.48,speed:141},
 {name:'DACOL',key:'ghost',role:'Ghost Star · Quận 222',height:'',evolution:'Rắn Đen Freestyle',support:'Siết Bóng',normal:'ghost.idle',evo:'ghost.evolve',hp:105,energy:100,color:'#8ce9d5',atk:24,cd:.41,speed:162}
];
const LEVELS=[
 {name:'PHƯỜNG RỈ SÉT',sub:'RỈ SÉT / NGOẠI VI',intro:'Dị thể xuất hiện quanh khu chung cư. Chọn người dẫn đầu, gọi hai đồng đội ứng viện khi cần. Hãy thu năm tiêu bản, vượt các mái nhà và tiếp cận đường xuống cống.',width:3380,exit:3280,required:5,ground:[[0,560,294],[625,1130,282],[1190,1660,292],[1735,2190,278],[2260,2665,290],[2730,3380,294]],ledges:[[260,373,246],[440,535,211],[735,855,231],[975,1080,231],[1375,1485,244],[1530,1630,205],[1850,2010,224],[2350,2450,241],[2535,2620,202],[2910,3040,240]],crystals:[[310,225,'blood'],[790,211,'iron'],[1417,224,'blood'],[1908,204,'iron'],[2572,182,'blood']],heals:[[1080,260],[2440,271]],specimens:[{x:1002,y:222,name:'HOA HUYẾT',type:'Máu',desc:'Hoa đỏ phát nhịp đập lạ trên ban công bỏ hoang.'},{x:1555,y:187,name:'MẢNH SẮT SỐNG',type:'Sắt',desc:'Mảnh kim loại tự rung, phản ứng với trường sinh học.'}],enemies:[[440,294,'crawler'],[872,282,'crawler'],[1050,191,'fly'],[1490,292,'crawler'],[1830,172,'fly'],[2140,278,'crawler'],[2360,290,'crawler'],[2920,294,'crawler'],[3090,208,'fly']]},
 {name:'CỐNG NGẦM B3',sub:'RỈ SÉT / VÙNG NHIỄU',intro:'Nguồn tín hiệu dẫn tới cống B3. Mồm Cống đang chờ ở cuối đường hầm. Thu ba tiêu bản, né đòn lao của dị thể và tiêu diệt boss để hoàn thành hồ sơ.',width:2770,exit:2680,required:3,ground:[[0,475,294],[535,990,294],[1050,1530,294],[1590,2770,294]],ledges:[[215,355,246],[655,795,244],[910,975,208],[1240,1385,241],[1660,1770,243],[1960,2060,244]],crystals:[[265,226,'iron'],[722,224,'blood'],[1300,221,'iron']],heals:[[940,270],[1840,270],[2140,270]],specimens:[{x:1698,y:224,name:'BÀO TỬ CỐNG',type:'Thủy',desc:'Mẫu sinh học phát ra tần số trùng với tín hiệu cống B3.'}],enemies:[[420,294,'crawler'],[642,294,'crawler'],[890,190,'fly'],[1210,294,'crawler'],[1390,175,'fly'],[1705,294,'crawler'],[1990,170,'fly']],boss:2360}
];
const EVOTIME=13;let chosen=0,combatHits=0,buffs=[],shield=0,supportCD=chars.map(()=>0),summons=[],flash=0;let mode='menu',stage=0,level,player,party=[],active=0,enemies=[],platforms=[],crystals=[],heals=[],specimens=[],boss=null,projectiles=[],particles=[],slash=[],cam=0,elapsed=0,areaTime=0,found=0,blood=0,iron=0,charge=0,over=0,totalCrystals=0,kills=0,archive=[],best=0,shake=0,toastTimer=0,keys={},last=0,dashCD=0,scanCD=0,atkCD=0,mute=false,ac,noiseGain,hum,seed=1,step=0,grounded=false,checkpoint={x:80,y:294},worldLayer=null,closestSample=null,nearExit=false,gameTime=0;
try{best=+(Q98Save.local.getItem('qt444-best')||0)}catch{}
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function reset(zone=0){if(globalThis.Q75&&!Q75.unlocked(chosen))chosen=Q75.main;party=chars.map(c=>({...c,maxhp:c.hp,hp:c.hp,energy:100}));active=chosen;combatHits=0;buffs=[];shield=0;supportCD=chars.map(()=>0);summons=[];flash=0;elapsed=0;totalCrystals=0;kills=0;archive=[];blood=0;iron=0;charge=0;over=0;loadLevel(zone,false)}
function loadLevel(i,carry=true){stage=i;level={...LEVELS[i],required:ldContract?ldContract.c:LEVELS[i].required};if(carry){const p=party[active];p.hp=Math.min(p.maxhp,p.hp+45);p.energy=100;buffs=[];shield=0;summons=[];supportCD=chars.map(()=>0)}player={x:145,y:level.ground[0][2],vx:0,vy:0,face:1,ground:true,jumps:0,inv:0,dash:0,attack:0,frame:0,trail:[]};checkpoint={x:145,y:player.y};platforms=[...level.ground.map(a=>({x:a[0],w:a[1]-a[0],y:a[2],ground:true})),...level.ledges.map(a=>({x:a[0],w:a[1]-a[0],y:a[2],ground:false}))];crystals=level.crystals.map(([x,y,type])=>({x,y,type,got:false}));heals=level.heals.map(([x,y])=>({x,y,got:false}));specimens=level.specimens.map(s=>({...s,got:archive.some(a=>a.name===s.name)}));enemies=level.enemies.map(([x,y,type],k)=>({x,y,baseX:x,baseY:y,type,hp:Math.round((type==='fly'?44:64)*ldDifficulty()),max:Math.round((type==='fly'?44:64)*ldDifficulty()),dir:k%2?-1:1,hit:0,stun:0,marked:0,dead:false,atk:0,vy:0}));boss=level.boss&&ldContract?.boss?{x:level.boss,y:294,hp:Math.round(460*ldDifficulty()),max:Math.round(460*ldDifficulty()),phase:0,timer:2,action:'idle',flash:0,marked:0,stun:0,dead:false,awake:false}:null;projectiles=[];particles=[];slash=[];cam=0;areaTime=0;found=0;dashCD=0;atkCD=0;scanCD=0;shake=0;createWorldLayer();buildParty();updateHUD()}
function portraitOf(i,evo=false){if(i>=3)return chars[i].key+(evo?".evo":".face");if(i===0)return evo?'duy-face':'human-face';return chars[i].key+(evo?'-evo-face':'-face')}
// One portrait per rig, look and form. Combat calls this every frame.
const portraitInk17=new WeakMap();
function portraitURL72(i,evo=false,preview){
 const art=globalThis.Q16Skins;
 if(art){
  const id=preview??art.current(i);
  if(id!=='original'){
   const cv=art.portrait(i,id,evo);
   if(cv){
    if(!portraitInk17.has(cv))portraitInk17.set(cv,cv.toDataURL());
    return portraitInk17.get(cv);
   }
  }
  // An explicit base look in the wardrobe or an opponent must never
  // inherit the player's selected atlas, even while the rig decodes.
  if(globalThis.QPortrait1421&&i<6)return QPortrait1421.icon(i,evo);
  if(i===5)return 'assets/ghost/'+(evo?'evo':'face')+'.webp';
  const base=portraitOf(i,evo);
  if(base==='dung-evo-face')return 'assets/dung-face.png';
  return i<3?'assets/'+base+'.png':'assets/duo72/'+base+'.webp';
 }
 const form=duyForm994(i);
 if(form){
  const uri=globalThis.Q444Skins?.[form.portrait]?.(evo);
  if(uri)return uri;
 }
 if((i===3||i===4)&&globalThis.Q444Skins?.currentGuest?.(i)!=='original'){
  const uri=i===3&&globalThis.Q444Skins?.currentGuest?.(3)==='en-sieu-thanh'?
   globalThis.Q995Jet?.portrait(evo):globalThis.Q444Spring?.portrait?.(i,evo);
  if(uri)return uri;
 }
 if(globalThis.QPortrait1421&&i<6)return QPortrait1421.icon(i,evo);
 if(i===5&&evo&&globalThis.Q444Skins?.currentDacol==='original')return 'assets/ghost/evo.webp';
 if(i===5)return 'assets/'+(globalThis.Q444Skins?.dacolFile?.('face')??'ghost/face.webp');
 const id=portraitOf(i,evo);
 if(id==='dung-evo-face')return hunterArt74[id];
 return i<3?'assets/'+id+'.png':'assets/duo72/'+id+'.webp';
}
// The leader is not a support slot. An empty deployment is valid on day one.
function crew72(i){
 return globalThis.Q75?.supports(i)??(i===3||i===5?[0,2]:i===4?[0,1]:[0,1,2].filter(j=>j!==i));
}
function supports(){return crew72(active)}
function buildParty(){const c=party[active];$('party').innerHTML='<div class="member active" style="--hero:'+c.color+'"><div class="portrait"><img id="heroFace" src="'+portraitURL72(active)+'" alt=""></div><div class="memberdata"><div class="nameRow">'+c.name+'<span id="formName">NGƯỜI</span></div><div class="bar"><i id="hp"></i></div><div class="bar energy"><i id="en"></i></div><div id="heroStatus" class="heroStatus"></div></div></div>';const dock=$('supportDock');dock.innerHTML=supports().map((i,k)=>'<button class="support" title="'+chars[i].name+' · '+chars[i].support+'" aria-label="'+chars[i].name+' · '+chars[i].support+'" id="support'+k+'" style="--hero:'+chars[i].color+'"><img src="'+portraitURL72(i)+'" alt=""><div><b>'+chars[i].name+'</b><small>'+chars[i].support+'</small></div><span class="supportKey">'+(k+1)+'</span><i></i></button>').join('');supports().forEach((i,k)=>{const b=$('support'+k);b.onclick=()=>support(i);b.addEventListener('pointerdown',e=>{if(mode==='play'&&i===1){keys['support'+k]=true;b.setPointerCapture(e.pointerId)}});for(let ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>keys['support'+k]=false)})}

function ui(v){for(let id of ['hud','gamebar','touch','keyboard','supportDock'])$(id).classList.toggle('hidden',!v);if(!v){$('prompt').classList.add('hidden');$('ldEffects').classList.add('hidden');$('ldRadio').classList.add('hidden')}}
function setHUDbar(id,value){$(id).style.width=clamp(value,0,100)+'%'}
let lastFormLabel994='TIẾN HÓA';
function updateHUD(){
 if(!player||!party.length)return;
 const form=duyForm994(active),label=form?.upper||'TIẾN HÓA';
 // Static desktop / legacy touch hints only need changing when switching
 // captain or outfit. The live cost and timer are still owned by risks64.
 if(lastFormLabel994!==label){
  const previous=lastFormLabel994.toLowerCase();
  lastFormLabel994=label;
  const heading=$('overload')?.querySelector('.over-label span');
  const shortcut=Array.from($('keyboard')?.querySelectorAll('b')||[]).find(el=>el.textContent===previous);
  if(heading)heading.textContent=label;
  if(shortcut)shortcut.textContent=label.toLowerCase();
  $('tult').setAttribute('aria-label',form?.name||'Tiến hóa');
  const pad=$('tult').querySelector('small');if(pad)pad.textContent=label;
 }
 let p=party[active];setHUDbar('hp',p.hp/p.maxhp*100);setHUDbar('en',p.energy);$('formName').textContent=over>0?label:'CƠ BẢN';$('heroStatus').textContent=[Math.ceil(p.hp)+' HP',buffs.length?'FLASH ×'+buffs.length:'',shield>0?'KHIÊN '+Math.ceil(shield)+'s':''].filter(Boolean).join('  •  ');let face=portraitURL72(active,over>0);if($('heroFace').getAttribute('src')!==face)$('heroFace').src=face;
 $('zone').textContent=level.name;$('blood').textContent=blood;$('iron').textContent=iron;$('crystals').textContent=found+'/'+level.required;$('samples').textContent=archive.length;$('sampleCount').textContent='TIÊU BẢN '+archive.length+'/'+level.specimens.length;$('goal').textContent=ldContract?ldGoal():'Tới cổng thoát hiểm';ldHUD();
 const ready=charge>=100&&combatHits>=4&&over<=0;$('chargeText').textContent=over>0?Math.ceil(over)+'s':Math.floor(charge)+'%';setHUDbar('charge',over>0?over/EVOTIME*100:charge);$('transform').disabled=!ready;$('transform').classList.toggle('ready',ready);$('transform').textContent=over>0?chars[active].evolution.toUpperCase():'Q · '+(ready?label:combatHits<4?'ĐÁNH '+combatHits+'/4':'TÍCH NĂNG LƯỢNG');$('tult').disabled=!ready;
 supports().forEach((i,k)=>{let b=$('support'+k),cd=supportCD[i];if(!b)return;b.classList.toggle('cooling',cd>0);b.querySelector('.supportKey').textContent=cd>0?cd.toFixed(1)+'s':String(k+1);b.querySelector('i').style.width=clamp(cd/supportDelay(i)*100,0,100)+'%'});
 $('bossbar').classList.toggle('hidden',!boss||!boss.awake||boss.dead);if(boss){setHUDbar('bossfill',boss.hp/boss.max*100);$('bossphase').textContent=boss.frozen>0?(globalThis.Q30He?.of(boss)?.word||'KẾT TINH'):boss.action==='warn'?(boss.count76?'Ra khỏi vòng · Né giữa các tia':'CẢNH BÁO: MỒM CỐNG LAO TỚI'):boss.hp<boss.max*.45?'GIAI ĐOẠN 2':'Dị thể cống ngầm B3'}
 drawMinimap()}

function toast(msg){$('notice').textContent=msg;$('notice').style.opacity=1;toastTimer=2.8}
function dialog(title,tag,body,buttons,nextMode){mode=nextMode||'dialog';clearKeys();ui(false);$('notice').style.opacity=0;$('overlay').classList.remove('hidden');$('titleScreen').classList.add('hidden');$('dialog').classList.remove('hidden','selection','ldModal','ldBoard');$('dialog').innerHTML='<div class="dialogtag">'+tag+'</div><h2>'+title+'</h2>'+body+buttons.map((b,i)=>'<button id="db'+i+'" class="'+(i===0?'primary':'secondary')+'">'+b[0]+'</button>').join('');buttons.forEach((b,i)=>$('db'+i).onclick=b[1])}
function menu(){mode='menu';ldResetMenu();reset();ldBuildMenu();if(globalThis.Q4Music)ldStartMusic(0);ui(false);$('overlay').classList.remove('hidden');$('titleScreen').classList.remove('hidden');$('dialog').classList.add('hidden');clearKeys();$('notice').style.opacity=0}
function start(){selectHero();audioStart()}
function selectHero(){mode='select';clearKeys();ui(false);$('overlay').classList.remove('hidden');$('titleScreen').classList.add('hidden');const d=$('dialog');d.classList.remove('hidden','ldModal','ldBoard');d.classList.add('selection');showRoster72(d)}

function brief(){if(stage>0)try{$('music').pause()}catch{}dialog(level.name,level.sub,'<p>'+level.intro+'</p><p><strong style="color:#baf28a">Mục tiêu:</strong> '+(stage===0?'5 tiêu bản và cổng xuống cống.':'3 tiêu bản và chiến thắng Mồm Cống.')+'</p>',[['VÀO KHU VỰC',play],['VỀ MENU',menu]],'brief')}
function play(){mode='play';clearKeys();$('overlay').classList.add('hidden');ui(true);audioStart();toast(level.name+' • BẮT ĐẦU')}
function pause(){if(mode!=='play')return;ldStopVoice();ldModal('TẠM DỪNG',ldContract?'HỢP ĐỒNG HẠNG '+ldContract.rank:'QUẬN 444','<p>'+ (ldContract?ldContract.title:'Nhiệm vụ')+'</p>'+ldObjectivesHTML(ldContract,true)+'<p>Phụ: '+ldOptional(ldContract,true)+'</p><button id="pauseAI" class="secondary">AI SUPPORT: '+(LD.aid?'BẬT':'TẮT')+'</button><button id="pauseVoice" class="secondary">GIỌNG: '+(LD.voice?'BẬT':'TẮT')+'</button>',[['TIẾP TỤC',play],['HỒ SƠ TIÊU BẢN',()=>showArchive(true)],['CÁCH CHƠI',()=>how(true)],['BỎ NHIỆM VỤ / VỀ MENU',()=>{if(confirm('Rời hợp đồng chưa hoàn thành?'))menu()}]],'pause');$('pauseAI').onclick=()=>{LD.aid=!LD.aid;ldSave();$('pauseAI').textContent='AI SUPPORT: '+(LD.aid?'BẬT':'TẮT')};$('pauseVoice').onclick=()=>{LD.voice=!LD.voice;ldSave();ldStopVoice();$('pauseVoice').textContent='GIỌNG: '+(LD.voice?'BẬT':'TẮT')}}
function how(fromGame=false){dialog('CÁCH CHƠI','HƯỚNG DẪN','<ul><li><b>A / D hoặc ← / →:</b> di chuyển. <b>W / Space:</b> nhảy đôi.</li><li><b>J:</b> đánh (giữ để đánh liên tục). <b>K:</b> lướt né.</li><li><b>1 / 2:</b> gọi hai đồng đội ứng viện; Dũng chụp ảnh nhiều lần để cộng sức mạnh, tốc đánh và tích lực. Linh tạo khiên, kết tinh dị thể.</li><li><b>E:</b> quét dấu vết hoặc tương tác với NPC và địa điểm ở gần.</li><li><b>Q:</b> tiến hóa khi thanh đầy và đã đánh trúng ít nhất 4 lần. Dạng tiến hóa kéo dài 13 giây.</li><li>Hoàn thành mục tiêu hợp đồng, sau đó tới cổng thoát. Chỉ hợp đồng săn boss mới cần đánh Mồm Cống. Trên điện thoại dùng các nút cảm ứng.</li></ul>',[['ĐÃ HIỂU',fromGame?play:menu]],'help')}

function showArchive(fromGame){let body=archive.length?'<div class="cards">'+archive.map(a=>'<div class="specimen"><small>'+a.type.toUpperCase()+' / ĐÃ THU</small><b>'+a.name+'</b><p>'+a.desc+'</p></div>').join('')+'</div>':'<p>Chưa có tiêu bản. Tới gần hoa hoặc vật chứng phát sáng, bấm E / QUÉT.</p>';dialog('HỒ SƠ TIÊU BẢN','DỮ LIỆU ĐÃ GHI '+archive.length+'/3',body,[['TIẾP TỤC',fromGame?play:menu]],'archive')}
function finish(win){sound(win?600:70,.36,win?'sine':'sawtooth');ldComplete(win)}
function audioStart(){if(mute)return;ldStartMusic(stage);try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();hum=ac.createOscillator();hum.type='triangle';hum.frequency.value=42;noiseGain=ac.createGain();noiseGain.gain.value=0;hum.connect(noiseGain).connect(ac.destination);hum.start()}ac.resume().catch(()=>{})}catch{}}
function sound(f=320,duration=.12,type='triangle',vol=.06){if(mute||!ac)return;try{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(32,f*.5),t+duration);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+duration)}catch{}}
function toggleMute(){mute=!mute;$('mute').textContent=mute?'◖×':'◖))';if(mute){ldStopVoice();if(noiseGain)noiseGain.gain.value=0;try{$('music').pause()}catch{}}else{audioStart();if(noiseGain)noiseGain.gain.value=0}ldMusicLabel()}
function clearKeys(){keys={};document.querySelectorAll('.pressed').forEach(e=>e.classList.remove('pressed'))}
// Permanent hero indices, shared by targeting, combat feedback and both HUDs.
const assists75=[
 {cd:4.5,r:145,info:'39 sát thương, 48 lên trùm'},
 {cd:1.35,r:175,info:'Mỗi tầng tăng 19% sức mạnh và 17% tốc đánh. Tối đa 3 tầng trong 6 giây. Đánh dấu 3 giây.'},
 {cd:6.5,r:190,info:'Khiên chặn một đòn trong 5 giây. Kết tinh 3,4 giây, trùm 1,8 giây.'},
 {cd:5,r:240,info:'23 sát thương. Đánh dấu 3 giây để tăng sát thương lên mục tiêu.'},
 {cd:6,r:210,info:'16 sát thương. Gieo bùa 4 giây. Gây choáng 1,35 giây, trùm 0,52 giây.'},
 {cd:6,r:220,info:'27 sát thương. Trói 1 giây, trùm 0,4 giây. Không cần tích dấu.'}
];
function supportDelay(i){return assists75[i].cd}
function support(i){if(mode!=='play'||i===active||supportCD[i]>0)return;supportCD[i]=supportDelay(i)*(ldHas('summon')?.7:1);ldSpeak(chars[i].name,chars[i].support,i);let p=player;let sx=clamp(p.x-p.face*42,15,level.width-15);summons.push({i,x:sx,y:p.y,face:p.face,t:0,max:i===1?1.05:1.35});if(i===1){if(buffs.length<3)buffs.push(6);else buffs[buffs.indexOf(Math.min(...buffs))]=6;if(combatHits>0)gainCharge(11);flash=.22;for(let e of enemies)if(!e.dead&&Math.abs(e.x-p.x)<160)e.marked=Math.max(e.marked,2);burst(p.x,p.y-37,'#91f6df',16);sound(760,.08,'square',.035);toast('FLASH ×'+buffs.length+'  •  +SỨC MẠNH / TỐC ĐÁNH / NĂNG LƯỢNG')}
 else if(i===2){shield=5;for(let e of enemies)if(!e.dead&&Math.abs(e.x-p.x)<170&&Math.abs(e.y-p.y)<120){e.stun=Math.max(e.stun,3.4);e.frozen=3.4;burst(e.x,e.y-25,'#e2f7ff',18)}if(boss&&boss.awake&&!boss.dead&&Math.abs(boss.x-p.x)<225){boss.stun=Math.max(boss.stun,1.7);boss.frozen=1.7}slash.push({x:p.x,y:p.y-34,dir:p.face,t:.95,max:.95,color:'#d8efff',scan:true});burst(p.x,p.y-25,'#d9f0ff',32);sound(880,.32,'sine',.07);toast('THẠCH ANH TRẮNG • KHIÊN + KẾT TINH')}
 else{slash.push({x:p.x+p.face*52,y:p.y-31,dir:p.face,t:.45,max:.45,color:'#ff985a',wide:true});for(let e of enemies)if(!e.dead&&Math.abs(e.x-p.x)<140&&Math.abs(e.y-p.y)<95)hitEnemy(e,39,false);if(boss&&boss.awake&&!boss.dead&&Math.abs(boss.x-p.x)<205)hitBoss(48,false);burst(p.x+p.face*40,p.y-30,'#b7ff71',23);toast('QUÁI! lêDUY • ĐỘT KÍCH');sound(200,.2,'sawtooth',.06)}}
function hurt(n){if(player.inv>0||player.dash>0||mode!=='play')return;if(shield>0){shield=0;player.inv=.7;burst(player.x,player.y-25,'#f6eaff',22);sound(600,.17,'triangle');toast('KHIÊN TINH THỂ • ĐÃ CHẶN ĐÒN');return}const p=party[active];n=Math.max(1,Math.round(n*ldDifficulty()*(ldHas('armor')?.7:1)));p.hp=Math.max(0,p.hp-n);if(ldGear==='medkit'&&!ldKitUsed&&p.hp>0&&p.hp<p.maxhp*.4){p.hp=Math.min(p.maxhp,p.hp+35);ldKitUsed=true;ldSpeak(chars[active].name,'Túi cứu thương, hồi phục!',active,true)}player.inv=.85;shake=.18;player.vx=-player.face*65;player.vy=-105;player.ground=false;sound(90,.21,'sawtooth',.09);burst(player.x,player.y-27,'#f75d6b',10);if(p.hp<=0){finish(false);return}else toast('-'+n+' HP')}

function jump(){if(mode!=='play')return;if(player.ground||player.jumps<2){player.vy=player.ground?-315:-275;player.jumps=player.ground?1:player.jumps+1;player.ground=false;burst(player.x,player.y,'#c8b6a387',5);sound(280,.09,'triangle')}}
function dash(){if(mode!=='play'||dashCD>0||party[active].energy<18)return;dashCD=.85*(ldHas('haste')?.72:1);party[active].energy-=18;player.dash=.19;player.inv=Math.max(player.inv,.23);player.vy=0;sound(170,.15,'sawtooth',.035);burst(player.x,player.y-23,'#a9f7b7',12)}
function overload(){if(mode!=='play'||charge<100||combatHits<4||over>0)return;charge=0;combatHits=0;over=EVOTIME;player.inv=Math.max(player.inv,1.1);shake=.35;let col=chars[active].color;burst(player.x,player.y-28,'#fff1c4',38);burst(player.x,player.y-26,col,48);sound(100,.65,'sawtooth',.065);toast(duyForm994(active)?.title.toUpperCase()||'TIẾN HÓA • '+chars[active].evolution.toUpperCase());ldSpeak(chars[active].name,chars[active].evolution,active,true)}
function gainCharge(v){if(over<=0)charge=Math.min(100,charge+v)}
function combatCharge(v){if(over<=0){combatHits++;gainCharge(v)}}
function attack(){if(mode!=='play'||atkCD>0)return;let c=party[active];if(c.energy<5)return;c.energy=Math.max(0,c.energy-5);atkCD=c.cd/(1+buffs.length*.17+(over>0?.25:0))*(ldHas('haste')?.75:1);player.attack=.24;let mult=(over>0?1.8:1)*(1+buffs.length*.19);
 if(active===0){let reach=over>0?91:60;slash.push({x:player.x+player.face*27,y:player.y-32,dir:player.face,t:.25,max:.25,color:over>0?'#bfff69':'#f4cb8b',wide:over>0});sound(240,.17,'sawtooth',.05);for(let e of enemies){if(!e.dead&&Math.abs(e.x-player.x)<reach&&(e.x-player.x)*player.face>-10&&Math.abs(e.y-player.y)<62)hitEnemy(e,c.atk*mult)}if(boss&&!boss.dead&&boss.awake&&(boss.x-player.x)*player.face>-85&&Math.abs(boss.x-player.x)<reach+80&&Math.abs(boss.y-player.y)<145)hitBoss(c.atk*mult)}
 else {let col=over>0&&active===2?'#e9f8ff':c.color;let offsets=over>0&&active===2?[-52,0,52]:[0];for(let vy of offsets)projectiles.push({x:player.x+player.face*16,y:player.y-33,vx:player.face*(active===1?280:365),vy,type:active===1?'scan':'arrow',dmg:c.atk*mult*(offsets.length>1?.72:1),life:active===1?1.0:1.25,color:col,enemy:false,dir:player.face,evo:over>0});sound(active===1?510:650,.12,'triangle',.07);if(active===1&&over>0){flash=.12;slash.push({x:player.x,y:player.y-30,dir:player.face,t:.4,max:.4,color:c.color,scan:true})}}
}

function scan(){if(mode!=='play')return;if(ldTryInteract())return;if(scanCD>0)return;scanCD=1.1;let picked=false;for(let s of specimens){if(!s.got&&Math.hypot(s.x-player.x,s.y-(player.y-20))<90*(ldHas('photo')||ldHas('lens')?1.6:1)){s.got=true;if(ldHas('lens'))ldResearch++;archive.push({name:s.name,type:s.type,desc:s.desc});gainCharge(8);picked=true;toast('ĐÃ THU TIÊU BẢN • '+s.name);sound(720,.35,'triangle');burst(s.x,s.y,'#c8f9c1',20)}}
 for(let e of enemies)if(!e.dead&&Math.abs(e.x-player.x)<130&&Math.abs(e.y-player.y)<100){e.marked=5;e.stun=.9}
 if(boss&&boss.awake&&!boss.dead&&Math.abs(boss.x-player.x)<210){boss.marked=5;boss.stun=.65;toast('MỒM CỐNG • ĐIỂM YẾU ĐÃ PHÁT HIỆN')}
 slash.push({x:player.x,y:player.y-28,dir:player.face,t:.65,max:.65,color:'#6af6ce',scan:true});if(!picked&&(!boss||Math.abs(boss.x-player.x)>=210)){toast('QUÉT • DỊ THỂ Ở GẦN ĐƯỢC ĐÁNH DẤU');sound(485,.22,'triangle')}
}
function hitEnemy(e,n,own=true){if(e.dead)return;n*=e.marked>0?1.25:1;e.hp-=n;e.hit=.18;e.stun=Math.max(e.stun,.17);if(own)combatCharge(20);burst(e.x,e.y-19,'#f69b62',10);sound(125,.09,'square',.035);if(e.hp<=0){e.dead=true;kills++;if(own)gainCharge(6);burst(e.x,e.y-18,'#ca5978',24);if(Math.random()<.4)heals.push({x:e.x,y:e.y-10,got:false})}}
function hitBoss(n,own=true){if(!boss||boss.dead)return;n*=boss.marked>0?1.25:1;boss.hp=Math.max(0,boss.hp-n);boss.flash=.15;if(own)combatCharge(18);burst(boss.x-45,boss.y-63,'#fa7e53',15);sound(110,.12,'square',.04);if(boss.hp<=0){boss.dead=true;kills++;shake=.5;burst(boss.x,boss.y-55,'#a2ec86',70);toast('MỒM CỐNG ĐÃ GỤC • ĐẾN CỔNG THOÁT')}}
function collect(){for(let c of crystals){if(!c.got&&Math.hypot(c.x-player.x,c.y-(player.y-19))<31){c.got=true;found++;totalCrystals++;ldOnCrystal();if(c.type==='blood')blood++;else iron++;gainCharge(8);sound(680,.25,'sine',.08);burst(c.x,c.y,c.type==='blood'?'#ff5f76':'#b5ff6e',16);toast('TIÊU BẢN '+(c.type==='blood'?'MÁU':'SẮT')+' • '+found+'/'+level.required)}}
 for(let h of heals){if(!h.got&&Math.hypot(h.x-player.x,h.y-(player.y-15))<26&&party[active].hp<party[active].maxhp){h.got=true;let p=party[active];p.hp=Math.min(p.maxhp,p.hp+30);toast('HỒI PHỤC +30 HP');sound(540,.18);burst(h.x,h.y,'#81edb0',12)}}
 closestSample=specimens.find(s=>!s.got&&Math.hypot(s.x-player.x,s.y-(player.y-20))<90);
 nearExit=player.x>level.exit-55;const pr=$('prompt');if(closestSample){pr.textContent='E / QUÉT • '+closestSample.name;pr.classList.remove('hidden')}else if(nearExit){pr.textContent=ldReady()?'CỔNG MỞ • TIẾN VỀ PHÍA TRƯỚC':'CỔNG KHÓA • '+ldGoal();pr.classList.remove('hidden')}else pr.classList.add('hidden');
 ldPrompt();if(player.x>level.exit&&ldReady())finish(true)
}
function floorAt(x){return platforms.filter(p=>x>=p.x&&x<=p.x+p.w&&p.ground).sort((a,b)=>a.y-b.y)[0]}
function update(dt){elapsed+=dt;areaTime+=dt;gameTime+=dt;ldTick(dt);if(mode!=='play')return;let c=party[active];if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('notice').style.opacity=0}
 player.inv=Math.max(0,player.inv-dt);player.dash=Math.max(0,player.dash-dt);player.attack=Math.max(0,player.attack-dt);dashCD=Math.max(0,dashCD-dt);atkCD=Math.max(0,atkCD-dt);scanCD=Math.max(0,scanCD-dt);const wasOver=over;over=Math.max(0,over-dt);if(wasOver>0&&over===0)toast('TRỞ VỀ DẠNG CƠ BẢN');buffs=buffs.map(t=>t-dt).filter(t=>t>0);shield=Math.max(0,shield-dt);flash=Math.max(0,flash-dt);supportCD=supportCD.map(t=>Math.max(0,t-dt));summons.forEach(a=>a.t+=dt);summons=summons.filter(a=>a.t<a.max);supports().forEach((i,k)=>{if(i===1&&(keys['support'+k]||keys[String(k+1)]))support(i)});shake=Math.max(0,shake-dt);
 party.forEach(p=>{if(p.hp>0)p.energy=Math.min(100,p.energy+dt*(p===c?17:24)*(ldHas('energy')?1.6:1))});
 let dx=(keys.d||keys.arrowright||keys.right?1:0)-(keys.a||keys.arrowleft||keys.left?1:0);if(dx)player.face=dx;
 if(keys.j||keys.attack)attack();
 if(player.dash>0){player.vx=player.face*380;player.vy=0;if(Math.random()>.45)burst(player.x,player.y-28,'#baf58777',2)}else{let speed=c.speed*(over>0?1.18:1)*(ldHas('speed')?1.16:1);player.vx+=(dx*speed-player.vx)*Math.min(1,dt*19);player.vy=Math.min(580,player.vy+820*dt)}
 let oldy=player.y;player.x=clamp(player.x+player.vx*dt,16,level.width-12);player.y+=player.vy*dt;player.ground=false;
 if(player.vy>=0){let hit=platforms.filter(p=>player.x+8>p.x&&player.x-8<p.x+p.w&&oldy<=p.y+1.5&&player.y>=p.y).sort((a,b)=>a.y-b.y)[0];if(hit){player.y=hit.y;player.vy=0;player.ground=true;player.jumps=0;if(hit.ground&&player.x>hit.x+36&&player.x<hit.x+hit.w-36)checkpoint={x:player.x,y:hit.y}}}
 if(player.y>VH+85){player.x=checkpoint.x;player.y=checkpoint.y-15;player.vy=0;player.inv=0;hurt(22);player.inv=Math.max(player.inv,1.1);if(mode!=='play')return}
 player.frame+=dt*(Math.abs(player.vx)>20?9:2);if(player.trail.length>22)player.trail.shift();player.trail.push({x:player.x,y:player.y});collect();if(mode!=='play')return;
 for(let e of enemies){if(e.dead)continue;e.hit=Math.max(0,e.hit-dt);e.frozen=Math.max(0,(e.frozen||0)-dt);e.stun=Math.max(0,e.stun-dt);e.marked=Math.max(0,e.marked-dt);e.atk=Math.max(0,e.atk-dt);if(e.stun>0)continue;let dxp=player.x-e.x,dy=player.y-e.y;
 if(e.type==='fly'){let target=Math.abs(dxp)<220?player.x:e.baseX+Math.sin(areaTime*.8+e.baseX)*45;e.dir=sgn(target-e.x);e.x+=clamp(target-e.x,-1,1)*57*dt;e.y=e.baseY+Math.sin(areaTime*2.4+e.baseX)*12;if(Math.abs(dxp)<175&&e.atk<=0){e.atk=2.8;projectiles.push({x:e.x,y:e.y-9,vx:sgn(dxp)*120,vy:clamp((player.y-25-e.y)*1.2,-65,75),dmg:12,enemy:true,type:'orb',life:3,color:'#f86172'})}}
 else {let target=Math.abs(dxp)<158?player.x:e.baseX+Math.sin(areaTime*.9+e.baseX)*40;e.dir=sgn(target-e.x);let nx=e.x+e.dir*(Math.abs(dxp)<158?55:26)*dt;if(floorAt(nx))e.x=nx;let f=floorAt(e.x);if(f)e.y=f.y;if(Math.abs(dxp)<24&&Math.abs(dy)<44&&e.atk<=0){e.atk=1.1;hurt(15)}}
 }
 if(boss&&!boss.dead){boss.awake=boss.awake||player.x>2090;boss.flash=Math.max(0,boss.flash-dt);boss.frozen=Math.max(0,(boss.frozen||0)-dt);boss.marked=Math.max(0,boss.marked-dt);boss.stun=Math.max(0,boss.stun-dt);if(boss.awake&&boss.stun<=0){boss.timer-=dt;if(boss.timer<=0){if(boss.action==='idle'){boss.action='warn';boss.timer=.85;toast('MỒM CỐNG • NÉ ĐÒN LAO!');sound(80,.38,'sawtooth',.05)}else if(boss.action==='warn'){boss.action='lunge';boss.timer=.48;shake=.28;sound(74,.27,'square',.065);for(let j=0;j<(boss.hp<boss.max*.45?5:3);j++)projectiles.push({x:boss.x-35,y:boss.y-34-j*18,vx:-175-j*12,vy:(j-1)*-15,dmg:14,enemy:true,type:'orb',life:3.5,color:'#ff6375'})}else{boss.action='idle';boss.timer=boss.hp<boss.max*.45?1.65:2.5}}
 if(boss.action==='lunge'&&player.x>boss.x-165&&player.x<boss.x+85&&player.y>boss.y-84)hurt(25);if(Math.abs(player.x-boss.x)<30&&Math.abs(player.y-boss.y)<100)hurt(16)
 }}
 for(let p of projectiles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.life<=0)continue;if(p.enemy){if(Math.abs(p.x-player.x)<16&&Math.abs(p.y-(player.y-25))<29){p.life=0;hurt(p.dmg)}}else{let e=enemies.find(e=>!e.dead&&Math.abs(p.x-e.x)<24&&Math.abs(p.y-(e.y-18))<26);if(e){hitEnemy(e,p.dmg);if(p.type==='scan'){e.marked=4;e.stun=Math.max(e.stun,p.evo?2:1.2)}if(p.evo&&p.type==='arrow'){e.frozen=1.8;e.stun=Math.max(e.stun,1.8)}p.life=0}else if(boss&&boss.awake&&!boss.dead&&Math.abs(p.x-boss.x)<84&&p.y>boss.y-145&&p.y<boss.y+4){hitBoss(p.dmg);if(p.type==='scan'){boss.marked=3;if(p.evo)boss.stun=Math.max(boss.stun,.6)}if(p.evo&&p.type==='arrow'){boss.frozen=.65;boss.stun=Math.max(boss.stun,.65)}p.life=0}}}
 projectiles=projectiles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=180*dt;p.life-=dt});particles=particles.filter(p=>p.life>0);slash.forEach(s=>s.t-=dt);slash=slash.filter(s=>s.t>0);
 let target=clamp(player.x-VW*.42,0,level.width-VW);cam+=(target-cam)*Math.min(1,dt*7);updateHUD()
}
function burst(x,y,color,count){for(let i=0;i<count;i++){let a=Math.random()*Math.PI*2,v=15+Math.random()*110;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,color,life:.18+Math.random()*.65,max:.8,size:1+Math.random()*2})}}
function bindHold(id,key,fn){let b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(mode!=='play')return;b.setPointerCapture(e.pointerId);keys[key]=true;b.classList.add('pressed');if(fn)fn()});for(let event of ['pointercancel','pointerup','lostpointercapture'])b.addEventListener(event,()=>{keys[key]=false;b.classList.remove('pressed')})}
bindHold('left','left');bindHold('right','right');bindHold('attack','attack',()=>attack());bindHold('jump','jump',()=>jump());bindHold('dash','dash',()=>dash());$('tscan').onclick=()=>scan();$('tult').onclick=overload;$('transform').onclick=overload;$('scan').onclick=()=>scan();$('archive').onclick=()=>showArchive(true);$('pause').onclick=()=>pause();$('mute').onclick=toggleMute;$('start').onclick=start;$('how').onclick=()=>how(false);
document.addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(mode==='play'&&[' ','arrowleft','arrowright','arrowup','arrowdown','tab'].includes(k))e.preventDefault();keys[k]=true;if(e.repeat)return;if(k==='escape'){if(mode==='play')pause();else if(mode==='pause')play();return}if(mode!=='play')return;if(k===' ')jump();if(k==='j')attack();if(k==='k')dash();if(k==='e')scan();if(k==='f')ldTryInteract(true);if(k==='1'||k==='2'){const mate=supports()[+k-1];if(mate!==undefined)support(mate)}if(k==='q')overload();if(k==='m')toggleMute()});document.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);window.addEventListener('blur',()=>{clearKeys();if(mode==='play')pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
function createWorldLayer(){seed=444+stage*883;worldLayer=document.createElement('canvas');worldLayer.width=level.width;worldLayer.height=VH+40;const c=worldLayer.getContext('2d');c.imageSmoothingEnabled=false;
 for(let p of platforms){let x=p.x,y=p.y,w=p.w,h=p.ground?VH+40-y:16;
 c.fillStyle='#090e16';c.fillRect(x-2,y-1,w+4,h+4);c.fillStyle=stage===0?'#29323d':'#263e36';c.fillRect(x,y,w,h);c.fillStyle=stage===0?'#7b5c58':'#55706a';c.fillRect(x,y,w,3);c.fillStyle=stage===0?'#d5a77b':'#9b9d79';c.fillRect(x,y,w,1);
 for(let yy=y+5;yy<y+h;yy+=9){for(let xx=x+((yy-y)%18?4:0);xx<x+w;xx+=17){const bw=Math.min(15,x+w-xx);if(bw<=0)continue;c.fillStyle=stage===0?['#272d38','#373a45','#40383e','#3b3c43'][(rand()*4)|0]:['#233b36','#344a40','#273f39','#394c41'][(rand()*4)|0];c.fillRect(xx,yy,bw,7);c.fillStyle='#89969230';c.fillRect(xx,yy,bw,1);c.fillStyle='#10151e';c.fillRect(xx,yy+7,bw,1)}}
 for(let k=0;k<w*.25;k++){let xx=x+Math.floor(rand()*w),yy=y+3+Math.floor(rand()*Math.max(1,h-3));c.fillStyle=rand()<.5?'#ac90775c':'#0d141cc0';c.fillRect(xx,yy,1+(rand()*4|0),1)}
 if(p.ground){c.fillStyle='#101620';c.fillRect(x,y+13,w,4);c.fillStyle=stage===0?'#89634c':'#56736b';c.fillRect(x,y+13,w,1);
 // wet roof, drips and support beams
 for(let xx=x+18;xx<x+w-8;xx+=38){c.fillStyle='#111822';c.fillRect(xx,y+18,3,h-18);c.fillStyle='#6a706a71';c.fillRect(xx+3,y+18,1,h-18)}
 for(let xx=x+8;xx<x+w-20;xx+=33){let a=rand();if(a<.45){c.fillStyle=stage===0?'#ad5c6655':'#50998e5c';c.fillRect(xx,y+1,8+rand()*11,2)}}
 }else{c.fillStyle='#181c27';c.fillRect(x,y+11,w,4);for(let xx=x+6;xx<x+w-5;xx+=26){c.fillStyle='#859781';c.fillRect(xx,y+1,1,2);c.fillStyle='#10171d';c.fillRect(xx,y+15,4,8)}}}
 // Foreground detail: railings, posts, signs, cables and water tank supports.
 for(let p of level.ground){let [x0,x1,y]=p;for(let x=x0+115;x<x1-80;x+=220){if(stage===0){c.fillStyle='#171722';c.fillRect(x,y-34,3,34);c.fillRect(x+44,y-34,3,34);c.fillRect(x-1,y-33,49,3);c.fillRect(x,y-22,47,2);for(let bx=x+8;bx<x+43;bx+=11)c.fillRect(bx,y-30,2,30);c.fillStyle='#7b5147';c.fillRect(x,y-34,47,1);c.fillStyle='#111b1c';c.fillRect(x+62,y-15,15,15);c.fillStyle='#71483c';c.fillRect(x+61,y-15,17,3);c.fillStyle='#657b58';c.fillRect(x+65,y-22,6,9);c.fillRect(x+70,y-26,3,9);c.fillRect(x+62,y-25,3,10)}else{c.fillStyle='#122522';c.fillRect(x,y-23,3,23);c.fillRect(x+39,y-23,3,23);c.fillRect(x,y-23,42,3);c.fillStyle='#64786a';c.fillRect(x,y-24,42,1)}}}
 function sign(x,y,label,col){c.fillStyle='#100e17';c.fillRect(x-3,y-3,label.length*5+8,15);c.strokeStyle=col;c.strokeRect(x-3,y-3,label.length*5+8,15);c.fillStyle=col;c.font='bold 8px BuiSat,sans-serif';globalThis.V10Ink.title(c,label,x,y+7)}
 if(stage===0){sign(80,252,'HEM 444','#e86970');sign(640,245,'RỈ SÉT','#e4b17d');sign(1670,241,'QUAN 444','#b75055');sign(2780,250,'XUONG CONG','#79cfc4');for(let p of platforms.filter(p=>p.ground)){let x=p.x+45;c.fillStyle='#3c2e34';c.fillRect(x,p.y-46,4,46);c.fillStyle='#9d7770';c.fillRect(x,p.y-46,14,2);c.fillStyle='#f2b56b';c.fillRect(x+9,p.y-44,5,4)}}else{sign(115,247,'CONG B3','#cb6e67');sign(1090,247,'444 / SAT','#b6be82');sign(2190,247,'MOM CONG','#f16c67')}
}
function fallbackSprite(c,name,h){let col=name.startsWith('duy')?'#a2ee6b':name==='dung'?'#f4c28c':name==='linh'?'#dfa8e9':'#e75f72';c.fillStyle='#262b38';c.fillRect(-h*.23,-h*.6,h*.46,h*.42);c.fillStyle='#a29283';c.fillRect(-h*.17,-h*.18,h*.13,h*.18);c.fillRect(h*.05,-h*.18,h*.13,h*.18);c.fillStyle='#161720';c.fillRect(-h*.23,-h*.9,h*.45,h*.33);c.fillStyle=col;c.fillRect(-h*.1,-h*.82,h*.29,h*.08);if(name.startsWith('duy')){c.fillStyle='#f08437';c.fillRect(-h*.29,-h*.61,h*.42,h*.09);c.fillRect(-h*.38,-h*.58,h*.22,h*.08)}}
function sprite(name,x,y,h,face=1,alpha=1,stretch=1){ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.globalAlpha=alpha;if(loaded(name)){ctx.imageSmoothingEnabled=true;const im=assets[name];let w=h*im.naturalWidth/im.naturalHeight*stretch;ctx.drawImage(im,Math.round(-w*.5),Math.round(-h),Math.round(w),Math.round(h))}else fallbackSprite(ctx,name,h);ctx.restore()}
function glow(x,y,r,col){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function bg(camera,t){let name=stage===0?'city':'sewer';ctx.fillStyle=stage===0?'#171224':'#111e21';ctx.fillRect(0,0,VW,VH);if(loaded(name)){let im=assets[name],h=VH,w=im.naturalWidth/im.naturalHeight*h;let ox=-(camera*.42)%(w-1);ctx.drawImage(im,Math.floor(ox),0,Math.ceil(w),h);if(ox+w<VW)ctx.drawImage(im,Math.floor(ox+w-1),0,Math.ceil(w),h)}else{ctx.fillStyle='#2e293a';for(let i=0;i<18;i++){let x=i*45-camera*.18%45;let h=90+Math.sin(i*1.7)*50;ctx.fillRect(x,300-h,36,h);ctx.fillStyle='#a6786244';for(let j=0;j<h/12;j++)ctx.fillRect(x+5,305-h+j*12,4,4);ctx.fillStyle='#2e293a'}}
 ctx.fillStyle=stage===0?'#06091839':'#060d1236';ctx.fillRect(0,0,VW,VH);
}
function drawCrystal(c,t){let y=c.y+Math.sin(t*3+c.x)*3,x=c.x,col=c.type==='blood'?'#ff6577':'#b2ff79';glow(x,y,26,c.type==='blood'?'#f851785d':'#79f49c63');ctx.fillStyle='#211c33';ctx.beginPath();ctx.moveTo(x,y-12);ctx.lineTo(x+8,y-1);ctx.lineTo(x,y+10);ctx.lineTo(x-7,y-1);ctx.closePath();ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-10);ctx.lineTo(x+6,y-1);ctx.lineTo(x,y+8);ctx.lineTo(x-5,y-1);ctx.closePath();ctx.fill();ctx.fillStyle='#f9ffdf';ctx.fillRect(x-1,y-7,2,8);ctx.fillStyle='#ffffffaa';ctx.fillRect(x+5,y-14,1,4);ctx.fillRect(x+3,y-12,5,1)}
function drawSpec(s,t){let x=s.x,y=s.y;glow(x,y,23,s.type==='Máu'?'#ed31546b':'#75f0bf60');ctx.fillStyle='#617b56';ctx.fillRect(x-1,y,2,17);ctx.fillRect(x-6,y+6,5,3);ctx.fillRect(x+1,y+9,6,3);let col=s.type==='Máu'?'#e64b70':s.type==='Sắt'?'#b8ee80':'#5bd7e6';ctx.fillStyle=col;for(let i=0;i<7;i++){let a=i*Math.PI*2/7;ctx.fillRect(Math.round(x+Math.cos(a)*7-2),Math.round(y+Math.sin(a)*7-2),5,5)}ctx.fillStyle='#ffdcc2';ctx.fillRect(x-2,y-2,4,4);ctx.strokeStyle='#eff7e5a0';ctx.setLineDash([3,3]);ctx.strokeRect(x-16,y-16,32,33);ctx.setLineDash([]);if(closestSample===s){ctx.font='bold 8px BuiSat,sans-serif';ctx.textAlign='center';ctx.fillStyle='#a5ffb7';ctx.fillText('QUÉT',x,y-21)}}
function drawMob(e,t){if(e.dead)return;let alpha=e.hit>0?.7:1;ctx.save();if(e.type==='fly'){let x=e.x,y=e.y-18;glow(x,y,19,'#ff45564f');ctx.fillStyle='#432b42';let wing=Math.sin(t*8)*8;ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(x-35,y-20-wing);ctx.lineTo(x-28,y+3);ctx.lineTo(x-14,y-2);ctx.lineTo(x-12,y+9);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(x+2,y);ctx.lineTo(x+35,y-20-wing);ctx.lineTo(x+28,y+3);ctx.lineTo(x+14,y-2);ctx.lineTo(x+12,y+9);ctx.closePath();ctx.fill();sprite('crawler',e.x,e.y+1,27,e.dir,alpha,.72)}
 else{ctx.fillStyle='#0b071a88';ctx.fillRect(Math.round(e.x-24),e.y-2,48,4);sprite('crawler',e.x,e.y,40+Math.sin(t*7+e.x)*1.8,-e.dir,alpha)}
 if(e.frozen>0)prism(e.x,e.y,53,61);if(e.marked>0){ctx.strokeStyle='#99ffc6';ctx.strokeRect(e.x-25,e.y-49,50,50);ctx.fillStyle='#9cf9d0';ctx.font='bold 7px BuiSat,sans-serif';ctx.textAlign='center';ctx.fillText('ĐÃ QUÉT',e.x,e.y-53)}
 if(e.hp<e.max){ctx.fillStyle='#0f0b16';ctx.fillRect(e.x-18,e.y-49,36,4);ctx.fillStyle='#f2646d';ctx.fillRect(e.x-17,e.y-48,(e.hp/e.max)*34,2)}
 ctx.restore()}
function drawBoss(t){if(!boss||boss.dead)return;let x=boss.x,y=boss.y;if(boss.action==='warn'){ctx.fillStyle='#e433353e';ctx.fillRect(x-165,y-83,225,83);ctx.strokeStyle='#ff5857';ctx.setLineDash([5,3]);ctx.strokeRect(x-165,y-83,225,83);ctx.setLineDash([]);ctx.fillStyle='#f8a39e';ctx.font='bold 11px BuiSat,sans-serif';ctx.textAlign='center';ctx.fillText('!',x-92,y-87)}glow(x-10,y-72,91,boss.action==='warn'?'#ff354c66':'#89253853');let bx=x+(boss.action==='lunge'?-45:0),h=146+Math.sin(t*2)*3;sprite('boss',bx,y,h,1,boss.flash>0?.65:1);if(boss.frozen>0)prism(bx,y,145,145);if(boss.marked>0){ctx.strokeStyle='#a4e7a6';ctx.setLineDash([4,3]);ctx.strokeRect(bx-70,y-h+25,105,100);ctx.setLineDash([]);ctx.fillStyle='#a5ffb7';ctx.font='bold 8px BuiSat,sans-serif';ctx.textAlign='left';ctx.fillText('ĐIỂM YẾU',bx-70,y-h+20)}if(!boss.awake){ctx.font='bold 9px BuiSat,sans-serif';ctx.fillStyle='#e19da7';ctx.textAlign='center';ctx.fillText('DỊ THỂ B3',x,y-h-10)}}
function charPose(i,moving,ground,att,evo=over>0){if(i!==0)return evo?chars[i].evo:chars[i].normal;return (evo?'duy-':'human-')+(att?'attack':!ground?'jump':moving?'run':'idle')}
function prism(x,y,h,w){ctx.save();ctx.fillStyle='#b8e8ff53';ctx.strokeStyle='#e7fbff';ctx.lineWidth=1;for(let j=-1;j<=1;j++){let xx=x+j*w*.25,hh=h*(1-Math.abs(j)*.25);ctx.beginPath();ctx.moveTo(xx-w*.15,y);ctx.lineTo(xx-w*.23,y-hh*.6);ctx.lineTo(xx,y-hh);ctx.lineTo(xx+w*.23,y-hh*.6);ctx.lineTo(xx+w*.15,y);ctx.closePath();ctx.fill();ctx.stroke()}ctx.restore()}
function drawPlayer(t){let p=player,moving=Math.abs(p.vx)>16,col=chars[active].color;for(let a of summons){let rise=Math.sin(Math.min(1,a.t/a.max)*Math.PI)*23,alpha=Math.min(1,a.t*9,(a.max-a.t)*6);let pose=a.i===0?'duy-attack':a.i===2?'linh-evo':chars[a.i].normal;let sx=a.x+(a.i===0?a.face*a.t*100:0);sprite(pose,sx,a.y-rise,a.i===0?69:a.i===1?64:63,a.face,alpha);if(a.i===1){let f=(a.t*5)%1;if(f<.32){glow(sx+a.face*20,a.y-rise-35,30,'#d5ffffb6');ctx.fillStyle='#f2ffff';ctx.fillRect(sx+a.face*22-3,a.y-rise-38,6,6)}}else if(a.i===2){glow(sx+a.face*18,a.y-rise-35,32,'#b5e1ff8c')}}
 if(over>0){glow(p.x,p.y-34,57,col+'66');for(let i=0;i<12;i++){let a=t*4+i*.52,x=p.x+Math.cos(a)*34,y=p.y-30+Math.sin(a)*26;ctx.fillStyle=i%2?'#fff0ce':col;ctx.fillRect(Math.floor(x),Math.floor(y),2,2)}}
 if(p.dash>0){for(let i=3;i>=1;i--)sprite(charPose(active,true,false,false),p.x-p.face*i*13,p.y,active===0?70:64,p.face,.11*i)}
 glow(p.x,p.y-34,42,'#d3e5bf19');ctx.fillStyle='#090c1590';ctx.fillRect(Math.round(p.x-21),Math.round(p.y-1),42,3);
 let name=charPose(active,moving,p.ground,p.attack>0),h=active===0?70:active===1?67:66;if(over>0)h+=active===0?6:10;let y=p.y+(p.ground?(moving?Math.sin(t*18)*1.6:Math.sin(t*3)*.6):0);ctx.save();ctx.filter='brightness(1.16)';ctx.shadowColor=col;ctx.shadowBlur=1;sprite(name,p.x,y,h,p.face,p.inv>0&&Math.sin(t*38)<0?.56:1);ctx.restore();
 if(shield>0){ctx.save();ctx.strokeStyle='#ecedff';ctx.lineWidth=1;ctx.shadowColor='#bde5ff';ctx.shadowBlur=9;ctx.beginPath();ctx.ellipse(p.x,p.y-32,30,42,0,0,Math.PI*2);ctx.stroke();ctx.restore();prism(p.x,p.y+1,24,62)}
 if(buffs.length){for(let i=0;i<buffs.length;i++){ctx.fillStyle='#95f8dc';ctx.fillRect(p.x-9+i*7,y-h-12,5,3)}}
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(p.x-4,y-h-7);ctx.lineTo(p.x+4,y-h-7);ctx.lineTo(p.x,y-h-3);ctx.closePath();ctx.fill()}

function drawEffects(t){for(let p of projectiles){if(p.enemy){glow(p.x,p.y,14,'#f5475d83');ctx.fillStyle='#ff5a6a';ctx.fillRect(Math.round(p.x-3),Math.round(p.y-3),6,6);ctx.fillStyle='#ffdab7';ctx.fillRect(Math.round(p.x-1),Math.round(p.y-1),3,3)}else{ctx.strokeStyle=p.color;ctx.lineWidth=p.type==='scan'?4:2;ctx.beginPath();ctx.moveTo(p.x-p.dir*18,p.y);ctx.lineTo(p.x+p.dir*7,p.y);ctx.stroke();ctx.fillStyle='#faf1ff';ctx.fillRect(p.x-2,p.y-2,4,4);glow(p.x,p.y,12,p.color+'65');if(p.type==='arrow'){ctx.strokeStyle=p.color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x+p.dir*12,p.y);ctx.lineTo(p.x+p.dir*3,p.y-4);ctx.lineTo(p.x-p.dir*1,p.y);ctx.lineTo(p.x+p.dir*3,p.y+4);ctx.closePath();ctx.stroke()}}}
 for(let s of slash){let frac=s.t/s.max;ctx.save();ctx.globalAlpha=frac;ctx.strokeStyle=s.color;ctx.lineWidth=s.scan?1:s.wide?7:4;ctx.shadowColor=s.color;ctx.shadowBlur=8;ctx.beginPath();if(s.scan)ctx.ellipse(s.x,s.y,12+90*(1-frac),12+70*(1-frac),0,0,Math.PI*2);else{let start=s.dir===1?-1.28:1.86;ctx.arc(s.x-s.dir*7,s.y,s.wide?45:35,start,start+2.4)}ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#f8ffdd';ctx.lineWidth=1;ctx.stroke();ctx.restore()}
 for(let p of particles){ctx.globalAlpha=Math.min(1,p.life*3);ctx.fillStyle=p.color;ctx.fillRect(Math.round(p.x),Math.round(p.y),Math.round(p.size),Math.round(p.size))}ctx.globalAlpha=1;
}
function drawGate(t){let x=level.exit+30,p=level.ground[level.ground.length-1],y=p[2],ready=ldReady();glow(x,y-30,45,ready?'#78f0ae50':'#fc4d5a38');ctx.fillStyle='#121c22';ctx.fillRect(x-15,y-67,30,67);ctx.strokeStyle=ready?'#99f9a7':'#c35861';ctx.lineWidth=2;ctx.strokeRect(x-15,y-67,30,67);for(let i=0;i<5;i++){ctx.fillStyle=ready?'#76bba480':'#743d4e';ctx.fillRect(x-11+i*5,y-63,2,61)}ctx.fillStyle=ready?'#d4fcbf':'#e98281';ctx.font='bold 8px BuiSat,sans-serif';ctx.textAlign='center';ctx.fillText(ready?'THOÁT':'KHÓA',x,y-75);ctx.fillRect(x-3,y-54,6,4)}
function draw(t){ctx.imageSmoothingEnabled=false;let xcam=mode==='menu'?220+Math.sin(t*.12)*25:cam;if(shake>0)xcam+=Math.sin(t*90)*shake*15;bg(xcam,t);
 ctx.save();ctx.translate(-Math.round(xcam),0);if(worldLayer)ctx.drawImage(worldLayer,0,0);
 for(let c of crystals)if(!c.got)drawCrystal(c,t);for(let s of specimens)if(!s.got)drawSpec(s,t);
 for(let h of heals)if(!h.got){glow(h.x,h.y,15,'#f8836c4a');ctx.fillStyle='#401d29';ctx.fillRect(h.x-9,h.y-7,18,13);ctx.strokeStyle='#ffb9a5';ctx.strokeRect(h.x-9,h.y-7,18,13);ctx.fillStyle='#f4d2bd';ctx.fillRect(h.x-2,h.y-5,4,9);ctx.fillRect(h.x-5,h.y-2,10,3)}
 drawGate(t);for(let e of enemies)if(e.x>xcam-100&&e.x<xcam+VW+100)drawMob(e,t);drawBoss(t);ldDraw(t,xcam);
 if(mode!=='menu'){drawPlayer(t);drawEffects(t)}else{sprite('linh',xcam+VW*.53,287,60,1);sprite('dung',xcam+VW*.64,287,56,1);sprite('duy-idle',xcam+VW*.75,287,75,1)}
 ctx.restore();if(flash>0){ctx.fillStyle='rgba(211,248,255,'+(flash*.65)+')';ctx.fillRect(0,0,VW,VH)}
 // Volumetric rain and atmosphere, rendered on native pixel grid.
 ctx.fillStyle=stage===0?'#c6c6db38':'#80b8b73a';for(let i=0;i<55;i++){let x=(i*137.8+t*(16+i%5*3))%VW,y=(i*73.7+t*(85+i%7*6))%VH;ctx.fillRect(Math.floor(x),Math.floor(y),1,stage===0?4:3)}
 let vignette=ctx.createRadialGradient(VW*.5,VH*.52,95,VW*.5,VH*.52,VW*.59);vignette.addColorStop(0,'transparent');vignette.addColorStop(1,'#05050e65');ctx.fillStyle=vignette;ctx.fillRect(0,0,VW,VH);
 if(player.inv>0&&mode==='play'&&player.dash<=0){let v=ctx.createRadialGradient(VW/2,VH/2,105,VW/2,VH/2,VW*.6);v.addColorStop(0,'transparent');v.addColorStop(1,'#f0354f46');ctx.fillStyle=v;ctx.fillRect(0,0,VW,VH)}
}
function drawMinimap(){let width=150,height=42;mini.fillStyle='#0d111b';mini.fillRect(0,0,width,height);let sx=width/level.width,sy=.11;mini.fillStyle='#9999a0';for(let p of platforms)mini.fillRect(Math.floor(p.x*sx),Math.round(p.y*sy-7),Math.max(1,Math.ceil(p.w*sx)),2);mini.fillStyle='#ffbd7c';for(let c of crystals)if(!c.got)mini.fillRect(Math.round(c.x*sx),Math.round(c.y*sy-7),2,2);mini.fillStyle='#ce7690';for(let e of enemies)if(!e.dead)mini.fillRect(Math.round(e.x*sx),Math.round(e.y*sy-9),2,2);if(boss&&!boss.dead){mini.fillStyle='#ff4e65';mini.fillRect(Math.round(boss.x*sx)-2,Math.round(boss.y*sy-15),4,4)}mini.fillStyle='#64dfe9';for(let l of ldLocations)if(!ldUsed.has(l.id))mini.fillRect(Math.round(l.x*sx),Math.round(l.y*sy-13),2,3);mini.fillStyle='#a8f593';mini.fillRect(Math.round(level.exit*sx)-2,Math.round(294*sy-10),3,6);mini.fillStyle='#f4f8b7';mini.fillRect(Math.round(player.x*sx)-1,Math.round(player.y*sy-9),3,4);}
// Dialogs, the entry film and the free-roam hub have their own renderers.
// Never repaint a covered 2.5D room at display frequency.
let lost72=false;
canvas.addEventListener('contextlost',e=>{
 e.preventDefault();lost72=true;last=0;clearKeys();
 // Máy thiếu bộ nhớ thì trình duyệt mượn lại khung vẽ một lát. Trong cảnh truyện đừng bật bảng Tạm dừng đè lên.
 if(mode==='play'&&ldAccepted&&!globalThis.frameElement?.q11stage)pause();
});
canvas.addEventListener('contextrestored',()=>{
 ctx.imageSmoothingEnabled=false;last=0;lost72=false;
});
document.addEventListener('visibilitychange',()=>{last=0});
// The display clock can be 30, 60, 90 or 120 Hz. Simulate on the same
// 60 Hz timeline and never catch up time spent away or on a paused screen.
const SIM_STEP76=1/60;
let carry76=0;
function loop(ms){
 // Queue first, so a transient canvas error cannot strand the only game loop.
 requestAnimationFrame(loop);
 if(globalThis.Q14Story?.tick(ms)){last=0;carry76=0;return}
 // An encounter intro paints with the live renderer but owns no physics steps.
 if((mode!=='play'&&mode!=='dying')||lost72||document.hidden||globalThis.Q444StreetHub?.active){last=0;return}
 const t=ms/1000;
 if(!last||t<last){
  carry76=0;last=t;draw(t);return;
 }
 carry76+=Math.min(.1,t-last);last=t;
 // At most six updates after a hitch, with the fractional remainder kept.
 // Capping duplicate paints protects the GPU on high-refresh phones.
 if(carry76+1e-9<SIM_STEP76)return;
 const count=Math.min(6,Math.floor((carry76+1e-9)/SIM_STEP76));
 carry76=Math.max(0,carry76-count*SIM_STEP76);
 const owner=player;
 for(let i=0;i<count&&mode==='play'&&player===owner;i++)update(SIM_STEP76);
 if(mode==='play'||mode==='dying')draw(t);
}
// Boot is deferred until district25.js installs the 2.5D engine.
