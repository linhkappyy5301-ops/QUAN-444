// Sổ mối 10.12 · Lời của Sáu xe ôm. Không đụng bộ bốc kèo hoặc đồng hồ lượt.
(()=>{
 'use strict';
 const doc=document,desk=doc.getElementById('dialog');
 // Một vòng riêng cho mỗi tình huống. Đọc hồ sơ không đổi tiền, hạng hay quái.
 const lines={
  open:[
   'Bảy nói: Thơm nhất là mùi nhang.',
   'Tụi bây kiếm tiền hay kiếm chuyện vậy?',
   'Có mối thơm nè. Chú đứng đầu gió.',
   'Chú vô máy rồi. Nợ xăng vẫn theo.',
   'Mới gọi một tiếng, cả xóm đòi tiền!'
  ],
  redraw:[
   'Bốc nữa? Chú chạy xe ôm, đâu bán vé số!',
   'Chê hết ba. Chờ chú đẻ thêm kèo hả?',
   'Kèo chưa chốt, pin chú còn một cục.',
   'Đổi kèo hoài. Đổi vận thử coi!',
   'Hồi chạy xe chú còn được nghỉ đèn đỏ.'
  ],
  harder:[
   'Ủa, dễ quá hả? Để chú tháo thắng!',
   'À, kiếm chuyện. Chú ghi vô sổ.',
   'Chê dễ hả? Để chú tháo thắng.',
   'Lên giá rồi. Bên bó bột đó.'
  ],
  hardest:[
   'Trời đất! Chú chở đi, cấp cứu chở về!',
   'Chú chở đi. Xe cứu thương chở về!',
   'Mối này chú chở đi. Về thì… hên.',
   'Đưa nón đây. Để chú giữ giùm.'
  ],
  softer:['Thôi, kiếm tiền lại hả?', 'Biết sợ rồi. Chú mừng quá!'],
  filter:['Lựa hạng kỹ hơn lựa người yêu!', 'Lọc kèo được, lọc xui thì hên.'],
  back:[
   'Thấy nhớ chú hay thấy khó?',
   'Mới coi thôi mà xuống ký rồi hả?',
   'Ủa, quái nó coi hồ sơ tụi bây luôn hả?',
   'Quay xe lẹ dữ. Chú thua.'
  ],
  hunt:[
   'Hỏi tiền công trước, gầm sau nghen.',
   'Con này lì. Y chang đứa đang lựa.',
   'Nó hỏi mấy đứa có đi lẻ không kìa.',
   'Chú chở con này rồi. Nó xù cuốc!',
   'Thấy nó vẫy tay thì đếm tay trước.'
  ],
  photo:['Chụp nó thôi, đừng để nó chụp lại!', 'Hình thẻ nghen. Đừng chụp hình thờ!'],
  mine:['Đào B3 thôi. Đừng đào nợ cũ.', 'Đào trúng ống nước là chú cúp máy.'],
  rice:['Giao cơm chớ đừng giao luôn cái xe!', 'Đói thì ráng. Khách đếm miếng sườn đó!'],
  leaf:['Phát tờ rơi. Đừng phát cho gió!', 'Đứa bốn tay cũng đưa một tờ thôi!'],
  // Câu chốt khi mở kèo săn bám vào đúng hình địa điểm trên hồ sơ.
  hem:['Hẻm này hẹp. Muốn gầm phải né xe.', 'Coi chừng hẻm cụt. Nó biết khép miệng.'],
  cong:['Xuống cống nhớ ngậm miệng. Tin chú.', 'Nghe ai kêu dưới cống, đừng dạ!'],
  cho:['Trả giá đi. Chừa tiền vá giáp!', 'Quái ngoài chợ biết cân thiếu đó.'],
  ben:['Nó kêu xuống bến. Nó có nói lên đâu.', 'Nhớ cột ghe. Đừng cột lộn đuôi nó!'],
  phao81:['Ghe có phao. Còn giáp thì chìm.', 'Say sóng thì kiếm con quái mà vịn.'],
  mai81:['Mái tôn đó. Đi nhẹ. Chú nghe đau ví.', 'Té mé này thôi. Mé kia nhà chủ nợ.'],
  cho81:['Mua gì cũng được. Đừng mua dây buộc mình!', 'Chợ đêm đó. Coi chừng nó bán luôn con.'],
  lo81:['Lò nóng lắm. Bỏ hột quẹt ở nhà đi.', 'Ngửi mùi khét thì coi lại lông mày.'],
  rap88:['Vô rạp coi chừng. Vai chính hay chết.', 'Vé một chiều. Ghế cuối còn thở đó.'],
  lan88:['Lân này ăn thiệt. Cất tay vô!', 'Nghe trống thì né. Lân này cắn thiệt.'],
  da88:['Đá cây mà biết bò thì chạy nghen.', 'Mang áo ấm. Giáp sắt ướp lạnh ngon lắm.'],
  bong88:['Thấy nó dẫn bóng, coi chừng cái đầu!', 'Đừng xin chữ ký. Nó ký bằng cùi chỏ.'],
  // Nhắc đúng thao tác thay cho lời dặn chung, kể cả khi tắt chuyển động.
  snap:['Chạm quái rồi bấm Chụp. Khỏi kêu cười!', 'Chạm giữ nét, bấm Chụp. Coi chừng răng!'],
  aim:['Chấm xanh vô khung thì Chụp. Đừng run!', 'Canh chấm xanh vô khung, Chụp lẹ!'],
  still:['Đứng yên rồi. Chụp đủ 3 tấm nghen!', 'Khỏi rượt. Bấm Chụp 3 tấm thôi!'],
  dig:['Hụt thì nghe đất. Nó đập thình thịch đó!', 'Đếm ô ngang dọc. Chéo hổng tính nghen!'],
  meal:['Tới ô sáng giao cơm. Đừng ăn vụng!', 'Đi từng ô tới đèn. Giao, đừng ăn!'],
  rush:['Đi đường ngắn. Hết bước là giao lại!', 'Hết bước là đi lại. Đừng ghé cà phê!'],
  ads:['Chạm đúng khách. Cây cột hổng biết đọc!', 'Kéo tờ rơi tới khách. Đừng thả bay!']
 };
 const cursor=Object.create(null);
 function next(key){
   const list=lines[key],i=cursor[key]||0;
   cursor[key]=(i+1)%list.length;
   return list[i];
 }
 let last,hold=0,timer=0,pending;
 const cards=new WeakMap(),files=new WeakMap();
 function cancel(){
   clearTimeout(timer);pending=null;
 }
 function board(hand,tier,filter,from){
   cancel();
   const same=last?.hand===hand;
   // Re-rendering an open hand is not a new conversation.
   if(same&&from==='board')return last;
   let topic='open';
   if(same)topic='back';
   else if(last&&from==='board'){
     if(tier>last.tier)topic=tier===2?'hardest':'harder';
     else if(tier<last.tier)topic='softer';
     else topic=filter===last.filter?'redraw':'filter';
   }
   hold=performance.now()+(topic==='open'?1750:1150);
   const line=topic==='open'&&last&&globalThis.Q23Field?.coach(hand)||next(topic);
   return last={hand,tier,filter,topic,line};
 }
 function brief(c,print){
   if(!files.has(c))files.set(c,globalThis.Q23Field?.huntTip(c)||next(Object.hasOwn(lines,print)?print:'hunt'));
   return '<span class="sauBrief112"><b>Chú Sáu</b> · <span>'+files.get(c)+'</span></span>';
 }
 function task(id,spec,still){
   const cue={rice:spec.level<3?'meal':'rush',leaf:'ads',mine:'dig',photo:still?'still':spec.locks?'snap':'aim'}[id];
   return cue&&next(cue);
 }
 // No hover menus or extra taps. A deliberate pause over a dossier (mouse,
 // pen or arrow navigation) invites one remark. A tap goes straight to the brief.
 const card=e=>e.target?.closest?.('button.mission60[data-kind87]');
 function preview(e){
   if(e.pointerType==='touch'||e.buttons)return;
   const b=card(e);
   if(!b||pending===b||!last)return;
   const say=desk.querySelector('.say71'),out=say?.querySelector('.quip112');
   if(!out||say.dataset.offer===b.id)return;
   cancel();pending=b;
   timer=setTimeout(()=>{
     pending=null;
     if(doc.hidden||!b.isConnected||!out.isConnected||!b.getClientRects().length||
        !desk.matches('.ldBoard:not(.aux60)')||doc.querySelector('dialog[open]'))return;
     const key=b.dataset.kind87;
     if(!Object.hasOwn(lines,key))return;
     if(!cards.has(b))cards.set(b,next(key));
     say.dataset.offer=b.id;say.dataset.sau=key;
     out.textContent=cards.get(b);
     hold=performance.now()+620;
   },Math.max(220,hold-performance.now()));
 }
 function leave(e){
   if(pending&&card(e)===pending&&!pending.contains(e.relatedTarget))cancel();
 }
 desk.addEventListener('pointermove',preview,{passive:true});
 desk.addEventListener('pointerout',leave,{passive:true});
 desk.addEventListener('focusin',e=>{if(doc.body.classList.contains('keyboard59'))preview(e)});
 desk.addEventListener('focusout',leave);
 globalThis.Q444Sau=Object.freeze({board,brief,task});
})();
