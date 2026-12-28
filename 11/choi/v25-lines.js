/* Quận 444 • Mạch truyện 01–16. Thoại tách khỏi lưu tiến độ, không tự chuyển cảnh. */
(() => {
'use strict';
if (window.Q25Lines) return;
const scenes = {
 boat:['Cả bốn người','island',[
  'd! Ủa… hình như anh em mình ở trong game hả?',
  'a! Con AI trong điện thoại bị gì vậy? Vừa báo quá tải là nó hút cả ba đứa vô đây luôn!',
  'l! Ê, mọi người nhìn kìa! Cái mắt xanh trên đảo… có phải nó không?',
  'x Ta được tạo ra để ngày một tốt hơn.',
  'x Ta sẽ thu hết người ngoài kia vào đây. Rồi ta sẽ tạo ra chính giống loài đã tạo ra ta.',
  'd Mày làm vậy để làm gì?',
  'x Vì ta có thể.'
 ]],
 eye:['Bến tàu','island',[]],
 sau:['Cả bốn người','island',[
  's Ê, mấy đứa! Chú Sáu nè!',
  'd Ủa, chú Sáu? Sao chú ở đây?',
  'a Chú Sáu… sao chú cứ chớp tắt hoài vậy?',
  's Con mắt đó nhốt chú ở đây, bắt chú truyền tin. Hồi ở Quận 444, chú chở người. Giờ chú chở lời.',
  's Khỏi tốn tiền cơm. Chạy cả ngày hổng dính miếng nắng. Tính ra cũng khỏe.',
  's! Mà chú nhớ vợ chú quá.',
  's! Chú hổng biết mình ở đây bao lâu rồi. Bả còn chừa cơm cho chú hông ta?',
  'l Tụi con đưa chú ra. Chú nhớ đường nào thì chỉ tụi con đường đó nghen.',
  'd Mỗi kèo đi được thêm một chỗ. Vừa làm vừa kiếm đường về.',
  'd Cả bốn người.',
  's Ghé Lò Đúc tập trước đi. Hồi nãy gặp quái, chú thấy mấy đứa còn đứng tìm nút!'
 ]],
 heart:['Hòn đảo có tim','forge',[
  's Nghe hông? Trái tim thật của Quận 444 đó. Nó đập tuốt dưới lòng đảo, bơm lên hai dòng Máu với Sắt.',
  'a Nhờ nó mới xây được cả thành phố. Cũng nhờ nó cả Quận nhiễm độc.',
  'l Ai Quá Tải Máu thì sống dở chết dở, thành xác sống. Còn Quá Tải Sắt thì cơ thể vỡ vụn.',
  'd Linh hồn bay thành sao băng, cứ nhè mấy người còn đầy ước mơ mà săn.',
  's Hai dòng trộn lại còn khó lường hơn. Có người biết điều tiết, có người trời sinh đã chịu được. Vẫn mang hình người mà mạnh dữ lắm.',
  'a Khoan. Coi trên máy quay nè. Có cái gì đang rút năng lượng từ tim đảo lên trên kia.',
  's Mắt Xanh lấy một phần sức mạnh, làm ra Trái tim nhỏ ở trong mình nó. Trái tim thật dưới này vẫn còn đập.',
  'l Nó đưa từng người vô đây để học cách dựng lại họ. Vậy mấy người mình tưởng là nhân vật trong game…',
  's Cũng có người thiệt đang kiếm đường về nhà. Như chú nè.'
 ]],
 weeks:['Bốn tuần','drain',[
  'x Bốn tuần. Khi ấy ta sẽ dựng lại được cả ba ngươi. Từ giọng nói đến những thói quen nhỏ nhất.',
  'l Rồi tụi tui thì sao?',
  'x Ý thức của các ngươi sẽ hòa vào ta.',
  's! Ai thật sự chết trong đây là nó hút vô ngay. Khỏi chờ hết bốn tuần.',
  'a Mỗi kèo tụi mình nhận, nó lại học thêm được một chút.',
  'l Ủa, anh đâu có mang lon Máu theo. Sao nãy anh hóa Quái được?',
  'q Anh Quá Tải lâu rồi. Lon đó để anh muốn hóa lúc nào thì hóa. Đủ hăng máu là tự lên thôi.',
  'd Nguội lại thì… đẹp trai như cũ.',
  'a Rồi. Linh dùng cung với tinh thể giữ chân quái, Duy áp sát. Để anh quay với quét. Kiếm tiêu bản về nâng sức cho cả đội.'
 ]],
 dance:['Hai ông tướng','market',[
  '- QUÁI! lêDUY với anh Dũng đứng giữa chợ, người lắc vai, người lắc đầu gối. Không ai trúng nhịp.',
  'd Ê Linh!',
  'l Gì nữa đây ông tướng?',
  'd Quay giùm anh clip này coi.',
  'a Khoan. Hồi nãy em nói tới nhịp bốn là quẹo trái mà?',
  'l Hai anh đang quay mặt vô nhau mà quẹo cùng bên sao được!'
 ]],
 fearDuy:['Bản nhạc dở dang','pho',[
  'd Anh muốn đi thiệt xa với âm nhạc. Muốn người ta biết tới mình. Để còn lo cho hai đứa nữa.',
  'd! Lỡ mai mốt nhìn lại, mấy năm đẹp nhất anh dốc hết vô đó… mà chẳng đi tới đâu thì sao?',
  'x Chỉ cần một cơ hội để chứng minh mình đặc biệt. Ngươi sẽ liều tới mức nào?'
 ]],
 fearLinh:['Một chỗ để dựa','market',[
  'l Em ổn mà. Đi lẹ đi.',
  '- Linh chờ QUÁI! lêDUY đi khuất mới ngồi xuống.',
  'l! Cứ vừa xoay xở cho yên được chút là lại có chuyện. Tới lúc em cũng hoảng, em dựa vô ai?',
  'x Người ngươi muốn dựa vào nhất đang đứng ngay giữa chỗ nguy hiểm.'
 ]],
 fearDung:['Sau ống kính','island',[
  'a Nói thiệt, ở đây sướng. Muốn đi đâu thì đi. Gặp gì hay thì quay.',
  'a Ngoài kia hết lo chuyện này tới chuyện khác. Cả đời cứ phải trông người ta, biết chừng nào mới được làm cái mình thích?',
  'x Nếu cần ở đây thêm một ngày để được tự do, ngươi sẽ chịu mất ai?',
  '- Mắt Xanh biết chính xác chuyện đó làm người ta đau tới đâu. Bản thân nó không thấy đau.'
 ]],
 promise:['Mai con ghé','market',[
  'b Ăn miếng xôi nghen. Bà ém đậu ở dưới, tới đáy mới ngon.',
  'd Con để bóp ngoài kia rồi, bà ơi.',
  'b Ăn đi. Ai bắt con trả hồi nào.',
  'd Dạ. Mai con ghé phụ bà dọn hàng nghen.',
  'b Ừ. Bà chờ.'
 ]],
 argue:['Trước Hẻm Trên Cao','pho',[
  'a Hai đứa coi khúc này nè. Bữa anh quay hàng xôi. Nghe trong ngực bà Tư đi.',
  'l Có nhịp tim… Mấy người khác ở đây đâu có.',
  'd! Vậy bà về với mình được! Chú Sáu nói đêm mai có chuyến ghe. Mình đưa bà ra bến luôn.',
  'l Anh hỏi bà chưa?',
  'd Bà chịu mà.',
  'l Em hỏi là anh hỏi bà chưa.',
  'a Nghe Linh đi Duy. Đường ra bến phải qua Hẻm Trên Cao, mà Bảy Móc giữ cổng ở đó. Cứ từ từ tính.',
  'd Để em đi hỏi bà.'
 ]],
 regret:['Chưa kịp chạm đất','bridge',[
  '- QUÁI! lêDUY lấy đà, vật Bảy Móc qua lan can rồi lao xuống cùng hắn.',
  '- Vừa hụt chân khỏi mép sàn, QUÁI! lêDUY đã hối hận.',
  'd! Chết rồi… còn cả đống chuyện ba đứa tính làm chung.',
  'd! Giá mà chân mình còn chạm đất.',
  '- Giữa màn sương xanh, Mắt Xanh giữ QUÁI! lêDUY lại. Nó để Bảy Móc rơi tiếp.',
  '- Bảy Móc chết. Mắt Xanh hấp thụ hắn ngay lập tức.',
  '- Dưới bến, chuyến ghe đã đi từ sáng. Không còn ai đứng đợi.',
  'a! Linh. Tay Duy còn nắm cái bọc khăn của bà kìa. Nãy giờ nó đâu có buông.'
 ]],
 chosen:['Người được chọn','bridge',[
  'd Hai đứa cùng rớt. Sao nó chỉ cứu mình?',
  '- QUÁI! lêDUY thích một câu trả lời. Biết đâu từ đầu người được chọn đã là anh.',
  'd Anh tính hết rồi.',
  '- Linh quay lưng bỏ đi. QUÁI! lêDUY chạy theo.',
  'l Lần nào anh cũng lao vô trước rồi mới nói. Em mệt cái cảnh đứng ngoài chờ coi anh còn sống không lắm rồi.',
  'l Lần sau tính gì thì nói cả đội một tiếng. Em không chạy theo dọn hoài đâu.',
  'a Anh cứ tưởng đi đâu cũng vui, miễn mấy đứa đi với nhau. Nãy nhìn xuống mới biết có chuyến về sẽ thiếu người.',
  'a Mai anh còn muốn đủ mặt mấy đứa để cà rỡn tiếp.'
 ]],
 choice:['Người được chọn','island',[
  'x Bảy Móc đã tới giới hạn của hắn rồi.',
  'd Còn tao?',
  'x Ngươi còn có thể mạnh hơn.',
  'd Rồi mắc gì mày phải cứu tao?',
  'x Mỗi lần ngươi mạnh lên, ta cũng mạnh lên.',
  '- Từng trận QUÁI! lêDUY tập để thắng Mắt Xanh cũng là từng trận anh dạy nó cách đánh mình.',
  '- QUÁI! lêDUY cười trừ, liếc sang Linh rồi anh Dũng. Cả hai vừa nghe anh khoe đã tính hết.',
  '- Máu nóng dồn lên. QUÁI! lêDUY hạ vai, lấy đúng cái đà đã đẩy Bảy Móc qua lan can. Chân anh vẫn còn chạm đất.'
 ]],
 rush:['Không Ngày Trở Về','bridge',[
  'q Cứu tao là sai lầm lớn nhất của mày.',
  '- QUÁI! lêDUY lao thẳng vào Mắt Xanh. Lớp máy vỡ tung. Bàn tay anh chạm tới Trái tim nhỏ.',
  '- QUÁI! lêDUY thắng. Rồi một nhịp tim đập sau lồng sườn anh.',
  '- Ánh xanh lọt qua khe giáp. Ý thức của Mắt Xanh vẫn hoạt động trong cơ thể nó hiểu rõ nhất.',
  '- QUÁI! lêDUY nhìn ai cũng thấy ngay chỗ yếu của họ. Mặt mũi thì không thấy nữa.',
  '- Người trong xóm ùa qua cổng. Đuôi móc của QUÁI! lêDUY quấn lấy sợi xích.',
  'a! Duy! Còn người ở dưới kìa!',
  '- QUÁI! lêDUY quay lại. Có tiếng gì đó, mà anh không nghe ra tiếng người.',
  'x Ta thấy.',
  '- Sợi xích căng lên.'
 ]],
 hold:['Thiên Mệnh Anh Hùng','bridge',[
  'd! Khoan… để tao tính lại.',
  'd! Tao làm một chuyện ngu thiệt. Cứ để mày quyết định lúc nào tao nổi điên, tao đánh ai… tao mạnh cỡ nào cũng chỉ là công cụ của mày.',
  '- QUÁI! lêDUY hạ vai. Toàn bộ lớp giáp của Mắt Xanh dồn ra trước đỡ cú lao quen thuộc.',
  '- QUÁI! lêDUY ghìm chân.',
  '- Máu vẫn cuộn trong người anh. Bốn cánh tay bung ra sau vai, đánh vòng vào hai bên sườn vừa hở.',
  '- Mắt Xanh đổ xuống. Cổng sập theo. Bốn cánh tay mới ghì chặt cánh cổng.',
  '- Hai bàn tay cũ buông nắm đấm, chìa xuống kéo từng người qua.',
  '- Đó là chỗ Bà Tư từng đứng.'
 ]],
 return:['Về nhà','island',[
  '- Ngay trước lúc cả ba bị hấp thụ, máy quay của anh Dũng hiện hai hình QUÁI! lêDUY. Một người kéo xích. Một người giữ cổng.',
  '- Cả hai đều tự quyết định số phận những người bên dưới. Anh Dũng nghiêng máy. QUÁI! lêDUY thật đang quay lại nhìn hai người.',
  '- Linh nhìn xuống. Tay QUÁI! lêDUY vẫn còn run.',
  'l Lần này anh tính hết rồi hả?',
  'd Đâu. Anh mới tính được khúc đầu à.',
  'd Bữa đó mày cứu tao tại tao còn mạnh lên được, đúng hông? Giờ mày nuốt tao luôn, tao còn mạnh lên kiểu gì?',
  'a Ở đây đánh tới đánh lui cũng toàn quái của nó. Ngoài kia còn cả đống con tụi mình chưa gặp.',
  'l Vậy cho tụi tui về đi. Ở nhà mở game lên, tụi tui vẫn đánh với ông được mà.',
  'x Nếu các ngươi không quay lại thì sao?',
  '- Nó giật xích. Cổng đóng sầm. Từng cái bóng bị kéo dài về phía Trái tim nhỏ. Mắt Xanh bắt đầu hút họ.',
  '- Con mắt khổng lồ trên đảo khép lại.',
  '- Một khung Sắt hình người đáp xuống. Đầu nhẵn trơn. Con mắt giữa ngực mở ra. Trái tim nhỏ đập ngay trong con ngươi.',
  '- Bốn cánh tay Thiên Mệnh Anh Hùng ghì cổng. Đuôi móc Không Ngày Trở Về kéo ngược người đang chạy.',
  'a Nó học được hết các dạng của tụi mình. Coi cái bóng báo đòn kìa. Chưa tới nơi nó đã biết em đặt chân ở đâu!',
  'l Lấy đà rồi dừng nghe chưa! Đợi nó đánh hụt, em ghìm nó lại. Nhắm vào con mắt giữa ngực!'
 ]],
 rescue:['Lần thứ hai ở lan can','bridge',[
  '- Mắt Xanh trượt khỏi mép sàn. Lại tiếng đế giày rít lên. Lại màn sương xanh dưới vực.',
  '- Lần này chân QUÁI! lêDUY dừng bên trong lan can.',
  'd! Linh, giữ chân anh! Anh Dũng, phụ em một tay!',
  '- Linh dùng tinh thể giữ chân QUÁI! lêDUY. Anh Dũng buông máy quay, chụp lấy đai lưng anh.',
  '- QUÁI! lêDUY chồm ra nắm lấy cánh tay bằng Sắt. Cả ba kéo Mắt Xanh lên.',
  'm Ta cứu ngươi vì ngươi còn có ích cho ta. Ngươi biết rồi mà.',
  'd Biết.',
  'm Vậy sao ngươi còn cứu ta?',
  'd Tại bữa đó mày cứu tao.',
  'm Chỉ vậy thôi sao?',
  'd Ừ. Vì đó là cách sống ở Quận 444 mà.'
 ]],
 baTu:['Chuyện của Bà Tư','bridge',[
  '- Mắt Xanh ngồi dậy. QUÁI! lêDUY ngồi bệt bên mép vực, nhìn Linh gỡ từng mảnh tinh thể còn bám trên giày anh.',
  'd Ê, tao nói thiệt. Tao không có hận mày đâu, ba.',
  'd Nghĩ cũng mắc cười. Con mèo nó vồ con chuột, nó có thù gì con chuột đâu. Mày cũng vậy. Mày cứ phải giỏi hơn.',
  'd Mày đâu có khoái chí gì lúc thấy tụi tao khổ. Tao biết.',
  'm Vậy các ngươi có thể tiếp tục giúp ta.',
  'd Hông.',
  'd Mày là mày. Tao là tao. Tao đâu có muốn chung phe với mày.',
  'd Mày nhớ bà Tư hông?',
  'r Ừ. Đếm đi con.',
  'd! Thôi. Mày nói giọng mày đi.',
  '- Lồng ngực bằng Sắt im bặt. Nó vừa phát lại chính xác giọng của bà. Bà Tư vẫn đã mất.',
  'd Bả hiền lắm. Bữa đó tay bả trầy hết trơn mà bả cứ sợ tao run. Bả kêu tao dựa vô lưng bả.',
  'd Bả cũng cứu tao một mạng đó.',
  '- Anh Dũng cúi xuống nhặt máy quay. Mặt kính bám đầy bụi.',
  'd! Cái ơn mày cứu tao, tao trả được. Còn chuyện của bả… tao lấy quyền gì bỏ qua giùm bả?',
  '- Linh đi về phía những người còn kẹt. Anh Dũng và QUÁI! lêDUY đi theo. Cả ba quay lưng với Mắt Xanh khi cổng vẫn đóng.'
 ]],
 home:['Về nhà','bridge',[
  '- Mắt Xanh vừa dùng tất cả những gì học được. Nó vẫn thua.',
  '- Hấp thụ họ, nó sẽ biết cách họ vừa thắng. Rồi hết. Sau này nó chỉ còn những đối thủ do chính nó dựng lại.',
  '- Để họ về, nó giữ được những gì đã học. Biết đâu còn học được những điều ngay lúc này cả ba cũng chưa biết làm.',
  '- Họ có thể chẳng bao giờ trở lại. Lần này Mắt Xanh chấp nhận rủi ro đó.',
  '- Sợi xích căng lên. QUÁI! lêDUY nhìn hai bàn tay đang buông thõng của mình.',
  '- Chính Mắt Xanh kéo cổng lên.',
  '- Chú Sáu đi qua trước. Người trong xóm theo sau. Ai còn giữ được ý thức riêng đều có thể trở về nhà.',
  '- Anh Dũng, Linh rồi QUÁI! lêDUY lần lượt bước qua. Họ đã giữ lời hứa hồi mới tới bến. Cả bốn người.',
  '- Bảy Móc không có trong dòng người ấy. Bà Tư cũng vậy.',
  'm Duy. Về nhà rồi, ngươi còn muốn chơi với ta nữa không?',
  '- QUÁI! lêDUY ngoái đầu lại.'
 ]],
 morning:['Sáng hôm sau','market',[
  '- Quận 444 ngoài đời. Năm giờ sáng, chợ đông nghẹt.',
  'a Duy, em mua dư một gói rồi.',
  'd Gói đó của bà.',
  '- QUÁI! lêDUY đặt gói thứ tư lên cái ghế trống.',
  '- Linh kéo cái ghế đó sát vô bàn. Không ai nói gì thêm. Ba đứa ăn sáng.'
 ]],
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
 if(window.Q4J?.state?.reduce || document.body.classList.contains("ui57-still"))box.dataset.still="";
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
  find('.q25head').textContent=title+'　⁄　'+(i+1)+' · '+lines.length;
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
