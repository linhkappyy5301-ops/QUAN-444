// Trụ sở Xuân Về · One owned level per row. The tree previews the same data
// used by combat. Only the explicit action can spend a crystal.
(()=>{
 'use strict';
 const G=globalThis,D=document,by=id=>D.getElementById(id),P=G.Q78Phong,B=G.QBranch992;
 if(!P||!B)return;
 const cast=['Lê Duy','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','Khôi'];
 const faces=['duy-face.png','dung-face.png','linh-face.png','duo72/thien.face.webp','duo72/khang.face.webp','ghost/face.webp'];
 const tones=['#ff935e','#ffcd66','#88e3ff','#e2e7ff','#edacff','#8affe4','#ff98b2','#9fe9ce'];
 const roman=['I','II','III','IV','V'];
 const icon=G.Q82Glyph;
 const tree=D.createElement('dialog');
 tree.id='tree992';tree.setAttribute('aria-labelledby','legend992');
 tree.innerHTML='<header><h2 id="legend992">Luyện chiêu</h2>'+
  '<button id="fame992" title="Tiền và tiêu bản">'+icon('mark')+'<span></span></button>'+
  '<div class="purse992">'+icon('gem')+'<span></span></div>'+
  '<button id="treeExit992" aria-label="Đóng cây kỹ năng">'+icon('close')+'</button></header>'+
  '<div class="desk992"><section class="fork992" aria-label="Mỗi tầng chọn một nhánh">'+
  '<button id="treeRoot992"><img alt=""><span><b></b><small></small></span></button>'+
  '<div class="tiers992"></div></section>'+
  '<section class="desc992"><div class="mural992" aria-hidden="true"></div>'+
  '<div class="effect992" aria-live="polite"><small></small><h3></h3><p></p></div>'+
  '<div class="needs992"></div><p class="note992" role="status"></p>'+
  '<div class="tools992"><button id="treeLearn992"></button></div>'+
  '</section></div>';
 D.body.appendChild(tree);
 const q=a=>tree.querySelector(a),root=by('treeRoot992'),details=q('.effect992'),buy=by('treeLearn992');
 let hero=0,t=-1,side=-1,buttons=[],rows=[];
 const focus=el=>el?.focus({preventScroll:true});
 const next=()=>{
  for(let k=0;k<P.MAX;k++)if(P.choice(hero,k)<0)return k;
  return P.MAX;
 };
 function layout(){
  const path=typeof portraitURL72==='function'?portraitURL72(hero):'assets/'+faces[hero];
  tree.style.setProperty('--hero992',tones[hero]);
  q('#treeRoot992 img').src=path;
  q('#treeRoot992 b').textContent=cast[hero];
  q('.mural992').style.backgroundImage='url("'+path+'")';
  q('.tiers992').innerHTML=B.trees[hero].map((pair,k)=>
    '<div class="tier992"><i class="axis992" aria-hidden="true"><span>'+roman[k]+'</span></i>'+
    pair.map((o,j)=>'<button class="bud992" data-tier="'+k+'" data-side="'+j+'"><i></i><b>'+o.name+'</b></button>').join('')+'</div>').join('');
  rows=Array.from(q('.tiers992').children);
  buttons=Array.from(tree.querySelectorAll('.bud992'));
 }
 function update(){
  const lv=P.level(hero),at=next();
  G.Q78Phong?.refresh?.();
  q('#fame992 span').textContent=G.QTien999.balance(LD.coins);
  q('.purse992 span').textContent=LD.crystals+' tiêu bản';
  q('#treeRoot992 small').textContent='Cấp '+lv+'/5  ·  +'+5*lv+'% sát thương';
  for(let k=0;k<5;k++){
   const choice=P.choice(hero,k),blocked=k>lv;
   rows[k].classList.toggle('done992',choice>=0);
   rows[k].classList.toggle('next992',k===at);
   rows[k].classList.toggle('locked992',blocked);
   for(let j=0;j<2;j++){
    const b=buttons[k*2+j],on=j===choice;
    b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label','Tầng '+(k+1)+' · '+B.trees[hero][k][j].name+(on?' · Đang dùng':blocked?' · Xem trước':''));
    b.querySelector('i').innerHTML=icon(on?'check':blocked?'lock':j?'skill':'kill');
   }
  }
 }
 function detail(message=''){
  const lv=P.level(hero),paid=t<lv,at=next(),old=at<lv,last=at===5;
  tree.querySelector('.peek992')?.classList.remove('peek992');
  const needGem=!paid?Math.max(0,P.COST[t]-LD.crystals):0;
  const on=t>=0&&P.choice(hero,t)===side,locked=t>lv,info=t===-2;
  let kind='',title='',desc='',hint='',cta='',need='';
  const meter=(label,ok)=>'<span class="'+(ok?'met992':'short992')+'">'+icon(ok?'check':'lock')+label+'</span>';
  if(t<0){
   kind=info?'Xưởng Sắt':'Cây kỹ năng';
   title=info?'Túi của đội':last?'Đủ năm tầng':old?'Chọn nhánh đã học':'Mỗi tầng chọn một nhánh';
   desc=info?'Dùng tiền và tiêu bản để nâng chỉ số hoặc chiêu. Nhánh luyện chỉ cần tiêu bản.':
    last?'Chạm một chiêu khác trên cùng tầng để đổi hướng. Đổi miễn phí tại Xưởng Sắt.':
    old?'Các cấp cũ vẫn giữ sát thương. Chọn thêm một chiêu cho mỗi cấp đã mua, miễn phí.':
    'Mỗi cấp tăng 5% sát thương khi dẫn đội. Chạm tên chiêu để xem hiệu ứng trước khi học.';
   hint=info?'Đổi nhánh đã học miễn phí.':last?'Nên nâng cả chỉ số lên 5/5 để đánh hạng S.':at>=3?'Có thể thử kèo S. Nên đủ 5 nhánh và chỉ số 5/5.':'Đổi miễn phí. Chọn 3 nhánh để thử hạng S.';
   need=info?'':last?'':meter(old?'Đã trả đủ tiêu bản':P.COST[at]+' tiêu bản',old||LD.crystals>=P.COST[at]);
   cta=last||info?'Xem các nhánh':'Xem tầng '+roman[at];
  }else{
   const skill=B.trees[hero][t][side],picked=P.choice(hero,t);
   buttons[2*t+side].classList.add('peek992');
   kind='Tầng '+roman[t]+'  /  '+(on?'Đang dùng':paid?'Đã mở':locked?'Xem trước':'Chọn một nhánh');
   title=skill.name;desc=skill.desc;
   if(!paid){
    need=meter(P.COST[t]+' tiêu bản',!needGem);
    hint=needGem?'Thiếu '+needGem+' tiêu bản. Chụp ảnh hoặc đào ở B3 để kiếm thêm.':'Học một lần. Đổi nhánh miễn phí.';
    cta=locked?'Học tầng '+roman[lv]+' trước':needGem?'Chưa đủ điều kiện':'Học chiêu · '+P.COST[t]+' tiêu bản';
   }else{
    hint=on?'Đổi nhánh miễn phí tại Xưởng Sắt.':picked<0?'Cấp này đã trả đủ tiêu bản.':'Thay cho '+B.trees[hero][t][picked].name+'. Các tầng khác giữ nguyên.';
    cta=on?last?'Đã trang bị':'Xem tầng '+roman[at]:picked<0?'Chọn miễn phí':'Đổi miễn phí';
   }
  }
  details.querySelector('small').textContent=kind;
  details.querySelector('h3').textContent=title;
  details.querySelector('p').textContent=desc;
  q('.needs992').innerHTML=need;
  q('.note992').textContent=message||hint;
  buy.textContent=cta;
  buy.disabled=t>=0&&!!(on&&last||locked||needGem);
  buy.classList.toggle('pass992',t<0||on);
  buy.setAttribute('aria-label',cta+(t>=0&&!on?' · '+title:''));
  tree.classList.toggle('info992',t<0);
 }
 function preview(tier,j,keys=false){
  t=tier;side=j;detail();
  if(keys)focus(t<0?root:buttons[t*2+j]);
 }
 function open(i){
  if(mode!=='hq'||!G.Q75.unlocked(i)||P.selected!==i||tree.open||D.querySelector('dialog[open]'))return false;
  P.reload();hero=i;t=-1;side=-1;
  layout();update();detail();
  tree.showModal();focus(root);
  return true;
 }
 function learn(){
  if(buy.disabled||buy.hidden)return;
  if(t<0||P.choice(hero,t)===side){
   const k=Math.min(next(),4);preview(k,Math.max(0,P.choice(hero,k)),true);return;
  }
  if(!P.learn(hero,t,side)){
   P.reload();update();detail('Chưa lưu được. Kiểm tra lại hồ sơ và số tiêu bản.');return;
  }
  update();detail('Đã chọn '+B.trees[hero][t][side].name+'. Có thể đổi miễn phí.');
  const a=buttons[2*t+side];
  a.classList.remove('spark992');void a.offsetWidth;a.classList.add('spark992');focus(a);
 }
 function key(e){
  if(!tree.open)return false;
  const k=e.key,node=D.activeElement;
  e.stopImmediatePropagation();
  if(k==='Tab'||e.altKey||e.metaKey||e.ctrlKey)return true;
  e.preventDefault();
  if(k==='Escape'){if(!e.repeat)tree.close();return true}
  // The skill cards are a second tab. Keep arrow navigation out of hidden branch rows.
  if((k==='ArrowRight'||k==='ArrowLeft')&&node?.matches('[data-tab]')){
   const other=q('[data-tab][aria-selected="false"]');
   other?.click();focus(other);return true;
  }
  if(tree.classList.contains('k9on')&&k.startsWith('Arrow')){
   const actions=[...tree.querySelectorAll('.k9box button:enabled')];
   const prev=k==='ArrowUp'||k==='ArrowLeft',current=actions.indexOf(node),next=current+(prev?-1:1);
   const target=(current<0&&prev?actions.at(-1):actions[next])||q('[data-tab="skills"]');
   focus(target);target.scrollIntoView({block:'nearest'});return true;
  }
  if(k.startsWith('Arrow')){
   const row=node?.dataset?.tier!=null?+node.dataset.tier:t;
   const j=node?.dataset?.side!=null?+node.dataset.side:Math.max(0,side);
   if(k==='ArrowUp'&&row===0){preview(-1,-1,true);return true}
   const m=row<0?Math.min(next(),4):Math.max(0,Math.min(4,row+(k==='ArrowUp'?-1:k==='ArrowDown'?1:0)));
   preview(m,k==='ArrowLeft'?0:k==='ArrowRight'?1:j,true);return true;
  }
  if(!e.repeat&&(k==='Enter'||k===' ')){
   if(node?.matches('.bud992')){
    preview(+node.dataset.tier,+node.dataset.side);
    if(!buy.disabled&&!buy.hidden)focus(buy);
   }else if(tree.contains(node)&&node?.matches('button')){
    node.click();
    if(tree.open&&node.matches('[data-k9]'))focus(q('[data-tab="skills"]'));
   }
  }
  return true;
 }
 tree.onclick=e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.id==='treeExit992'){tree.close();return}
  if(b===buy){
   if(e.detail>1)return;
   learn();return;
  }
  if(b===root)preview(-1,-1);
  else if(b.id==='fame992')preview(-2,-1);
  else if(b.matches('.bud992'))preview(+b.dataset.tier,+b.dataset.side);
 };
 tree.addEventListener('close',()=>{if(mode==='hq'&&!tree.open)focus(by('train78btn'))});
 G.QTree992=Object.freeze({open,key,refresh(){if(tree.open){update();detail()}}});
})();
