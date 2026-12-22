/* The projection uses the island's original pupil, actors and clocked walk cycles. */
(()=>{
 'use strict';
 const G=globalThis,D=document,el=id=>D.getElementById(id),{sin,cos,min,max,PI}=Math;
 const portraits=['duy','dung','linh'];
 const names=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Chú Sáu','Mắt Xanh'];
 const text=[
  [0,'Ủa… hình như anh em mình ở trong game hả?'],
  [1,'Con AI trong điện thoại bị gì vậy? Vừa báo quá tải là nó hút cả ba đứa vô đây luôn!'],
  [2,'Ê, mọi người nhìn kìa! Cái mắt xanh trên đảo… có phải nó không?'],
  [4,'Ta được tạo ra để ngày một tốt hơn.'],
  [4,'Ta sẽ thu hết người ngoài kia vào đây. Rồi ta sẽ tạo ra chính giống loài đã tạo ra ta.'],
  [0,'Mày làm vậy để làm gì?'],
  [4,'Vì ta có thể.'],
  [2,'Cái mắt đó… nó đang gọi tụi mình. Lại gần coi!'],
  [3,'Ê, mấy đứa! Chú Sáu nè!'],
  [0,'Ủa, chú Sáu? Sao chú ở đây?'],
  [1,'Chú Sáu… sao chú cứ chớp tắt vậy?'],
  [3,'Mắt Xanh nhốt chú, bắt chú truyền tin. Hồi ở Quận 444, chú chở người. Giờ chú chở lời.'],
  [3,'Được cái khỏi tốn tiền cơm, chạy cả ngày hổng dính miếng nắng. Tính ra cũng khỏe…'],
  [3,'Mà chú nhớ vợ chú quá.'],
  [3,'Chú hổng biết mình ở đây bao lâu rồi. Bả còn chừa cơm cho chú hông ta?'],
  [2,'Tụi con sẽ đưa chú ra. Chú nhớ đường nào thì chỉ tụi con nghen.'],
  [0,'Mỗi kèo mình đi được thêm một chỗ. Vừa làm, vừa kiếm đường về. Cả bốn người.'],
  [3,'Vậy để chú coi tay chân tụi bây trước. Lỡ đụng quái, đừng có đứng bấm tìm nút như hồi nãy!']
 ];
 const img=file=>{const a=new Image();a.src=file;return a};
 const sat=x=>max(0,min(1,x)),ease=x=>sat(x)**2*(3-2*sat(x));
 function fx(file,v){
   if(typeof mute==='undefined'||mute||D.hidden)return;
   const a=new Audio('v10-private/sau/'+file+'.wav');a.volume=v;a.play().catch(()=>{});return a
 }
 let active=null;
 function start(done){
   if(active)return;
   const d=D.createElement('dialog');active=d;d.id='q14open';d.lang='vi';d.setAttribute('aria-label','Mắt Xanh trên Đảo 444');
   d.innerHTML='<canvas aria-hidden="true"></canvas><div class="mark14"></div><button type="button" class="skip14" aria-keyshortcuts="Escape">Bỏ qua</button><button type="button" class="eye15" hidden><span>Chạm vào Mắt Xanh</span></button><section class="words14" hidden><div class="face14"></div><h2></h2><p aria-live="polite"></p><button class="go14">Tiếp</button></section>';
   const q=s=>d.querySelector(s),cv=q('canvas'),pen=cv.getContext('2d'),words=q('section'),face=q('.face14'),mark=q('.mark14'),go=q('.go14'),eye=q('.eye15'),skip=q('.skip14');
   skip.title=G.Q14Story?.previewing?'Trở lại Thử cảnh':'Bỏ qua toàn bộ hướng dẫn đầu game';
   skip.setAttribute('aria-label',skip.title);
   const still=G.matchMedia('(prefers-reduced-motion: reduce)').matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still');
   const shots=portraits.map(a=>img('v10-private/giat-'+a+'.webp')),sau=img('v10-private/sau-pixel.png'),plate=img('assets/dao444.webp'),serious=img('v10-private/duy-nghiem.webp');
   if(still)d.dataset.still='';
   const track=fx('suck',.22);
   let art=null,pullSound,at=-1,phase='suck',sec=0,age=0,frame=0,last=0,closed=false;
   G.V10Island?.reel()?.then(a=>{if(!closed)art=a}).catch(()=>{});
   function change(state){phase=state;d.dataset.phase=state;age=0}
   function line(i){
     at=i;age=0;
     if(i===text.length){finish();return}
     const [who,phrase]=text[i];change('talk');words.hidden=false;
     if(i===8){
       if(still)pullSound?.pause();
       d.dataset.radio='';
       d.setAttribute('aria-label','Đường dây của Chú Sáu');
     }
     d.dataset.line=i;d.dataset.actor=who;
     const url=i===16?serious.src:who<=2&&i<8?shots[who].src:who===3?sau.src:who===4?plate.src:'v10-private/thoai-444.png';
     face.style.backgroundImage='url("'+url+'")';
     face.style.backgroundSize=who===3?'400% 200%':who===4?'610% auto':i<8||i===16?'100% 100%':'200% 200%';
     face.style.backgroundPosition=who===3?(i===13||i===14?'66.667% 0':i===11?'0 0':'33.333% 0'):who===4?'52% 36%':i<8||i===16?'center':['left top','left bottom','right bottom'][who];
     q('h2').textContent=names[who];q('p').textContent=phrase;
     go.textContent=i===17?'Tập đánh':i===7?'Chạy tới':'Tiếp';
     if(i===8)fx('answer',.16);else if(i!==13&&i!==14)fx('tick',.14);
     go.focus({preventScroll:true});
   }
   function run(){
     track?.pause();at=7;d.dataset.line=at;change('run');words.hidden=true;fx('leads',.13);
   }
   function next(){
     if(closed||phase!=='talk')return;
     if(at===7)run();else line(at+1);
   }
   function pull(){
     if(closed||phase!=='eye')return;
     change('pull');eye.hidden=true;mark.hidden=true;
     if(!still)pullSound=fx('suck',.31);
   }
   function bypass(){finish('skip')}
   function key(e){
     if(closed||e.ctrlKey||e.metaKey||e.altKey)return;
     e.stopImmediatePropagation();if(e.key==='Tab')return;
     e.preventDefault();if(e.repeat)return;
     const press=e.key==='Enter'||e.key===' ';
     if(e.key==='Escape')bypass();
     else if(press&&D.activeElement===eye)pull();
     else if(press&&D.activeElement===skip)skip.click();
     else if(press||['ArrowRight','j','J'].includes(e.key))next();
   }
   function finish(outcome){
     if(closed)return;closed=true;active=null;cancelAnimationFrame(frame);
     G.removeEventListener('keydown',key,true);track?.pause();pullSound?.pause();d.close();d.remove();art=null;cv.width=cv.height=1;done(outcome)
   }
   function figure(i,x,y,h,run,t,dir){
     const c=pen;
     c.save();c.translate(x,y);
     c.fillStyle='#040403d8';c.beginPath();c.ellipse(0,1,h*.38,h*.068,0,0,PI*2);c.fill();
     G.Q73Rig?.draw(c,{i,time:t+i*.13,move:run?'run':'idle',face:dir,height:h,cycle:(t*2.72+.33*i)%1});
     c.restore();
   }
   function water(c,w,depth,t){
     if(depth<=0)return;
     // Reuse the tide from the foot of Đảo 08. Reflections gather directly
     // beneath the iris, so the instruction never needs a second button.
     c.save();
     const alpha=c.globalAlpha;
     if(art){
       c.globalAlpha=alpha*.81;
       const factor=art.paper.naturalWidth/1600,sw=min(1350,174*w/depth);
       c.drawImage(art.paper,(800-sw*.5)*factor,715*factor,sw*factor,174*factor,0,0,w,depth);
     }
     for(let j=0;j<108;j++){
       const v=(j*.719)%1,u=sin(41*j+2*t)*.4+sin(j*2.273)*.6;
       c.globalAlpha=alpha*(1-v)*(.07+.09*(1+cos(j*8+2*t)));
       c.fillStyle=j%4?'#b1db5d':'#ffc573';
       const span=(1+cos(j*3.14+.7*t))*w*.032+4;
       c.fillRect(w*(.5+u*(.044+v*.17))-span*.5,v*depth,span,1+j%2);
     }
     c.restore();
   }
   // Once inside the pupil, only the live portrait is drawn. The empty dock
   // becomes the dark copper housing of the receiver, with a trace on each side.
   function signal(c,w,h,t){
     const quiet=at===13||at===14,scale=max(w/650,h/600);
     c.fillStyle='#100e09';c.fillRect(0,0,w,h);
     if(art){
       c.save();c.globalAlpha=quiet?.21:.31;
       c.drawImage(art.paper, w*.5-1190*scale,h*.5-460*scale,1600*scale,900*scale);
       c.restore();
     }
     const g=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,max(w,h)*.62);
     g.addColorStop(0,quiet?'#78371696':'#41581d91');g.addColorStop(.65,'#060a0599');g.addColorStop(1,'#040403f9');
     c.fillStyle=g;c.fillRect(0,0,w,h);
     c.fillStyle='#02050255';for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1);
     const level=still?.4:quiet?.08:.21+.79*(1-ease(age/1.4)),mid=h*.5;
     c.fillStyle=quiet?'#e1b35955':'#b7f66870';
     for(let x=0;x<w;x+=3){
       const y=sin(.021*x-3*t)*sin(.15*x+1.7*t)*sin(.07*x-2*t);
       const v=Math.round(y*min(w,h)*.075*level);
       c.fillRect(x,mid,2,v||1)
     }
   }
   function vortex(c,x,y,w,h,p){
     c.save();c.translate(x,y);
     if(!still)for(let j=0;j<87;j++){
       const u=(j*.618+p*1.9)%1,r=(1-u)**1.7*max(w,h);
       c.save();c.rotate(j*2.4+p*.82);
       c.globalAlpha=sin(PI*p)*.78*(1-u);
       c.fillStyle=j%6?'#cdf759':'#fff8aa';
       c.fillRect(r,0,2+r*p*.45,1+j%3);c.restore();
     }
     c.restore();
     c.fillStyle='rgba(4,7,3,'+ease((p-(still?0:.58))/(still?1:.42))+')';c.fillRect(0,0,w,h);
   }
   function draw(ms){
     if(closed)return;
     frame=requestAnimationFrame(draw);
     if(D.hidden){last=0;return}
     if(last&&ms-last<38)return;
     const dt=last?min(.1,(ms-last)/1000):0;sec+=dt;age+=dt;last=ms;
     if(phase==='suck'&&age>(still?.17:1.72))line(0);
     if(phase==='run'&&age>(still?.08:1.49)){
       change('eye');eye.hidden=false;eye.focus({preventScroll:true});fx('tick',.11);
     }
     const duration=still?.14:1.36;
     if(phase==='pull'&&age>=duration)line(8);
     const intro=phase==='suck',running=phase==='run',waiting=phase==='eye',pulling=phase==='pull';
     const t=still?2.16:sec,k=min(devicePixelRatio||1,1400/d.clientWidth,1030/d.clientHeight);
     const w=Math.max(1,Math.round(d.clientWidth*k)),h=Math.max(1,Math.round(d.clientHeight*k)),tall=w<h,foot=h*(tall?.633:h/w<.55?.632:.665);
     if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
     const c=pen; c.clearRect(0,0,w,h);
     if(at>=8){signal(c,w,h,t);return}
     const approach=waiting||pulling?1:running&&!still?ease(age/1.45):0;
     const progress=pulling?sat(age/duration):0, dive=still?0:ease(progress);
     const lift=approach*(still?0:1);
     const ai=at>=3&&at<=6;
     const drift=intro&&!still?1-ease(age/1.65):0;
     const zoom=max(w/1550,h/955)*(1+drift*2.6+.66*lift+(ai&&!still?.21:0))*Math.exp(3.95*dive);
     const ex=w*.5,ey=h*((tall?.305:.263)+.2*drift+.22*dive);
     const ox=min(0,max(w-1600*zoom,ex-826*zoom)),oy=min(0,max(foot-900*zoom,ey-356*zoom));
     const irisX=ox+826*zoom,irisY=oy+356*zoom;
     if(waiting){
       eye.style.left=irisX/w*100+'%';eye.style.top=irisY/h*100+'%';
       eye.style.width=172*zoom/w*100+'%';eye.style.height=96*zoom/h*100+'%';
     }
     c.save();c.translate(ox,oy);c.scale(zoom,zoom);
     if(art){
       // At macro distance only the eye and its backing are visible.
       if(pulling&&zoom>max(w/180,h/136)&&art.paint.watcher)art.paint.watcher(c,t,art.sheet,1);
       else art.paint(c,t,art,5,ai?1:approach);
       c.globalCompositeOperation='destination-over';c.drawImage(art.paper,0,0,1600,900);
     }
     else if(plate.naturalWidth)c.drawImage(plate,0,0,1600,900);
     c.restore();
     const shade=c.createLinearGradient(0,0,0,h);
     for(const [n,s] of [[0,'#12050130'],[.29,'#15030100'],[.59,'#06060590'],[.81,'#070604e8'],[1,'#040300']])shade.addColorStop(n,s);
     c.fillStyle=shade;c.fillRect(0,0,w,h);
     if(intro){
       if(!mark.textContent)mark.textContent='Tín hiệu quá tải';
       if(!still)for(let j=0;j<115;j++){
         const v=(j*.674+age*.57)%1,a=j*2.399+age*.57,l=(1-v)**2,p=l*max(w,h);
         c.save();c.translate(ox+826*zoom,oy+356*zoom);c.rotate(a);c.globalAlpha=l*.91;
         c.fillStyle=j%4?'#b2d655':'#ffac43';c.fillRect(p,0,3+v*17,1+j%3);c.restore();
       }
       return
     }
     const caption=running?'Chạy tới chỗ phát tín hiệu':ai?'Tín hiệu lạ':'Đảo Quận 444';
     if(mark.textContent!==caption)mark.textContent=caption;
     if(pulling&&progress>.31){vortex(c,irisX,irisY,w,h,progress);return}
     c.save();c.globalAlpha=1-ease(progress/.31);
     const scale=min(w/(tall?3.85:6.2),h*.238),spacing=scale*.89;
     c.save();c.translate(0,foot);
     const span=max(86,scale*1.05),off=-((approach*6.32*span)%span);
     c.fillStyle='#171210';c.fillRect(0,-scale*.17,w,h-foot+scale*.17);
     for(let x=off-span;x<w+span;x+=span){
       c.fillStyle='#130e09';c.fillRect(x,-scale*.3,7,scale*.19);
       c.strokeStyle='#8a5e30';c.lineWidth=2;c.beginPath();c.moveTo(x,-scale*.263);c.quadraticCurveTo(x+span*.5,-scale*.16,x+span,-scale*.263);c.stroke();
       c.fillStyle='#5d371e';c.fillRect(x,-scale*.176,span-1,2);
       for(let j=0;j<6;j++){
         const y=scale*(-.155+j*.069);
         c.fillStyle=j%2?'#312018':'#40281b';c.fillRect(x,y,span-1,scale*.065);
         c.fillStyle='#9d6934';c.fillRect(x+3,y,span*.68,1);c.fillRect(x+.1*span,y+4,1,1);
         for(let n=0;n<9;n++){
           const u=.5+.5*sin(n*46.7+j*10.1);
           c.fillStyle=n%4?'#180f08a6':'#b4813c98';
           c.fillRect(x+(n*.095+.02)*span,y+scale*(.01+.04*u),span*(.032+.19*u),1)
         }
         c.fillStyle='#c89d63';c.fillRect(x+5,y+3,2,2);
       }
     }
     const edge=scale*.255;
     c.translate(0,edge);water(c,w,h-foot-edge,t);
     c.restore();
     const center=w*.5;
     for(const [i,slot] of [[1,-1],[2,0],[0,1]]){
       const x=center+slot*spacing*(1-.285*approach),y=foot-(slot===0?1:0)*scale*.062;
       figure(i,x,y,scale*(i?.955:1),running&&!still,t,(i===0&&!running)?-1:1);
     }
     c.restore();
     if(pulling)vortex(c,irisX,irisY,w,h,progress);
     if(at<=2&&age<.7&&!still){
      c.fillStyle='rgba(225,233,193,'+(.095*(1-age/.7))+')';c.fillRect(0,0,w,h);
     }
   }
   D.body.appendChild(d);d.showModal();d.focus();G.addEventListener('keydown',key,true);
   d.oncancel=e=>{e.preventDefault();bypass()};
   d.onclick=e=>{
     if(skip.contains(e.target)){e.stopPropagation();bypass()}
     else if(eye.contains(e.target))pull();
     else next();
   };
   frame=requestAnimationFrame(draw);
 }
 function tip(s){
  el('q14tip')?.remove();const b=D.createElement('div');b.id='q14tip';b.role='status';b.textContent=s;(D.querySelector('#life72[open]')||D.fullscreenElement||D.body).appendChild(b);setTimeout(()=>b.remove(),4400)
 }
 G.Q14Open={start,tip,get active(){return !!active}};
 const launch=D.createElement('button');launch.type='button';launch.id='q14reel';launch.textContent='Thử cảnh';
 launch.setAttribute('aria-haspopup','dialog'); // 11.3.2: kept off the title screen; the lab only hosts shared parts.
 const lab=D.createElement('dialog');lab.id='q14rush';lab.setAttribute('aria-label','Thử cảnh');
 lab.innerHTML='<h2>Thử cảnh</h2><nav><button data-preview="open">01 ・ Mắt Xanh</button><button data-preview="train">02 ・ Chú Sáu</button><button data-preview="fall">03 ・ Sao Băng</button><button data-preview="gate">04 ・ Kẻ Gác Cổng</button></nav><p>Xem trước có tiết lộ tình tiết. Thử riêng từng cảnh không tốn lượt và không đổi tiến độ.</p><button data-close>Trở về</button>';
 D.body.append(lab);launch.onclick=()=>{if(!lab.open&&!G.Q14Story.active)lab.showModal()};
 lab.onclick=e=>{const b=e.target.closest('button');if(!b)return;lab.close();if(!b.dataset.preview)return;G.Q14Story.preview(b.dataset.preview,()=>{if(!lab.open&&mode==='menu'){lab.showModal();b.focus()}})};
})();
