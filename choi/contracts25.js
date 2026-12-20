'use strict';
// Distinct, original contract briefs; A/S are danger classes, separate from prior explorer XP.
const Q25_NEW_NPCS=[
 ['lien','Cô Liên Điều Phối','Điều phối xe ôm','Khảo sát','Khách vừa chạy qua hẻm đã mất tín hiệu. Tụi con coi giúp cô.','Muốn tài xế về nhà bình an'],
 ['phuc','Bác Phúc Giữ Miếu','Người trông miếu','Tiêu bản','Cái chuông tự reo mỗi khi trời tạnh. Bác không dám lại gần.','Giữ miếu và người qua đường'],
 ['an','Tiến sĩ An','Nghiên cứu dị thể','Tiêu bản','Mẫu vật đang phát xung. Cần dữ liệu nguyên vẹn để phân tích.','Tìm nguồn gây nhiễu sinh học'],
 ['hai','Anh Hải Bảo Vệ','Bảo vệ chợ','Săn dị thể','Tụi tiểu thương chưa dám mở sạp. Dọn đường cho họ giùm tôi.','Bảo vệ khu chợ'],
 ['binh','Bình Gác Đêm','Môi giới ngầm','Thu hồi','Có một thùng hàng mắc kẹt. Tôi chỉ cần tinh thể, đừng đụng vào phần niêm phong.','Giữ lời hứa với khách'],
 ['tam','Dì Tám Dược Liệu','Thầy thuốc khu phố','Thu hồi','Mấy bụi cây mọc trái mùa dưới chân cầu. Mang mẫu về đây nha.','Nghiên cứu cây lạ'],
 ['ngoc','Ngọc Chung Cư','Cư dân chung cư','Khảo sát','Tầng dưới nhà tôi có thứ gì bò qua. Xin kiểm tra lối thoát.','Giữ cư dân an toàn'],
 ['khoa','Khoa Tần Số','Kỹ sư điện đài','Truy vết','Màn hình báo sóng đỏ. Tôi cần xác nhận nguồn tín hiệu.','Khôi phục điện đài'],
 ['sen','Dì Sen Chợ Đêm','Tiểu thương','Khảo sát','Đêm nay sinh vật lạ chặn hết đường vào chợ. Tụi con cẩn thận.','Mở lại chợ'],
 ['han','Hân Lưỡi Lam','Thợ săn tinh thể','Săn dị thể','Tôi đánh dấu được một ổ dị thể. Làm ăn sòng phẳng nghen.','Giành quyền khai thác tinh thể'],
 ['thai','Kỹ sư Thái','Kỹ sư thoát nước','Săn boss','Áp suất cống tăng bất thường. Có thứ lớn đang chặn dòng.','Giữ khu B3 không tràn nước'],
 ['minh','Minh Lưu Trữ','Người lưu hồ sơ','Truy vết','Tài liệu cũ nhắc tới một mẫu vật không còn trong sổ. Tìm dùm tôi.','Xác minh hồ sơ thất lạc']
];
for(const [id,name,job,like,line,motive] of Q25_NEW_NPCS)LD_NPCS.push({id,name,job,likes:[like],line,motive,tone:'Nói chuyện khu phố',trustLine:'Tụi mình từng làm việc rồi. Lần này tôi có thêm thông tin cho cả đội.'});
try{LD=ldRead(JSON.parse(Q98Save.local.getItem('qt444-living-v1')||'null'))}catch{}
for(const n of Q25_NEW_NPCS)if(!Number.isFinite(LD.trust[n[0]]))LD.trust[n[0]]=0;
LD.voice=false;
const A_CONTRACTS=[
 ['Điện tắt ở khu tập thể','Khảo sát',0,'ngoc','Đèn hành lang tắt hàng loạt. Kiểm tra các điểm nhiễu và dọn lối đi.',2,1,3],
 ['Những vệt chân sau chợ','Truy vết',0,'hai','Phát hiện dấu chân dị thể quanh các sạp đóng cửa.',2,2,3],
 ['Tinh thể trong bãi phế liệu','Thu hồi',0,'nam','Cần thu hồi tinh thể nhiễm từ ở sân phế liệu.',4,0,2],
 ['Đứt tần số số 7','Truy vết',1,'khoa','Một trạm thu phát ghi nhận tiếng vọng từ tuyến B3.',2,2,3],
 ['Hoa mọc ngược mùa','Tiêu bản',0,'tam','Thu mẫu thực vật có hiện tượng phát sáng dưới mưa.',2,3,2],
 ['Ám tín trên mái tôn','Tiêu bản',0,'an','Đo tín hiệu lạ và thu bằng chứng tại khu chung cư.',2,3,3],
 ['Cống nhỏ bị nghẽn','Săn dị thể',1,'thai','Dọn ổ dị thể cỡ nhỏ đang cản đường thoát nước.',2,1,5],
 ['Chuyến xe cuối hẻm','Khảo sát',0,'lien','Xác minh các lối hẻm đã bị sinh vật cản trở.',2,1,4],
 ['Ống áp suất vỡ','Thu hồi',1,'vy','Mang về tinh thể cơ khí để sửa thiết bị bơm.',4,1,3],
 ['Bản ghi thất lạc','Tiêu bản',1,'minh','Tìm các dấu vết phù hợp với hồ sơ thí nghiệm.',2,3,2],
 ['Tiếng chuông không người','Truy vết',0,'phuc','Xác định dấu vết dị thể quanh các lối vào khu phố.',3,2,3],
 ['Quầy hàng sau nửa đêm','Săn dị thể',0,'sen','Đẩy lùi các sinh vật chặn đường dân buôn.',2,0,5],
 ['Niêm phong lô hàng đỏ','Thu hồi',1,'binh','Lấy tinh thể để xác minh nguyên nhân kiện hàng phát nhiệt.',4,1,2],
 ['Mất sóng ở trạm gác','Khảo sát',1,'tin','Thu hồi tín hiệu và đánh dấu vị trí nhiễu.',3,1,3]
];
const S_CONTRACTS=[
 ['Mồm Cống thức giấc','Săn boss',1,'thai','Dị thể khổng lồ chặn toàn bộ tuyến thoát nước. Kết thúc nguồn phát và rút về.',4,2,6,true],
 ['Đêm vỡ tầng dữ liệu','Truy vết',1,'khoa','Tín hiệu lây nhiễm nhiều đường hầm. Thu chứng cứ và khống chế ổ dị thể.',4,3,7],
 ['Khu phố mất nhịp','Săn dị thể',0,'ngoc','Nhiều dị thể tụ tập quanh các chung cư. Dọn vùng nguy hiểm trước khi chiếu sáng.',4,2,9],
 ['Cơn sốt tinh thể đỏ','Thu hồi',0,'an','Tinh thể phát xung bất thường khiến sinh vật hung dữ. Thu lượng mẫu lớn.',6,2,6],
 ['Giao thức phong tỏa B3','Săn boss',1,'minh','Đoạn cống chính đã bị phong tỏa. Hạ Mồm Cống, thu vật chứng.',5,2,7,true],
 ['Bản đồ không lối ra','Khảo sát',0,'han','Hệ thống đo đường báo nhiễu nghiêm trọng. Xác nhận mẫu và tái lập lối thoát.',4,3,8],
 ['Dị thể tràn qua chợ đêm','Săn dị thể',0,'hai','Một đàn dị thể chiếm các tuyến giao hàng. Giải tỏa cả khu vực.',4,1,10],
 ['Bào tử dưới nền bê tông','Tiêu bản',1,'an','Các bào tử lan rộng, đề nghị thu đủ hồ sơ và khống chế sinh vật.',4,4,7],
 ['Tuyến ống sinh học','Săn boss',1,'vy','Cấu trúc hữu cơ bám vào máy bơm. Hạ nguồn dị thể trước khi rút.',4,3,6,true],
 ['Đêm dài của những mái tôn','Tiêu bản',0,'tam','Dấu hiệu biến đổi sinh học xuất hiện đồng loạt. Cần hồ sơ hoàn chỉnh.',4,4,6],
 ['Trạm bơm số 444','Săn boss',1,'tin','Đài thu báo nguồn nhiễu tập trung tại trạm bơm bỏ hoang.',4,3,8,true]
];
// Song-inspired names are deliberately rare (separate Easter egg only, 1.5% of S contracts).
function ldMake(rank,variant=0){
 rank=rank==='S'?'S':'A';let ri=rank==='S'?6:5,src=ldRand(rank==='S'?S_CONTRACTS:A_CONTRACTS),[title,cat,zone,npc,desc,c,s,k,boss]=src;
 let rare=rank==='S'&&Math.random()<.015;let theme=rare?ldRand(LD_TRACKS):null;
 return {id:rank+'-'+Date.now()+'-'+variant+'-'+Math.floor(Math.random()*100000),rank,ri,zone,cat,npc,desc,c,s,k,boss:!!boss,title:rare?theme+' — '+title:title,theme,rare,condition:ldRand(['Mưa bụi','Mất điện cục bộ','Sóng nhiễu','Sương mù nhiễm từ']),recommend:cat==='Tiêu bản'||cat==='Truy vết'?1:cat==='Thu hồi'?2:0,xp:rank==='S'?180:90,coins:(rank==='S'?52000:20000)+Math.round((rank==='S'?52000:20000)*Math.min(.15,ldTrust(npc)*.03)),optS:s<4?s+1:0,optK:k<11?k+1:0,bonus:rank==='S'?40:20};
}
function ldRoll(filter=null){let ranks=filter?[filter,filter,filter]:['A','A','S'];let result=[];for(let i=0;i<ranks.length;i++){let m=ldMake(ranks[i],i);for(let t=0;t<18&&result.some(e=>e.title===m.title||e.npc===m.npc);t++)m=ldMake(ranks[i],i);result.push(m)}ldOffers=result;return result}
function ldDifficulty(){return ldContract?.rank==='S'?1.28:0.88}
function ldBoard(reroll=true,filter=null){
 ldAccepted=false;ldRewarded=false;ldContract=null;stage=0;ldStopVoice();audioStart();if(reroll||!ldOffers.length)ldRoll(filter);
 const icons={'Khảo sát':'⌖','Truy vết':'◉','Tiêu bản':'◇','Săn dị thể':'⚔','Thu hồi':'◈','Săn boss':'☣'};
 let cards=ldOffers.map((c,i)=>{let n=ldNPC(c.npc);return '<button class="ldContract rank'+c.rank+'" id="ldOffer'+i+'"><div class="contractHead"><span class="ldRank">'+c.rank+'</span><div><span class="contractClass">'+(c.rank==='S'?'NGUY CẤP':'NGHIÊM TRỌNG')+'</span><span class="contractType">'+(icons[c.cat]||'◈')+' '+c.cat+'</span></div><span class="seal">444</span></div><div class="ldContractBody"><strong>'+c.title+'</strong><div class="ldClientSmall">'+ldPortrait(n)+'<span>'+n.name+'<small>'+n.job+'</small></span></div><p>'+c.desc+'</p><div class="ldContractMeta">'+LEVELS[c.zone].name+' · '+c.condition+'</div><div class="ldContractMeta">Mục tiêu: '+ldObjective(c).map(o=>o.label+' ×'+o.need).join(' · ')+'</div><div class="ldRewards"><span>◈ '+c.coins+' XU · +'+c.xp+' XP</span><span>NHẬN HỒ SƠ</span></div></div></button>'}).join('');
 let tabs='<div class="contractFilters"><button id="allRanks" class="'+(!filter?'selected':'')+'">TẤT CẢ</button><button id="aRank" class="'+(filter==='A'?'selected':'')+'">A · NGHIÊM TRỌNG</button><button id="sRank" class="'+(filter==='S'?'selected':'')+'">S · NGUY CẤP</button></div>';
 ldModal('SỔ LỆNH THÁM HIỂM','BAN ĐIỀU PHỐI · QUẬN 444',ldProfile()+'<div class="ldSquad"><b>MAIN: '+chars[chosen].name+'</b><span>HỖ TRỢ: '+supportsForChosen().map(i=>chars[i].name).join(' + ')+'</span></div>'+tabs+'<div class="ldContractGrid">'+cards+'</div><div class="ldActions"><button id="ldRandom" class="primary">BỐC HỢP ĐỒNG</button><button id="ldReroll" class="secondary">LÀM MỚI</button><button id="ldHQ" class="secondary">TRỤ SỞ</button><button id="ldSwap" class="secondary">ĐỔI MAIN</button></div>',[],'board');
 $('dialog').classList.add('ldBoard');ldOffers.forEach((c,i)=>$('ldOffer'+i).onclick=()=>ldBrief(c));$('allRanks').onclick=()=>ldBoard(true);$('aRank').onclick=()=>ldBoard(true,'A');$('sRank').onclick=()=>ldBoard(true,'S');$('ldRandom').onclick=()=>ldBrief(ldRand(ldOffers));$('ldReroll').onclick=()=>ldBoard(true,filter);$('ldHQ').onclick=ldHQ;$('ldSwap').onclick=selectHero;
}
function supportsForChosen(){return crew72(chosen)}
function ldBrief(c){
 ldAccepted=false;ldContract=c;let n=ldNPC(c.npc),tr=ldTrust(c.npc),line=tr>=3?n.trustLine:n.line;
 let body='<div class="briefHero rank'+c.rank+'"><div class="ldRank">'+c.rank+'</div><div><b>'+(c.rank==='S'?'MỨC NGUY CẤP':'MỨC NGHIÊM TRỌNG')+'</b><small>'+LEVELS[c.zone].name+' · '+c.condition+'</small></div><div class="seal">Q444</div></div><div class="ldClient">'+ldPortrait(n)+'<div><b>'+n.name+'</b><small>'+n.job+' · Tin cậy '+tr+'/10</small><span>“'+line+'”</span></div></div><p>'+c.desc+'</p><div class="ldBriefMeta"><b>'+c.cat+'</b><span>Đề xuất: '+chars[c.recommend].name+' (tùy chọn)</span></div><h3>MỤC TIÊU BẮT BUỘC</h3>'+ldObjectivesHTML(c)+'<h3>THƯỞNG PHỤ</h3><p>'+ldOptional(c)+' · +'+c.bonus+' XP mỗi mục tiêu</p><div class="ldRewardBanner">◈ '+c.coins+' XU · '+c.xp+' XP · Tinh thể & tiêu bản</div>';
 ldModal(c.title,'HỢP ĐỒNG · '+c.rank,body,[['CHUẨN BỊ TRANG BỊ',ldPrepare],['QUAY VỀ SỔ LỆNH',()=>ldBoard(false)]],'brief')
}
function ldPrepare(){
 ldGearChoice=LD.equipment.includes(ldGearChoice)?ldGearChoice:'medkit';
 const effects={
  medkit:'+35 HP ×1 · Tự dùng dưới 40%',
  armor:'−30% sát thương nhận · 70 giây',
  lens:'Quét xa · +1 nghiên cứu mỗi mẫu',
  boots:'+16% tốc độ · Hồi năng lượng nhanh · 80 giây'
 };
 const gear=Object.entries(LD_GEARS).map(([id,g])=>{
  const owned=LD.equipment.includes(id),active=id===ldGearChoice;
  const icon=owned?'M5 12l5 5 9-10':'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3';
  const flag=owned&&!active?'':'<svg class="mark70" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+icon+'"/></svg>';
  return '<button id="gear-'+id+'" class="gear '+(active?'selected':'')+'" aria-pressed="'+active+'"'+(owned?'':' disabled')+'>'+
    '<b>'+g.name+flag+'</b><small>'+(effects[id]||g.desc)+'</small>'+(owned?'':'<span class="sr60">Chưa mua</span>')+'</button>';
 }).join('');
 const tag=chars[chosen].name+(ldContract?.loss68?' · THUA −'+ldContract.loss68+' XU':'');
 ldModal('CHỌN MỘT MÓN',tag,'<div class="ldEquip pack60">'+gear+'</div><button id="ldAI" class="secondary">ĐIỀU KHIỂN</button>',[['XẾP ĐỘI',ldDeploy],['VỀ HỒ SƠ',()=>ldBrief(ldContract)]],'prepare');
 for(const id in LD_GEARS)if(LD.equipment.includes(id))$('gear-'+id).onclick=()=>{ldGearChoice=id;ldPrepare()};
 $('ldAI').onclick=()=>globalThis.Q59Keys?.open();
}
function ldDeploy(){if(!ldContract||ldAccepted)return;let c=ldContract;ldGear=ldGearChoice;ldAccepted=true;ldRewarded=false;ldKitUsed=false;ldTemp={};ldUsed=new Set();ldResearch=0;ldSecret=0;ldEventBonus=0;ldRace=null;ldRival=null;ldAIAt=0;ldTalkAt=-99;ldRivalAt=0;reset(c.zone);ldAccepted=true;ldContract=c;let n=LD.upgrades[active];if(globalThis.Q999)Q999.grow();else{party[active].maxhp+=n*7;party[active].hp=party[active].maxhp;party[active].atk+=n*2;}
 // Apply after upgrades, once per actual deployment. Never adjust max HP.
 if(LD.wound68&&!globalThis.Q59Tap?.active){
  const lead=party[active];
  lead.hp=Math.max(1,Math.round(lead.maxhp*(100-LD.wound68)/100));
  LD.wound68=0;ldSave();updateHUD();
 }
 ldPlaceLocations();ldChooseEvent();if(ldGear==='armor')ldBuff('armor',70);if(ldGear==='lens')ldBuff('lens',3600);if(ldGear==='boots'){ldBuff('speed',80);ldBuff('energy',80)}play();toast('LỆNH '+c.rank+' · '+c.title);ldStopVoice()}
function npcShort(id){return ldNPC(id).name}
function ldSpeak(name,line,i=-1,force=false){if(mode==='play'&&!force&&areaTime-ldTalkAt<4)return;ldTalkAt=areaTime;let el=$('ldRadio');if(mode==='play'&&el){el.textContent=name+' — '+line;el.classList.remove('hidden');ldCaptionUntil=areaTime+5.5}}
function ldStopVoice(){try{window.speechSynthesis?.cancel()}catch{}let e=$('ldRadio');if(e)e.classList.add('hidden')}
function ldBuildMenu(){ldMusicLabel();$('headquarters').onclick=ldHQ;$('menuProfile').textContent='NHÀ THÁM HIỂM '+LD_RANKS[ldRank()]+' · '+LD.completed+' HỢP ĐỒNG · ◈ '+LD.coins+' XU'}
function pause(){if(mode!=='play')return;ldStopVoice();ldModal('TẠM DỪNG','HỢP ĐỒNG HẠNG '+ldContract.rank+(ldContract.loss68?' · BẬC '+(1+ldContract.risk68)+'/3 · THUA −'+ldContract.loss68+' XU':''),'<p>'+ldContract.title+'</p>'+ldObjectivesHTML(ldContract,true)+'<p>Phụ: '+ldOptional(ldContract,true)+'</p><button id="pauseAI" class="secondary">ĐIỀU KHIỂN</button>',[['TIẾP TỤC',play],['HỒ SƠ TIÊU BẢN',()=>showArchive(true)],['CÁCH CHƠI',()=>how(true)],['BỎ HỢP ĐỒNG / VỀ MENU',()=>{if(confirm('Rời hợp đồng chưa hoàn thành?'))menu()}]],'pause');$('pauseAI').onclick=()=>globalThis.Q59Keys?.open()}
function how(fromGame=false){dialog('CÁCH CHƠI','TÁC CHIẾN ĐÔ THỊ','<ul><li><b>W A S D / phím mũi tên:</b> đi tự do 8 hướng, né các khối nhà.</li><li><b>J:</b> tấn công (giữ để đánh liên tục), tự ngắm dị thể gần. <b>K:</b> lướt. <b>SPACE:</b> nhảy.</li><li><b>E:</b> quét tiêu bản, nói chuyện hoặc ghé địa điểm khi đứng gần. <b>F:</b> tương tác trực tiếp.</li><li><b>1 / 2:</b> gọi đồng đội ứng viện; <b>Q:</b> tiến hóa sau khi đủ năng lượng và trúng 4 đòn.</li><li><b>Điện thoại:</b> joystick trái, các nút chiến đấu phải. Di chuyển tới vùng thoát màu xanh sau khi hoàn thành mục tiêu.</li><li><b>A:</b> nghiêm trọng. <b>S:</b> nguy cấp, nhiều dị thể mạnh hoặc boss.</li></ul>',[['ĐÃ HIỂU',fromGame?play:menu]],'help')}
