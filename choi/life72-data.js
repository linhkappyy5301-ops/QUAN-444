// QUẬN 444 · Nhật ký Tôn Đản. The order of the crew and the six sounds
// is shared with saved mixes. Keep existing entries in their original slots.
(()=>{
 'use strict';
 const sounds=['Mưa mái tôn','Sắt chạm sắt','Còi tàu','Rì rầm chợ','Tách màn trập','Sóng radio'];
 const tracks=[
  {title:'Cúi xuống!',beat:'nhac/783/cui-bed.mp3',vocal:'nhac/783/cui-a.mp3'},
  {title:'Xác thiên thần',beat:'nhac/783/xac-bed.mp3',vocal:'nhac/783/xac-a.mp3'},
  {title:'Thần chết không có miệng!',beat:'nhac/783/than-bed.mp3',vocal:'nhac/783/than-a.mp3'},
  {title:'Save My Soul!',beat:'nhac/783/save-bed.mp3',vocal:'nhac/783/save-a.mp3'},
  {title:'Tết đến rồi!',beat:'nhac/444/tet-high.mp3',vocal:null},
  {title:'Trốn khỏi Quận 4',beat:'nhac/783/tron-bed.mp3',vocal:'nhac/783/tron-a.mp3'},
  {title:'Rắn Đen Freestyle ft. Dacol',beat:'nhac/783/ran-bed.mp3',vocal:'nhac/783/ran-a.mp3'},
  {title:'VNDNA ft. Akira',beat:'nhac/783/vndna-bed.mp3',vocal:'nhac/783/vndna-a.mp3'},
  {title:'Sao Băng Xé Trời!',beat:'nhac/783/sao-bed.mp3',vocal:'nhac/783/sao-a.mp3'}
 ];
 const chapters=[
  {title:'Một tuần trước khi Tôn Đản biến mất',
   days:[
     "Ban thu phí xác nhận còn sống. Người chết được miễn, nếu tự tới ký.",
     "Áp phích gọi Duy là ân nhân. Tiền in trừ vào phần gạo cứu trợ.",
     "Dũng rửa ảnh lễ tuyên dương. Hàng ghế nạn nhân ngồi quay lưng.",
     "Linh hỏi “Anh cứu con hẻm hay cứu cái tên anh trên bảng?”",
     "Duy xé áp phích. Bên dưới là giấy khai tử cả đường Tôn Đản.",
     "Cô Tư gói cho Duy hai phần. “Một cho con. Một cho thằng trong hình.”",
     "Tối nay đài đọc tên người sống. Bản thảo có mỗi tên Duy."
    ],
   broadcast:[
     "Đài đọc tên Duy mười bốn lần. Cả hẻm vỗ tay đủ mười bốn lần. Cái loa thứ hai làm việc đó.",
     "Giữa bài diễn văn, tiếng dao chặt sườn lọt lên sóng. Ban đính chính rằng con hẻm đã chết, riêng quán cơm còn mở.",
     "Duy đặt huy chương lên thớt. Cô Tư lấy nó gõ nhịp cho cả hẻm tự xưng tên. Tờ khai tử chật chữ tới mức hết chỗ đóng dấu."
    ],
   end:[
    'Đài đọc tới tên đường thì rè. Cái bảng đầu hẻm cũng trống trơn.',
    'Trong đoạn bè, nghe rõ tiếng ai rao cơm tấm. Cô Tư thề cổ đâu có vô phòng thu.',
    'Duy tắt mic. Cả hẻm hát nốt câu cuối. Hai chữ Tôn Đản hiện lại trên tấm kính mờ.'
   ]},
  {title:'Chuyến đò không ghé bến',
   days:[
     "Cả hẻm nhận vé đò miễn phí. Dòng chữ nhỏ ghi “một chiều”.",
     "Chú Bảy đòi vé về. Nhà đò bảo cứ chết bên kia rồi tính.",
     "Dũng rọi phim. Dưới mỗi ghế có một cái miệng đang tập cười.",
     "Giữa sông, loa đọc tên Duy. Mười bốn người đứng dậy.",
     "Linh lấy móng tay cạo chữ VIP. Dưới lớp nhũ là chữ VẬT THẾ.",
     "Dacol gọi từ bờ kia. “Đừng hát điệp khúc. Nó đếm người theo nhịp.”",
     "Tín đặt tay lên nút phát. Con đò đã cập sát cửa phòng thu."
    ],
   broadcast:[
     "Duy bước xuống bến. Chú Bảy đưa tiền thối. “Khỏi đếm, chuyến này chú có chở ai đâu.” Trong túi anh là mười bốn cái răng.",
     "Duy hát sai một nhịp. Con đò khựng lại cho một người kịp nhảy lên bờ. Người đó đội cái mũ y hệt anh.",
     "Duy ngậm miệng. Từng người gõ nhịp riêng lên mạn đò. Máy đếm báo hỏng. Chú Bảy mở cổng cho cả bến đi bộ về."
    ],
   end:[
    'Nghe hết bản tin, mấy tấm vé ướt nhẹp. Số ghế bị nhòe mất rồi.',
    'Tín tách được tiếng gõ dưới sàn đò. Có người gõ lại từ sàn phòng thu.',
    'Cả đội gõ trả đúng nhịp. Trong ảnh mới của Dũng, con đò đã cặp bến từ lâu.'
   ]},
  {title:'Mặt B của khu chung cư',
   days:[
     "Ban treo giải cho bài hát hay nhất. Tác giả phải ký nhường giọng.",
     "Mỗi lần Duy hát chữ “nhà”, chung cư tắt điện một căn.",
     "Bản tin khen khu phố yên tĩnh. Cả lầu vừa mất tiếng.",
     "Linh gõ vào viên đá. Bên trong, giọng Duy xin lỗi từ ba năm trước.",
     "“Chữ ký anh đây.” Dũng đưa băng. Duy nhận ra tiếng bật quẹt của mình.",
     "Một người xin lại bốn giây trên đĩa. “Má tui cười có nhiêu đó.”",
     "Tín hỏi “Đọc tên ca sĩ trước hay đọc tên mấy người bị lấy giọng?”"
    ],
   broadcast:[
     "Duy nhận giải Giọng ca của nhân dân. Lúc anh cảm ơn, cả chung cư cùng há miệng.",
     "Tín trả bốn giây tiếng cười. Một căn hộ sáng đèn. Trong buổi lễ, Duy đứng chờ tiếng vỗ tay tới sáng.",
     "Duy xé giấy nhường giọng ngay trước mic. Từ căn đầu tới căn cuối, người ta chửi anh, khóc, rồi hỏi nhau ăn cơm chưa. Cả tòa nhà sáng đèn."
    ],
   end:[
    'Đài ngưng phát. Trên sân thượng còn một cái ghế đang đung đưa.',
    'Tua ngược câu cuối nghe ra lời dặn “Nhớ chừa cửa cho má về”.',
    'Tín mở cả hai mặt băng. Từ hành lang, tiếng chìa khóa tra vừa ổ. Cả lầu vỗ tay.'
   ]}
 ];
 const heroes=[
  {name:'QUÁI! Lê Duy',place:'Phòng thu Xuân Về',task:'Thu âm',face:'assets/human-face.png',
   lines:['Chờ tao tắt cái quạt. Nó bè lớn hơn tao nữa.','Vô đây nghe thử. Tao mới sửa đúng một chữ.','Tao chừa nguyên khúc mày cười ở cuối bài đó.'],
   scenes:[
    {text:'Tờ hợp đồng ghi “độc quyền giọng hát”. Duy vừa ký thì tai nghe bên trái hỏi “Ủa, ông ký giùm tui luôn hả?”',
     choices:[
      {label:'Tách riêng giọng bè',result:'Băng thu từ hôm qua. Giọng bè đọc đúng từng chữ trong hợp đồng sáng nay, kể cả chỗ Duy viết sai tên.',gift:'Giọng bè 04:44',kind:'clue',sound:5},
      {label:'Thu luôn tiếng mưa',result:'Duy kéo tiếng mưa lên cho át câu hỏi. Đoạn đó lọt vào bản phối. Tín khen nghe rất thật.',gift:'Bản nháp trời mưa',kind:'art',sound:0}
     ]},
    {text:'Còn đúng một lượt thu. Ngoài hẻm, cô bán bánh mì rao trúng tông.',
     choices:[
      {label:'Mời cô vô hát',result:'Cô đeo tai nghe ngược mà vô nhịp một phát ăn liền.',gift:'Điệp khúc bánh mì',kind:'bond',sound:3},
      {label:'Chờ còi tàu vào nhịp',result:'Duy kéo dài chữ cuối tới khi tiếng còi ngoài sông nuốt mất giọng.',gift:'Câu cuối bên sông',kind:'art',sound:2}
     ]}
   ]},
  {name:'Khứa Dũng',place:'Tiệm rửa phim',task:'Chụp bìa',face:'assets/dung-face.png',
   lines:['Đứng yên nghen, cuộn này mua thiếu đó.','Đưa máy đây tui thay phim cho.','Có tấm này tui chưa dám đưa ai coi hết á.'],
   scenes:[
    {text:'“Ông muốn tấm cứu được người hay tấm thấy rõ mặt?” Dũng chìa hai tấm. Duy im. Cái bóng trong ảnh chỉ tấm thứ nhì.',
     choices:[
      {label:'Rọi lớn cái bóng',result:'Trong tay cái bóng là một tấm hình chụp Dũng từ sau lưng.',gift:'Âm bản số 13',kind:'clue',sound:4},
      {label:'Chụp qua kính ướt',result:'Đèn xe loang thành vệt đỏ ôm gọn cái mũ nâu của Duy.',gift:'Bìa đèn thắng',kind:'art',sound:0}
     ]},
    {text:'Gần hết phim, nguyên đội còn thiếu tấm chụp chung có mặt Dũng.',
     choices:[
      {label:'Kê máy lên yên xe',result:'Máy tuột ngay lúc bấm, nguyên đám nhào vô đỡ thành tấm đẹp nhất.',gift:'Ảnh hụt chân',kind:'bond',sound:4},
      {label:'Nhờ chú giữ xe chụp',result:'Chú chụp nét căng rồi móc túi đặt cọc luôn một bộ ảnh cho con gái.',gift:'Phiếu chụp thôi nôi',kind:'cash',sound:3}
     ]}
   ]},
  {name:'Phương Linh',place:'Sạp đá Chợ Đêm',task:'Mài đá',face:'assets/linh-face.png',
   lines:['Thử đưa viên này ra nắng coi.','Em lựa được màu hợp với cái khăn cam rồi.','Bữa nay mình nghỉ sớm một chút đi anh.'],
   scenes:[
    {text:'“Đừng kể em nghe anh đã cứu bao nhiêu người.” Linh giơ viên đá lên. “Đọc cho em một cái tên.”',
     choices:[
      {label:'Xoay viên đá lại',result:'Ánh đá rọi ra địa chỉ nhà hai đứa. Ô tên người chờ anh về bị cạo trắng.',gift:'Địa chỉ trên bạt',kind:'clue',sound:5},
      {label:'Mài thành mặt dây',result:'Mạt đá rơi ra nghe như tiếng gọi cửa. Linh đếm tiền hai lần. Cả hai lần đều thiếu một tiếng “về”.',gift:'Hộp nhung xanh',kind:'cash',sound:1}
     ]},
    {text:'Linh giơ hai ly trà tắc. “Đi đâu mà khỏi nghe bộ đàm chút coi?”',
     choices:[
      {label:'Ra bờ kè hóng gió',result:'Hai đứa ngồi tới đá tan hết, đếm được chín chiếc tàu đi ngang.',gift:'Hai ống hút giấy',kind:'bond',sound:2},
      {label:'Núp mưa dưới mái hiên',result:'Linh gõ hai viên thạch anh theo giọt nước, Duy thu lại làm nhạc dạo.',gift:'Nhạc dạo thạch anh',kind:'art',sound:0}
     ]}
   ]},
  {name:'Thiện Tori',place:'Lớp học Chợ Mới',task:'Phụ đứng lớp',face:'assets/duo72/thien.face.webp',
   lines:['Bữa nay lớp đủ ghế rồi, vô ngồi đi.','Tụi nhỏ hỏi chừng nào anh ghé nữa đó.','Tui còn giữ bài văn đầu tiên của từng đứa.'],
   scenes:[
    {text:'Thầy Thiện kêu vẽ đường về nhà. Cả lớp vẽ chung một cánh cửa.',
     choices:[
      {label:'Ghép tranh cả lớp',result:'Mấy đường phấn ráp thành sơ đồ cầu thang chạy thẳng xuống lòng chợ.',gift:'Bản đồ phấn màu',kind:'clue',sound:3},
      {label:'Kể chuyện đầu hẻm',result:'Một đứa khoe ba nó bán xôi, nguyên lớp đòi mai đi học sớm.',gift:'Giấy mời ăn xôi',kind:'bond',sound:3}
     ]},
    {text:'Trống trường thủng. Năm phút nữa tới giờ ra chơi.',
     choices:[
      {label:'Gõ muỗng vô ca nhôm',result:'Bọn nhỏ vỗ tay theo, Thiện chỉ huy luôn một dàn nhạc giờ chơi.',gift:'Nhịp ca nhôm',kind:'art',sound:1},
      {label:'Phụ thầy căng mặt trống',result:'Thủ quỹ lớp trịnh trọng trao phong bì tiền công có dán hình con vịt.',gift:'Phong bì con vịt',kind:'cash',sound:0}
     ]}
   ]},
  {name:'Lâm Di Khang',place:'Phòng mẫu B3',task:'Soi mẫu',face:'assets/duo72/khang.face.webp',
   lines:['Đeo găng vô. Đôi bên trái đó.','Bữa nay cậu ghi sổ, tôi cầm đèn.','Nghe tiếng đập thì cứ nắm tay áo tôi.'],
   scenes:[
    {text:'Khang soi giọt nước cống. Dưới kính có một cái chợ đang dọn hàng.',
     choices:[
      {label:'Đổi độ phóng đại',result:'Một người bán cá ngước lên, lấy tay che đúng chỗ đèn rọi xuống.',gift:'Lam kính Chợ Mới',kind:'clue',sound:3},
      {label:'Chụp ảnh qua thị kính',result:'Khang in tấm ảnh tím ngắt lên giấy bóng, vừa khít vỏ băng.',gift:'Ảnh vi thể B3',kind:'art',sound:4}
     ]},
    {text:'Con thiêu thân thử nghiệm đậu lên hộp cơm Khang chưa kịp ăn.',
     choices:[
      {label:'Hâm lại hộp cơm',result:'Lần đầu tiên Khang tháo kính, cười vì có thêm nguyên cái trứng ốp la.',gift:'Lời mời ăn khuya',kind:'bond',sound:1},
      {label:'Đem mẫu qua trạm bơm',result:'Kỹ sư Thái trả công ngay khi thấy cánh nó đổi màu báo nước lên.',gift:'Phiếu xét mẫu',kind:'cash',sound:2}
     ]}
   ]},
  {name:'Dacol',place:'Chân cầu Ba Son',task:'Freestyle',face:'assets/ghost/face.webp',
   lines:['Đứng sát vô. Gió giựt mic.','Tao vô sau mày bốn nhịp.','Tao tính đi rồi. Thôi, thêm một verse.'],
   scenes:[
    {text:'Dacol gõ lan can hai cái. Dưới gầm cầu có tiếng gõ trả lời.',
     choices:[
      {label:'Đổi nhịp bất chợt',result:'Tiếng dưới cầu đổi nhịp trước cả bàn tay Dacol.',gift:'Nhịp đi trước',kind:'clue',sound:1},
      {label:'Vô verse Rắn Đen',result:'Hai đứa đổi câu ngay lúc còi tàu hú, khỏi cần đếm nhịp.',gift:'Verse Ba Son',kind:'art',sound:2}
     ]},
    {text:'Có đám nhỏ nhận ra Dacol, đứng bên kia đường nhẩm theo từng chữ.',
     choices:[
      {label:'Nhường mic một câu',result:'Thằng nhỏ quên bài, Dacol đứng kế bên nhắc nhỏ từng chữ.',gift:'Chữ ký đầu tiên',kind:'bond',sound:3},
      {label:'Nhận kèo quay một đúp',result:'Ông chủ quán trả tiền quay rồi xin thêm đoạn Dacol cười hụt hơi.',gift:'Thẻ nhớ một đúp',kind:'cash',sound:4}
     ]}
   ]}
 ];
 const jobs=[
  {name:'Cô Tư',place:'Cơm tấm Cô Tư',task:'Phụ quán',face:'assets/ghost/npc0.webp',
   lines:['Bưng hai tay nghen, nước mắm còn nóng.','Biết rồi, cơm thêm mỡ hành, khỏi dặn.','Cái hộp có trứng kép là của con đó.'],
   scenes:[
    {text:'Hai chú xe ôm cầm phiếu cơm cứu trợ. Mặt phiếu in hình Duy. Cô Tư lật mặt sau. “Nó cứu tụi bây. Còn ai trả tiền sườn cho cô?”',
     choices:[
      {label:'Chia đôi, thêm bì',result:'Hai chú nhường nhau cục xương. Duy lén trả phần thiếu. Tối đó hình anh lên báo với dòng “Nhà tài trợ ẩn danh”.',gift:'Đồng xu dính mỡ',kind:'cash',sound:3},
      {label:'Nướng thêm mẻ mới',result:'Cô Tư dạy Duy đứng bếp. “Cứu người nhớ trở mặt kia nghe con. Để lâu nó khét.”',gift:'Công thức của cô',kind:'bond',sound:1}
     ]},
    {text:'Hộp cơm ghi “giao đầu hẻm” đã nguội. Khách gọi tới lần thứ tư.',
     choices:[
      {label:'Hỏi số nhà',result:'Đầu dây đọc đúng địa chỉ quán, rồi vọng lại tiếng mình hỏi.',gift:'Biên lai hai đầu',kind:'clue',sound:5},
      {label:'Đứng giao ở cửa',result:'Chị chạy bàn quán đối diện lật đật qua nhận, dúi thêm tiền công.',gift:'Tờ tiền gấp tư',kind:'cash',sound:0}
     ]}
   ]},
  {name:'Anh Hải',place:'Bãi giữ xe',task:'Giữ xe',face:'assets/npc-hai.webp',
   lines:['Ghi biển số, đừng ghi màu xe nghen.','Trực giùm anh chút, con anh mới gọi.','Từ nay vô đây cứ để xe kế xe anh.'],
   scenes:[
    {text:'Bãi sắp đầy. Có chiếc xe vô từ sáng, giữ hai chỗ vì cái giỏ bự.',
     choices:[
      {label:'Xếp lại nguyên hàng',result:'Lọt thêm bốn chiếc, anh Hải chia tiền dư ngay tại chỗ.',gift:'Xấp vé xanh',kind:'cash',sound:1},
      {label:'Tìm chủ xe ngoài chợ',result:'Chủ xe mời ăn bánh ít, trong giỏ còn đúng một cái nóng hổi.',gift:'Bánh ít lá gai',kind:'bond',sound:3}
     ]},
    {text:'Camera bãi xe ghi cảnh chiếc Cub tự lùi vô chuồng lúc 04:44.',
     choices:[
      {label:'Tua chậm từng khung',result:'Trong gương chiếu hậu, có người đang dắt xe ra chứ đâu phải vô.',gift:'Khung hình ngược',kind:'clue',sound:4},
      {label:'Trực thêm tới giao ca',result:'Hải gửi tiền tăng ca kèm cái áo mưa còn nguyên nếp gấp.',gift:'Áo mưa bãi xe',kind:'cash',sound:0}
     ]}
   ]},
  {name:'Vy Sửa Xe',place:'Hẻm Cơ Khí',task:'Sửa xe',face:'assets/npc-vy.webp',
   lines:['Khóa mười hai. Ừ, cây đó.','Khéo tay ha, bữa sau vô ca chung.','Tôi làm riêng cho ông cái móc khóa nè.'],
   scenes:[
    {text:'Chú khách kêu xe cứ hát mỗi lần bóp thắng.',
     choices:[
      {label:'Thay má thắng',result:'Chú chạy thử một vòng, trả tiền xong tiếc hùi hụi bài nhạc.',gift:'Má thắng cũ',kind:'cash',sound:1},
      {label:'Thu một vòng bánh',result:'Vy quay bánh bằng tay, lộ ra nguyên câu dạo đầu sáu nốt.',gift:'Giai điệu vành xe',kind:'art',sound:1}
     ]},
    {text:'Dây điện trong cái còi xe cũ mọc rễ xuống nền xi măng.',
     choices:[
      {label:'Đo thử đường điện',result:'Cái đồng hồ nhảy kim theo từng tiếng gọi đò ngoài bến.',gift:'Cuộn dây có rễ',kind:'clue',sound:2},
      {label:'Đấu còi mới cho khách',result:'Vy bớt công cho chú khách quen, còn phần mình vẫn trả đủ.',gift:'Tem bảo hành đỏ',kind:'cash',sound:1}
     ]}
   ]},
  {name:'Dì Sen',place:'Sạp vải Chợ Đêm',task:'Bán hàng',face:'assets/npc-sen.webp',
   lines:['Giá trên bảng mà đọc nhỏ thôi con.','Dì chừa khúc vải đẹp cho tụi bây nè.','Cái sạp này hồi trước là chỗ má dì ngồi.'],
   scenes:[
    {text:'Cô khách muốn một màu “giống lúc trời sắp mưa ở bến”.',
     choices:[
      {label:'Trải xấp lụa xám',result:'Cổ ưng quá lấy hết nguyên cây, dì Sen thưởng nóng.',gift:'Mẩu lụa xám',kind:'cash',sound:0},
      {label:'Chụp màu trời cho cô',result:'Cô cười nói đúng màu này, đặt tên tấm hình là Mưa chưa rớt.',gift:'Mưa chưa rớt',kind:'art',sound:4}
     ]},
    {text:'Dọn sạp thấy tấm vải thêu kín bảng số nhà trong hẻm.',
     choices:[
      {label:'Lần theo đường chỉ',result:'Chỉ đen còn ướt đúng chỗ căn phòng trọ mới tháo bảng số hồi trưa.',gift:'Sơ đồ thêu tay',kind:'clue',sound:3},
      {label:'Giao vải cho đoàn hát',result:'Dì Sen trả công giao, cô đào chánh gửi thêm tấm vé hàng đầu.',gift:'Vé xem tuồng',kind:'cash',sound:5}
     ]}
   ]},
  {name:'Bình Gác Đêm',place:'Bến Hàng',task:'Bốc hàng',face:'assets/npc-binh.webp',
   lines:['Coi chừng cái bậc thứ ba.','Có chỗ khô trong kho, vô nghỉ đi.','Bữa nay đi chung nghen. Tui hơi ngán khúc này.'],
   scenes:[
    {text:'Ba thùng ghi “dễ vỡ”, bên trong nghe như có người đánh trống.',
     choices:[
      {label:'Lót bao bố đẩy xe',result:'Tới nơi hổng bể cái lu nào, Bình đưa luôn tiền hai chuyến.',gift:'Phiếu lãnh công',kind:'cash',sound:2},
      {label:'Gõ nhịp lên nắp thùng',result:'Cả bến gõ theo, chú lái tàu kéo còi chốt một nhịp thiệt dài.',gift:'Trống thùng gỗ',kind:'art',sound:2}
     ]},
    {text:'Sổ giao nhận có một kiện hàng nặng đúng bằng người đang đọc sổ.',
     choices:[
      {label:'Nhờ Bình đọc thay',result:'Số ký nhảy lên ngay khi Bình cầm cuốn sổ qua tay.',gift:'Phiếu cân sống',kind:'clue',sound:1},
      {label:'Chốt sổ lô cá khô',result:'Đếm đủ từng bó, được trả thêm tiền ngồi chịu mùi cá cả buổi.',gift:'Sổ công bến cá',kind:'cash',sound:3}
     ]}
   ]}
 ];
 const locals=[
  {name:'Tín Radio',place:'Đài 444',task:'Dò sóng',face:'assets/npc-tin.webp',
   lines:['Ngồi xa cái loa coi chừng hú.','Tôi để trống một khung giờ cho ông đó.','Nếu nghe tên tôi trên đài, đừng trả lời nghen.'],
   scenes:[
    {text:'“Cho xin tiếng mưa nhà tui.” Tín hỏi tên để đọc lên sóng. “Đừng. Bữa trước đọc xong họ tới dỡ nhà.”',
     choices:[
      {label:'Đưa mic ra ban công',result:'Đầu dây im hồi lâu rồi cười “Ừ, đúng mưa bên nhà tui rồi”.',gift:'Lời cảm ơn từ xa',kind:'bond',sound:0},
      {label:'Rà lại số gọi tới',result:'Số hiện trên màn hình trùng với số nội bộ của phòng phát.',gift:'Cuộc gọi số 444',kind:'clue',sound:5}
     ]},
    {text:'Giữa hai bản tin có bốn giây im lặng mà kim âm lượng đỏ lòm.',
     choices:[
      {label:'Hạ tốc độ băng',result:'Tín nghe ra một loạt tiếng rao chen nhau đọc ngày mai.',gift:'Bốn giây đỏ',kind:'clue',sound:5},
      {label:'Cắt làm nhạc chuyển',result:'Đèn trên bàn nháy đúng bốn nhịp trước điệp khúc.',gift:'Nhạc hiệu Đài 444',kind:'art',sound:5}
     ]}
   ]},
  {name:'Chú Bảy',place:'Đầu hẻm',task:'Đi một vòng',face:'assets/npc-bay.webp',
   lines:['Lên xe. Để chú chở.','Nón xanh của con, chú mới thay quai.','Còn sáng đèn là chú còn đợi tụi con.'],
   scenes:[
    {text:'Chú Bảy chỉ cái đường tắt hổng có trên bản đồ.',
     choices:[
      {label:'Chạy thử một vòng',result:'Đi thẳng ba ngã tư, về tới sau lưng cái ghế chú vừa ngồi.',gift:'Lộ trình vòng kín',kind:'clue',sound:2},
      {label:'Mời chú ly cà phê',result:'Chú kể hồi trẻ chạy xe đi tán cô Bảy, lạc tới giờ còn nhớ.',gift:'Ly bạc xỉu',kind:'bond',sound:3}
     ]},
    {text:'Có khách trả tiền xe bằng ba tấm hình cũ chụp cầu Khánh Hội.',
     choices:[
      {label:'So ảnh với cây cầu',result:'Ba tấm chụp ba năm khác nhau mà cùng một người đang nhảy lò cò.',gift:'Bộ ảnh cây cầu',kind:'clue',sound:4},
      {label:'Ngồi nghe chú kể',result:'Chú lật mặt sau cho coi nét chữ cô Bảy hồi mới biết yêu.',gift:'Lưu bút mực tím',kind:'bond',sound:2}
     ]}
   ]},
  {name:'Bé Mi',place:'Xe bánh mì',task:'Chơi ô ăn quan',face:'assets/ghost/npc3.webp',
   lines:['Anh coi chừng em ăn hết quân đó nha.','Mai anh tới em chừa ghế cho.','Em kể anh nghe vụ cái bóng. Anh hứa đừng cười.'],
   scenes:[
    {text:'Mi đếm dư một viên sỏi. Lượm lên thì trên đất còn nguyên cái bóng.',
     choices:[
      {label:'Vẽ viền bằng phấn',result:'Viền phấn nằm yên, cái bóng bò sang ô nhà đối diện.',gift:'Viên sỏi mất bóng',kind:'clue',sound:0},
      {label:'Xin chơi lại ván nữa',result:'Mi thắng trắng rồi chia phân nửa chiến lợi phẩm làm quà.',gift:'Túi sỏi màu',kind:'bond',sound:3}
     ]},
    {text:'Mẹ Mi dọn xe. Con bé muốn tặng mẹ một bài hát dài bằng con hẻm.',
     choices:[
      {label:'Gõ nhịp bằng sỏi',result:'Mi vừa đi vừa hát tới khúc quẹo thì cả xóm thuộc luôn.',gift:'Bài ca dài một hẻm',kind:'art',sound:1},
      {label:'Đệm tiếng rao phụ mẹ',result:'Mẹ Mi cười tới mức kẹp hai cây chả vô một ổ bánh mì.',gift:'Ổ bánh mì gấp đôi',kind:'bond',sound:3}
     ]}
   ]},
  {name:'Ông Sáu Băng',place:'Sạp băng cũ',task:'Tua băng',face:'assets/ghost/npc4.webp',
   lines:['Cây bút chì đó để tua băng à nghen.','Người quen mới cho nghe mặt B.','Còn một cuộn ông để dành cho con đó.'],
   scenes:[
    {text:'Ông Sáu hỏi muốn nghe lại một bữa cơm nhà hay một tin nhắn chưa gửi.',
     choices:[
      {label:'Nghe bữa cơm nhà',result:'Có tiếng đôi đũa gõ thành chén, hối hai đứa rửa tay vô ăn.',gift:'Băng cơm chiều',kind:'bond',sound:1},
      {label:'Nghe tin chưa gửi',result:'Giọng mình trong máy dặn ông Sáu đừng cho mình nghe cuộn này.',gift:'Lời nhắn chưa gửi',kind:'clue',sound:5}
     ]},
    {text:'Dây băng rối bung như ổ mì. Ông Sáu chìa cây bút chì cụt ngủn.',
     choices:[
      {label:'Nối lại từng đoạn',result:'Giữa hai câu ca có người gọi trúng tên căn phòng dưới B3.',gift:'Mối nối B3',kind:'clue',sound:5},
      {label:'Đảo đầu cuộn băng',result:'Tiếng còi tàu chạy ngược nghe y hệt đàn dây kéo một hơi.',gift:'Đàn dây bến cảng',kind:'art',sound:2}
     ]}
   ]},
  {name:'Dì Hạnh',place:'Hè phố Tôn Đản',task:'Quét hẻm',face:'assets/ghost/npc5.webp',
   lines:['Nhấc chân lên cái coi con.','Mai đi ngang nhớ đem theo ly nghen.','Dì pha sẵn bình trà cho cả đám rồi.'],
   scenes:[
    {text:'Dì Hạnh gom được một đống lá bàng. Cả con đường chỉ trồng me.',
     choices:[
      {label:'Lật mặt lá coi thử',result:'Gân lá xếp thành số phòng giống hệt dãy số chung cư cũ.',gift:'Lá bàng đánh số',kind:'clue',sound:0},
      {label:'Phụ dì hốt lá',result:'Hai người vừa quét vừa cười chuyện con mèo ngủ quên trong xe rác.',gift:'Bình trà tắc',kind:'bond',sound:3}
     ]},
    {text:'Cây chổi tre cà lên nắp cống. Dưới đường có tiếng chổi cà theo.',
     choices:[
      {label:'Gõ cán chổi ba cái',result:'Bên dưới gõ trả bốn cái rồi nín thinh khi dì Hạnh kêu tên.',gift:'Nhịp chổi thứ tư',kind:'clue',sound:1},
      {label:'Ghi tiếng chổi tre',result:'Dì quét nhanh dần rồi hất một đường dài kết bài rõ điệu nghệ.',gift:'Nhịp tre đầu hẻm',kind:'art',sound:0}
     ]}
   ]},
  {name:'Mai Kính Gỉ',place:'Quán ốc khuya',task:'Đấu khẩu',face:'assets/npc-mai.webp',
   lines:['Tới trễ thì trả tiền ốc nha.','Bữa nay cho ngồi chung bàn.','Có kèo này tao chỉ tin tụi bây thôi.'],
   scenes:[
    {text:'Mai thách đoán coi cái vỏ ốc này thu được tiếng gì.',
     choices:[
      {label:'Áp sát vô tai',result:'Nghe tiếng Mai gọi món y chang, chỉ khác cổ gọi thêm một người.',gift:'Vỏ ốc bàn bốn',kind:'clue',sound:3},
      {label:'Đoán đại “tính tiền”',result:'Mai sặc nước ngọt, nhận thua rồi giành trả nguyên bàn.',gift:'Giao kèo miệng',kind:'bond',sound:3}
     ]},
    {text:'Kính của Mai cứ phản chiếu ánh đèn xanh từ con hẻm đã cúp điện.',
     choices:[
      {label:'Canh chụp lúc lóe',result:'Trong tròng kính hiện rõ chữ XUÂN VỀ viết từ phía bên trong.',gift:'Phản quang xanh',kind:'clue',sound:4},
      {label:'Chia đôi dĩa ốc cuối',result:'Mai lựa con bự nhất cho mình, còn dặn đừng kể đám Kính Gỉ.',gift:'Vỏ ốc mỡ',kind:'bond',sound:1}
     ]}
   ]},
  {name:'Minh Lưu Trữ',place:'Kho hồ sơ',task:'Lục hồ sơ',face:'assets/npc-minh.webp',
   lines:['Rửa tay rồi hẵng lật sổ.','Tôi đánh dấu sẵn mấy trang ông cần.','Ngăn kéo cuối cùng mở bằng chìa này.'],
   scenes:[
    {text:'Minh tìm ra tờ khai sinh của một con đường. Có cả ô người làm chứng.',
     choices:[
      {label:'Soi chữ ký dưới đèn',result:'Nét ký giống hệt đường sóng âm trên màn hình phòng thu.',gift:'Chữ ký biết hát',kind:'clue',sound:5},
      {label:'Phụ Minh bọc sổ',result:'Minh ép tặng một bông giấy mọc sát cửa sổ kho hồi còn nhỏ.',gift:'Bông giấy ép khô',kind:'bond',sound:0}
     ]},
    {text:'Một phong bì rỗng có dấu bưu điện đề ngày Chủ nhật sắp tới.',
     choices:[
      {label:'Chụp xuyên phong bì',result:'Trong ảnh lộ ra con tem in cảnh mình đang cầm chính cái máy ảnh.',gift:'Tem Chủ nhật',kind:'clue',sound:4},
      {label:'Vẽ bìa lên mặt sau',result:'Minh đóng dấu nổi ngay góc, trông ra dáng đĩa nhạc thiệt.',gift:'Bìa dấu nổi',kind:'art',sound:4}
     ]}
   ]}
 ];
 // Những việc tự tay làm dùng cùng thân tình, quỹ và lời hẹn với lượt trò chuyện.
 const errands=[
  {id:'photo',title:'Chụp quái vật',kind:'hero',index:1,choice:'art',sound:4,
   place:'Hẻm Tôn Đản',bg:'ban71/z0b',sprite:'motion/dung-idle',
   ask:'“Canh cho nó vô giữa khung rồi bấm máy nghen!”',
   gift:'Cuộn phim ba dị thể',result:'Dũng rọi ba tấm ảnh. Con nào cũng ngó thẳng vô ống kính. “Tui có kêu tụi nó cười đâu ta?”'},
  {id:'mine',title:'Đào tinh thể',kind:'hero',index:2,choice:'clue',sound:1,
   place:'Cống ngầm B3',bg:'ban71/z1b',sprite:'motion/linh-idle',
   ask:'“Mỗi hàng một mảnh. Đào theo mũi tên là gặp.”',
   gift:'Dấu đá B3',result:'Linh ghép ba mảnh thành một viên. “Gom đủ bốn viên thì về Trụ sở luyện chiêu đầu nha.”'},
  {id:'rice',title:'Giao cơm',kind:'job',index:0,choice:'cash',sound:3,
   place:'Quán cơm tấm',bg:'tape/dawn',sprite:'saigon444/npc/co-tu',
   ask:'“Hai hộp, hai chỗ. Đi lẹ cho cơm còn nóng con!”',
   gift:'Phiếu cơm thêm trứng',result:'Cả hai hộp tới nơi còn nóng. Cô Tư gọi Duy về lấy hộp thứ ba. “Của con. Ngồi xuống ăn cho cô.”'},
  {id:'leaf',title:'Phát tờ rơi',kind:'job',index:3,choice:'bond',sound:3,
   place:'Chợ Đêm',bg:'ban71/z2a',sprite:'npc-sen',
   ask:'“Coi người ta cần gì rồi đưa tờ rơi đúng sạp nha.”',
   gift:'Tờ rơi Chợ Đêm',result:'Khách tìm tới đúng sạp. Dì Sen cất tờ cuối cho Duy. Lật ra sau có cả đường tắt về nhà.'}
 ];
 globalThis.Q72Days={chapters,heroes,jobs,locals,tracks,sounds,errands};
})();
