/* Ống kính của Dũng · a second exposure adds someone to the group. */
(()=>{
 'use strict';
 const G=window,D=document,lab=D.querySelector('#q14rush'),dialog=()=>D.createElement('dialog'),tapes=dialog(),film=dialog();
 if(!lab)return;
 // Miniature engravings stamped into each drawer.
 const paths=[
 'M3 17h9v6H3z M17 19h12v6H17z M8 6h12v6H8z M14 12v3H8v2m6-2h10v4M2 27h10',
 'M7 13h18v13H7z M13 12 5 4 M17 12 23 5 M10 20h3l2-4 3 7 2-3h2',
 'M4 7h24v19H4z M4 13h24M4 20h24M10 7v19M24 7v19M14 10h6M14 17h3M14 23h6',
 'M16 2v8m0 12v8M2 16h8m12 0h8M5 13a12 12 0 1 1 0 6 M16 16l11-11',
 'M11 12a7 7 0 1 1 0 8M7 8a12 12 0 1 1 0 16M16 16l-14-5m14 5L3 20M15 15h2v2h-2z',
 'M6 11l6-6 14 3 2 10-9 9-13-5zM6 11l13 16-1-14L6 11m12 2 8-5m-8 5 10 5M3 6l3 1M4 25l-2 2',
 'M4 16Q6 6 16 5T28 16Q25 27 16 27T4 16zM5 13l5 4 3-6 4 6 4-6 4 5 2-3M8 22l4-3 4 5 4-5 3 3',
 'M3 26Q4 9 16 3q11 6 13 23l-9-6-4 7-5-7zM10 13l4 3m8-3-4 3',
 'M3 11h6l2-4h10l2 4h6v15H3zM10 18a6 6 0 1 0 12 0 6 6 0 1 0-12 0M25 14h2'
 ];
 const sigil=i=>'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>';
 const choices=[
 ['Radio',2,'Ruột đảo','Ống dẫn'],['Radio',1,'Dò sóng','Điện đài'],['Radio',0,'Chợ máy','Cuộn giá'],
 ['Radar',0,'Tia săn','Né đòn'],['Radar',1,'Dò mạch','Đỉa Lò'],['Beasts',1,'Chùm Nhiễu','Tiêu bản'],
 ['Beasts',0,'Hàm Vôi','Tiêu bản'],['Echo',0,'Dư ảnh','Mất tín hiệu'],['Film',0,'Ảnh thừa','Máy của Dũng']
 ];
 function button(t,fn){let b=D.createElement('button');b.type='button';b.textContent=t;b.onclick=e=>{e.stopPropagation();fn(b)};return b}
 const back=b=>{if(!lab.open)lab.showModal();b.focus()};
 const train=lab.querySelector('[data-preview=train]');if(train)train.textContent='02 ・ Sân tập';
 const roll=button('Ống kính của Dũng',b=>{lab.close();open(0,()=>back(b))});
 const tray=button('Tủ dị vật',b=>{lab.close();tapes.showModal()});
 roll.id='lens15';tray.id='tray15';lab.querySelector('nav').append(roll,tray);
 tapes.id='tapes15';tapes.setAttribute('aria-label','Tủ dị vật');
 tapes.innerHTML='<header><h2>Tủ dị vật</h2><button>Trở về</button></header><nav></nav><p>Chọn một dị vật để thử riêng. Không tốn lượt.</p>';
 tapes.querySelector('button').onclick=()=>tapes.close();
 tapes.onclose=()=>{if(!tapes.dataset.busy)back(tray)};
 choices.forEach(([mod,n,name,caption],i)=>{
   const b=button('',()=>{
     const fn=G['Q15'+mod]?.open;if(!fn)return;
     tapes.dataset.busy='1';tapes.close();
     fn(n,()=>{delete tapes.dataset.busy;if(!tapes.open)tapes.showModal();b.focus()});
   });
   b.dataset.slot=i;b.innerHTML=sigil(i)+'<small>'+caption+'</small><strong>'+name+'</strong>';
   tapes.querySelector('nav').append(b);
 });
 film.id='film15';film.setAttribute('aria-label','Ống kính của Dũng');
 film.innerHTML=`<header><h2>Ống kính của Dũng</h2><button data-end>Trở về</button></header>
 <main><section class="scope15"><canvas width="960" height="584" aria-label="Ba người đứng trong chợ đêm"></canvas>
 <div class="reticle15"></div><span>CHỢ ĐÊM</span><output>01</output></section>
 <aside><div class="stamp15"><canvas width="576" height="252"></canvas></div>
 <div class="paper15"><canvas width="750" height="520" aria-label="Ảnh vừa rửa"></canvas><p aria-live="polite"></p></div></aside></main>
 <footer><nav aria-label="Chọn người lấy nét"></nav><div class="who15" aria-live="polite"></div><button data-pose>Đổi dáng</button><button data-snap>Chụp ảnh</button></footer>`;
 D.body.append(tapes,film);
 const $=x=>film.querySelector(x),view=$('.scope15 canvas'),rear=$('.stamp15 canvas'),paper=$('.paper15 canvas'),
       note=$('.paper15 p'),small=matchMedia('(prefers-reduced-motion: reduce)');
 const captions=['Duy đứng kế… Duy?','Ủa, ai cầm máy?','Linh đi với ai vậy?','Ủa, tới bốn người lận?'];
 const faces=['QUÁI! lêDUY','QUÁI! lêDUY · Dạng quái','Khứa Dũng','Phương Linh'].map((s,n)=>{
   const b=button('',()=>select(n));b.title=s;b.setAttribute('aria-label',s);
   b.style.setProperty('--crop',(n%2*100)+'% '+((n>>1)*100)+'%');$('nav').append(b);return b
 });
 const market=new Image(),alley=new Image();let audio,done,id,time,focus,negative,start,clicks,shot=0,frameTime,drift=0,pose=0;
 let actors=[2,0,3];
 function select(n){focus=n;$('.who15').textContent=faces[n].title;if(n<2)actors[1]=n;faces.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===focus)))}
 function person(c,n,x,y,H,t,dir,action,alpha=1){
   c.save();c.translate(x,y);
   c.fillStyle='#0e0604c5';c.beginPath();c.ellipse(0,0,H*.265,H*.053,0,0,Math.PI*2);c.fill();
   if(n<0)G.V10Residents.draw(c,0,0,H,-n,t,true,dir);
   else G.Q15Team.draw(c,{i:n>1?n-1:0,evo:n===1,height:H,poseOnly:true,time:t,face:dir,move:action,cycle:t*1.55,progress:(t*.86)%1,step:1,alpha});
   c.restore();
 }
 function crop(c,p,w,h,shift=0){
   if(!p.naturalWidth)return;
   const zoom=Math.max(w/p.width,h/p.height)*1.10,r=p.width*zoom,k=p.height*zoom;
   c.drawImage(p,(w-r)*(.5+shift),(h-k)*.57,r,k);
 }
 function expose(c,t,anomaly=-1){
   const w=c.canvas.width,h=c.canvas.height;
   c.save();c.fillStyle='#190d09';c.fillRect(0,0,w,h);
   crop(c,market,w,h,Math.sin(t*.28)*.22+drift);
   c.fillStyle='#10090661';c.fillRect(0,0,w,h);
   const ray=c.createRadialGradient(w*.51,h*.4,8,w*.51,h*.4,w*.61);
   ray.addColorStop(0,'#efb65930');ray.addColorStop(.66,'#bc521500');ray.addColorStop(1,'#0b0503c4');c.fillStyle=ray;c.fillRect(0,0,w,h);
   person(c,-5,(.08+.84*((t*.049+.87)%1))*w,h*.706,h*.343,t,1,'idle');
   person(c,-2,(.093+.023*Math.cos(t*.8))*w,h*.749,h*.42,t,-1,'idle');
   for(let i=0;i<34;i++){
    c.fillStyle=i%3===1?'#ffd49556':'#cdb88038';c.fillRect((.5+Math.sin(i*82.8)*.5)*w,h*((.45+i*4.9+t*.64)%1),1.4,5+i%11)
   }
   const group=anomaly>=0?[...actors.slice(0,2),[1-actors[1],2,3,1-actors[1]][anomaly],3]:actors;
   for(let j=0;j<group.length;j++){
     const n=group[j],chosen=focus===n&&group.indexOf(n)===j;
     const x=w*(group.length>3?.196+j*.207:.245+j*.255)+drift*25;
     const foot=h*(j===1?.887:.855),H=h*(group.length>3?.51:.597)*[1,1.02,.965,.96][n];
     if(chosen&&anomaly<0){
      c.save();c.translate(x,foot+H*.053);c.fillStyle='#edb14f';c.beginPath();c.moveTo(-9,10);c.lineTo(0,1);c.lineTo(9,10);c.fill();c.restore()
     }
     person(c,n,x,foot,H,t,j===group.length-1?-1:1,chosen?['idle','run','attack'][pose]:'idle',anomaly===2&&j===2?.48:1)
   }
   c.restore()
 }
 function print(now){
   const c=paper.getContext('2d');expose(c,time,now);
   c.fillStyle='#af92662a';c.fillRect(0,0,paper.width,paper.height);
   for(let i=0;i<520;i++){c.fillStyle=i%2?'#eed8873c':'#0b030443';c.fillRect(750*(i*6.7759%1),520*(i*7.2899%1),2,i%89===1?106:2)}
   note.textContent=now>=0?captions[now]:'Chụp thử coi, đủ ba đứa hông?'
 }
 function snap(){
   if(!market.naturalWidth||performance.now()-shot<240)return;
   const n=clicks===0?0:(negative+1+Math.floor(Math.random()*3))%4;
   negative=n;shot=performance.now();clicks++;print(n);$('output').textContent=String(clicks+1).padStart(2,'0');
   if(!small.matches&&!G.Q4J?.state?.reduce)$('.paper15').animate([{filter:'brightness(.14) sepia(1)',translate:'0 -4%'},{filter:'none',translate:'0 0'}],{duration:800,easing:'ease-out'});
   if(typeof mute!=='undefined'&&!mute){audio.currentTime=0;audio.play().catch(()=>{})}
 }
 function loop(ts){
   if(!film.open)return;
   id=requestAnimationFrame(loop);
   if(ts-frameTime<39||D.hidden)return;
   frameTime=ts;time=small.matches||G.Q4J?.state?.reduce?0:(ts-start)*.001;
   expose(view.getContext('2d'),time);
   const c=rear.getContext('2d');crop(c,alley,576,252,.39*Math.sin(time*.32));
   c.fillStyle='#1d241773';c.fillRect(0,0,576,252);
   person(c,-3,576*(1-((.23+.065*time)%1)),218,148,time,-1,'idle');
   if(negative>=0)person(c,1-actors[1],154,209,181,time,1,'idle');
   c.fillStyle='#0e0d0e55';for(let j=2;j<252;j+=5)c.fillRect(0,j,576,2)
 }
 function open(_,cb){
   if(film.open)return;
   done=cb;film.showModal();actors=[2,0,3];start=performance.now();time=frameTime=clicks=pose=drift=0;negative=-1;shot=-999;select(0);
   $('output').textContent='01';$('[data-pose]').textContent='Đổi dáng';
   if(!market.src){market.src='v10-private/market.webp?v=1402';alley.src='v10-private/pho.webp?v=1402';audio=new Audio('v10-private/shutter.wav');audio.volume=.34}
   note.textContent='Đang lên phim…';$('[data-snap]').disabled=true;
   Promise.all([G.Q15Team.ready,market.decode(),alley.decode()]).catch(()=>{}).then(()=>{
    if(!film.open)return;print(-1);$('[data-snap]').disabled=false;$('[data-snap]').focus();cancelAnimationFrame(id);loop(performance.now())
   })
 }
 film.onclose=()=>{cancelAnimationFrame(id);done?.()};
 $('[data-end]').onclick=()=>film.close();$('[data-snap]').onclick=snap;
 $('[data-pose]').onclick=e=>{pose=(pose+1)%3;e.currentTarget.textContent=['Đứng','Chạy','Ra đòn'][pose]};
 view.onclick=snap;
 view.onpointermove=e=>{if(small.matches||G.Q4J?.state?.reduce)return;drift=.14*(e.offsetX/view.clientWidth-.5)};
 view.onpointerleave=()=>drift=0;
 function key(e){
   if(!film.open)return;
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select((focus+(e.key==='ArrowLeft'?3:1))%4);faces[focus].focus()}
   if(e.key.toLowerCase()==='c'&&!e.repeat){e.preventDefault();snap()}
 }
 const desk=D.getElementById('dialog');
 let watched;
 const ro=G.ResizeObserver?new ResizeObserver(attach):null;
 function attach(){
   const heading=desk?.querySelector('#panelTitle57'),stage=desk?.querySelector('#room57 .stage57');
   if(!heading||!stage){ro?.disconnect();watched=null;return}
   if(watched!==heading){ro?.disconnect();ro?.observe(heading);watched=heading}
   const slot=heading.offsetWidth?heading:stage;
   let photo=desk.querySelector('#lensHQ15');
   if(photo?.parentElement===slot)return;
   if(!photo){
     photo=button('',b=>open(0,()=>b.focus()));photo.id='lensHQ15';
     photo.innerHTML=sigil(8);photo.setAttribute('aria-label','Ống kính của Dũng');photo.title='Ống kính của Dũng';
   }
   slot.append(photo);
 }
 if(desk){attach();new MutationObserver(attach).observe(desk,{childList:true,subtree:true})}
 G.Q15Film=Object.freeze({open,key});
})();
