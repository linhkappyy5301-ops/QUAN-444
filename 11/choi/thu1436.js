// Playable field manual. Each example owns its own small clock, props and cast.
// Never calls a game action, uses the game RNG, or commits a reward.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 const groups=[
 ['Săn quái',[
  ['ne','Né sao rơi','K','Lướt','Đợi vòng khép rồi lướt ngang.','Né trúng nhịp! Đánh trả trong 2 giây.'],
  ['tra','Phản đòn','J','Đánh trả','Né chuẩn rồi đánh trúng trong 2 giây.','×1 hồi thêm EN. ×80 phá giáp.'],
  ['di','Di chuyển','D','Đi tới','Kéo cần trái về phía lọ sáng.','Tới gần là tự nhặt.'],
  ['quet','Mẫu quái rơi','J','Đánh','Đánh đòn cuối để hạ quái.','Mẫu rơi tự bay về túi!'],
  ['danh','Nối đòn','J','Đánh','Giữ Đánh để nối đòn.','Ba đòn liền! Thanh lực đang lên.'],
  ['chieu','Đột kích','U','Tung chiêu','Đưa quái vào tầm rồi bấm Đột kích.','Trúng đích! Chờ chiêu hồi để dùng lại.'],
  ['hoa','Hóa thân','Q','Hóa thân','Đủ 4 đòn trúng và đầy lực. Chạm khi nút sáng.','Duy hóa quái! Tranh thủ đánh ngay.'],
  ['cong','Rời ải','N','Ra cổng','Xong mục tiêu, tìm cổng sáng.','Qua cổng cuối để chốt thưởng.']
 ]],
 ['Đảo 444',[
  ['keo','Chọn kèo','','Nhận kèo F','Bắt đầu bằng kèo hạng F.','Thắng 2 kèo săn để mở Phương Linh.'],
  ['gio','Một ngày trên đảo','','Đi săn','Mỗi ngày có một buổi sáng và một buổi tối.','Hết buổi sáng. Tối nay làm việc lẻ nhé!'],
  ['dau','Công tuần','','Đóng dấu','Thắng kèo hoặc làm việc lẻ để lấy dấu.','Đủ 4 dấu! Chọn xu hoặc tiêu bản.'],
  ['truyen','Mắt Xanh','','Mở sổ','Xem chương hiện tại và việc cần làm.','Theo chỉ dẫn để tiến tới ngày 28.'],
  ['ket','Sau trận','','Kèo tiếp','Muốn săn tiếp hay về đảo để rèn?','Kèo mới đã sẵn sàng.'],
  ['muc','Nhiệm vụ','','Xem quà','Làm đủ 3 việc ngày hoặc 3 việc tuần.','Quà tự vào túi khi đủ việc.']
 ]],
 ['Đồng đội',[
  ['doi','Xếp đội','','Chọn Linh','Chọn ô hỗ trợ, rồi chọn người trong khu.','Duy dẫn đội. Linh đã vào ô hỗ trợ.'],
  ['goi','Gọi hỗ trợ','1','Gọi Linh','Đang bị vây? Gọi người ở ô đầu tiên.','Linh dựng khiên, giữ chân quái ở gần!'],
  ['anh','Ống kính của Dũng','J','Đánh','Đánh trúng quái để tự ghi hồ sơ.','Đã ghi hồ sơ. Dũng có thể gọi loài này!'],
  ['ao','Trang phục','','Xem hai dạng','Xem tạo hình trước khi mặc.','Mở tủ để xem thử thách của từng bộ.'],
  ['tui','Túi cứu thương','H','Dùng túi','Tự hồi khi máu dưới 40%. Có thể dùng sớm.','Hồi tối đa 35 máu, 1 lần mỗi kèo.'],
  ['dau104','Đấu trường','','Xem đối thủ','Chọn đội trưởng và tối đa 2 hỗ trợ.','Hai đội đối đầu. Né đòn rồi phản công!']
 ]],
 ['Xưởng Sắt',[
  ['ren','Rèn chỉ số','','Gõ búa','Xem giá xu và tiêu bản trước khi rèn.','Máu và công cùng tăng.'],
  ['ky','Luyện chiêu','','Luyện ô U','Chọn chiêu muốn nâng.','Nâng cấp chiêu để ra đòn mạnh hơn.'],
  ['cay','Nhánh luyện','','Chọn nhánh','Mỗi tầng được học một trong hai nhánh.','Nhánh sáng lên. Có thể đổi lại sau.'],
  ['kho','Kho chiêu','','Gắn ô U','Chọn ô trước, rồi chọn nguồn chiêu.','Đổi chiêu, giữ nguyên trang phục.'],
  ['mau','Tiêu bản S+','','Gắn Sao rơi','Hạ Sao Băng Xé Trời khi có đồng hồ 30 giây.','Gắn mẫu để dùng chiêu Sao rơi!'],
  ['mo','Mở ô thứ hai','','Mở ô I','Xong nhiệm vụ ngày hoặc tuần để có lượt mở.','Dùng xu và lượt mở để có thêm một chiêu.']
 ]],
 ['Việc lẻ',[
  ['photo','Săn ảnh','','Chụp','Chụp lúc con quái vào giữa khung.','Đúng nét! Săn ảnh giúp giảm giá tiệm ảnh.'],
  ['mine','Đào B3','','Đào ô sáng','Cách 1 bước. Chỉ tính ngang và dọc.','Trúng mạch! Bạn tìm thấy tiêu bản.'],
  ['rice','Giao cơm','','Giao cơm','Đến cờ vàng rồi chọn Giao cơm.','Giao xong! Mở cơ hội xây quán miễn phí.'],
  ['leaf','Phát tờ rơi','','Đưa tờ rơi','Tờ rơi sạp vải. Ai muốn mua lụa?','Đúng khách! Phát tờ rơi để kiếm xu.']
 ]],
 ['Dạo phố',[
  ['pho','Người quen','','Bắt chuyện','Tìm dấu ! để nhận việc.','Đến gần rồi chạm biểu tượng hoặc bấm E.'],
  ['xay','Xây phố','','Dựng quán','Giao cơm rồi vào Xây phố.','Quán đầu tiên đã mở cửa!'],
  ['bai','Bàn bài','','Chọn thủ','Còn 2 EN. Chọn thẻ vừa sức để thủ.','Đỡ được đòn! Thắng lượt này lấy 1 điểm.'],
  ['radio','Radio 444','','Bật đài','Trên đảo, chọn Thêm → Radio 444.','Chọn Bài khác để chuyển bài.'],
  ['boss','Săn trùm','','Phản công','Né vòng báo đòn, đánh lúc trùm nghỉ.','Thử lại cùng kèo để vượt mốc cũ.']
 ]]];
 const all=groups.flatMap(([,list],g)=>list.map(([id,title,key,verb,how,win],j)=>({id,title,key,verb,how,win,g,j})));
 const byId=new Map(all.map(a=>[a.id,a]));
 const lookup=id=>byId.get(id)||byId.get('keo');
 const ink='#140f0d',sand='#ffedc1',brass='#e4ad59',red='#ea502b',jade='#88f5d9';
 const TAU=2*Math.PI,clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t));
 const quiet=()=>G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')||G.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
 const pool=new Map(),get=k=>{
  if(!pool.has(k)){const im=new Image();pool.set(k,im);im.src=G.ThuFiles?.[k]||'assets/'+k}
  return pool.get(k)
 };
 const backgrounds=['ban71/z3b.webp','ban71/z0a.webp','xuan-ve.webp','xuan-ve.webp','ban71/z2a.webp','ban71/z1b.webp'];
 const bodies=['human-idle.png','dung-new.png','linh-new.png','duy-idle.png'];
 const timers=new WeakMap();
 function scene(cv,a,time,phase,done,still){
  const c=cv.getContext('2d'),w=480,h=250,t=still?.5:time,p=smooth(done/.58),id=a.id;
  c.save();c.scale(cv.width/w,cv.height/h);c.fillStyle=ink;c.fillRect(0,0,w,h);
  const im=get(backgrounds[a.g]);
  if(im.naturalWidth){
   const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);
   c.drawImage(im,(w-im.naturalWidth*s)*.5,(h-im.naturalHeight*s)*.5,im.naturalWidth*s,im.naturalHeight*s);
  }
  function rect(x,y,b,d,col,edge){
   c.fillStyle=col;c.fillRect(x,y,b,d);
   if(edge){c.strokeStyle=edge;c.lineWidth=2;c.strokeRect(x+1,y+1,b-2,d-2)}
  }
  const wash=c.createLinearGradient(0,0,0,h);wash.addColorStop(0,'#0b0906ba');wash.addColorStop(.5,'#170e0838');wash.addColorStop(1,'#0e0b08e8');rect(0,0,w,h,wash);
  function line(points,col=sand,l=3){
   c.strokeStyle=col;c.lineWidth=l;c.lineCap='round';c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
  }
  function oval(x,y,b,d,fill,stroke,l=3){
   c.beginPath();c.ellipse(x,y,b,d,0,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}
  }
  function say(x,y,s,col=sand,sz=26,max=300){
   c.save();c.font=sz+'px VietMoc16,BangDo444,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.strokeStyle=ink;c.strokeText(s,x,y,max);c.fillStyle=col;c.fillText(s,x,y,max);c.restore()
  }
  function spark(x,y,col=brass){
   if(!done||done>1.05||still)return;
   c.save();c.globalAlpha=1-clamp(done);
   for(let i=0;i<14;i++){const v=TAU*i/14,r=26+done*(69+(i%3)*28);line([[x+Math.cos(v)*r,y+Math.sin(v)*r],[x+Math.cos(v)*(r+14),y+Math.sin(v)*(r+14)]],i%3?col:sand,3)}
   c.restore()
  }
  function dude(i,x,y=210,ht=144,move='idle',f=1){
   c.save();oval(x,y,ht*.35,ht*.067,'#080907bd');c.translate(x,y);
   const opts={i:i===3?0:i,skin:'original',evo:i===3,face:f,time:t,cycle:(t*1.9)%1,step:0,move,progress:clamp(done/.65),height:ht,span:ht,still};
   let painted=false;
   if(G.Q73Rig&&typeof assets!=='undefined')painted=G.Q73Rig.draw(c,opts);
   if(!painted){
    const im=get(bodies[i]);
    if(im.naturalWidth){const width=im.naturalWidth*ht/im.naturalHeight;c.scale(f,1);c.drawImage(im,-width*.5,-ht,width,ht)}
   }
   c.restore()
  }
  function foe(k,x,y,size=120,wind=0){
   const n=still?8:wind?wind:8+Math.floor(t*18)%24;
   const im=G.Q14Beasts?.frame(k,n);
   if(im)c.drawImage(im,x-size*.91,y-size*1.32,size*1.82,size*1.55)
  }
  function jar(x,y){
   rect(x-16,y-35,32,38,ink,brass);rect(x-11,y-29,22,27,'#547b58');rect(x-7,y-20,14,13,jade);rect(x-8,y-43,16,10,'#9f5434',brass);
   line([[x-19,y-27],[x-23,y-8],[x-15,y+2]],sand,2);say(x,y-60,'✦',jade,23)
  }
  function meter(x,y,b,value,col){
   rect(x,y,b,14,ink,'#ba8d53');rect(x+3,y+3,(b-6)*clamp(value),8,col)
  }
  function tick(x,y){oval(x,y,17,17,ink,jade,2);line([[x-8,y],[x-2,y+7],[x+9,y-7]],jade,4)}
  function frame(x,y,b,d,col){
   for(const i of [-1,1])for(const j of [-1,1]){
    const px=x+i*b/2,py=y+j*d/2;line([[px-19*i,py],[px,py],[px,py-19*j]],col,4)
   }
  }
  function hit(x,y){
   if(!done||done>.95)return;
   c.save();c.translate(x,y);c.rotate((p-.5)*1.75);c.beginPath();c.moveTo(-36,-55);c.quadraticCurveTo(97,-8,-20,48);c.quadraticCurveTo(49,0,-36,-55);c.fillStyle='#fff1c2';c.strokeStyle='#962311';c.lineWidth=3;c.fill();c.stroke();c.restore();spark(x,y)
  }
  function arrow(x,y,col){line([[x-9,y-6],[x,y+3],[x+9,y-6]],col,4)}
  const aY=still?0:Math.sin(t*5)*4;
  const swinging=done>0&&done<.65;
  if(id==='ne'){
   const x=160+142*p,py=195,warning=phase>.75||done;
   oval(160,py,82,29,'#b02a165f','#ffc582',2);
   const r=82-54*phase;
   oval(160,py,r,r*.36,null,warning?sand:red,4);
   for(const dir of [-1,1])line([[160+dir*(r+20),py-7],[160+dir*(r+10),py],[160+dir*(r+20),py+5]],sand,3);
   if(done){c.save();c.globalAlpha=.43*(1-p*.6);dude(0,160,194,124,'dash');c.restore();line([[105,152],[x-12,145]],jade,3)}
   foe('meteor',done?345-185*p:347-52*phase,done?143+p*68:143+phase*12,129,done?64:48+Math.round(phase*12));
   dude(0,x,py,127,swinging?'dash':'idle');spark(160,175,red);
   if(done)say(338,56,'+8 EN',jade,28);
   else{meter(90,224,140,phase,warning?jade:brass);if(warning)arrow(160,49+aY,jade)}
  }else if(id==='quet'||id==='anh'){
   // One strike, two different results. A live hit records a species, while
   // the sample in the first example drops only after the finishing blow.
   const lens=id==='anh',x=lens?106:122+72*smooth(done/.29);
   const impact=smooth((done-.17)/.14),fall=smooth((done-.28)/.31);
   const target=323+22*impact;
   dude(lens?1:0,x,213,145,swinging?'attack':'idle');
   if(lens||fall<1){
    c.save();c.translate(target,210);
    if(!lens){c.rotate(.76*fall);c.globalAlpha=1-fall}
    foe(lens?'hoa':'pounce',0,5,129);c.restore();
    meter(256,42,146,lens?1-.38*impact:.22*(1-impact),red)
   }
   if(lens){
    if(done>0&&done<.33&&!still){
     const end=161+165*clamp(done/.18);
     line([[161,131],[end,141]],brass,6);line([[161,131],[end,141]],sand,2)
    }
    if(impact){
     frame(target,140,160-15*impact,131,jade);
     spark(target-46,139,jade);
     rect(143,62,126,41,'#111a14ed',brass);tick(166,82);say(223,83,'Đã ghi',jade,25,77)
    }
   }else{
    if(impact&&done<.53&&!still)hit(target-46,144);
    if(fall>0){
     const f=still?1:smooth((done-.56)/.54);
     const path=u=>[345-(345-x)*u,201-56*u-72*Math.sin(Math.PI*u)-45*Math.sin(Math.PI*fall)];
     if(f<1){
      if(f>0)line([.18,.12,.06,0].map(d=>path(clamp(f-d))),jade,3);
      jar(...path(f))
     }else{
      jar(x-73,151);tick(x-49,135);say(x+81,70,'+1 mẫu',jade,28)
     }
    }
   }
  }else if(['tra','danh','chieu','boss','dau104','goi','mau','ky'].includes(id)){
   const x=122+(id==='chieu'?165:68)*p,target=337+18*p;
   const star=id==='tra'||id==='mau';
   if(id==='goi'){
    dude(0,85,212,122);
    if(done){
     oval(85,143,64*p,81*p,'#92eeff27','#acf5fa',3);
     line([[55,181],[85,194],[114,181]],'#ceffff',3);
     spark(85,147,'#9ed2ff')
    }
    c.save();c.globalAlpha=done?.5+p*.5:.48;
    dude(2,170,201,136,swinging?'support':'idle');
    c.restore()
   }
   else dude(0,id==='mau'?122:x,213,145,swinging?'attack':'idle');
   if(id==='dau104')dude(1,target,214,145,'attack',-1);
   else foe(star&&id!=='mau'?'meteor':id==='boss'?'boss':'pounce',target,star?185:216,id==='boss'?164:132,id==='goi'&&done?16:0);
   if(id==='goi'&&done){
    c.save();c.translate(target,206);c.scale(p,p);
    for(const [dx,dy,ang] of [[-43,102,-.31],[42,92,.28],[16,134,.1],[-18,129,-.1],[0,88,.22]]){
     c.save();c.translate(dx,0);c.rotate(ang);
     c.beginPath();c.moveTo(-15,-11);c.lineTo(-14,-dy*.68);c.lineTo(0,-dy);c.lineTo(15,-dy*.66);c.lineTo(12,0);c.closePath();
     c.fillStyle='#87dcff70';c.fill();c.strokeStyle='#b3e7f8';c.lineWidth=2;c.stroke();line([[0,-dy],[6,-dy*.62],[-1,-14]],'#ceffff',1.6);
     c.restore()
    }
    c.restore();spark(target,165,'#b5f5ff')
   }
   if(id==='mau')foe('meteor',325,90+95*p,85,55);
   meter(268,35,150,1-(id==='goi'?0:.66*p),red);
   if(done){
    if(id==='danh'){
     for(let j=0;j<3;j++)if(done>j*.18&&done<j*.18+.27){
      c.save();c.translate(target-48,130+j*15);c.scale(j===1?-1:1,1);hit(0,0);c.restore()
     }
    }else if(id!=='goi')hit(target-44,144);if(id==='tra')say(164,50,G.QHard991?.enabled?'PHÁ GIÁP':'+10 EN',jade);
    if(id==='danh')say(200,41,Math.ceil(3*p)+' HIT',brass)
   }else if(id==='tra')meter(63,219,115,1-phase,jade);
   else if(id==='boss')oval(128,216,106*phase+12,20,'#bf392637',red,2);
  }else if(['di','cong','tui','hoa','ao'].includes(id)){
   const walk=id==='di'||id==='cong',x=walk?105+236*p:233;
   if(id==='cong'){for(let i=0;i<3;i++)oval(354,126,49-i*9,88-i*10,'#080d0e5a',i===1?brass:jade,3);say(354,117,'»',jade,52)}
   if(id==='di'&&p<.85){jar(345,192+aY);oval(345,201,42,10,null,jade,2)}
   if(walk&&!done)for(let j=0;j<4;j++)say(173+j*35+phase*15,203,'›',brass,32);
   if(id==='tui'){meter(138,55,207,.3+.35*p,jade);say(367,131,p?'+35':'✚',jade,46)}
   if(id==='hoa')meter(151,45,164,1-p,brass);
   dude((id==='hoa'||id==='ao')&&p>.4?3:0,x,221,walk?137:152,swinging&&walk?'run':'idle');
   spark(x,133,jade);if(id==='di'&&p>.85)tick(346,46)
  }else if(['doi','leaf','pho'].includes(id)){
   const row=id==='doi'?[0,2,1]:[2,0,1];
   row.forEach((j,i)=>{
    const x=100+i*136,chosen=id==='doi'?i===1:i===2;
    if(chosen)frame(x,136,116,156,done?jade:brass);
    dude(j,x,204,131-j*3);
    if(id==='leaf'){
     say(x,225,['Vá xe','Ăn ốc','Mua lụa'][i],chosen?jade:sand,24);
     if(chosen&&done)tick(x,53)
    }else if(chosen){if(done)tick(x,48);else say(x,51+aY,id==='pho'?'!':'↓',brass,32)}
   });
   if(id==='leaf')rect(149+198*p,142-42*Math.sin(p*Math.PI),28,34,sand,ink)
  }else if(id==='photo'){
   const x=done?240:70+340*phase;
   foe('bat',x,201,111);
   const on=Math.abs(x-240)<74;
   frame(240,128,162,141,on?jade:brass);oval(240,126,12,12,null,on?jade:sand,2);
   if(done&&done<.2&&!still)rect(0,0,w,h,'#fff3cc73');
   if(done)tick(322,59)
  }else if(id==='mine'||id==='rice'){
   for(let j=0;j<3;j++)for(let i=0;i<4;i++)rect(103+70*i,36+61*j,66,58,'#302218f0','#966339');
   if(id==='mine'){
    say(206,129,1,sand,34);frame(275,126,65,55,brass);
    if(done){jar(275,145);spark(274,119,jade)}else arrow(275,110+aY,sand)
   }else{
    const path=[[132,186],[202,186],[202,125],[272,125],[342,125],[342,62]];
    line(path,brass,4);const j=Math.min(4,Math.floor(p*5)),f=p*5-j,hit=path[j];
    oval(hit[0]+(path[j+1][0]-hit[0])*f,hit[1]+(path[j+1][1]-hit[1])*f,12,12,jade,ink);
    if(done>.65)tick(342,62);else{line([[333,80],[333,43],[360,52],[333,62]],'#ffdb6b',4);line([[336,50],[349,53],[336,55]],'#ffdb6b',4)}
   }
  }else if(['ren','kho','cay','mo'].includes(id)){
   dude(0,112,218,143);
   if(id==='ren'){
    say(302,88,'Máu',sand,24);meter(214,110,187,.58+p*.24,jade);
    say(302,159,'Công',sand,24);meter(214,179,187,.41+p*.25,brass);spark(306,125)
   }else if(id==='cay'){
    for(const dir of [-1,1]){const x=305+dir*58;line([[305,184],[305,137],[x,97]],dir<0&&done?jade:brass,4);oval(x,82,31,31,ink,dir<0&&done?jade:brass);say(x,83,dir<0?'A':'B',sand,25)}
    oval(305,179,26,26,ink,brass);if(done)tick(247,82);else arrow(247,42+aY,sand)
   }else{
    for(let j=0;j<2;j++){const x=248+91*j;rect(x-36,97,74,71,ink,j===+(id==='mo')?(p?jade:brass):'#755836');say(x,134,j?'I':'U',sand,33)}
    if(id==='kho'){foe('meteor',248,87+71*p,58)}else if(done)tick(367,102);else say(340,73,'?',brass,37)
   }
  }else if(id==='radio'||id==='xay'){
   if(id==='radio'){
    rect(135,62,211,136,'#744224',ink);rect(145,74,191,112,'#231913',brass);
    for(let i=0;i<18;i++){const l=done?18+42*(.5+Math.sin(i*5+t*12)*.5):6;rect(158+i*9,164-l,6,l,i>12?brass:jade)}
    say(240,103,'RADIO 444',sand,23)
   }else{
    dude(0,108,215,126);rect(200,194-p*87,188,p*87,'#59311a',brass);
    for(let i=0;i<6;i++)rect(188+35*i,163-p*92,35,34,i%2?'#a6311c':'#e5be7f',ink);
    if(done){say(292,143,'CƠM TẤM',sand,29);spark(316,81)}
   }
  }else if(id==='dau'){
   for(let i=0;i<4;i++){const x=87+i*100;oval(x,129,40,40,ink,brass,4);if(i<3||p)tick(x,129);else arrow(x,116+aY,sand)}
   if(done)spark(387,129,jade)
  }else if(id==='gio'||id==='truyen'){
   const x=120+230*p;
   if(id==='gio'){oval(x,105-18*Math.sin(p*Math.PI),41,41,p?'#b7dbca':'#ffc164',ink);if(p)oval(x-14,90,35,35,'#201b13');say(x,185,p?'TỐI':'SÁNG')}
   else{oval(240,128,132,68,'#241f0f',brass,6);oval(240,128,62,59,'#8cbc3e',ink,4);oval(223+35*p,128,11,48,ink);meter(105,215,270,.4+.2*p,brass)}
  }else{
   const labels=id==='keo'?['F','E','D']:id==='bai'?['3 EN','2 EN','4 EN']:id==='ket'?['Đảo','Kèo tiếp','Đội']:['Ngày','Tuần','Quà'];
   const goal=id==='keo'?0:id==='muc'?2:1;
   labels.forEach((s,i)=>{
    const x=110+130*i,up=i===goal,y=up?126-p*12+aY:134;
    rect(x-50,y-66,100,132,up?'#762d1eee':'#15201def',up?done?jade:brass:'#a48053');
    line([[x-40,y-53],[x+40,y-53]],brass,1);line([[x-40,y+53],[x+40,y+53]],brass,1);
    say(x,y,s,sand,s.length>1?25:48,88);if(up){if(p)tick(x,y+52);else arrow(x,y-39,sand)}
   })
  }
  c.restore()
 }
 // In the first pass the actor plays both sides. The second pass waits for
 // a real input and never advances on a timer, including in reduced motion.
 const isTimed=a=>a.id==='ne'||a.id==='photo';
 let current=null;
 function stop(host){
  const old=timers.get(host);if(!old)return;
  old.stopped=true;cancelAnimationFrame(old.raf);timers.delete(host);
  if(current===old)current=null;
 }
 function animate(host,cv,state,frame){
  stop(host);timers.set(host,state);
  let last=-1;
  const loop=ms=>{
   if(state.stopped)return;
   if(!host.isConnected||!host.contains(cv)||host.closest('dialog:not([open]),[hidden]')){stop(host);return}
   const still=quiet();
   if(!D.hidden&&ms-last>=(still?275:1000/24-1)){
    const dt=last<0?0:Math.min(.10,(ms-last)/1000);
    last=ms;frame(dt,still)
   }
   if(!state.stopped)state.raf=requestAnimationFrame(loop)
  };
  state.raf=requestAnimationFrame(loop)
 }
 function mini(host,id){
  if(!host)return;
  const a=lookup(id),cv=D.createElement('canvas');cv.width=360;cv.height=188;cv.setAttribute('aria-hidden','true');
  host.replaceChildren(cv);
  let t=0;
  animate(host,cv,{},(dt,still)=>{
   t+=dt;const at=t%2.85;
   scene(cv,a,t,still?.86:clamp(at/1.35),still?.64:Math.max(0,at-1.18),still)
  })
 }
 function mount(host,first='ne'){
  stop(host);
  host.innerHTML='<div class="hoc1436"><div class="mon1436" role="group" aria-label="Chủ đề">'+groups.map(([name],i)=>'<button type="button" data-group1436="'+i+'">'+name+'</button>').join('')+'</div>'+
   '<div class="baitap1436"><div class="chon1436"><button type="button" data-prev1436 aria-label="Bài trước">‹</button><select aria-label="Chọn bài tập"></select><button type="button" data-next1436 aria-label="Bài sau">›</button></div>'+
   '<div class="san1436"><canvas width="720" height="375" role="img"></canvas><b></b><span></span></div>'+
   '<div class="nhac1436" role="status"></div><div class="lam1436"><button type="button" class="lap1436">Xem mẫu</button><button type="button" class="ra1436"></button></div></div></div>';
  const root=host.firstElementChild,q=s=>root.querySelector(s),bar=q('select'),cv=q('canvas'),state={t:0,at:0,done:0,miss:0},action=q('.ra1436'),again=q('.lap1436'),info=q('.nhac1436'),badge=q('.san1436 b');
  for(const type of ['click','pointerdown','pointerup'])root.addEventListener(type,e=>e.stopPropagation());
  const visited=new Set();
  const text=(el,word)=>{if(el.textContent!==word)el.textContent=word};
  const hint=a=>G.U4?.touch||G.matchMedia?.('(pointer:coarse)').matches?a.how:
   ({di:'Bấm D để tới lọ sáng.',danh:'Giữ J để nối đòn.',goi:'Bấm 1 để gọi hỗ trợ.',hoa:'Đủ 4 đòn trúng và đầy lực. Bấm Q khi nút sáng.'}[a.id]||a.how);
  function reset(id,demo=true){
   const a=state.a=lookup(id);
   state.t=state.at=state.done=state.miss=0;state.demo=demo&&!quiet();
   root.dataset.lesson=a.id;
   if(a.key)action.setAttribute('aria-keyshortcuts',a.key.toLowerCase());
   else action.removeAttribute('aria-keyshortcuts');
   for(const b of root.querySelectorAll('[data-group1436]'))b.setAttribute('aria-pressed',String(+b.dataset.group1436===a.g));
   if(bar.dataset.group!==String(a.g)){
    bar.innerHTML=groups[a.g][1].map(([id,s])=>'<option value="'+id+'">'+s+'</option>').join('');
    bar.dataset.group=a.g;
   }
   bar.value=a.id;
   cv.setAttribute('aria-label',a.title+'. '+hint(a));text(q('.san1436 span'),(a.j+1)+' / '+groups[a.g][1].length);
   again.textContent='Xem mẫu';paint(0,quiet())
  }
  function next(d){
   const n=all.indexOf(state.a);
   reset(all[(n+d+all.length)%all.length].id)
  }
  function paint(dt,still){
   const s=state,a=s.a;
   if(still)s.demo=false;
   s.t+=dt;s.at+=dt;s.miss=Math.max(0,s.miss-dt);
   if(s.demo&&s.at>2.38){s.demo=false;s.at=0}
   const photo=a.id==='photo',len=photo?2.75:2.25;
   if(!s.demo&&!s.won&&s.at>len)s.at=0;
   const phase=still?(photo?.5:.91):s.demo?clamp(s.at/1.26):clamp(s.at/(photo?len:1.9));
   const demoAt=photo?.64:1.1;
   if(s.won)s.done+=dt;
   const done=s.won?(still?.8:s.done):s.demo?Math.max(0,s.at-demoAt):0;
   s.ready=!isTimed(a)||(photo?Math.abs(phase-.5)<=.215:phase>=.75);
   s.phase=phase;
   const key=a.key&&!G.U4?.touch&&!G.matchMedia?.('(pointer:coarse)').matches?a.key+'  ·  ':'';
   const mode=s.won?'win':s.demo?'demo':s.ready?'go':'wait';
   if(root.dataset.mode!==mode)root.dataset.mode=mode;
   text(badge,s.won?'✓ Đã làm được':s.demo?'Xem mẫu':isTimed(a)&&s.ready?'Ngay bây giờ':'Tới lượt bạn');
   text(info,s.won?a.win:s.miss>0?(s.wrong?'Thử ô viền vàng nhé.':photo?'Chưa vào khung. Canh lại nhé!':'Hơi sớm. Đợi vòng sáng!'):hint(a));
   text(action,s.won?(a.j+1===groups[a.g][1].length?groups[(a.g+1)%groups.length][0]+' ›':'Bài tiếp ›'):key+a.verb);
   if(s.won)text(again,'Thử lại');else text(again,s.demo?'Tự thử':'Xem mẫu');
   scene(cv,a,s.t,s.demo&&done?photo?.5:.97:phase,done,still)
  }
  function tryNow(e){
   const s=state,a=s.a;
   if(s.won)return
   // Direct taps on the illustrated choices have the same outcome as the
   // action button. No invented reward or progress leaks into the island.
   if(e?.currentTarget===cv&&e.clientX!=null){
    const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*480/b.width,y=(e.clientY-b.top)*250/b.height;
    const miss=({ket:x<175||x>305,muc:x<304,pho:x<304,keo:x>175,bai:x<175||x>305,mine:x<240||x>310||y<94||y>157,leaf:x<310,doi:x<171||x>309})[a.id];
    if(miss){s.demo=false;s.miss=.85;s.wrong=true;root.classList.remove('sai1436');void root.offsetWidth;root.classList.add('sai1436');return}
   }
   if(isTimed(a)&&!s.ready){
    s.demo=false;s.wrong=false;s.miss=.65;
    return
   }
   s.demo=false;s.won=true;s.done=.001;s.miss=0;
   action.removeAttribute('aria-keyshortcuts');
   visited.add(a.id);root.dataset.completed=visited.size;
   if(G.Q59Sound?.play)G.Q59Sound.play('bell');
   paint(0,quiet())
  }
  // Restart always resets the local result before showing a new action.
  const start=(id,demo=true)=>{state.won=false;reset(id,demo)};
  for(const b of root.querySelectorAll('[data-group1436]'))b.onclick=()=>start(groups[+b.dataset.group1436][1][0][0]);
  bar.onchange=()=>start(bar.value);
  q('[data-prev1436]').onclick=()=>{state.won=false;next(-1)};
  q('[data-next1436]').onclick=()=>{state.won=false;next(1)};
  action.onclick=e=>{if(state.won){state.won=false;next(1)}else tryNow(e)};
  cv.onclick=tryNow;
  again.onclick=()=>start(state.a.id,!state.won&&!state.demo);
  state.key=e=>{
   if(e.target?.matches?.('select,input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return false;
   const k=e.key.toLowerCase(),on=k===state.a.key.toLowerCase()&&!!state.a.key;
   if(!on&&!['arrowleft','arrowright',' ','enter'].includes(k))return false;
   if(!on&&(k==='enter'||k===' ')&&e.target?.matches?.('button')&&!e.target.matches('#hd78tab-loop'))return false;
   e.preventDefault();e.stopImmediatePropagation();
   if(!e.repeat){
    if(k==='arrowleft'||k==='arrowright'){state.won=false;next(k==='arrowleft'?-1:1)}
    else if(!state.won||!on)action.click()
   }
   return true
  };
  state.root=root;start(first);animate(host,cv,state,paint);current=state
 }
 function key(e){
  if(!current?.root.isConnected||current.root.closest('dialog:not([open]),[hidden]')||!current.root.offsetWidth)return false;
  if(current.root.closest('dialog')&&D.activeElement?.closest('dialog[open]')&&!current.root.closest('dialog').contains(D.activeElement))return false;
  return current.key(e)
 }
 G.QThu1436=Object.freeze({mount,mini,stop,key,groups:groups.map(([name,list])=>({name,lessons:list.map(a=>a[0])}))});
})();
