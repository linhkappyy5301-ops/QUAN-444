// 13.2 · Tiếng nhảy và tiếng đánh làm bằng ZzFX (zzfx.js, giấy phép MIT).
// Nhảy: thay tiếng bíp cũ. Đánh trúng, hạ quái, chạm đất: thêm một lớp ngắn dưới tiếng đang có.
// Dùng chung loa và nút tắt tiếng của game. Cảnh Ngày 29 chỉ có một tiếng đánh nên không thêm gì.
(()=>{
 'use strict';
 const G=globalThis,D=document,S=G.Q59Sound,KEY='q444-zzfx-v1';
 if(!G.zzfxG||!S||typeof jump!=='function')return;
 let bat=true;try{bat=localStorage.getItem(KEY)!=='0'}catch{}
 // [độ to, độ lệch cao độ, tham số ZzFX]
 const BO={
  nhay:[.34,.05,[1,0,170,.006,.03,.09,1,1.5,7,-.5,,,,,,,,.7,.02]],
  nhay2:[.32,.05,[1,0,250,.004,.03,.11,1,1.5,10,-.6,110,.035,,,,,,.7,.02]],
  dat:[.20,.10,[1,0,78,.002,.012,.09,4,1.4,-1.5,,,,,1.6,,,,.6,.02,,-900]],
  trung:[.22,.12,[1,0,210,.001,.012,.07,4,1.8,-5,.2,,,,1.4,,.08,,.7,.02]],
  manh:[.30,.08,[1,0,130,.001,.03,.13,4,1.7,-3,.1,,,,1.8,,.12,,.7,.03]],
  ha:[.30,.08,[1,0,96,.002,.05,.22,3,1.5,-1.2,,,,,1.1,,.1,,.6,.05]]
 };
 const kho=new Map(),luc=new Map();let hat=0x39444;
 const le=()=>{hat^=hat<<13;hat^=hat>>>17;hat^=hat<<5;return (hat>>>0)/4294967296};
 const loa=()=>{const m=G.Q4Music?._M?.ctx;return m?.state==='running'?m:typeof ac==='undefined'?null:ac};
 function keu(ten,x,nghi=.05){
  const c=loa();if(!bat||!c||c.state!=='running'||typeof mute!=='undefined'&&mute||D.hidden||D.querySelector('.canh37'))return false;
  if(c.currentTime-(luc.get(ten)??-9)<nghi)return true;luc.set(ten,c.currentTime);
  const [to,lech,p]=BO[ten];let b=kho.get(ten);
  if(!b||b.c!==c){const a=G.zzfxG(...p),f=c.createBuffer(1,a.length,44100);f.getChannelData(0).set(a);b={c,f};kho.set(ten,b)}
  const s=c.createBufferSource(),g=c.createGain();s.buffer=b.f;s.playbackRate.value=1+lech*(le()*2-1);g.gain.value=to;s.connect(g);
  let ra=g;if(c.createStereoPanner&&Number.isFinite(x)&&typeof player!=='undefined'&&player){ra=c.createStereoPanner();ra.pan.value=Math.max(-.6,Math.min(.6,(x-player.x)/420));g.connect(ra)}
  ra.connect(c.destination);s.onended=()=>{g.disconnect();ra.disconnect()};s.start();return true;
 }
 // Nhảy: chỉ bỏ tiếng bíp 280 Hz khi tiếng mới thật sự kêu được.
 let dangNhay=false;const kc=sound;sound=function(f){if(dangNhay&&f===280)return;return kc.apply(this,arguments)};
 const nhayCu=jump;jump=function(){
  const truoc=player?.jumps||0;dangNhay=mode==='play'&&truoc<2&&keu(truoc?'nhay2':'nhay',NaN,.03);
  try{return nhayCu.apply(this,arguments)}finally{dangNhay=false}
 };
 const choi=S.play;S.play=function(e,i,o){
  const r=choi.apply(this,arguments);
  try{if(e==='hit')keu(o?.strong?'manh':'trung',o?.x,.06);else if(e==='land')keu('dat',NaN,.14)}catch{}
  return r;
 };
 if(typeof hitEnemy==='function'){const cu=hitEnemy;hitEnemy=function(e){const song=e&&!e.dead,r=cu.apply(this,arguments);try{if(song&&(e.dead||e.hp<=0))keu('ha',e.x,.08)}catch{}return r}}
 // Công tắc
 const f=D.querySelector('#settings57 .musicLevel63');
 if(f){const l=D.createElement('label');l.innerHTML='<span><b>Tiếng nhảy, tiếng đánh mới</b><small>Tắt để nghe lại tiếng cũ.</small></span><input type="checkbox" role="switch" id="toggle-zzfx">';f.before(l);
  const o=l.querySelector('input');o.checked=bat;o.onchange=()=>{bat=o.checked;try{localStorage.setItem(KEY,bat?'1':'0')}catch{}}}
 G.Q39Tieng={BO,keu,get bat(){return bat}};
})();
