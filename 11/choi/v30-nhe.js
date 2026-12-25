// 11.1 · Chạy nhẹ. Loads before the engine.
// 1) HUD modules rewrite the same words every frame. An identical write still
//    invalidates style across 140 sheets, so skip it at the source.
// 2) When a device cannot hold the frame rate, step the canvas resolution down,
//    then back up once there is headroom. Rules, hitboxes and layout never change.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 const own=(o,k)=>Object.getOwnPropertyDescriptor(o,k);
 const text=own(Node.prototype,'textContent');
 Object.defineProperty(Node.prototype,'textContent',{...text,set(v){
  if(this.nodeType===1){
   const a=this.firstChild;
   if(a&&a===this.lastChild&&a.nodeType===3&&v!=null&&a.data===String(v))return;
   if(!a&&(v===''||v==null))return;
  }
  text.set.call(this,v);
 }});
 for(const k of ['hidden','disabled']){
  for(const P of [HTMLElement.prototype,HTMLButtonElement.prototype]){
   const d=own(P,k);if(!d?.set)continue;
   Object.defineProperty(P,k,{...d,set(v){if(typeof v==='boolean'&&d.get.call(this)===v)return;d.set.call(this,v)}});
  }
 }
 const setAttribute=Element.prototype.setAttribute;
 Element.prototype.setAttribute=function(k,v){
  if(this.getAttribute(k)===String(v)&&k!=='src'&&k!=='href')return;
  return setAttribute.call(this,k,v);
 };
 for(const [k,want] of [['add',true],['remove',false]]){
  const f=DOMTokenList.prototype[k];
  DOMTokenList.prototype[k]=function(...t){if(t.every(x=>this.contains(x)===want))return;return f.apply(this,t)};
 }
 const toggle=DOMTokenList.prototype.toggle;
 DOMTokenList.prototype.toggle=function(k,force){
  if(force!==undefined&&this.contains(k)===!!force)return !!force;
  return toggle.apply(this,arguments);
 };

 // 13.7 · Trả bộ nhớ của tấm vẽ phụ ngay khi bỏ. iPhone giữ tấm cũ rất lâu, đi vài khu là đầy rồi tự nạp lại trang.
 // Để 1x1 chứ không để 0: lỡ còn ai cầm thì cũng không báo lỗi.
 G.Q37Nha=(...tam)=>{for(const c of tam)if(c?.getContext&&!c.isConnected)c.width=c.height=1};

 // Costume art must never stay blank because one request was dropped.
 // Three tries with a widening gap, then report failure once.
 G.Q30Img=(im,src,tries=3)=>new Promise(done=>{
  let n=0;
  const go=()=>{im.src=n?src+(src.includes('?')?'&':'?')+'lai='+n:src};
  im.onload=()=>done(true);
  im.onerror=()=>{if(++n<tries)setTimeout(go,500*3**(n-1));else done(false)};
  go();
 });
 // The older costume sheets are only a spare set. Fetch them if the current
 // print cannot load at all, instead of on every visit.
 let spare;const asked=new Promise(go=>{spare=go});
 G.Q30Spare={need:()=>spare(true),skip:()=>spare(false),asked};

 // 11.4.1 · Màn điện thoại vẽ theo mật độ điểm ảnh thật (trước đây chỉ 1 điểm cho 2-3 điểm màn hình nên nhìn mờ).
 // Máy yếu thì hạ từng nấc, nhưng không bao giờ dưới nét gốc và không nhớ sang lần chơi sau.
 // Chế độ tiết kiệm pin khóa 30 hình/giây: hạ nét không giúp gì, nên hạ thử một nấc mà không nhanh hơn thì trả lại.
 const steps=[1,.84,.7];
 let level=0,slow=0,fast=0,last=0,since=0,frames=0,sum=0,before=0,capped=false;
 try{localStorage.removeItem('q444-net-v30')}catch{}
 function change(n){
  level=n;slow=fast=0;since=performance.now();
  if(typeof u4Fit==='function')u4Fit();
 }
 function watch(ms){
  requestAnimationFrame(watch);
  const dt=ms-last;last=ms;
  if(G.Q38Sang?.on&&G.Q38Sang.ban||D.hidden||typeof mode!=='string'||mode!=='play'||dt>400||dt<=0){frames=sum=0;return}
  frames++;sum+=dt;
  if(sum<1500)return;
  const mean=sum/frames;frames=sum=0;
  if(ms-since<2500)return;
  if(before){
   // Vừa hạ một nấc: có nhanh hơn thật không?
   const helped=mean<before*.93;before=0;
   if(!helped){capped=true;change(level-1);return}
  }
  if(mean>25&&!capped){slow++;fast=0;if(slow>=2&&level<2){before=mean;change(level+1)}}
  else if(mean<18.5){fast++;slow=0;if(fast>=6&&level>0)change(level-1)}
  else slow=fast=0;
 }
 requestAnimationFrame(watch);
 G.Q30Light={get scale(){return steps[level]},get level(){return level},set:change};
})();
