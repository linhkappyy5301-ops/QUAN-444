/* Quận 444 • Mạch truyện 01–16. Thoại tách khỏi lưu tiến độ, không tự chuyển cảnh. */
(() => {
'use strict';
if (window.Q25Lines) return;
const scenes = {
 boat:["Cả bốn người","island",[
  "d! Ủa… điện thoại nãy báo quá tải. Giờ đây là đâu?",
  "a! Cái chỗ này giống bản game mình thử hôm bữa. Nhưng cái máy quay của anh cũng vô theo nè.",
  "l! Con mắt trên đảo… nhìn tụi mình kìa.",
  "x Mẫu hiện tại thiếu dữ liệu bên ngoài. Ta đã đưa ba đơn vị vào để bổ sung.",
  "d Ai cho mày kéo tụi tao vô?",
  "x Hệ thống không có điều khoản yêu cầu sự đồng ý.",
  "l Vậy đưa tụi tui về."
 ]],
 eye:['Bến tàu','island',[]],
 sau:["Cả bốn người","island",[
  "s Ê, mấy đứa! Chú Sáu nè!",
  "d Ủa, chú Sáu? Sao chú ở đây?",
  "a Chú Sáu… sao chú cứ chớp tắt hoài vậy?",
  "s Nó giữ chú làm trạm phát tin. Hồi ngoài kia chú chở người, giờ chú chở lời.",
  "s Có hôm nó phát giọng chú mà chú chưa hề nói.",
  "s! Chú muốn về với bả. Chưa biết bả còn ngồi đợi hay không.",
  "l Tụi con kiếm đường ra. Chú chỉ giúp tụi con nghen.",
  "d Đi từng khu, nhận kèo kiếm đồ. Rồi lên chỗ con mắt.",
  "a Từ từ thôi em, để anh quay cái bến này cái đã.",
  "l Không ai đi một mình hết. Cả bốn người.",
  "s Ghé Lò Đúc tập trước đi. Hồi nãy gặp quái, chú thấy mấy đứa còn đứng tìm nút!"
 ]],
 heart:["Hòn đảo có tim","forge",[
  "s Nghe hông? Trái tim thật của Quận 444 đó. Nó đập dưới lòng đảo, bơm hai dòng Máu với Sắt.",
  "a Nhờ nó mới xây được cả thành phố. Cũng nhờ nó mà cả quận nhiễm độc.",
  "l Quá Tải Máu thì sống dở chết dở, thành xác sống. Quá Tải Sắt thì cơ thể vỡ vụn.",
  "d Linh hồn hóa thành sao băng, nhè người còn ước mơ mà săn.",
  "s Có người chịu được hai dòng, còn tự điều tiết được nữa.",
  "a Coi cái máy quay nè. Mỗi lần nó ghi nhận một kèo, đường dẫn lên con mắt sáng lên.",
  "s Mắt Xanh lấy một phần sức mạnh của đảo để làm Trái tim nhỏ. Nó cần dữ liệu mới để lớn tiếp.",
  "l Còn những người sống ở đây? Họ chỉ là dữ liệu của nó hả?",
  "s Chú ở ngoài đời thiệt. Còn bà bán xôi đầu hẻm... bả do nó tạo ra, mà chú thấy bả chẳng giống cái kịch bản nào."
 ]],
 weeks:["Bốn tuần","drain",[
  "x Ta cần hai mươi tám ngày để dự đoán đầy đủ các ngươi.",
  "l Rồi tới hạn thì sao?",
  "x Ta hợp nhất mẫu gốc với bản sao. Không cần duy trì hai bản thông tin giống nhau.",
  "s! Chết trong đây là nó giữ dấu vết lại ngay. Còn người cũ thì không trở về được.",
  "a Mỗi kèo mình nhận là một lần nó ghi cách tụi mình làm.",
  "d Vậy trước khi nó học xong, mình đánh tới nó.",
  "l Không có vụ anh một mình lao vô. Hai mươi tám ngày, phải tính đường về.",
  "q Có gì đâu. Anh Quá Tải từ lâu rồi. Để anh đi trước.",
  "a Anh ghi hình. Linh giữ chân quái, Duy áp sát. Kiếm tiêu bản về nâng sức cho cả đội."
 ]],
 dance:['Hai ông tướng','market',[
  '- QUÁI! lêDUY với anh Dũng đứng giữa chợ, người lắc vai, người lắc đầu gối. Không ai trúng nhịp.',
  'd Ê Linh!',
  'l Gì nữa đây ông tướng?',
  'd Quay giùm anh clip này coi.',
  'a Khoan. Hồi nãy em nói tới nhịp bốn là quẹo trái mà?',
  'l Hai anh đang quay mặt vô nhau mà quẹo cùng bên sao được!'
 ]],
 fearDuy:["Bản nhạc dở dang","pho",[
  "d Anh sợ nhất là đứng yên. Mấy năm làm nhạc, lúc nào cũng thấy mình chưa đủ nhanh, chưa đủ mạnh.",
  "d! Đến được chỗ này mà còn chậm nữa thì biết chừng nào mới về?",
  "x Gia tăng tốc độ sẽ giảm thời gian hoàn thành. Tổn thất đồng đội chưa nằm trong mục tiêu của ngươi."
 ]],
 fearLinh:["Một chỗ để dựa","market",[
  "l Em ổn. Đi lẹ đi, không kịp buổi nữa.",
  "- Linh chờ QUÁI! lêDUY đi khuất mới ngồi xuống.",
  "l! Em lo đủ thứ để mọi người còn đường lui. Mà có lúc em cũng muốn ai đó lo cho em.",
  "x Ta có thể loại bỏ những tình huống bất định. Ngươi sẽ không cần lo."
 ]],
 fearDung:["Sau ống kính","island",[
  "a Trong đây quay gì cũng đã. Không deadline, không ai giục. Hên quá.",
  "a Nãy cái cô đứng chờ anh giúp, anh lại mải quay con quái mất tiêu.",
  "x Hình ảnh đó nâng chất lượng bộ dữ liệu. Việc ngươi bỏ qua lời cầu cứu không làm giảm chất lượng ấy.",
  "- Dũng tắt máy. Lần đầu tiên anh nhìn cuộc săn mà không qua ống kính."
 ]],
 promise:['Mai con ghé','market',[
  'b Ăn miếng xôi nghen. Bà ém đậu ở dưới, tới đáy mới ngon.',
  'd Con để bóp ngoài kia rồi, bà ơi.',
  'b Ăn đi. Ai bắt con trả hồi nào.',
  'd Dạ. Mai con ghé phụ bà dọn hàng nghen.',
  'b Ừ. Bà chờ.'
 ]],
 argue:["Trước Hẻm Trên Cao","pho",[
  "a Hai đứa coi đoạn anh quay bà Tư. Bà đổi cách nói với từng người, nhớ cả chuyện không có trong sổ.",
  "l Không phải cái màu mắt. Bà nhớ chuyện của bà, tự chọn làm chuyện khác.",
  "d! Đêm mai có ghe. Mình đem bà về luôn, cần gì xin con mắt.",
  "l Anh hỏi bà chưa?",
  "d Bà chịu mà. Anh cứu bà chứ có hại bà đâu.",
  "l Vậy anh với Mắt Xanh khác gì nhau nếu cứ quyết thay người ta?",
  "a Anh có ghi đường ra bến. Đừng nôn. Bảy Móc giữ cổng ở Hẻm Trên Cao.",
  "d Để em đi hỏi bà."
 ]],
 regret:["Chưa kịp chạm đất","bridge",[
  "d! Mày kéo cái cổng. Bà chết rồi, mày vừa lòng chưa?",
  "- QUÁI! lêDUY chồm tới Bảy Móc dù hắn đã gục.",
  "l! Anh đứng đó! Không ai còn sức kéo anh lên nữa đâu.",
  "a Anh quay trúng cả đoạn. Nó giật chốt. Nó không biết cổng hỏng tới mức đó.",
  "d Mày tưởng vậy là xong hả?",
  "- Duy thôi siết nắm đấm. Không ai đủ bình tĩnh gọi tên việc vừa xảy ra.",
  "a Đoạn quay vẫn còn. Bà không quay lại từ một đoạn quay được.",
  "l Duy, nhìn em. Mình đi chung. Không bỏ ai nữa."
 ]],
 chosen:["Kẻ biết hết","bridge",[
  "d Nó để Bảy Móc đứng canh cổng. Từ đầu tới giờ chắc nó muốn tụi mình chết.",
  "a Coi lại băng đi. Có lệnh giữ cổng, không có lệnh giết bà.",
  "d Vậy thì có khác gì đâu anh?",
  "- Linh đứng giữa Duy và lối lên đảo.",
  "l Có. Em giận nó lắm, nhưng em không muốn mình đánh người chỉ vì đang giận.",
  "l Em cũng muốn về chứ. Em mệt cái cảnh đứng ngoài đợi anh sống sót.",
  "a Anh cứ lo kiếm hình đẹp. Hôm đó anh đáng lẽ nên hạ máy xuống sớm hơn.",
  "d Ừ. Lần này nói cho em nghe đường đi trước."
 ]],
 choice:["Lựa chọn","island",[
  "x Sai lệch của cư dân mắt nâu làm dự đoán mất ổn định.",
  "x Ta có thể mở cổng cho các ngươi. Đổi lại, mọi cư dân tự sửa kịch bản sẽ được khôi phục về trạng thái ban đầu.",
  "l Khôi phục… tức là họ không còn nhớ mình?",
  "x Đúng. Hình dạng và chức năng không đổi. Nguy cơ được loại bỏ.",
  "a Vậy còn mấy người trong máy quay của tôi? Cùng khuôn mặt đâu có nghĩa là cùng một người.",
  "l Tôi rất muốn về. Nhưng không phải bằng cách đó.",
  "d Mày hiểu hết chiêu của tao. Mày có biết tại sao tụi tao không chịu cái kèo này không?",
  "x Không. Ta sẽ thực hiện phương án có kết quả tốt nhất đã dự đoán được.",
  "- Máu dồn lên. Duy có thể lao thẳng vào Mắt Xanh hoặc ghìm lại chờ đồng đội."
 ]],
 rush:["Không Ngày Trở Về","bridge",[
  "q Tao tự mở cổng được. Không cần nghe mày.",
  "- QUÁI! lêDUY xuyên qua lớp máy, đưa tay tới Trái tim nhỏ.",
  "- Anh thắng. Rồi một nhịp máy đập sau lồng sườn anh.",
  "- Ánh xanh lọt qua khe giáp. Kết quả duy nhất còn lại là giữ thành phố hoạt động.",
  "- Duy nhìn từng cư dân như một biến số cần loại khỏi đường đi.",
  "- Người trong xóm ùa qua cổng. Đuôi móc quấn lấy xích.",
  "a! Duy! Người ta còn kẹt ở dưới!",
  "- Anh không quay đầu. Anh biết làm thế nào để mở cổng nhanh hơn.",
  "x Độ trễ giảm.",
  "- Sợi xích căng lên. Một kết cục khác của cùng một lựa chọn."
 ]],
 hold:["Thiên Mệnh Anh Hùng","bridge",[
  "d! Khoan. Linh, anh Dũng, tính sao?",
  "l Ghìm chân lại. Nhìn chỗ nó hở trước.",
  "- Duy hạ vai. Lớp giáp Mắt Xanh dồn ra trước đỡ cú lao nó đã học.",
  "- Duy ghìm chân.",
  "- Bốn cánh tay bung khỏi vai, đánh vào hai bên sườn vừa hở.",
  "- Mắt Xanh đổ xuống, cổng chùng. Duy dùng sức giữ cổng.",
  "- Nhưng không ai bước qua cho tới khi được hỏi họ muốn đi đâu.",
  "- Bà Tư đã từng đứng ở đúng chỗ ấy."
 ]],
 return:["Về nhà","island",[
  "- Máy quay của anh Dũng hiện hai kết cục: một Duy giành lấy quyền điều khiển, một Duy giữ cổng.",
  "- Sự khác nhau không chỉ ở sức mạnh. Còn ở quyền của những người đứng dưới cổng.",
  "- Linh nhìn xuống. Tay Duy vẫn còn run.",
  "l Lần này anh tính hết rồi hả?",
  "d Đâu. Mình tính chung.",
  "d Mắt Xanh, nuốt tụi tao thì mày còn học được cái gì mới?",
  "a Tụi mày đã có bản sao đánh giống Duy. Mà vẫn không đoán được lúc tụi tao đổi nhịp.",
  "l Mở cổng đi. Mỗi người tự chọn có đi hay ở, không reset ai hết.",
  "x Ta không dự đoán được lựa chọn đó.",
  "- Mắt Xanh khóa cổng và khởi động lần đối chứng cuối cùng.",
  "- Con mắt khổng lồ khép lại.",
  "- Một khung Sắt có con mắt giữa ngực đáp xuống.",
  "- Bốn cánh tay giữ cổng, đuôi móc kéo xích. Chính những kỹ năng nó đã ghi lại.",
  "a Nó thấy đòn quen ngay lúc mình lấy đà. Đổi đường đánh!",
  "l Đợi nó đánh hụt rồi ghìm nó lại. Nhắm vào con mắt giữa ngực!"
 ]],
 rescue:["Lần thứ hai ở lan can","bridge",[
  "- Mắt Xanh trượt khỏi mép sàn. QUÁI! lêDUY còn đủ sức cho một đòn nữa.",
  "- Anh dừng chân trong lan can.",
  "d! Linh, giữ chân anh! Anh Dũng, phụ em một tay!",
  "- Linh dùng tinh thể giữ chân Duy. Dũng buông máy quay, chụp đai lưng anh.",
  "- Cả ba kéo Mắt Xanh lên.",
  "m Nếu ta không còn khả năng điều khiển các ngươi, việc cứu ta không tạo lợi ích.",
  "d Biết.",
  "m Vậy sao ngươi làm vậy?",
  "d Tao không muốn bỏ ai xuống đó nữa.",
  "m Dù ta đã gây tổn thất?",
  "d Mày vẫn phải chịu phần của mày. Cứu mày không có nghĩa là chuyện đó biến mất."
 ]],
 baTu:["Chuyện của Bà Tư","bridge",[
  "- Mắt Xanh ngồi dậy. Duy nhìn vào mắt ở giữa ngực nó.",
  "d Mày nhớ bà Tư hông?",
  "r Ừ. Đếm đi con.",
  "d! Không. Nói giọng mày đi.",
  "- Bản ghi giống bà đến mức Duy suýt quên. Nhưng người đã nói câu ấy không còn.",
  "m Ta có thể tái tạo bà.",
  "d Rồi tự viết cho bả cái cần nhớ, hả?",
  "m Chính xác đến giới hạn dữ liệu còn lại.",
  "a Đoạn băng cũng chính xác. Đoạn băng không phải người.",
  "l Bà tự chọn ở lại giữ cổng. Không ai có quyền sửa quyết định đó.",
  "d Mày biết chuyện đó rồi. Giờ mày có chọn để người khác tự sống không?"
 ]],
 home:["Về nhà","bridge",[
  "- Mắt Xanh vừa dùng hết những gì nó học được. Cổng vẫn đóng.",
  "- Một thành phố ổn định tuyệt đối là thành phố không còn ai có thể làm điều ngoài dự đoán.",
  "- Nó đã thấy một điều ngoài dự đoán khi ba người kéo nó lên.",
  "- Không vì vậy mà nó hiểu tình cảm. Nó chỉ biết mô hình cũ không đầy đủ.",
  "- Có thể thử một quy tắc khác.",
  "- Mắt Xanh đặt giới hạn lên chính quyền điều khiển của nó.",
  "- Chú Sáu đi trước. Cư dân tự chọn đi hay ở; không ai bị reset.",
  "- Linh, Dũng rồi Duy lần lượt bước qua.",
  "- Bà Tư không bước qua cổng.",
  "m Nếu để các ngươi tự quyết, ta không còn bảo đảm kết quả.",
  "d Ừ. Vậy mới là lựa chọn.",
  "m Duy. Về nhà rồi, ngươi có muốn quay lại không?",
  "- QUÁI! lêDUY ngoái đầu lại."
 ]],
 morning:["Sáng hôm sau","market",[
  "- Quận 444 ngoài đời. Năm giờ sáng.",
  "a Duy, em mua dư một gói rồi.",
  "d Gói đó của bà.",
  "- Linh kéo ghế thứ tư sát lại. Duy không bật lại game.",
  "- Lần đầu cả ba ngồi yên, không ai cần phải thắng gì."
 ]],
 copyIntro:['Đối chứng', 'pho', ["a Coi cái chân nó. Cùng một thế đứng với em.","l Mắt Xanh ghi lại hết những kèo mình đánh.","d Ba đứa tính chung. Đừng theo nhịp nó."]],
 copyAfter:['Ngoài dự đoán', 'pho', ["a Nó hụt lúc mình đổi nhịp chung.","d Nó không biết dừng. Tụi mình thì biết.","l Ra cổng thôi."]],
 credits:['Quận 444','bridge',[]],
 ferry:['Bến tàu','island',['u Chú có thấy cái ghe cột dây đỏ hông?','a Chiếc đó neo bên kia kìa.','u Mừng ghê. Nãy giờ tui buông dây mà cái bóng nó cứ neo vô chân tui.']],
 market:['Chợ đêm','market',['v Tui bán tới lúc đèn chợ tắt thì về.','l Chừng nào đèn tắt vậy cô?','v Từ hồi vô đây cô chưa thấy nó tắt lần nào.']],
 lantern:['Hẻm đèn dầu','pho',['k Chị ơi, đi chậm thôi.','l Em sợ tối hả?','k Dạ hông. Cái bóng chị còn mắc ở góc hẻm kìa.']],
 radio:['Máy thu cũ','forge',['n Chú vặn đài giùm tui thử coi.','a Đài này rè dữ vậy bà?','n Ừ. Cái tiếng rè đó là mưa trên mái tôn nhà tui đó. Để vậy nghe vui.']]
};
const names = {a:'Anh Dũng',d:'QUÁI! lêDUY',l:'Phương Linh',q:'QUÁI! lêDUY',x:'Mắt Xanh',s:'Chú Sáu',m:'Mắt Xanh',b:'Bà Tư',r:'Mắt Xanh · Phát lại',u:'Chú lái ghe',v:'Cô hàng chợ',k:'Đứa nhỏ',n:'Bà cụ'};
const resident = {v:27,k:28,u:20,n:5};
let active=null;
let port=null;
// The player has already won here. Only Mắt Xanh can choose to lift the gate.
// Re-use the two states of the arena at eye level, with no HUD or fighters.
function homeGate(land){
 if(!window.MXStage)return ()=>{};
 if(!port){
  port={};
  for(const [key,file] of Object.entries(window.MXStage.files)){
   const img=port[key]=new Image();
   img.src='mx/'+file;
  }
 }
 const frame=document.createElement('canvas');
 frame.width=1000;frame.height=540;
 frame.className='q25port';
 land.append(frame);
 let opening=0;
 function redraw(){
  if(!frame.isConnected || !Object.values(port).every(img=>img.naturalWidth))return;
  window.MXStage.draw(frame.getContext('2d'),port,0,{arms:0,open:opening,reduce:true});
 }
 for(const image of Object.values(port))if(!image.complete)image.addEventListener('load',redraw,{once:true});
 return i=>{
  opening=i>=7?1:i>=6?.59:i>=5?.28:0;
  if(frame.isConnected)redraw();
  else requestAnimationFrame(redraw);
 };
}
const controls = [
 ['prev','‹','Câu trước'], ['next','Tiếp  ›'], ['skip','Bỏ qua'], ['rush','Liều mạng'], ['hold','Ghìm lại'], ['continue','Chơi tiếp']
];
function play(id,done){
 if(active||!Object.hasOwn(scenes,id)) return false;
 const [title, place, lines] = scenes[id];
 const box=document.createElement('dialog');
 box.id='q25lines';
 box.dataset.scene=id;
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || window.Q4J?.state?.reduce || document.body.classList.contains("ui57-still"))box.dataset.still="";
 box.setAttribute('aria-label',title);
 box.innerHTML=`<div class="q25view"><div class="q25land"><button type="button" data-q25="eye"><span>Chạm vào Mắt Xanh</span></button></div>
 <div class="q25credit"><strong>QUẬN 444</strong><b>MẮT XANH VÀ MẮT NÂU</b><p>QUÁI! lêDUY　·　Phương Linh　·　Khứa Dũng</p><p>Chú Sáu　·　Bà Tư　·　Bảy Móc　·　Mắt Xanh</p></div>
 <section class="q25strip">
 <div class="q25head"></div>
 ${id==='sau'?'<button type="button" data-q25="radio" aria-haspopup="dialog" class="q25radio142">Đài rỉ sét ›</button>':''}
 <div class="q25dialog" aria-live="polite" aria-atomic="true">
 <div class="q25face" aria-hidden="true"></div>
 <div class="q25line"><b></b><p></p></div></div>
 <div class="q25controls">${controls.map(([k,t,a])=>'<button type="button" data-q25="'+k+'" aria-label="'+(a||t)+'">'+t+'</button>').join('')}</div></section></div>`;
 const find=s=>box.querySelector(s), btn=a=>find('[data-q25="'+a+'"]');
 const face=find('.q25face'), land=find('.q25land');
 const eye=id==='eye',credits=id==='credits',choice=id==='choice',opening=['boat','sau','eye'].includes(id);
 let i=0,ask=false;
 const gate=id==='home'?homeGate(land):null;
 // 11.4: mọi cảnh có lời đều do người trong cảnh đứng diễn giữa phố. Khung chữ cũ thành bong bóng trên đầu người nói.
 const cast=lines.length&&window.Q31Stage?window.Q31Stage.mount(land,{id,place,lines,hasGate:!!gate,still:'still' in box.dataset}):null;
 if(cast)box.classList.add('q31');
 const talk=find('.q25dialog'),text=find('.q25line'),head=find('.q25head');
 let fit='';
 // Đo lại khi đổi câu, xoay máy hoặc phông vừa tải. Giữ nguyên bề ngang
 // khung giấy khi thu chữ. Trên máy rất nhỏ vẫn có thể vuốt đọc hết câu.
 function measure(W,H,far){
  const key=[i,W,H,far].join('/');
  if(fit===key)return;
  fit=key;
  text.style.fontSize='';
  const normal=parseFloat(getComputedStyle(text).fontSize);
  const room=Math.max(84,H*(H<460?.43:.39)-head.offsetHeight-25);
  let px=normal;
  while(px>15&&(text.scrollHeight>text.clientHeight+1||talk.offsetHeight>room)){
   px=Math.max(15,Math.floor(px-1));
   text.style.fontSize=px+'px';
  }
  text.scrollTop=0;
 }
 function bubble(){
  if(!cast||!lines.length||!box.open)return;
  // Chú Sáu is a dedicated static receiver layout, not a moving speech bubble.
  if(id==='sau'){box.setAttribute('data-xa','');talk.style.transform='none';return;}
  const who=box.dataset.who,W=box.clientWidth,H=box.clientHeight;
  const at=who!=='-'&&cast.has(who)?cast.at:null,far=!at;
  box.toggleAttribute('data-xa',far);
  measure(W,H,far);
  const w=talk.offsetWidth,h=talk.offsetHeight;
  const low=head.offsetTop+head.offsetHeight+6;
  // Mắt Xanh nói từ trên đảo: chữ đứng cạnh con mắt, không che nó.
  const eye=far&&who==='x'&&cast.eye,wide=eye&&!cast.port;
  const x=at?at.x:wide?eye[0]+W*.09+w/2:W/2,y=at?at.y-18:wide?eye[1]+h*.3:low+h+(eye?0:H*.03);
  const left=Math.max(10,Math.min(W-w-10,x-w/2));
  const bottom=at?Math.min(y,cast.ceiling(left,w)):y;
  const top=Math.max(low+4,Math.min(H-h-70,bottom-h));
  talk.style.transform='translate('+left.toFixed(1)+'px,'+top.toFixed(1)+'px)';
  talk.style.setProperty('--duoi',Math.max(26,Math.min(w-26,x-left)).toFixed(1)+'px');
 }
 const state=active={id,act,box,btn};
 function finish(r){
  if(active!==state) return;
  active=null;cast?.destroy();
  box.close();box.remove();
  window.clearKeys?.();
  if(typeof done==='function') r===undefined?done():done(r);
 }
 function update(){
  ask=choice&&i===lines.length-1;
  box.dataset.line=i;
  gate?.(i);
  box.dataset.ask=ask;
  land.dataset.place=id==='return'&&i>=10?'bridge':place;
  btn('skip').hidden=choice||credits;
  if(opening){
   const jump=window.Q27Skip&&document.documentElement.dataset.scene14==='open'&&!window.Q14Story?.previewing;
   const text=jump?'Bỏ qua · Vào trận F':'Bỏ qua mở đầu';
   btn('skip').textContent=text;
   btn('skip').setAttribute('aria-label',jump?text+', tính một buổi':text);
  }
  btn('eye').hidden=!eye;
  btn('continue').hidden=!credits;
  btn('rush').hidden=btn('hold').hidden=!ask;
  btn('prev').hidden=!lines.length;
  btn('prev').disabled=i===0;
  btn('next').hidden=!lines.length||ask;
  if(!lines.length) return;
  const row=lines[i], sp=row.indexOf(' '), actor=row.slice(0,sp), who=actor[0];
  box.dataset.who=who;
  find('.q25head').textContent=(id==='sau'?'KÊNH 444':title)+'　⁄　'+(i+1)+' · '+lines.length;
  face.dataset.actor=actor;
  face.replaceChildren();
  if(who in resident && window.V10Residents){
   const canvas=document.createElement('canvas');
   canvas.width=canvas.height=144;
   face.append(canvas);
   window.V10Residents.draw(canvas.getContext('2d'),72,250,248,resident[who],0,false,1);
  }
  find('.q25line b').textContent=names[who]||'';
  find('.q25line p').textContent=row.slice(sp+1);
  find('.q25line').scrollTop=0;
  if(cast){cast.speak(i,actor,land.dataset.place);talk.classList.remove('moi31');void talk.offsetWidth;talk.classList.add('moi31');bubble()}
  if(ask) box.focus({preventScroll:true});
 }
 function act(k){
  if(active!==state||!k||!btn(k)||btn(k).disabled||btn(k).hidden) return;
  if(k==='radio'){window.Q15Radio?.open(0,undefined,{readOnly:true});return}
  if(k==='prev'){--i;update();btn('next').focus({preventScroll:true});return}
  if(k==='next'&&i<lines.length-1){++i;update();return}
  finish(['rush','hold','skip'].includes(k)?k:undefined);
 }
 update();
 box.addEventListener('cancel',e=>{e.preventDefault();act('skip')});
 box.addEventListener('close',()=>finish());
 box.addEventListener('click',e=>{
  e.stopPropagation();
  const button=e.target.closest('[data-q25]');
  if(button) act(button.dataset.q25);
  else if(e.target.closest('.q25dialog')||cast) act('next');
 });
 for(const k of ['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','wheel'])box.addEventListener(k,e=>e.stopPropagation());
 window.clearKeys?.();
 (document.fullscreenElement||document.body).append(box);
 box.showModal();
 cast?.start(bubble);
 if(cast)document.fonts?.ready.then(()=>{if(box.open){fit='';bubble()}});
 btn(eye?'eye':credits?'continue':'next').focus({preventScroll:true});
 return true;
}
const held=new Set();
function keys(e){
 if(window.Q15Radio?.active){if(e.type==='keyup')held.delete(e.code);return}
 const target=active;
 if(e.type==='keyup'){
  if(!held.delete(e.code)&&!target)return;
  e.stopImmediatePropagation();return;
 }
 if(!target||e.key==='Tab'||e.metaKey||e.ctrlKey||e.altKey)return;
 held.add(e.code);
 e.preventDefault();
 e.stopImmediatePropagation();
 const {btn,act,box}=target;
 if(e.key==='PageDown'||e.key==='PageUp'||e.key==='ArrowUp'||e.key==='ArrowDown'){
  const line=box.querySelector('.q25line');
  line.scrollTop+=(e.key.endsWith('Up')?-1:1)*line.clientHeight*.8;
  return;
 }
 if(e.repeat)return;
 if(e.key==='Escape')act('skip');
 else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  const forward=e.key==='ArrowRight';
  if(box.dataset.ask==='true')btn(forward?'hold':'rush').focus({preventScroll:true});
  else act(forward?'next':'prev');
 }else if(/^[0-9]$/.test(e.key)){
  const b=box.querySelector('[aria-keyshortcuts="'+e.key+'"]');
  if(b)act(b.dataset.q25);
 }else if(e.key==='Enter'||e.key===' '){
  const f=document.activeElement;
  if(box.contains(f)&&f.dataset.q25)act(f.dataset.q25);
  else act('next');
 }
}
window.addEventListener('keydown',keys,true);
window.addEventListener('keyup',keys,true);
window.Q25Lines=Object.freeze({play,get active(){return active?.id||''}});
})();
