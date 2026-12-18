// QUẬN 444 · Playtest opt-in. There is no telemetry identifier before consent.
(()=>{
 'use strict';
 const g=globalThis;
 if(!g.location||!g.document?.body||!g.history||!g.crypto?.getRandomValues)return;
 const base='https://quan-444-living-world.simplepike4.chatgpt.site';
 const key='qt444-playtest-v1',pendingKey=key+'-join',valid=t=>typeof t==='string'&&/^[a-f0-9]{64}$/.test(t);
 const interests=['Hình ảnh','MV','Phim ngắn','Thẻ bài'];
 const days30=30*86400000;
 let returned='',pending;
 if(location.hash?.startsWith('#q444token=')){
  const t=location.hash.slice('#q444token='.length);
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch{return}
  if(valid(t))returned=t;
  try{pending=JSON.parse(sessionStorage.getItem(pendingKey));sessionStorage.removeItem(pendingKey)}catch{}
 }
 const doc=document,foot=doc.querySelector('#titleScreen .ldTitleFooter');
 if(!foot||!doc.createElement||!g.fetch||!g.addEventListener)return;
 const panel=doc.createElement('dialog'),button=doc.createElement('button');
 if(!panel.showModal)return;
 button.id='observe62Open';button.type='button';button.setAttribute('aria-haspopup','dialog');
 button.setAttribute('aria-controls','observe62');
 panel.id='observe62';panel.setAttribute('aria-labelledby','observe62Title');
 panel.setAttribute('aria-describedby','observe62Info');
 const join=base+'/join?origin='+(location.hostname==='linhkappyy5301-ops.github.io'?'github':'site');
 panel.innerHTML=`
  <header><strong>QUẬN 444 · CHƠI THỬ</strong><button id="observe62Close" type="button" autofocus>Đóng</button></header>
  <h2 id="observe62Title">Chơi thử cùng QUẬN 444</h2>
  <p id="observe62Info">Bạn vẫn chơi bình thường khi không chia sẻ. Nếu đồng ý, nhóm phát triển sẽ xem thời gian chơi ở từng khu, nhân vật, hạng, nhiệm vụ, ải, kết quả và lời đáp bạn chọn để cải thiện game.</p>
  <p>Máy chủ lưu thống kê và sở thích bạn chọn trong 30 ngày. Trình duyệt giữ một mã ngẫu nhiên để bạn dừng hoặc xóa dữ liệu tại đây. Nhóm chỉ biết email khi bạn chọn đăng nhập.</p>
  <fieldset><legend>Bạn muốn xem thêm gì? <small>(tùy chọn)</small></legend>
    <div>${interests.map(name=>'<label><input type="checkbox">'+name+'</label>').join('')}</div>
  </fieldset>
  <div class="o62actions">
   <button id="observe62Anon" type="button">Góp dữ liệu ẩn danh</button>
   <a id="observe62Join" href="${join}" target="_top" rel="noreferrer">Tham gia bằng email ↗</a>
   <button id="observe62Stop" type="button">Dừng chia sẻ</button>
   <button id="observe62Delete" type="button">Xóa dữ liệu</button>
   <button id="observe62Confirm" type="button">Xác nhận xóa</button>
   <button id="observe62Cancel" type="button">Hủy</button>
  </div>
  <p role="status" aria-live="polite"></p>`;
 doc.body.append(panel);
 const settings=doc.getElementById('settings57');
 const done=settings?.querySelector('form > button:last-child');
 if(done){done.before(button);button.addEventListener('click',()=>settings.close())}
 else foot.append(button);
 const el=id=>panel.querySelector('#observe62'+id),status=panel.querySelector('[role=status]');
 const fields=panel.querySelector('fieldset'),checks=[...fields.querySelectorAll('input')];
 const selected=()=>interests.filter((_,i)=>checks[i].checked);
 const random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
 const safe=fn=>(...args)=>{try{return fn(...args)}catch{}};
 function read(){
  try{
   const s=JSON.parse(localStorage.getItem(key));
   if(valid(s?.token)&&typeof s.enabled==='boolean'&&typeof s.email==='boolean'&&Number.isFinite(s.until)&&s.until>Date.now())return s;
   if(s)localStorage.removeItem(key);
  }catch{}
  return null;
 }
 let state=read(),running=null,busy=false,confirming=false;
 let sid='',timer,beat,clock=0,lastInput=0,total=0,previous='',focused=false;
 let fieldsNow,contract,choice,events=[],fractions=new Map(),outcome='playing';
 const inflight=new Set();
 function save(s){
  try{if(s)localStorage.setItem(key,JSON.stringify(s));else localStorage.removeItem(key);return true}catch{return false}
 }
 function render(msg=''){
  const on=!!running;
  button.textContent=on?'Đang chia sẻ':'Góp dữ liệu';
  button.classList.toggle('isOn',on);
  fields.hidden=!!state||confirming;
  el('Anon').hidden=on||confirming;
  el('Anon').textContent=state?'Chia sẻ trở lại':returned?'Đồng ý chia sẻ qua email':'Góp dữ liệu ẩn danh';
  el('Join').hidden=!!state||!!returned||confirming;
  el('Stop').hidden=!on||confirming;
  el('Delete').hidden=!state||confirming;
  el('Confirm').hidden=el('Cancel').hidden=!confirming;
  el('Confirm').disabled=el('Cancel').disabled=busy;
  status.textContent=msg||(confirming?'Xóa dữ liệu chơi thử gắn với mã này? Tiến trình game vẫn được giữ.':
   state?(on?'Đang chia sẻ '+(state.email?'qua email.':'ẩn danh.'):'Đã dừng chia sẻ. Dữ liệu đã gửi vẫn có thể xóa.'):
   returned?'Bạn có muốn liên kết lượt chơi với tài khoản vừa đăng nhập?':'');
 }
 async function post(path,data){
  try{return (await fetch(base+'/api/'+path,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
   redirect:'error',keepalive:true,signal:g.AbortSignal?.timeout?.(10000),headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})).ok}catch{return false}
 }
 // Only game-authored names and fixed choices are read. Never inspect player input values.
 const name=x=>typeof x==='string'?x.slice(0,80):'';
 function scene(){
  const hub=g.Q444StreetHub;
  if(hub?.active)return {location:name(hub.world.zones[hub.position.zone]?.name)||'Phố',room:0,rank:'',hero:'',mission:''};
  if(mode!=='play'||!ldAccepted||!ldContract||ldRewarded||g.Q59Tap?.active)return null;
  return {location:name(Q4_THEMES[Q4.spec?.theme]?.name)||'Hẻm',room:Q4.idx+1,
   rank:name(ldContract.rank),hero:name(chars[active]?.name),mission:name(ldContract.title)};
 }
 function add(kind,label='',seconds=0,location=fieldsNow.location){
  if(events.length>=20)flush();
  events.push({kind,location,label:name(label),seconds,count:1});
 }
 function flush(leaving=false,force=false){
  if(!running||!fieldsNow||(!events.length&&!leaving&&!force))return;
  const current=running;
  const data={token:current.token,sid,active:Math.floor(total/1000),...fieldsNow,
   outcome:leaving&&outcome==='playing'?'left':outcome,events:events.splice(0,20)};
  const task=post('pulse',data);inflight.add(task);
  task.then(ok=>{
   inflight.delete(task);
   if(!ok&&running===current&&panel.open&&!confirming)status.textContent='Chưa gửi được thống kê. Bạn vẫn có thể chơi.';
  });
 }
 function sample(){
  if(!running)return;
  if(Date.now()>=running.until){halt();state=null;save(null);render();return}
  const now=performance.now();
  const ms=Math.max(0,Math.min(now,lastInput+45000)-clock);
  if(previous&&ms){
   total+=ms;
   const bank=(fractions.get(previous)||0)+ms;
   fractions.set(previous,bank%1000);
   if(bank>=1000){
    const row=events.find(x=>x.kind==='time'&&x.location===previous);
    if(row)row.seconds+=Math.floor(bank/1000);
    else add('time','',Math.floor(bank/1000),previous);
   }
  }
  clock=now;
  const current=scene();
  const playing=focused&&!doc.hidden&&doc.hasFocus()&&!panel.open&&
   !doc.querySelector('dialog[open],#shDrawer:not([hidden]),#shTalk:not([hidden])')&&!U4.expanded;
  previous=playing&&current?current.location:'';
  if(current){
   fieldsNow=current;
   if(current.room&&ldContract!==contract){
    contract=ldContract;outcome='playing';add('start',current.mission);flush();
   }else if(!current.room){contract=null;outcome='playing'}
  }
  const r=g.Q61?.state;
  if(contract&&r?.contract===contract&&r!==choice&&(r.picked===0||r.picked===1)){
   choice=r;add('choice',r.beat.actions[r.picked].label);
  }
  if(contract&&outcome==='playing'&&(!ldAccepted||ldContract!==contract||mode==='menu')){
   outcome='left';contract=null;flush(false,true);
  }
 }
 function halt(){
  clearInterval(timer);clearInterval(beat);running=null;
  events=[];fractions.clear();previous='';total=0;contract=choice=fieldsNow=null;sid='';
 }
 function begin(prefs=[],notify=false){
  halt();sid=random(16);running=state;outcome='playing';
  focused=doc.hasFocus();lastInput=clock=performance.now();
  fieldsNow={location:'Menu',room:0,rank:'',mission:'',hero:''};
  for(const label of interests)if(prefs.includes(label))add('interest',label);
  timer=setInterval(safe(sample),500);
  beat=setInterval(safe(()=>{sample();flush()}),20000);
  if(notify||events.length)flush(false,true);
 }
 function approve(token,email,prefs){
  state={token,email,enabled:true,until:state?.token===token?state.until:Date.now()+days30};
  if(!save(state)){
   state=read();render('Không lưu được mã trên trình duyệt. Chia sẻ vẫn tắt.');if(!panel.open)panel.showModal();return;
  }
  returned='';begin(prefs,true);render();panel.close();
 }
 // Hooks preserve the exact return value and errors of the underlying game.
 if(typeof ldDeploy==='function'&&typeof ldComplete==='function'){
  const deploy=ldDeploy,finish=ldComplete;
  ldDeploy=function(){
   const fresh=running&&!ldAccepted;
   const result=deploy.apply(this,arguments);
   if(fresh&&ldAccepted)safe(()=>{contract=null;sample()})();
   return result;
  };
  ldComplete=function(){
   const track=running&&ldAccepted&&!ldRewarded,won=track&&LD.completed;
   if(track)safe(sample)();
   const result=finish.apply(this,arguments);
   if(track&&ldRewarded)safe(()=>{
    outcome=LD.completed>won?'won':'lost';
    add(outcome==='won'?'win':'loss',fieldsNow.mission);previous='';flush();
   })();
   return result;
  };
 }
 const listen=(target,type,fn)=>target.addEventListener(type,safe(fn),{capture:true,passive:true});
 const overlay=doc.getElementById('overlay');
 if(overlay&&g.MutationObserver)new MutationObserver(safe(sample)).observe(overlay,{attributes:true,attributeFilter:['class']});
 const input=()=>{
  if(!running)return;
  const now=performance.now();
  if(now-lastInput>=45000)sample();
  lastInput=now;
 };
 for(const k of ['pointerdown','pointerup','keydown','keyup','touchmove'])listen(g,k,input);
 listen(g,'pointermove',e=>{if(e.buttons)input()});
 listen(g,'blur',e=>{if(running&&e.target===g){focused=false;sample();flush()}});
 listen(g,'focus',e=>{if(running&&e.target===g){focused=true;sample()}});
 listen(doc,'visibilitychange',()=>{if(running){sample();if(doc.hidden)flush()}});
 listen(g,'pagehide',()=>{if(running){sample();previous='';flush(true)}});
 function sync(){
  const fresh=read();
  if(!fresh||!fresh.enabled||!running||fresh.token!==running.token)halt();
  state=fresh;
  if(!running&&state?.enabled)begin();
  confirming=false;render();
 }
 listen(g,'storage',e=>{if(e.key===key||e.key===null)sync()});
 listen(g,'pageshow',e=>{if(e.persisted)sync()});
 button.onclick=()=>{confirming=busy;render();panel.showModal()};
 el('Close').onclick=()=>panel.close();
 panel.onclose=()=>{for(const c of checks)c.checked=false;button.focus()};
 el('Join').onclick=()=>{
  try{sessionStorage.setItem(pendingKey,JSON.stringify({time:Date.now(),prefs:selected()}))}catch{}
 };
 el('Anon').onclick=safe(()=>{
  if(state)approve(state.token,state.email,[]);
  else approve(returned||random(32),!!returned,selected());
 });
 el('Stop').onclick=()=>{
  halt();state.enabled=false;
  const ok=save(state);render(ok?'':'Đã dừng tại thẻ này. Không lưu được cài đặt, hãy kiểm tra lại khi mở game.');
  el('Close').focus();
 };
 el('Delete').onclick=()=>{confirming=true;render();el('Cancel').focus()};
 el('Cancel').onclick=()=>{confirming=false;render();el('Delete').focus()};
 el('Confirm').onclick=async()=>{
  if(busy||!state)return;
  busy=true;halt();state.enabled=false;save(state);render('Đang xóa dữ liệu…');
  const token=state.token;
  let ok=false;
  try{await Promise.allSettled([...inflight]);ok=await post('forget',{token})}catch{}
  busy=confirming=false;
  if(state?.token!==token)return;
  if(ok){state=null;save(null)}
  render(ok?'Đã xóa dữ liệu chơi thử.':'Chưa xóa được dữ liệu. Chia sẻ đã dừng. Vui lòng thử lại.');
  el('Close').focus();
 };
 if(state)returned='';
 if(returned&&pending&&pending.time<=Date.now()&&Date.now()-pending.time<900000&&Array.isArray(pending.prefs)){
  approve(returned,true,pending.prefs);
 }else{
  if(state?.enabled)begin();
  render();
  if(returned)panel.showModal();
 }
})();
