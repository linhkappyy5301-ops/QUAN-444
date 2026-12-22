// Chơi lại bản thu của đội. Canh tín hiệu đèn độc lập với tốc độ bài hát.
(()=>{
 'use strict';
 const G=globalThis;
 const beats=['Mở màn','Vào điệp khúc','Chốt câu cuối'];
 const centers=[.5,.66,.35];
 function mount(dlg,{title,play,stop,finish,back,field=false}){
  const still=G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const fans=[4,3,1,2,0,5,1,4,2].map(i=>'<img alt="" src="assets/ghost/npc'+i+'.webp">').join('');
  dlg.innerHTML='<section class="show794" data-screen="show">'+
   '<header><button type="button" data-show="back">‹ '+(field?'Bỏ qua':'Về kèo')+'</button><h2 id="lifeTitle72">Đêm diễn</h2><b>0 / 3</b></header>'+
   '<div class="stage794"><small>XUÂN VỀ　 /　 PHƯỜNG RỈ SÉT</small><strong></strong>'+
   '<div class="cast794" aria-hidden="true"><img src="v10-private/team15/dung.png" alt=""><span><img src="v10-private/team15/duy.png" alt=""></span><img src="v10-private/team15/linh.png" alt=""></div>'+
   '<div class="crowd794" aria-hidden="true">'+fans+'</div></div>'+
   '<div class="desk794"><h3></h3><p role="status" aria-atomic="true"></p>'+
   '<div class="cue794" aria-hidden="true"><i></i></div>'+
   '<button type="button" data-show="tap">Bắt đầu diễn</button>'+
   '<div class="pay794">+2 tiếng tăm · +10% sát thương kèo tới<small>'+(field?'Không tốn lượt':'Chỉ mất 1 lượt khi nhận thưởng.')+'</small></div></div></section>';
  const root=dlg.firstElementChild,q=s=>root.querySelector(s);
  const close=q('[data-show=back]'),tap=q('[data-show=tap]'),msg=q('[role=status]'),cue=q('.cue794'),phase=q('h3');
  q('.stage794 strong').textContent=title;
  // The idle cel comes from the same outfit as the party leader.
  const skin=G.Q444Skins?.current,cel=G.Q444_SKIN_DATA?.[skin]?.human?.[0];
  if(G.Q19Press&&G.Q16Skins){
   // The old stage cut a single cel straight out of the retired atlas.
   // Share the party's full-height cut, including its foot registration.
   const ids=[1,0,2].map(i=>[i,G.Q16Skins.current(i)]);
   G.Q16Skins.ready.then(()=>{
    if(!root.isConnected)return;
    const actors=root.querySelectorAll('.cast794 img');
    ids.forEach(([i,id],n)=>{
     if(id==='original'||G.Q16Skins.current(i)!==id)return;
     const src=G.Q444Skins.standing(i,id);
     if(src){actors[n].src=src;G.QTiLe999?.tight(actors[n])}
    });
   });
  }else if(skin==='ben-cang'){
   const look=document.createElement('canvas');
   look.width=134;look.height=265;
   G.Q444Skins.rewardPreview(look,skin);
   q('.cast794 span').replaceChildren(look);
  }else if(cel){
   const [x,y,w,h]=cel,img=new Image(),box=q('.cast794 span');
   img.alt='';
   img.onload=()=>{
    if(!root.isConnected)return;
    box.style.aspectRatio=w+'/'+h;
    img.style.cssText='position:absolute;width:'+img.naturalWidth*100/w+'%;height:'+img.naturalHeight*100/h+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%;max-width:none';
    box.replaceChildren(img);
   };
   img.src='assets/skins/'+skin+'-human.webp';
  }
  if(!G.Q19Press&&G.Q444Skins?.currentLinh==='trang-non'){
   const look=document.createElement('canvas');
   look.width=188;look.height=253;
   G.Q444Skins.rewardPreview(look,'trang-non');
   q('.cast794>img:last-child').replaceWith(look);
  }
  let n=0,playing=false,closed=false,elapsed=0,last=0,hit=false,next=0;
  const open=()=>!closed&&dlg.open&&root.isConnected;
  const setCue=x=>{
   cue.style.setProperty('--at',x*100+'%');
   hit=still||Math.abs(x-centers[n])<=.18;
   cue.classList.toggle('lit794',hit);
  };
  const reset=()=>{
   elapsed=0;last=0;
   phase.textContent=beats[n];
   cue.style.setProperty('--target',(centers[n]-.18)*100+'%');
   setCue(still?centers[n]:0);
   tap.textContent=still?beats[n]:'Bắt nhịp';
   msg.textContent=still?'Bấm theo từng câu để hát cùng Duy.':'Bấm khi vạch trắng vào ô xanh.';
  };
  function tick(now){
   if(!open()||n===3)return;
   if(last&&now>next)elapsed+=Math.min(60,now-last);
   last=now;
   setCue(1-Math.abs(1-(elapsed/1650)%2));
   requestAnimationFrame(tick);
  }
  function exit(ok){
   if(!open())return;
   closed=true;close.disabled=tap.disabled=true;
   if(playing)stop?.();
   if(ok)finish();else back();
  }
  phase.textContent='Đưa bản thu lên sân khấu';
  msg.textContent=still?'Theo 3 câu của Duy để kết thúc đêm diễn.':'Bắt trúng 3 nhịp đèn. Trượt thì thử lại.';
  if(still)root.classList.add('still794');
  close.onclick=()=>exit(false);
  tap.onkeydown=e=>{if(e.repeat)e.preventDefault()};
  tap.onclick=()=>{
   if(!open()||performance.now()<next)return;
   if(!playing){
    playing=true;root.classList.add('live794');play();
    reset();if(!still)requestAnimationFrame(tick);
    return;
   }
   if(n===3){exit(true);return}
   if(!hit){msg.textContent='Hụt rồi! Đợi vạch quay lại ô xanh.';return}
   next=performance.now()+300;
   root.dataset.hits=String(++n);
   q('header b').textContent=n+' / 3';
   if(n<3){
    reset();
    msg.textContent=still?'Khán giả hát theo rồi. Tiếp nào!':'Trúng! Canh ô xanh tiếp theo.';
   }else{
    phase.textContent='Cả hẻm hát cùng Duy!';
    msg.textContent='Nhận thưởng rồi chọn kèo đánh từ đảo để dùng sức mạnh.';
    tap.textContent=field?'Nhận thưởng':'Nhận thưởng · 1 lượt';
   }
  };
  tap.focus({preventScroll:true});
 }
 G.Q794Show=Object.freeze({mount});
})();
