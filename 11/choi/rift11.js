/* 11.0 — rift chapter. Actual game runtimes; no preview writes to the main ledger. */
(()=>{
'use strict';
if(window.top!==window||!window.Q25Campaign)return;
const G=window,D=document,ls=Q98Save.local,key='qt444-rift11';
let data;try{data=JSON.parse(ls.getItem(key)||'null')}catch{}
const s=data?.v===1?data:{v:1,rescued:false,low:false,chase:false,done:false};
const save=()=>ls.setItem(key,JSON.stringify(s));
const urls={copy:'../ban-sao.html?v=1500',duy:'../dau-di-ban.html?v=1500',moc:'../dau-di-ban.html?v=1500',old:'../di-ban-cu/index.html?v=1200',low:'../low-poly/index.html?v=1200',poly:'../low-poly/index.html?v=1200'};
const dlg=D.createElement('dialog');dlg.id='rift11';dlg.style.cssText='color:#f3e8c5;background:#1b1d1a;border:2px solid #735646;padding:0;max-width:100%;max-height:100%;width:min(680px,95vw);box-shadow:0 0 36px #000';D.body.append(dlg);
const css=D.createElement('style');css.textContent='#rift11::backdrop{background:#0a1011dd}#rift11 section{padding:clamp(14px,4vw,32px);font-family:BangDo444,sans-serif}#rift11 h2{font-family:ButDe444,sans-serif;color:#e8ac79;font-size:clamp(25px,5vw,42px);margin:.4em 0}#rift11 p{line-height:1.6;font-size:clamp(15px,2.8vw,19px)}#rift11 small{color:#abcc83}#rift11 footer{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}#rift11 button{font:inherit;color:#fff1cc;background:#543426;border:1px solid #b38561;min-height:44px;padding:9px 14px;cursor:pointer}#rift11[data-frame]{width:100vw!important;height:100dvh;max-width:none!important;max-height:none!important;margin:0;border:0;overflow:hidden}#rift11 iframe{width:100%;height:100%;border:0;display:block}#rift11 .riftExit{position:absolute;top:50%;left:0;z-index:9;font-size:20px;line-height:1;width:44px;min-height:44px;padding:0;border-left:0;border-radius:0 8px 8px 0;opacity:.82}#rift11 .riftExit[hidden]{display:none}#rift11 .rach31{position:absolute;inset:0;z-index:8;overflow:hidden}#rift11 .rach31 i{position:absolute;inset:0;background:#0d1311 radial-gradient(circle at 50% 50%,#2c4a34,#0d1311 62%);transition:transform .56s cubic-bezier(.6,0,.9,.5)}#rift11 .rach31 i:nth-child(1){clip-path:polygon(0 0,54% 0,49% 13%,55% 24%,47% 39%,53% 52%,46% 66%,52% 79%,47% 100%,0 100%)}#rift11 .rach31 i:nth-child(2){clip-path:polygon(100% 0,54.4% 0,49.4% 13%,55.4% 24%,47.4% 39%,53.4% 52%,46.4% 66%,52.4% 79%,47.4% 100%,100% 100%)}#rift11 .rach31{background:#a8f28a}#rift11 .rach31[data-mo]{background:none}#rift11 .rach31[data-mo] i:nth-child(1){transform:translateX(-58%)}#rift11 .rach31[data-mo] i:nth-child(2){transform:translateX(58%)}#rift11 .rach31 b{position:absolute;left:0;right:0;bottom:15%;text-align:center;font:400 clamp(24px,5vw,44px)/1.2 ButDe444,sans-serif;color:#eaf6cf;transition:opacity .2s}#rift11 .rach31[data-mo] b{opacity:0}@media (prefers-reduced-motion:no-preference){#rift11 .rach31:not([data-mo]){animation:rach31 1.1s steps(3) infinite}@keyframes rach31{50%{background:#efffd2}}}';D.head.append(css);
let f=null,music=null,oldMuted=null,audio=null,resumeAudio=false,slow=0;
const close=()=>{clearTimeout(slow);if(f){f.remove();f=null;rest(false)}if(music)music.muted=oldMuted;if(resumeAudio&&audio?.state==='suspended')audio.resume().catch(()=>{});music=audio=null;resumeAudio=false;delete dlg.dataset.frame;if(dlg.open)dlg.close();dlg.replaceChildren();G.clearKeys?.()};
const show=()=>{(D.fullscreenElement||D.body).append(dlg);if(!dlg.open)dlg.showModal()};
function panel(title,paragraph,buttons){
 close();const sec=D.createElement('section');sec.innerHTML='<h2></h2><p></p><footer></footer>';sec.querySelector('h2').textContent=title;sec.querySelector('p').textContent=paragraph;
 for(const [label,fn] of buttons){const b=D.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{close();fn()};sec.querySelector('footer').append(b)}
 if(buttons.length>3)sec.querySelector('footer').className='luoi1500'
 dlg.append(sec);dlg.oncancel=e=>{e.preventDefault();close()};show();
}
// Tiến trình mới nhất của người chơi đi theo vào trận: cấp, đồ, chiêu, trang phục. Linh và Dũng luôn có mặt trong chương này.
function progress(){
 const keep=ls.keys().filter(k=>!/^qt444-(rift11|mvs25)/.test(k)).map(k=>[k,ls.getItem(k)]).filter(([k,v])=>v!=null&&k!=='qt444-living-v1'),now=JSON.parse(JSON.stringify(LD));
 now.roster75={...now.roster75,joined:[...new Set([...(now.roster75?.joined||[]),0,1,2])],main:0};
 keep.push(['qt444-living-v1',JSON.stringify(now)],['q444-chi-duong-v1','{"off":1,"seen":{}}'],['qt444-la-ban991','done'],
  ['qt444-hint-v1',JSON.stringify(Object.fromEntries(['move','attack','dash','warn','scan','evo','support','skill','door','exit','nav','combo','low','perk','story'].map(k=>[k,1])))]);
 return keep;
}
// Hai game chạy chồng nhau dễ hết bộ nhớ trên điện thoại, nên khung vẽ bên ngoài được thu nhỏ trong lúc qua dị bản.
function rest(on){const c=D.getElementById('game');if(!c)return;if(on){if(mode==='menu')c.width=c.height=1}else if(c.width===1)G.u4Fit?.()}
// 11.6: thế giới bên kia gọi thẳng `f.q11post` thay vì postMessage. WebKit (mọi trình duyệt trên iPhone) làm mất
// nơi gửi của tin phát ra từ khung vẽ 3D, nên trước đây tin "đã sẵn sàng" bị coi là của trang lạ và vết rách kẹt mãi.
// Mỗi cổng mở thẳng vào cảnh truyện của thế giới bên kia. Vết rách che màn hình tới khi cảnh đó
// thật sự lên hình, nên người chơi không bao giờ thấy menu hay bài tập của bản cũ.
const WORLD={copy:'QUÁI! lêDUY · Bản sao',duy:'Dị bản cũ',moc:'Dị bản cũ',old:'Dị bản cũ',low:'Dị bản Low Poly',poly:'Dị bản Low Poly'};
function enter(kind,done,back,retry=false){
 close();dlg.dataset.frame='';f=D.createElement('iframe');f.title=WORLD[kind];f.allow='fullscreen; autoplay';f.q11stage=kind;f.q11retry=retry;
 if(kind==='duy'||kind==='moc'||kind==='copy')f.q11save=progress();
 const b=D.createElement('button');b.type='button';b.className='riftExit';b.textContent='↩';b.title='Cổng về';b.setAttribute('aria-label','Cổng về');b.onclick=()=>{close();back?.()};
 const veil=D.createElement('div');veil.className='rach31';if(kind==='copy')veil.style.cssText='background:#121610;animation:none';veil.innerHTML='<i></i><i></i><b></b>';veil.lastChild.textContent=WORLD[kind];
 rest(true);dlg.append(f,veil,b);
 music=D.getElementById('music');if(music){oldMuted=music.muted;music.muted=true}audio=G.Q4Music?._M?.ctx;resumeAudio=audio?.state==='running';if(resumeAudio)audio.suspend().catch(()=>{});
 const here=f,open=()=>{clearTimeout(slow);if(f!==here||!veil.isConnected||veil.dataset.mo!=null)return;veil.dataset.mo='';b.hidden=talking;setTimeout(()=>veil.remove(),620);f.focus({preventScroll:true});f.contentWindow?.focus()};
 const failed=()=>panel(kind==='copy'?'Tín hiệu bản sao bị ngắt':'Vết rách khép lại',kind==='copy'?'Chưa vào được trận. Tiến độ vẫn còn nguyên.':'Chưa qua được thế giới bên kia. Tiến độ vẫn còn nguyên.',[['Thử lại',()=>enter(kind,done,back,retry)],['Trở lại',()=>back?.()]]);
 let talking=false;slow=setTimeout(failed,45000);
 const hear=m=>{
  if(f!==here||m?.stage!==kind)return;
  if(m.ready)return open();
  if(m.fail)return failed();
  // Đang nói chuyện thì cất nút về, nhưng chỉ khi vết rách đã mở. Cảnh đã bắt đầu diễn mà chưa báo sẵn sàng thì tự mở.
  if(typeof m.talk==='boolean'){talking=m.talk;if(veil.dataset.mo!=null)b.hidden=talking;else if(talking){clearTimeout(slow);slow=setTimeout(open,900)}return}
  if(typeof m.won!=='boolean')return;
  close();
  if(m.won)done?.();else panel('Đứt mạch','Trận chưa kết thúc. Tiến độ và phần thưởng trước đó vẫn còn.',[['Đánh lại',()=>enter(kind,done,back,true)],['Trở lại',()=>back?.()]])};
 f.q11post=m=>setTimeout(hear,0,m); // đợi khung kia chạy xong lượt vẽ rồi mới đóng hay mở
 dlg.oncancel=e=>{e.preventDefault();b.click()};show();f.src=new URL(urls[kind],D.baseURI).href;
}
// Lời thoại nằm trong chính thế giới đó: v33-diban.js và low-poly/thoai.js.
function copy(next,abort=()=>{}){enter('copy',next,abort)}
function begin(next,trial=false,abort=()=>{}){enter('duy',()=>{if(!trial){s.rescued=true;save()}next()},abort)}
function low(next,trial=false,abort=()=>{}){enter('low',()=>{if(!trial){s.low=true;save()}next()},abort)}
function chase(next,trial=false,abort=()=>{}){enter('moc',()=>{if(!trial){s.chase=true;save()}next()},abort)}
function finish(){if(s.rescued&&s.low&&s.chase){s.done=true;save();G.Q25Awards.grantHero11();G.Q14Open?.tip?.('Đã nhận trang phục Anh Hùng · Rách Dị Bản')}}
// Thứ tự truyện: thắng Bảy Móc ở Hẻm Trên Cao, hắn xé không gian bỏ chạy → Low Poly → dị bản cũ → hắn lọt lại, đánh dứt điểm.
// Chặng nào đã xong thì bỏ qua, kể cả bản lưu cũ từng đi theo thứ tự khác.
function run(next,abort=()=>{}){
 const go=()=>run(next,abort);
 if(!s.low)return low(go,false,abort);if(!s.rescued)return begin(go,false,abort);if(!s.chase)return chase(go,false,abort);
 next();
}
function hem(){s.hem=true;save()}
// Từ 14.4.4 tuyến này chỉ chơi ở Kho Dị Bản. Thắng Bảy Móc ở Hẻm Trên Cao rồi thì ghi lại, lỡ thoát giữa chừng không phải đánh lại từ đầu.
function replayForOldSave(){
 const go=()=>run(()=>{finish();portal()},portal);
 if(s.hem)return go();
 if(!G.Q14Gate.preview(won=>{if(won){hem();go()}else portal()},true))portal();
}
// Năm cảnh "Đợi ghe" và Ngày 29 đã rời tuyến chính từ 14.4.4; đây là lối vào còn lại (chủ game, 1/1/2027).
function doiGhe(){const ids=['n12','n16','n20','n24','n27'],go=()=>{const id=ids.shift();if(!id||!G.Q36Canh?.play(id,go))portal()};go()}
function ngay29(){const cuoi=()=>{if(!G.Q36Canh.play('n29b',portal))portal()};if(!G.Q36Canh?.play('n29a',()=>{if(!G.Q37Ngay?.play(cuoi))cuoi()}))portal()}
function portal(){if(!G.Q25Campaign.watched())return;panel('Dị bản','Hai thế giới vẫn tồn tại. Đi qua cổng để khám phá, dùng cổng về ở góc màn hình. Tiến độ mỗi bản được tách riêng.',[...(s.done?[]:[['Chơi tuyến Rách Dị Bản',replayForOldSave]]),['Dị bản cũ',()=>enter('old',null,portal)],['Low Poly',()=>enter('poly',null,portal)],['Đợi ghe · 5 cảnh',doiGhe],['Ngày 29',ngay29],['Về đảo',()=>{}]])}
G.Q11=Object.freeze({copy,rescued:()=>s.rescued,lowDone:()=>s.low,chaseDone:()=>s.chase,complete:()=>s.done,hemDone:()=>!!s.hem&&!s.done,hem,run,begin,low,chase,finish,open:portal});
if(s.done)G.Q25Awards.grantHero11();
const nav=D.getElementById('nav57'),prefs=D.getElementById('prefs57');
if(nav&&prefs){const b=D.createElement('button');b.type='button';b.id='rift11Open';b.textContent='KHO DỊ BẢN';b.style.cssText='font:inherit;color:#e8cd9a;border:1px solid #81644b;background:#34231b;padding:8px;min-height:40px';b.onclick=()=>{if(mode==='menu')portal()};const show30=()=>{b.style.display=G.Q25Campaign.watched()?'':'none'};show30();const menu30=menu;menu=function(){const r=menu30.apply(this,arguments);show30();return r};nav.insertBefore(b,prefs);const transfer=D.createElement('button');transfer.type='button';transfer.textContent='CHUYỂN SAVE';transfer.style.cssText=b.style.cssText;transfer.onclick=()=>G.Q77Acc?.transfer();nav.insertBefore(transfer,prefs)}
})();
