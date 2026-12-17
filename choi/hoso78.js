// Tiêu bản rơi chỉ đi vào Sổ tay. Không ghi vào bộ bài, vật chứng hay danh sách triệu hồi.
(()=>{
 'use strict';
 const G=globalThis,key='qt444-album-v1',types=new Map(),drops=[];
 const add=(id,name,group,src,frame)=>types.set(id,{id,name,group,src,frame});
 for(const [id,name] of Object.entries({crawler:'Dị thể bò',fly:'Dị thể bay',bat:'Dơi ăng-ten',spit:'Ốc phun',pounce:'Chó sắt',zombie64:'Xác sống'}))
  add(id,name,'Đường phố',id==='crawler'?'assets/crawler.png':null,id==='zombie64'?'z0':id);
 for(const [id,v] of Object.entries(G.Q444Next.variants)){
  if(v.type==='boss')continue;
  add(id,v.name,v.special,v.art!=='crawler'?'assets/'+v.art+'.png':null,id);
 }
 for(const m of G.Q62Hem.list)add(m.id,m.name,'Hẻm đêm',m.src);
 for(const m of G.Q4SG.USABLE)add(m.id,m.name,'Sài Gòn',m.asset);
 function read(){
  try{
   const raw=JSON.parse(localStorage.getItem(key)||'{}');
   return Object.fromEntries(Object.entries(raw).filter(([id,n])=>types.has(id)&&Number.isSafeInteger(n)&&n>0));
  }catch{return {}}
 }
 let book=read();
 const collected=()=>Object.keys(book).reverse().map(id=>({...types.get(id),count:book[id]}));
 const progress=list=>'Tiêu bản · '+list.length+'/'+types.size+' loài';
 const eligible=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&Q4.spec&&!Q4.spec.practice&&
  !G.Q59Tap?.active&&!G.Q444StreetHub?.active&&!G.Q76Beat?.training;
 const pending=()=>!!drops.length&&!!eligible();
 Q4.onEnter.push(()=>{drops.length=0});
 const hit=hitEnemy;
 hitEnemy=function(e){
  const living=e&&!e.dead&&e.hp>0&&e!==boss&&!e.meteor64&&e.dem==null;
  const r=hit.apply(this,arguments);
  if(!living||!e.dead||!eligible())return r;
  const id=e.hem62||e.sg||(e.infected64?'zombie64':e.qKind||e.type);
  if(!types.has(id)||Math.random()>=(book[id]?0.08:0.25))return r;
  // Một lọ cho mỗi loài tại cùng một điểm. Không tạo thêm vật cản.
  if(!drops.some(d=>d.id===id&&dist(d,e)<38)){
   drops.push({id,x:e.x,y:e.y,type:'Dữ liệu'});
   G.Q4J?.num(e.x,e.y,50,'TIÊU BẢN','#9bddff',true);
  }
  return r;
 };
 const sweep=()=>Q4.clear&&q4StageClear();
 const range=()=>ldHas('photo')||ldHas('lens')?130:82;
 const close=d=>dist(player,d)<range()&&visible(player,d);
 const inReach=()=>pending()&&(sweep()||drops.some(close));
 const normal=scan;
 scan=function(){
  if(!inReach()||specimens.some(d=>!d.got&&close(d))||U4.ctxKind==='talk')return normal.apply(this,arguments);
  if(scanCD>0)return;
  const all=sweep(),take=drops.filter(d=>all||close(d));
  if(!take.length)return;
  scanCD=.65;
  for(const d of take){
   book[d.id]=(book[d.id]||0)+1;
   drops.splice(drops.indexOf(d),1);
   burst(d.x,d.y,'#9bddff',10);
  }
  ring(player.x,player.y,'#9bddff',range(),.45);sound(625,.2,'triangle');
  let label=take.length===1?types.get(take[0].id).name:take.length+' tiêu bản';
  try{localStorage.setItem(key,JSON.stringify(book))}catch{label+=' · Chưa lưu được trên máy'}
  toast('SỔ TAY · '+label);
 };
 function draw(queue,t){
  if(!pending())return;
  for(const d of drops)queue(d.x,d.y,()=>{
   drawSample(d,t);
   if(!Q4.clear){
    ctx.save();label(d.x,d.y,dist(d,player)<47?98:45,'ALBUM','#9bddff',11);ctx.restore();
   }
  });
 }
 const grid=list=>'<div class="samples788">'+(list.length?list.map(m=>
  '<article>'+(m.src?'<img src="'+m.src+'" alt="">':'<canvas width="144" height="144" data-frame788="'+m.frame+'" aria-hidden="true"></canvas>')+
  '<div><small>'+m.group+'</small><b>'+m.name+'</b></div><strong>×'+m.count+'</strong></article>'
 ).join(''):'<p>Quái bị hạ có thể rơi lọ tiêu bản màu xanh lam. Đến gần và '+(U4.touch?'chạm QUÉT':'bấm E')+' để lưu vào đây. Sau khi dọn ải, bạn có thể quét tất cả lọ còn lại từ xa.</p>')+'</div>';
 function illustrate(root){
  for(const node of root.querySelectorAll('[data-frame788]')){
   const id=node.dataset.frame788;
   function place(){
    if(!node.isConnected)return;
    const image=G.Q67Art.frame(id);
    if(!image)return;
    const k=Math.min(node.width/image.width,node.height/image.height);
    node.getContext('2d').drawImage(image,(node.width-k*image.width)/2,(node.height-k*image.height)/2,k*image.width,k*image.height);
    return true;
   }
   if(!place()){
    const img=new Image();img.onload=place;img.src='assets/hem67/alley.webp';
   }
  }
 }
 const archivePanel=showArchive;
 showArchive=function(){
  const out=archivePanel.apply(this,arguments),panel=document.getElementById('dialog'),list=collected();
  if(!G.Q59Tap?.active&&panel){
   panel.querySelector('.q4intro')?.insertAdjacentHTML('afterend','<details class="album788"><summary>Sổ tay · '+progress(list)+'</summary>'+grid(list)+'</details>');
   illustrate(panel);
  }
  return out;
 };
 G.Q78Album=Object.freeze({collected,progress,grid,illustrate,draw,inReach,pending});
})();
