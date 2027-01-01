// 14.8.0 · Chuyện riêng của điện thoại: vuốt mép, âm thanh ngủ quên, tắt tiếng,
// màn hình tự tắt và giữ chỗ lưu. Không đụng luật chơi hay số liệu nào.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(typeof window==='undefined'||window!==window.top)return;
 const KEY='q444-tat-tieng-v1',box=()=>G.Q98Save?.local||localStorage;
 const playing=()=>typeof mode!=='undefined'&&mode==='play'||!!G.Q444StreetHub?.active;

 // 1. Ngón cái đặt cần lái sát mép không được thành cú vuốt "trở lại trang".
 //    Chỉ chặn trên mặt sân và cần lái, không bao giờ chặn nút bấm.
 const EDGE=20,FIELD='#u4pad,#doStick,#game,#doCanvas';
 D.addEventListener('touchstart',e=>{
  if(!e.cancelable||e.touches.length!==1||!playing())return;
  const x=e.touches[0].clientX,el=e.target;
  if(x>EDGE&&x<innerWidth-EDGE||!el?.closest?.(FIELD)||el.closest('button,a,input,textarea,[role="dialog"]'))return;
  e.preventDefault();
 },{capture:true,passive:false});

 // 2. Nhớ nút tắt tiếng cho lần mở sau (theo máy, không theo tài khoản).
 if(typeof toggleMute==='function'){
  const old=toggleMute;
  toggleMute=function(){const r=old.apply(this,arguments);try{mute?box().setItem(KEY,'1'):box().removeItem(KEY)}catch{}return r};
  const b=D.getElementById('mute');if(b)b.onclick=toggleMute;
  let kept=false;try{kept=box().getItem(KEY)==='1'}catch{}
  if(kept&&!mute)toggleMute();
 }

 // 3. iOS đôi khi báo "đang chạy" nhưng đồng hồ âm thanh đứng yên sau khi
 //    chuyển ứng dụng. Chạm đầu tiên kiểm lại; đứng thật thì đánh thức.
 let check=0;
 const engines=()=>{const list=[G.Q4Music?._M?.ctx];try{list.push(ac)}catch{}return [...new Set(list)].filter(c=>c?.state==='running')};
 D.addEventListener('visibilitychange',()=>{if(!D.hidden)check=2;else drop()});
 addEventListener('pageshow',e=>{if(e.persisted)check=2});
 function listen(){
  if(!check||mute)return;check--;
  for(const c of engines()){
   const at=c.currentTime;
   setTimeout(()=>{if(!D.hidden&&c.state==='running'&&c.currentTime===at)c.suspend().then(()=>c.resume()).catch(()=>{})},300);
  }
 }

 // 4. Giữ màn hình sáng ba phút sau lần chạm cuối, đủ đọc thoại và xem cảnh.
 let lock=null,asking=false,timer=0;
 function drop(){clearTimeout(timer);const l=lock;lock=null;l?.release?.().catch(()=>{})}
 function bright(){
  if(!navigator.wakeLock||D.hidden)return;
  clearTimeout(timer);timer=setTimeout(drop,180000);
  if(lock||asking)return;asking=true;
  navigator.wakeLock.request('screen').then(l=>{
   if(D.hidden){l.release().catch(()=>{});return}
   lock=l;l.addEventListener('release',()=>{if(lock===l)lock=null});
  }).catch(()=>{}).finally(()=>{asking=false});
 }

 // 5. Xin trình duyệt giữ bản lưu. Firefox hỏi bằng hộp thoại nên bỏ qua.
 let asked=/Firefox|FxiOS/.test(navigator.userAgent);
 function keep(){
  if(asked)return;asked=true;
  try{navigator.storage?.persisted?.().then(ok=>ok||navigator.storage.persist?.()).catch(()=>{})}catch{}
 }
 D.addEventListener('pointerup',e=>{if(!e.isTrusted)return;listen();bright();keep()},{capture:true,passive:true});
 G.QIphone1479=Object.freeze({get lock(){return !!lock},get check(){return check},KEY});
})();
