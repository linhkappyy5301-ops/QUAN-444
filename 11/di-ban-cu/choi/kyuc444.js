'use strict';
// QUẬN 444 · Alpha 5 "ÂM BẢN" — KÝ ỨC KẾT TINH
// Vòng roguelite trong một hợp đồng: đầu hợp đồng và sau mỗi ải sạch, chọn 1 trong 3 "ký ức" (nâng cấp tạm thời,
// mất khi hợp đồng kết thúc). Mỗi ký ức là một mảnh đời thường của ai đó trong Quận 444 — chủ nhân chỉ hiện tên
// sau khi cốt truyện tới BĂNG 4. Không đổi save chính; chỉ đổi chỉ số nhân vật trong lượt đánh hiện tại.
(function(){
const K={picks:{},crit:0,dr:1,regen:0,energy:0,dash:false,magnet:1,evo:0,evoT:0,first:false,boom:0,shield:false,vamp:false,splash:false,frost:false,coinMul:1,coinAdd:0,ehp:1,pending:false,offer:null,el:null,contract:null,after:null};
globalThis.Q4K=K;
const ESC=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=()=>party[active];
// id, tên, mô tả, ký ức, chủ ký ức, hạng (thuong/hiem/do), điều kiện, áp dụng
const PERKS=[
 {id:'satnung',ic:'◆',name:'SẮT NUNG',desc:'+18% sát thương',mem:'Tiếng búa của ba trong tiệm rèn đầu hẻm, mỗi sáng sáu giờ.',who:'chú Tư thợ rèn',tier:'thuong',on:()=>{P().atk*=1.18}},
 {id:'maunong',ic:'✦',name:'MÁU NÓNG',desc:'+10% tỉ lệ chí mạng (×1.6)',mem:'Lần đầu đánh nhau vì bị giật đôi dép mới.',who:'thằng Tí xóm trọ',tier:'thuong',on:()=>{K.crit+=.1}},
 {id:'nhipdoi',ic:'»',name:'NHỊP ĐÔI',desc:'Đánh nhanh hơn 15%',mem:'Hai đứa đạp xe đua qua cầu Chữ Y lúc tan học.',who:'hai chị em nhà số 12',tier:'thuong',on:()=>{P().cd*=.86}},
 {id:'aomua',ic:'✚',name:'ÁO MƯA VÀNG',desc:'+25 máu tối đa, hồi 25 máu',mem:'Cái áo mưa vàng treo sau cửa. Không ai lấy đi.',who:'cô Hai bán vé số',tier:'thuong',on:()=>{const c=P();c.maxhp+=25;c.hp=Math.min(c.maxhp,c.hp+25)}},
 {id:'comsuon',ic:'♨',name:'CƠM SƯỜN 4 GIỜ',desc:'Tự hồi 1 máu mỗi 2 giây',mem:'Đĩa cơm sườn bốn giờ sáng, thêm trứng, thêm mỡ hành.',who:'anh Năm chạy xe ôm đêm',tier:'thuong',on:()=>{K.regen+=.5}},
 {id:'dasat',ic:'▣',name:'DA SẮT',desc:'Nhận ít hơn 15% sát thương',mem:'Vết sẹo trên đầu gối hồi té xe đạp ở dốc cầu.',who:'ông Bảy sửa đồng hồ',tier:'thuong',on:()=>{K.dr*=.85}},
 {id:'deplao',ic:'≋',name:'DÉP TỔ ONG',desc:'Chạy nhanh hơn 12%',mem:'Đôi dép tổ ong đứt quai, vẫn chạy kịp chuyến xe cuối.',who:'bé Út bán kẹo kéo',tier:'thuong',on:()=>{P().speed*=1.12}},
 {id:'giosong',ic:'〰',name:'GIÓ SÔNG',desc:'Lướt tốn ít năng lượng, hồi nhanh hơn',mem:'Gió sông Sài Gòn lúc nửa đêm, mùi dầu máy và hoa sữa.',who:'người chèo đò bến Bình Đông',tier:'thuong',on:()=>{K.dash=true}},
 {id:'radio',ic:'◖',name:'RADIO CẢI LƯƠNG',desc:'Năng lượng hồi nhanh hơn 35%',mem:'Cái radio cũ phát cải lương lúc bốn giờ, bà ngồi lặt rau.',who:'bà Sáu bán xôi',tier:'thuong',on:()=>{K.energy+=.35}},
 {id:'binam',ic:'◎',name:'HỘP BI VE',desc:'Hút tinh thể & hộp máu từ xa',mem:'Hộp sắt đựng bi ve dưới gầm giường, đếm hoài không đủ trăm.',who:'thằng Bin nhà góc',tier:'thuong',on:()=>{K.magnet*=2.2}},
 {id:'timdap',ic:'♥',name:'TIM ĐẬP NHANH',desc:'Tích tiến hóa nhanh hơn 35%, tiến hóa thêm 3 giây',mem:'Lần đầu tim đập nhanh vì một người đứng đợi dưới mưa.',who:'chị Thảo tiệm may',tier:'hiem',on:()=>{K.evo+=.35;K.evoT+=3}},
 {id:'denpin',ic:'☼',name:'ĐÈN PIN CÚP ĐIỆN',desc:'Đòn đầu tiên vào mỗi dị thể +50%',mem:'Cúp điện, cả xóm soi đèn pin đi tìm con mèo mướp.',who:'dì Ba tạp hóa',tier:'hiem',on:()=>{K.first=true}},
 {id:'kimthu',ic:'✳',name:'KIM MAY CỦA BÀ',desc:'Hạ dị thể làm nổ lan 14 sát thương',mem:'Cây kim may của bà ghim trên tay áo, chỉ đỏ quấn ba vòng.',who:'bà Chín thợ may',tier:'hiem',on:()=>{K.boom+=1}},
 {id:'dacuoi',ic:'◇',name:'VIÊN ĐÁ CUỘI',desc:'Vào mỗi ải có khiên chặn 1 đòn',mem:'Viên đá cuội nhặt ở Vũng Tàu, để trên đầu giường mười năm.',who:'anh Tâm bảo vệ',tier:'hiem',on:()=>{K.shield=true;shield=Math.max(shield,4)}},
 {id:'moisang',ic:'☾',name:'ÁNH ĐÈN CÂU MỰC',desc:'Duy: đòn thứ 3 hút 4 máu mỗi dị thể trúng',mem:'Ánh đèn câu mực ngoài khơi Phan Thiết, ba nói là sao rơi.',who:'ông Mười ngư phủ',tier:'hiem',only:0,on:()=>{K.vamp=true}},
 {id:'phimam',ic:'▤',name:'PHIM CHƯA RỬA',desc:'Dũng: đạn ảnh nổ lan sang dị thể gần (40%)',mem:'Cuộn phim chưa rửa trong ngăn kéo. Ai đó cười trong đó.',who:'chú Hòa tiệm ảnh',tier:'hiem',only:1,on:()=>{K.splash=true}},
 {id:'trangkhuyet',ic:'☽',name:'TRĂNG KHUYẾT',desc:'Linh: tên tinh thể có 22% làm đông cứng',mem:'Trăng khuyết trên sân thượng chung cư, mẹ phơi đồ chưa kịp lấy.',who:'cô giáo Lan tầng 4',tier:'hiem',only:2,on:()=>{K.frost=true}},
 {id:'tienle',ic:'¤',name:'TIỀN LẺ TRONG ÁO',desc:'+10% xu khi hoàn thành hợp đồng',mem:'Tờ năm ngàn gấp tư trong túi áo đi lễ, tính để mua bánh mì.',who:'ông Hai giữ xe',tier:'thuong',on:()=>{K.coinMul+=.1}},
 {id:'no',ic:'✖',name:'KÝ ỨC ĐỎ · NỢ',desc:'+35% sát thương, nhưng −20 máu tối đa',mem:'Cuốn sổ nợ không ai dám đọc to.',who:'người cho vay góc chợ',tier:'do',on:()=>{const c=P();c.atk*=1.35;c.maxhp=Math.max(40,c.maxhp-20);c.hp=Math.min(c.hp,c.maxhp)}},
 {id:'quen',ic:'✖',name:'KÝ ỨC ĐỎ · QUÊN',desc:'+40% xu cuối hợp đồng, nhưng dị thể dai hơn 15%',mem:'Một cái tên viết trên tường, đã bị sơn đè.',who:'???',tier:'do',on:()=>{K.coinMul*=1.4;K.ehp*=1.15}}
];
function revealed(){try{return !!globalThis.Q4S&&Q4S.flag('ten')}catch(e){return false}}
function pool(){return PERKS.filter(p=>(p.only==null||p.only===active)&&!(K.picks[p.id]&&(p.tier!=='thuong'||K.picks[p.id]>=3)))}
function roll(){const list=pool(),out=[];const cursed=(LD.completed||0)>=2&&Math.random()<.22;
 const w=p=>p.tier==='hiem'?1:p.tier==='do'?0:2.2;
 while(out.length<(cursed?2:3)&&out.length<list.length){let tot=0;const cand=list.filter(p=>!out.includes(p)&&p.tier!=='do');for(const p of cand)tot+=w(p);let r=Math.random()*tot;let pick=cand[0];for(const p of cand){if((r-=w(p))<0){pick=p;break}}if(!pick)break;out.push(pick)}
 if(cursed){const red=list.filter(p=>p.tier==='do'&&!out.includes(p));if(red.length)out.splice(Math.floor(Math.random()*3),0,red[Math.floor(Math.random()*red.length)])}
 return out.slice(0,3)}
function reset(){Object.assign(K,{picks:{},crit:0,dr:1,regen:0,energy:0,dash:false,magnet:1,evo:0,evoT:0,first:false,boom:0,shield:false,vamp:false,splash:false,frost:false,coinMul:1,coinAdd:0,ehp:1,pending:false,offer:null,after:null})}
// độ dai dị thể theo tiến trình (nhẹ) × ký ức đỏ QUÊN
globalThis.q4Scale=function(){const done=LD?.completed||0;return (done===0?.8:1+Math.min(.42,done*.03))*K.ehp};

// ---------- Bảng chọn ----------
function build(){if(K.el)return K.el;const el=document.createElement('div');el.id='a5perk';el.className='hidden';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','memoryTitle70');el.setAttribute('aria-describedby','memoryLead70');($('viewport')||document.body).appendChild(el);K.el=el;return el}
// Context for the existing rolls, without altering odds, power or saved progression.
const pairings=[
 ['nhipdoi','maunong','Thêm cơ hội chí mạng khi đánh nhanh'],
 ['aomua','dasat','Giữ máu sau khi tăng giới hạn'],
 ['satnung','denpin','Dồn sát thương vào đòn mở đầu'],
 ['aomua','no','Bù phần máu tối đa bị mất'],
 ['deplao','giosong','Đổi vị trí nhanh hơn giữa hai lần lướt'],
 ['radio','nhipdoi','Hồi năng lượng để giữ nhịp đánh'],
 ['nhipdoi','trangkhuyet','Tăng số lần có thể đóng băng'],
 ['nhipdoi','moisang','Sớm đến đòn thứ ba hồi máu'],
 ['phimam','kimthu','Đánh vào nhóm dị thể tụ gần nhau']
];
function perkHint(p,stack){
 const match=pairings.find(pair=>pair[0]===p.id&&K.picks[pair[1]]||pair[1]===p.id&&K.picks[pair[0]]);
 if(match){
  const other=PERKS.find(x=>x.id===(match[0]===p.id?match[1]:match[0]));
  return 'HỢP VỚI '+other.name+' · '+match[2];
 }
 if(p.tier==='do')return 'ĐÁNH ĐỔI · Có tác dụng phụ';
 if(stack)return 'ĐANG CÓ · Tăng lên bậc '+(stack+1);
 if(p.only!=null)return 'RIÊNG CHO '+chars[p.only].name;
 if(P()?.hp<P()?.maxhp*.4&&['comsuon','aomua'].includes(p.id))return 'HỒI PHỤC · Máu đang thấp';
 return p.tier==='hiem'?'KÝ ỨC HIẾM':'KÝ ỨC THƯỜNG';
}

// The face of a memory describes the choice. The optional reverse carries its story.
const effects={
 maunong:'+10% chí mạng · ×1,6',
 nhipdoi:'+15% tốc độ đánh',aomua:'+25 HP tối đa · Hồi 25 HP',
 comsuon:'Hồi 1 HP mỗi 2 giây',dasat:'Giảm 15% sát thương nhận',
 deplao:'+12% tốc chạy',giosong:'Lướt hoàn 8 EN · −25% thời gian hồi',
 radio:'+35% hồi năng lượng',binam:'Tầm hút hộp máu và tinh thể ×2,2',
 timdap:'Tích lực +35% · Biến hình lâu hơn 3 giây',
 denpin:'+50% đòn đầu lên mỗi quái',kimthu:'Hạ quái, nổ lan 14 sát thương',
 dacuoi:'Chặn 1 đòn mỗi ải',moisang:'Đòn thứ 3 hút 4 HP mỗi quái',
 phimam:'Đạn ảnh nổ lan 40% sát thương',trangkhuyet:'Mũi tên có 22% cơ hội đóng băng',
 tienle:'Thắng kèo, thêm 10% xu',
 no:'+35% sát thương',quen:'+40% xu cuối kèo'
};
const risks={no:'−20 HP tối đa',quen:'Quái thêm 15% máu'};
function cardHTML(p,i){
 const st=K.picks[p.id]||0,bonus=effects[p.id]||p.desc,risk=risks[p.id];
 const label=p.name+(st?' ×'+(st+1):'');
 const tag=risk?'Đánh đổi':p.tier==='hiem'?'Hiếm':'';
 return '<button type="button" class="a5card t-'+p.tier+'" id="a5pick'+i+'" aria-keyshortcuts="'+(i+1)+'" aria-label="Chọn '+ESC([label,tag,bonus,risk].filter(Boolean).join(' · '))+'">'+
   '<span class="a5key" aria-hidden="true">'+(i+1)+'</span><span class="a5ic" aria-hidden="true">'+p.ic+'</span>'+
   '<b>'+ESC(label)+'</b><span class="a5desc">'+ESC(bonus)+'</span>'+
   (risk?'<span class="risk70">'+ESC(risk)+'</span>':'')+
   (p.tier==='hiem'?'<span class="rare70">HIẾM</span>':'')+'</button>';
}
function notes(list){
 const held=Object.keys(K.picks).map(id=>{
  const p=PERKS.find(x=>x.id===id);return ESC(p.name)+(K.picks[id]>1?' ×'+K.picks[id]:'');
 });
 const openNames=revealed();
 return '<details class="notes70"><summary>Chuyện trong hẻm'+(held.length?' · Đang mang '+held.length+' món':'')+'</summary>'+
  (held.length?'<div class="a5have">'+held.join(' · ')+'</div>':'')+
  list.map(p=>'<div class="line70"><b>'+ESC(p.name)+'</b> · '+ESC(perkHint(p,K.picks[p.id]||0))+
    '<p>“'+ESC(p.mem)+'”'+(openNames?' — '+ESC(p.who):'')+'</p></div>').join('')+'</details>';
}
function offer(after){if(K.pending)return;const list=roll();if(!list.length){if(after)after();return}
 K.pending=true;K.offer=list;K.after=after||null;const el=build();clearKeys();mode='perk';
 const lead=list.some(p=>p.tier==='do')?'Lựa một món tới hết kèo. Thẻ đỏ có giá đó nghen!':'Lựa một món xài tới hết kèo.';
 el.innerHTML='<div class="a5perkBox"><h2 id="memoryTitle70">KÝ ỨC KẾT TINH</h2>'+
  '<p id="memoryLead70" class="a5perkLead">'+lead+'</p><div class="a5cards">'+
  list.map(cardHTML).join('')+'</div>'+notes(list)+'</div>';
 el.classList.remove('hidden');list.forEach((p,i)=>{const b=document.getElementById('a5pick'+i);if(b)b.onclick=()=>choose(i)});
 try{if(globalThis.Q4J&&!Q4J.seen().perk){Q4J.hint('perk')}}catch(e){}
 try{sound(520,.18,'sine',.04);setTimeout(()=>sound(780,.22,'sine',.03),120)}catch(e){}
}
function choose(i){if(!K.pending||!K.offer)return;const p=K.offer[i];if(!p)return;K.pending=false;K.offer=null;
 try{p.on()}catch(e){}K.picks[p.id]=(K.picks[p.id]||0)+1;if(K.el)K.el.classList.add('hidden');mode='play';clearKeys();
 try{toast('KÝ ỨC · '+p.name);ring(player.x,player.y,p.tier==='do'?'#ff5a5a':'#e9ffb0',80,.5);burst(player.x,player.y,p.tier==='do'?'#ff5a6a':'#ffe9b0',20)}catch(e){}
 const a=K.after;K.after=null;if(a)a();}
document.addEventListener('keydown',e=>{if(mode!=='perk'||!K.pending||e.repeat)return;const n=+e.key;if(n>=1&&n<=3){e.preventDefault();choose(n-1)}});

// ---------- Mốc mở bảng ----------
if(typeof Q4!=='undefined')Q4.onEnter.push((s,i)=>{
 if(ldContract!==K.contract){K.contract=ldContract;reset();
 }
 if(K.shield)shield=Math.max(shield,4);
});
const _adv=q4Advance;
// 7.8.2: bỏ màn chọn Ký ức giữa các ải (theo yêu cầu chủ dự án); qua ải đi thẳng.
q4Advance=function(){if(K.pending)return;return _adv()};

// ---------- Hiệu ứng ----------
const _hurt=hurt;hurt=function(n){return _hurt(n*K.dr)};
const _gain=gainCharge;gainCharge=function(v){return _gain(v*(1+K.evo))};
const _over=overload;overload=function(){const b=over;_over();if(b<=0&&over>0&&K.evoT)over+=K.evoT};
const _dash=dash;
dash=function(){const cd=dashCD,c=P();_dash();if(K.dash&&c&&dashCD>cd){c.energy=Math.min(100,c.energy+8);dashCD*=.75}};
const _hit=hitEnemy;
hitEnemy=function(e,n,own=true){
 if(!e||e.dead)return _hit(e,n,own);
 if(own&&K.first&&!e.k1){n*=1.5;e.k1=1}
 const fin=!!(globalThis.Q4J&&Q4J.state.fin);
 _hit(e,n,own);
 if(own&&K.vamp&&fin&&active===0){const c=P();c.hp=Math.min(c.maxhp,c.hp+4)}
 if(own&&K.frost&&active===2&&!e.dead&&Math.random()<.22){e.frozen=Math.max(e.frozen||0,1.4);e.stun=Math.max(e.stun||0,1.4)}
 if(own&&K.splash&&active===1&&!K.inSplash){K.inSplash=true;try{for(const o of enemies)if(o!==e&&!o.dead&&dist(o,e)<58)hitEnemy(o,n*.4,false)}finally{K.inSplash=false}}
 if(e.dead&&own&&K.boom&&!K.inBoom){K.inBoom=true;try{ring(e.x,e.y,'#ffb86a',70,.3);for(const o of enemies)if(!o.dead&&dist(o,e)<75)hitEnemy(o,14*K.boom,false)}finally{K.inBoom=false}}
};
const _upd=update;update=function(dt){_upd(dt);if(mode!=='play'||!player)return;const c=P();if(!c)return;if(K.regen&&c.hp>0)c.hp=Math.min(c.maxhp,c.hp+K.regen*dt);if(K.energy)c.energy=Math.min(100,c.energy+dt*18*K.energy)};
const _done=ldComplete;ldComplete=function(win){const was=ldRewarded;_done(win);if(win&&ldRewarded&&!was&&(K.coinAdd||K.coinMul>1)){const extra=Math.round((ldContract?.coins||0)*(K.coinMul-1))+K.coinAdd;if(extra>0){LD.coins+=extra;ldSave();try{const pf=$('dialog').querySelector('.ldProfile');if(pf)pf.outerHTML=ldProfile()}catch(e){}try{const h=document.querySelector('#dialog .a5grade .a5gradeR');if(h)h.insertAdjacentHTML('beforeend','<span class="a5bonus">Ký ức mang về: +'+extra+' xu</span>')}catch(e){}}}};
// Danh sách ký ức trong bảng tạm dừng
const _pause=pause;pause=function(){_pause.apply(this,arguments);try{if(mode!=='pause')return;const ids=Object.keys(K.picks);if(!ids.length)return;const d=$('dialog');const h=d&&d.querySelector('h2');if(h)h.insertAdjacentHTML('afterend','<div class="a5have">KÝ ỨC ĐANG MANG: '+ids.map(id=>{const p=PERKS.find(x=>x.id===id);return ESC(p.name)+(K.picks[id]>1?' ×'+K.picks[id]:'')}).join(' · ')+'</div>')}catch(e){}};
globalThis.Q4K.api={PERKS,offer,choose,reset,roll};
})();
