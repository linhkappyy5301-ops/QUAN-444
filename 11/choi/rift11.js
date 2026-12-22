/* 11.0 — rift chapter. Actual game runtimes; no preview writes to the main ledger. */
(()=>{
'use strict';
if(window.top!==window||!window.Q25Campaign)return;
const G=window,D=document,ls=Q98Save.local,key='qt444-rift11';
let data;try{data=JSON.parse(ls.getItem(key)||'null')}catch{}
const s=data?.v===1?data:{v:1,rescued:false,low:false,chase:false,done:false};
const save=()=>ls.setItem(key,JSON.stringify(s));
const urls={duy:'../di-ban-cu/index.html',moc:'../di-ban-cu/index.html',old:'../di-ban-cu/index.html',low:'../low-poly/index.html',poly:'../low-poly/index.html'};
const dlg=D.createElement('dialog');dlg.id='rift11';dlg.style.cssText='color:#f3e8c5;background:#1b1d1a;border:2px solid #735646;padding:0;max-width:100%;max-height:100%;width:min(680px,95vw);box-shadow:0 0 36px #000';D.body.append(dlg);
const css=D.createElement('style');css.textContent='#rift11::backdrop{background:#0a1011dd}#rift11 section{padding:clamp(14px,4vw,32px);font-family:BangDo444,sans-serif}#rift11 h2{font-family:ButDe444,sans-serif;color:#e8ac79;font-size:clamp(25px,5vw,42px);margin:.4em 0}#rift11 p{line-height:1.6;font-size:clamp(15px,2.8vw,19px)}#rift11 small{color:#abcc83}#rift11 footer{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}#rift11 button{font:inherit;color:#fff1cc;background:#543426;border:1px solid #b38561;min-height:44px;padding:9px 14px;cursor:pointer}#rift11[data-frame]{width:100vw!important;height:100dvh;max-width:none!important;max-height:none!important;margin:0;border:0;overflow:hidden}#rift11 iframe{width:100%;height:100%;border:0;display:block}#rift11 .riftExit{position:absolute;top:max(4px,env(safe-area-inset-top));right:max(6px,env(safe-area-inset-right));z-index:9;font-size:13px;min-height:34px;padding:5px 8px}';D.head.append(css);
let f=null,listener=null,music=null,oldMuted=null,audio=null,resumeAudio=false;
const close=()=>{if(listener)G.removeEventListener('message',listener);listener=null;if(f){f.remove();f=null}if(music)music.muted=oldMuted;if(resumeAudio&&audio?.state==='suspended')audio.resume().catch(()=>{});music=audio=null;resumeAudio=false;delete dlg.dataset.frame;if(dlg.open)dlg.close();dlg.replaceChildren();G.clearKeys?.()};
const show=()=>{(D.fullscreenElement||D.body).append(dlg);if(!dlg.open)dlg.showModal()};
function panel(title,paragraph,buttons){
 close();const sec=D.createElement('section');sec.innerHTML='<small>QUẬN 444 · 11.0</small><h2></h2><p></p><footer></footer>';sec.querySelector('h2').textContent=title;sec.querySelector('p').textContent=paragraph;
 for(const [label,fn] of buttons){const b=D.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{close();fn()};sec.querySelector('footer').append(b)}
 dlg.append(sec);dlg.oncancel=e=>{e.preventDefault();close()};show();
}
function talk(lines,done,idx=0,abort=()=>{}){const [who,l]=lines[idx];panel(who,l,[[idx===lines.length-1?'Tiếp tục':'Câu tiếp',()=>idx===lines.length-1?done():talk(lines,done,idx+1,abort)],['Về đảo',abort]])}
function enter(kind,done,back){
 close();dlg.dataset.frame='';f=D.createElement('iframe');f.title=kind==='low'||kind==='poly'?'Quận 444 Low Poly':'Quận 444 giao diện cũ';f.allow='fullscreen; autoplay';f.q11stage=kind;
 const b=D.createElement('button');b.type='button';b.className='riftExit';b.textContent='↩ Cổng về';b.onclick=()=>{close();back?.()};dlg.append(f,b);
 music=D.getElementById('music');if(music){oldMuted=music.muted;music.muted=true}audio=G.Q4Music?._M?.ctx;resumeAudio=audio?.state==='running';if(resumeAudio)audio.suspend().catch(()=>{});
 listener=e=>{if(e.origin!==location.origin||e.source!==f?.contentWindow||e.data?.channel!=='q11'||e.data.stage!==kind||typeof e.data.won!=='boolean')return;const won=e.data.won;close();if(won)done?.();else panel('Đứt mạch','Trận chưa kết thúc. Tiến độ và phần thưởng trước đó vẫn còn.',[['Đánh lại',()=>enter(kind,done,back)],['Trở lại',()=>back?.()]])};
 G.addEventListener('message',listener);dlg.oncancel=e=>{e.preventDefault();b.click()};show();f.src=new URL(urls[kind],D.baseURI).href;
}
const lines=[
 ['Phương Linh','Anh Duy, nhìn kìa. Tòa nhà thấp mà người đứng kế nó cao bằng cả cửa. Sao mỗi thứ lại một kiểu vậy?'],
 ['Anh Dũng','Tụi nó như bị nhồi vô chung một chỗ, không ai chỉnh lại hết. Để tao hỏi thử người này.'],
 ['Cư dân','Quận 444 luôn tốt lên.'],
 ['Anh Dũng','Bến tàu ở đâu, chú?'],
 ['Cư dân','Quận 444 luôn tốt lên.'],
 ['Phương Linh','Có ai ở đây biết mình đang sống không?'],
 ['Cư dân','Quận 444 luôn tốt lên.'],
 ['QUÁI! lêDUY Dị Bản','Mấy đứa còn tưởng mình cứu được cả quận hả? Tao từng tin y chang mày. Hồi đó tao cũng được gọi là Anh Hùng. Rồi nó bỏ cái thế giới này, bỏ luôn tụi tao.'],
 ['QUÁI! lêDUY Dị Bản','Mày muốn học hả? Học cách nghe đồng đội nói. Đừng có tưởng mình tao gánh nổi hết. Còn đứa nhỏ núp sau đống áo mưa, đem nó đi giùm tao.'],
 ['Mắt Xanh','Bản thể lỗi. Nhân tính không còn cần thiết. Đồng bộ lại.'],
 ['Phương Linh','Anh Duy! Mắt nó tắt rồi. Cẩn thận, nó đang thay hình liên tục!']
];
function begin(next,trial=false){talk(lines,()=>enter('duy',()=>{if(!trial){s.rescued=true;save()}talk([['Bé Hồng','Đừng bỏ bé lại nha…'],['Anh Dũng','Đi với tụi anh. Mấy bữa nữa giúp tụi anh vài kèo, rồi vô đội nghen.'],['QUÁI! lêDUY','Cái áo Anh Hùng đó… Tao sẽ mang lời của mày về.']],next)},()=>{}))}
function low(next,trial=false,abort=()=>{}){talk([['Mắt Xanh','Đây là bản thể cấp tiến. Dữ liệu cư dân chuẩn bị hấp thụ.'],['Phương Linh','Ở đây người ta còn biết sợ. Anh Duy, cứu họ trước!'],['Anh Dũng','Cứu đủ ba người rồi tới gần từng người, bấm Bưng / F để huy động họ cắt sóng Mắt Xanh. Khi ngắt đủ ba tín hiệu, Bảy Móc mới xuất hiện.']],()=>enter('low',()=>{if(!trial){s.low=true;save()}talk([['QUÁI! lêDUY','Bảy Móc! Đứng lại!'],['Anh Dũng','Mặt đường nứt rồi! Nó kéo Duy qua lại thế giới màu HD!']],next,0,abort)},abort),0,abort)}
function chase(next,trial=false,abort=()=>{}){talk([['QUÁI! lêDUY','Cái vết rách lại mở rồi. Bảy Móc chưa thoát được đâu!'],['Phương Linh','Khoan! Đừng có lao theo một mình. Ba đứa đi chung!']],()=>enter('moc',()=>{if(!trial){s.chase=true;save()}talk([['Anh Dũng','Cả hai lọt lại Hẻm Trên Cao. Duy, coi chừng cái lan can!']],next,0,abort)},abort),0,abort)}
function finish(){if(s.rescued&&s.low&&s.chase){s.done=true;save();G.Q25Awards.grantHero11();G.Q14Open?.tip?.('Đã nhận trang phục Anh Hùng · Rách Dị Bản')}}
function replayForOldSave(){const go=()=>{if(!G.Q14Gate.preview(won=>{if(won)chase(()=>{finish();portal()});else portal()}))portal()};begin(()=>low(go))}
function portal(){if(!G.Q25Campaign.watched())return;panel('Dị bản','Hai thế giới vẫn tồn tại. Đi qua cổng để khám phá, dùng cổng về ở góc màn hình. Tiến độ mỗi bản được tách riêng.',[...(s.done?[]:[['Chơi tuyến Rách Dị Bản',replayForOldSave]]),['Dị bản cũ',()=>enter('old',null,portal)],['Low Poly',()=>enter('poly',null,portal)],['Về đảo',()=>{}]])}
function preview(){panel('Thử cảnh · Rách Dị Bản','Thử trực tiếp hai engine và trận QUÁI! lêDUY Dị Bản. Thử cảnh không mở nhân vật, áo hoặc kết thúc.',[['QUÁI! lêDUY Dị Bản S+',()=>begin(preview,true)],['Low Poly',()=>low(preview,true)],['Bảy Móc · bản cũ',()=>chase(preview,true)],['Dạo bản cũ',()=>enter('old',null,preview)],['Về menu',()=>{}]])}
G.Q11=Object.freeze({rescued:()=>s.rescued,lowDone:()=>s.low,chaseDone:()=>s.chase,complete:()=>s.done,begin,low,chase,finish,open:portal,preview});
if(s.done)G.Q25Awards.grantHero11();
const nav=D.getElementById('nav57'),prefs=D.getElementById('prefs57');
if(nav&&prefs){const b=D.createElement('button');b.type='button';b.id='rift11Open';b.textContent='DỊ BẢN';b.style.cssText='font:inherit;color:#e8cd9a;border:1px solid #81644b;background:#34231b;padding:8px;min-height:40px';b.onclick=()=>{if(mode==='menu')portal()};const show30=()=>{b.style.display=G.Q25Campaign.watched()?'':'none'};show30();const menu30=menu;menu=function(){const r=menu30.apply(this,arguments);show30();return r};nav.insertBefore(b,prefs);const transfer=D.createElement('button');transfer.type='button';transfer.textContent='CHUYỂN SAVE';transfer.style.cssText=b.style.cssText;transfer.onclick=()=>G.Q77Acc?.transfer();nav.insertBefore(transfer,prefs)}
})();
