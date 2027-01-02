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
 // 13.8 · Nhiều lớp HUD cũ và mới cùng ghi một ô chữ trong một lượt (tên khu ghi "BÃI GIỮ XE" rồi "BÃI GIỮ XE · ẢI 1/3").
 // Mỗi lần đổi qua đổi lại là máy tính lại cả giao diện. Trong một lượt HUD thì giữ lại, cuối lượt mới ghi chữ sau cùng.
 let gom=null;
 const xa=e=>{const v=gom.get(e);gom.delete(e);e.textContent=v};
 G.Q38Hud=f=>function(){
  if(gom)return f.apply(this,arguments);
  gom=new Map();
  try{return f.apply(this,arguments)}finally{const m=gom;gom=null;for(const [e,v] of m)e.textContent=v;nghi.xem()}
 };
 // Ai đụng tới ruột của ô đang giữ thì ghi ngay trước đã, để thứ tự không đổi.
 for(const [P,k] of [[Element.prototype,'append'],[Element.prototype,'replaceChildren'],[Element.prototype,'querySelector'],[Element.prototype,'insertAdjacentHTML'],[Node.prototype,'appendChild'],[Node.prototype,'insertBefore']]){
  const f=P[k];P[k]=function(){if(gom?.has(this))xa(this);return f.apply(this,arguments)};
 }
 {const d=own(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{...d,get(){if(gom?.has(this))xa(this);return d.get.call(this)},set(v){gom?.delete(this);d.set.call(this,v)}})}
 D.addEventListener('DOMContentLoaded',()=>{if(typeof updateHUD==='function')updateHUD=G.Q38Hud(updateHUD)});
 Object.defineProperty(Node.prototype,'textContent',{...text,get(){return gom?.has(this)?gom.get(this):text.get.call(this)},set(v){
  if(gom&&this.nodeType===1&&!this.firstElementChild){gom.set(this,v==null?'':String(v));return}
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

 // 13.8 · Hơn 400 luật CSS kiểu :has() chỉ để trang trí bảng, menu, sổ. Lúc đang đi săn thì các bảng đó đóng, nhưng cứ
 // một thanh máu nhúc nhích là máy dò lại cả trang vì chúng (8 ms trong 16 ms của một khung hình). Đang chơi thì cho
 // các luật đó nghỉ; bất cứ bảng nào sắp mở thì bật lại ngay trước khi bảng hiện, nên hình không đổi.
 const nghi=(()=>{
  let ds=null,dang=false,tu=0;
  const phan=t=>{const a=[];let d=0,k='',q='';for(const c of t){if(q){k+=c;if(c===q)q='';continue}if(c==='"'||c==="'")q=c;else if(c==='('||c==='[')d++;else if(c===')'||c===']')d--;if(c===','&&!d){a.push(k.trim());k=''}else k+=c}a.push(k.trim());return a};
  // Phần luật này chỉ khớp được khi có bảng đang mở?
  // Chỉ xét phần nằm ngoài ngoặc: tên nằm trong :is(...) chỉ là một trong nhiều lựa chọn, còn trong :not(...) thì ngược nghĩa.
  const ranh=x=>{
   let d=0,ngoai='',tay='';const co=[],la=[];
   for(let i=0;i<x.length;i++){const c=x[i];if(c==='('){if(!d){tay=/:(has|is|where)$/.test(ngoai)?'(':''}d++;if(d>1&&tay)tay+=c;continue}if(c===')'){d--;if(!d){if(tay)(ngoai.endsWith(':has')?co:la).push(tay.slice(1));tay=''}else if(tay)tay+=c;continue}if(d){if(tay)tay+=c}else ngoai+=c}
   if(/#(overlay|dialog|titleScreen)(?![\w-])(?!\.hidden)/.test(ngoai)&&!/[~+]/.test(ngoai))return true;
   if(co.some(a=>/^>? ?(#[\w-]+|dialog)\[open\]$/.test(a.trim())))return true;
   if(la.some(a=>phan(a).every(y=>ranh(y)||/^#[\w-]+$/.test(y)&&!D.getElementById(y.slice(1)))))return true; // mọi lựa chọn đều nằm trong bảng, hoặc là bảng chưa dựng
   for(const m of ngoai.matchAll(/#([\w-]+)/g)){const e=D.getElementById(m[1]);if(e&&e.closest('dialog'))return true}
   return false};
  const tim=()=>{ds=[];const di=l=>{for(const r of l){if(r.selectorText&&r.selectorText.includes(':has(')&&!r.parentRule?.selectorText){const goc=r.selectorText,p=phan(goc),giu=p.filter(x=>!(x.includes(':has(')&&ranh(x)));if(giu.length<p.length)ds.push([r,goc,giu.length?giu.join(','):'nghi-38'])}if(r.cssRules?.length)di(r.cssRules)}};for(const s of D.styleSheets)try{di(s.cssRules)}catch{}};
  const dong=()=>D.getElementById('overlay')?.classList.contains('hidden')&&!D.querySelector('dialog[open]');
  const mo=()=>{tu=performance.now();if(!dang)return;dang=false;for(const x of ds)x[0].selectorText=x[1]};
  const xem=()=>{ // gọi mỗi lượt HUD khi đang chơi
   if(dang||typeof mode!=='string'||mode!=='play'||performance.now()-tu<600)return;
   if(!dong()){tu=performance.now();return}
   if(!ds)tim();dang=true;for(const x of ds)x[0].selectorText=x[2]};
  for(const k of ['show','showModal']){const P=globalThis.HTMLDialogElement?.prototype,f=P?.[k];if(f)P[k]=function(){mo();return f.apply(this,arguments)}}
  const w=DOMTokenList.prototype;
  for(const k of ['remove','toggle']){const f=w[k];w[k]=function(){if(dang&&this===D.getElementById('overlay')?.classList)mo();return f.apply(this,arguments)}}
  return {mo,xem,get dang(){return dang},get so(){return ds?.length||0},get ds(){return ds}}})();
 G.Q38Nghi=nghi;
 // Bảng báo đang hiện hay không: đánh dấu bằng lớp thay vì để CSS đọc chữ trong thuộc tính style.
 D.addEventListener('DOMContentLoaded',()=>{const b=D.getElementById('notice');if(!b)return;const f=()=>b.classList.toggle('hien38',b.style.opacity==='1');new MutationObserver(f).observe(b,{attributes:true,attributeFilter:['style']});f()});

 // 15.0.0 · Nhịp và độ rung dùng chung cho mọi chế độ.
 // Safari làm tròn mốc giờ về 1 ms, nên khung 16,67 ms báo thành 16 hoặc 17: vòng mô phỏng lúc đứng lúc nhảy hai
 // bước. Lệch dưới 1,6 ms so với bội của 1/120 giây thì coi là đúng nhịp.
 G.Q38Nhip=d=>{const k=Math.round(d*120);return k>0&&Math.abs(d-k/120)<.0016?k/120:d};
 // 15.0.7: mặc định tắt rung trên mọi thiết bị, kể cả hồ sơ trước đây.
 // Lưu lựa chọn mới nếu người chơi chủ động bật lại. Đồng bộ khóa cũ cho Rách Dị Bản.
 const KR='q444-rung-v2',OLD='q444-rung-v1';
 let muc=0;
 try{const v=localStorage.getItem(KR);if(/^[012]$/.test(v))muc=+v;
  else if(parent!==G&&parent.Q38Rung)muc=parent.Q38Rung.muc;
  localStorage.setItem(KR,String(muc));localStorage.setItem(OLD,String(muc))
 }catch{}
 const dan=()=>{const c=D.body?.classList;if(c){c.toggle('rung0',!muc);c.toggle('rung1',muc===1)}};
 G.Q38Rung={get muc(){return muc},get he(){return D.body?.classList.contains('ui57-still')||G.Q4J?.state?.reduce?0:[0,.6,1][muc]},
  // Độ rung kiểu "chấn động": bình phương để tắt êm. m = biên độ tối đa theo điểm ảnh của canvas c, không bị máy quay phóng to thêm.
  day(c,k,m){const M=c.getTransform(),z=Math.max(1,Math.hypot(M.a,M.b)*960/c.canvas.width);k=Math.min(1,Math.max(0,k));return m*k*k*this.he/z},
  chon(n){muc=Math.max(0,Math.min(2,Math.trunc(n)||0));try{localStorage.setItem(KR,muc);localStorage.setItem(OLD,muc)}catch{}dan()}};
 D.addEventListener('DOMContentLoaded',()=>{dan();
  const f=D.querySelector('#settings57 .musicLevel63');if(!f||D.getElementById('rung1479'))return;
  const l=D.createElement('label'),ten=['Tắt','Nhẹ','Vừa'];l.id='rung1479';l.dataset.prefGroup142='battle';
  l.innerHTML='<span><b>Rung màn hình</b><small>Mọi cú rung trong trận và trong cảnh truyện.</small></span><select aria-label="Rung màn hình" style="flex:none;min-width:86px;min-height:44px;padding:0 10px;font:inherit;font-size:16px;color:#f2e6cf;background:#1b110d;border:1px solid #996f56;border-radius:0">'+ten.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select>';
  const o=l.querySelector('select');o.value=muc;o.onchange=()=>G.Q38Rung.chon(+o.value);f.before(l);
 });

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
 // 15.1 · Điện thoại bắt đầu ở nấc giữa: ít hơn 30% điểm ảnh, máy đỡ nóng; đã hạ thì không leo lại giữa chừng
 // vì mỗi lần đổi nấc là một cú khựng.
 const cham=(()=>{try{return matchMedia('(pointer:coarse)').matches}catch{return false}})();
 let level=cham?1:0,slow=0,fast=0,last=0,since=0,frames=0,sum=0,before=0,cappedUntil=0;
 try{localStorage.removeItem('q444-net-v30')}catch{}
 function change(n){
  n=Math.max(0,Math.min(steps.length-1,Math.trunc(n)));
  if(!Number.isFinite(n)||n===level)return;
  level=n;slow=fast=0;frames=sum=0;since=performance.now();
  if(typeof u4Fit==='function')u4Fit();
 }
 function watch(ms){
  requestAnimationFrame(watch);
  const dt=ms-last;last=ms;
  // Không lấy nhịp khi màn hình ẩn, đổi cảnh, nghỉ hoặc GPU đang làm phép đo.
  // Một lần chuyển cảnh giữa lúc thử hạ nét cũng không được kết luận sai là khóa FPS.
  if(G.Q38Sang?.on&&G.Q38Sang.ban||D.hidden||typeof mode!=='string'||mode!=='play'||dt>4000||dt<=0){
   frames=sum=slow=fast=before=0;return
  }
  if(dt>400)return; // một cú khựng lẻ không tính vào nhịp, cũng không xóa phép đo đang có
  frames++;sum+=dt;
  if(sum<1500)return;
  const mean=sum/frames;frames=sum=0;
  if(ms-since<2500)return;
  if(before){
   // Vừa hạ một nấc: có nhanh hơn thật không?
   const helped=mean<before*.93;before=0;
   if(!helped){cappedUntil=ms+30000;change(level-1);return}
  }
  // Một phép đo không có lợi chỉ nghỉ thử trong 30 giây, không khóa suốt buổi chơi.
  if(mean>25&&ms>=cappedUntil){slow++;fast=0;if(slow>=2&&level<2){before=mean;change(level+1)}}
  else if(mean<18.5){fast++;slow=0;if(fast>=6&&level>0&&!cham)change(level-1)}
  else slow=fast=0;
 }
 requestAnimationFrame(watch);
 G.Q30Light={get scale(){return steps[level]},get level(){return level},set:change};
})();
