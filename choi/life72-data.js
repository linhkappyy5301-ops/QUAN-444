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
  {title:'Tết Đến Rồi! ft. BIG GRIMM',beat:'nhac/803/tet-bed.mp3',vocal:'nhac/803/tet-a.mp3'},
  {title:'Trốn khỏi Quận 4',beat:'nhac/783/tron-bed.mp3',vocal:'nhac/783/tron-a.mp3'},
  {title:'Rắn Đen Freestyle ft. Dacol',beat:'nhac/783/ran-bed.mp3',vocal:'nhac/783/ran-a.mp3'},
  {title:'VNDNA ft. Akira',beat:'nhac/783/vndna-bed.mp3',vocal:'nhac/783/vndna-a.mp3'},
  {title:'Sao Băng Xé Trời!',beat:'nhac/783/sao-bed.mp3',vocal:'nhac/783/sao-a.mp3'}
 ];
 const chapters=[
  {title:"Giấy khai tử Tôn Đản",
   lead:"Giấy tờ ghi cả hẻm đã chết, trừ Duy. Gom 4 manh mối để chặn xe ủi tối Chủ nhật.",
   days:[
     "Cô Tư đặt hai chữ ký cạnh nhau. Một bên là giấy khai tử của cô. Một bên là sổ nợ tiền cơm.",
     "Cô Tư ra phường sửa giấy. “Chị đem theo người làm chứng là chị còn sống.”",
     "Ban giải tỏa niêm yết tiền đền bù. Cả hẻm có một người được nhận. Lê Duy.",
     "Dũng chụp được cảnh ông ký giấy khai tử ngồi ăn ở quán cô Tư.",
     "Linh đưa Duy tờ biên nhận. “Anh đọc kỹ dòng cuối rồi hãy ký.”",
     "Tài xế xe ủi đặt cơm. “Mai con tới dỡ quán cô. Cô làm sớm giùm con.”",
     "Ban giải tỏa giăng dây đầu hẻm. Tối nay xe ủi tới. Cô Tư vẫn kê đủ mười cái bàn."
    ],
   nights:[
     "Tín nhắn Duy. “Có chữ ký rồi. Giờ mình cần người thấy ổng ký.”",
     "Cô Tư dắt ông cán bộ ra trước gương. “Anh thấy mấy người? Đếm lớn cho cô nghe.”",
     "Duy hỏi tiền của cả xóm đâu. “Theo hồ sơ, xóm này còn mình anh.”",
     "Dũng phóng lớn tấm ảnh. Ông cán bộ đang cầm bút. Dưới tay ổng là cuốn sổ nợ.",
     "Dòng cuối ghi “Toàn thể cư dân đã đồng ý di dời.” Duy trả bút. “Để con về hỏi toàn thể đã.”",
     "Duy hỏi sao cô vẫn nhận nấu. “Mai nó ngồi ăn ở đây, con hỏi nó định ủi ai.”",
     "Tín kéo dây mic ra tận quán. Tiếng xe ủi át cả tiếng cô Tư gọi món."
    ],
   proof:[
     "Chưa đủ chứng cứ. Cần 2 manh mối để giữ quán cô Tư.",
     "Đủ chứng cứ giữ quán cô Tư. Cần 4 manh mối để cứu cả hẻm.",
     "Đủ chứng cứ cho cả hẻm. Tối Chủ nhật, Tín sẽ phát lời bà con."
    ],
   broadcast:[
     "Tín chưa kịp tìm đủ người làm chứng. Xe ủi hất đổ quán. Cô Tư phủi bụi cuốn sổ. “Quán mất rồi. Nợ thì còn.”",
     "Tín đọc hai chữ ký trên đài. Ban giải tỏa phải chừa quán cô Tư. Xe ủi đi tiếp. Cô chụp lấy mic. “Khoan! Còn mấy nhà trong kia!”",
     "Tín gọi từng số nhà trên sóng. Cả hẻm đáp “Có!” Tới số 44, tài xế xe ủi tắt máy. “Dạ, nhà con.” Cả hẻm được giữ lại."
    ],
   end:[
     "Không đủ chứng cứ. Quán cô Tư bị phá dỡ.",
     "Quán cô Tư được giữ lại. Những nhà phía sau vẫn phải dời đi.",
     "Bà con lên đài làm chứng. Ban giải tỏa dừng phá dỡ cả hẻm."
    ],
   counter:{
    task:'Tìm sổ nợ',line:'Ông ký giấy khai tử chê cơm cô còn sống. Cô hỏi “Còn tui?” Ổng cúi xuống ăn tiếp.',
    text:'“Cô cần cuốn sổ nợ để so chữ ký của ổng với chữ ký trên giấy khai tử. Con coi quầy hay kiếm sổ với cô?”',
    choices:[
     {label:'Coi quầy cho cô',result:'Cô Tư tìm thấy sổ dưới khay đũa. “Tối đem qua dì Hạnh. Dì đứng kế bên lúc ổng ký.”',gift:'Bản chép sổ nợ',kind:'cash',sound:3},
     {label:'Phụ cô tìm sổ',result:'Duy tìm thấy sổ dưới khay đũa. Cô Tư chỉ vết mực. “Tối gặp dì Sen ở chợ. Cây bút ổng mượn là của dì.”',gift:'Trang sổ dính mực',kind:'bond',sound:1}
    ]},
   hanh:{
    task:'Nhờ dì làm chứng',line:'Dì quét ngay chân bàn ổng mà. Dì thấy hết.',
    text:'“Chính mắt dì thấy ổng ký nợ sáng nay. Trên giấy khai tử của cô Tư cũng chữ ký đó. Con muốn dì kể cho ai nghe?”',
    choices:[
     {label:'Gọi Tín nghe ngay',result:'Dì Hạnh đọc cả ngày lẫn giờ. Tín tìm được đoạn ghi âm buổi sáng. Giữa tiếng chổi có tiếng ông cán bộ xin ghi nợ.',gift:'Băng ghi âm ở quán',kind:'clue',sound:0},
     {label:'Mời dì lên đài',result:'Dì Hạnh nhận lời. “Ổng xin thiếu tới tháng sau. Đã khai cô Tư chết rồi, tháng sau tính trả cho ai?”',gift:'Lời chứng của dì Hạnh',kind:'bond',sound:3}
    ]},
   sen:{
    task:'Hỏi về cây bút',line:'Cái ông ăn cơm thiếu đó hả? Còn cầm luôn cây bút của dì.',
    text:'“Dì cho ổng mượn bút ký sổ nợ. Cô Tư đứng đó chờ lấy tiền. Con cần dì xác nhận phải không?”',
    choices:[
     {label:'Ghi lời dì kể',result:'Dì Sen ký tên làm chứng rồi trả tiền công cho Duy phụ dọn sạp. “Cất kỹ nghen. Dì còn có cây bút này.”',gift:'Giấy làm chứng',kind:'cash',sound:0},
     {label:'Thu giọng dì Sen',result:'Dì Sen ghé sát mic. “Tui xác nhận cô Tư còn sống. Tiện đây, ai cầm bút của tui làm ơn trả.”',gift:'Lời chứng của dì Sen',kind:'art',sound:4}
    ]},
   tin:{
    task:'Tìm nhân chứng',line:'Duy, tôi cần tiếng của chính người trong hẻm.',
    text:'“Ban giải tỏa bảo cô Tư chết rồi. Quán cô đang đông khách lắm. Ông muốn thính giả nghe gì?”',
    choices:[
     {label:'Cho nghe tiếng quán',result:'Duy đưa mic ra cửa. Cô Tư la “Hai sườn bì!” Tín cười. “Cái giọng này thì cả quận biết.”',gift:'Tiếng quán buổi sáng',kind:'bond',sound:0},
     {label:'Gọi cô Tư lên sóng',result:'Tín hỏi cô còn bán cơm không. “Còn. Nhắn giùm cô ông ký giấy khai tử. Tới trả tiền cơm!”',gift:'Bản ghi cuộc gọi',kind:'clue',sound:5}
    ]},
   rice:{
    receipt:true,ask:'“Giao hai hộp, nhờ từng nhà ký sổ. Cô đem sổ đi chứng minh cả hẻm còn sống.”',
    result:'Hai nhà ký nhận cơm. Cô Tư lật lại trang đầu. “Chữ ký ông cán bộ nè. Tối đem sổ qua dì Hạnh, dì thấy ổng ký.”'
   }},
  {title:"Vé đò một chiều",
   lead:"Đò miễn phí chở đi 14 người. Lúc về chỉ còn 14 đôi dép. Dacol nghe tiếng họ dưới ghế.",
   days:[
     "Chú Bảy đưa vé đò. “Miễn phí sao còn có cùi vé?”",
     "Dũng rọi đèn dưới ghế. Mười bốn cái miệng ngậm chặt.",
     "Loa đò phát Rắn Đen. Chân Duy vừa gõ nhịp, ghế cắn đứt dây giày.",
     "Dacol tắt loa. Dưới sàn, mười bốn người vẫn gõ đúng một nhịp.",
     "Dũng dí máy sát sàn. Trong phim, người mất tích đang đập cửa.",
     "Dacol gõ trật một phách. Cái miệng dưới ghế số ba há ra.",
     "Con đò cập bến. Mười bốn đôi dép tự xếp hàng lên đò."
    ],
   nights:[
     "Chú xé thử một vé. Dưới sàn có người la “Đau!”",
     "Dũng gọi Duy. “Ê, nó đang xỉa răng bằng cái vé của ông!”",
     "Duy nhấc chân lên. Miệng dưới ghế nhai nốt sợi dây rồi ngậm lại.",
     "Dacol ghé tai xuống sàn. “Tiếng này là tiếng người đập cửa.”",
     "Dũng tua chậm. Mỗi nhịp trống, then cửa lại sập xuống.",
     "Dacol dặn Tín. “Một nhịp trật mở một ghế. Đừng có sửa nhịp tao.”",
     "Tín nối đài vô loa đò. Dacol gác một chân lên ghế số ba."
    ],
   proof:[
     "Dacol nghi có thứ nhốt khách dưới sàn đò.",
     "Đủ manh mối cứu một người. Còn 13 người nữa.",
     "Đủ manh mối cứu cả 14 khách. Chờ Dacol lên sóng."
    ],
   broadcast:[
     "Loa phát đúng nhịp. Ghế nuốt cả tiếng kêu cứu. Nhà đò khoe chưa từng để khách đứng.",
     "Dacol gõ trật một nhịp. Ghế số ba nhả ra một bà cụ. Bà kéo tay Duy. “Mở giùm ghế bốn. Ổng hổng biết bơi.”",
     "Dacol đánh trật mười bốn nhịp. Cả đò há miệng. Mười bốn người bò lên bờ. Bà cụ ghế ba vỗ tay. “Dở dữ con. May quá!”"
    ],
   end:[
     "Nghe hết bản tin, mấy tấm vé ướt nhẹp. Số ghế bị nhòe mất rồi.",
     "Tín tách được tiếng gõ dưới sàn đò. Có người gõ lại từ sàn phòng thu.",
     "Cả đội gõ trả đúng nhịp. Trong ảnh mới của Dũng, con đò đã cặp bến từ lâu."
    ]},
  {title:"Mặt B của khu chung cư",
   lead:"Duy sắp nhận giải Giọng ca nhân dân. Cứ mỗi lần đài phát bài của anh, một căn hộ mất tiếng.",
   days:[
     "Duy hát chữ “nhà”. Căn 401 tắt đèn. Một bà mẹ há miệng gọi con. Im re.",
     "Linh gõ cửa 402. Cả nhà ra đón, mỗi người cầm một cây bút.",
     "Ban tổ chức trao giấy khen “Chung cư yên tĩnh nhất quận”.",
     "Một cậu bé xin Tín bốn giây trên đĩa. “Má con cười có nhiêu đó.”",
     "Dũng tìm thấy hợp đồng. Ngay dưới chữ ký Duy có một hàng chữ nhỏ.",
     "Duy đòi hủy hợp đồng. Ban tổ chức bắt anh xin từng nhà nói lời đồng ý.",
     "Sân khấu dựng ngay sân chung cư. Giám khảo khen âm thanh sạch."
    ],
   nights:[
     "Tín tắt nhạc nền. Trong giọng bè có tiếng người mẹ gọi tên con.",
     "Linh mở tin nhắn thoại của căn 402. Tiếng cả nhà phát từ đĩa của Duy.",
     "Linh đặt giấy khen cạnh loa. “Thử tắt giọng anh, nghe họ nói gì.”",
     "Duy nghe lại đoạn mở đầu. Tiếng cười anh tưởng của mình là của má nó.",
     "Linh đọc lớn. “Ca sĩ được toàn quyền dùng giọng của cả chung cư.”",
     "Linh đọc điều khoản cuối. “Xé bản gốc trước mic thì ai cũng lấy lại giọng.”",
     "Tín đưa Duy tờ hợp đồng. Một bên sân khấu, đứa nhỏ chờ nghe má cười."
    ],
   proof:[
     "Tìm xem giọng cư dân bị giấu ở đâu trong đĩa của Duy.",
     "Tín có thể trả lại một giọng. Còn cả chung cư thì sao?",
     "Đủ chứng cứ để đòi lại giọng cho cả chung cư."
    ],
   broadcast:[
     "Duy nhận giải, nói “Cảm ơn”. Cả lầu cùng mấp máy môi. Chỉ cái loa trên tay anh phát ra tiếng.",
     "Tín trả bốn giây tiếng cười cho căn 401. Thằng nhỏ chọc má cười suốt đêm. Mấy nhà kế bên vẫn phải viết ra giấy.",
     "Duy xé hợp đồng trước mic. Từng căn sáng đèn. Cả lầu đồng thanh “Vặn nhỏ xuống coi!”"
    ],
   end:[
     "Đài ngưng phát. Trên sân thượng còn một cái ghế đang đung đưa.",
     "Tua ngược câu cuối nghe ra lời dặn “Nhớ chừa cửa cho má về”.",
     "Tín mở cả hai mặt băng. Từ hành lang, tiếng chìa khóa tra vừa ổ. Cả lầu vỗ tay."
    ]}
 ];
 const heroes=[
  {name:'QUÁI! Lê Duy',place:'Phòng thu Xuân Về',task:'Thu âm',face:'assets/human-face.png',
   lines:['Chờ tao tắt cái quạt. Nó bè lớn hơn tao nữa.','Vô đây nghe thử. Tao mới sửa đúng một chữ.','Tao chừa nguyên khúc mày cười ở cuối bài đó.'],
   scenes:[
    {text:'Duy khoe vừa bán độc quyền giọng hát. Trong tai nghe, giọng bè hỏi “Ủa, mày bán luôn tao hả?”',
     choices:[
      {label:'Tách riêng giọng bè',result:'Tách giọng bè ra, Duy nghe nó đọc hợp đồng từ hôm qua. Hôm nay anh mới đặt bút ký.',gift:'Giọng bè 04:44',kind:'clue',sound:5},
      {label:'Thu luôn tiếng mưa',result:'Duy mở cửa sổ. Mưa gõ mái tôn làm trống. Giọng bè chửi đúng nhịp, anh giữ luôn đoạn đó.',gift:'Bản nháp trời mưa',kind:'art',sound:0}
     ]},
    {text:'Duy thu điệp khúc lần thứ chín. Cô bán bánh mì ngoài hẻm rao đúng tông ngay lần đầu.',
     choices:[
      {label:'Mời cô vô hát',result:'Cô hát một lần là xong. Duy hỏi học ai. “Đứng ngoài này nghe con hát chín lần rồi còn gì.”',gift:'Điệp khúc bánh mì',kind:'bond',sound:3},
      {label:'Chờ còi tàu vào nhịp',result:'Duy kéo dài chữ cuối tới khi tiếng còi ngoài sông nuốt mất giọng.',gift:'Câu cuối bên sông',kind:'art',sound:2}
     ]}
   ]},
  {name:'Khứa Dũng',place:'Tiệm rửa phim',task:'Chụp bìa',face:'assets/dung-face.png',
   lines:['Đứng yên nghen, cuộn này mua thiếu đó.','Đưa máy đây tui thay phim cho.','Có tấm này tui chưa dám đưa ai coi hết á.'],
   scenes:[
    {text:'Dũng xòe hai tấm ảnh. “Tấm này ông cứu được người. Tấm kia đẹp trai.” Cái bóng của Duy chỉ tấm thứ hai.',
     choices:[
      {label:'Rọi lớn cái bóng',result:'Trên âm bản số 13, Duy đang bế người bị nạn. Cái bóng đứng riêng, giơ hai tay chào máy.',gift:'Âm bản số 13',kind:'clue',sound:4},
      {label:'Chụp qua kính ướt',result:'Dũng chụp qua kính xe. Đèn thắng đỏ rực sau gáy Duy. “Rồi. Tấm này để in bìa. Tấm cứu người tui giữ.”',gift:'Bìa đèn thắng',kind:'art',sound:0}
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
    {text:'Linh chỉ viên đá nhặt ở nhà vừa bị dỡ. “Anh nói cứu được cả xóm. Nhà này của ai?”',
     choices:[
      {label:'Xoay viên đá lại',result:'Ánh đá hắt lên tấm bạt. Hiện ra số nhà cũ của hai đứa. Duy đọc vanh vách. Tới tên người ở sau, anh chịu.',gift:'Địa chỉ trên bạt',kind:'clue',sound:5},
      {label:'Mài thành mặt dây',result:'Khách trả đủ tiền, dặn khắc số nhà lên mặt dây. “Mai mốt con tui hỏi nhà ở đâu, tui còn cái để chỉ.”',gift:'Hộp nhung xanh',kind:'cash',sound:1}
     ]},
    {text:'Linh chìa hai ly trà tắc. Bộ đàm lại réo. “Anh tính hẹn hò với em hay với tổng đài?”',
     choices:[
      {label:'Ra bờ kè hóng gió',result:'Duy tắt máy. Hai đứa ngồi đếm tàu tới khi đá tan hết. Lần đầu trong ngày, anh thôi nhìn đồng hồ.',gift:'Hai ống hút giấy',kind:'bond',sound:2},
      {label:'Núp mưa dưới mái hiên',result:'Linh gõ hai viên thạch anh theo giọt nước, Duy thu lại làm nhạc dạo.',gift:'Nhạc dạo thạch anh',kind:'art',sound:0}
     ]}
   ]},
  {name:'Thiện Tori',place:'Lớp học Chợ Mới',task:'Phụ đứng lớp',face:'assets/duo72/thien.face.webp',
   lines:['Bữa nay lớp đủ ghế rồi, vô ngồi đi.','Tụi nhỏ hỏi chừng nào anh ghé nữa đó.','Tui còn giữ bài văn đầu tiên của từng đứa.'],
   scenes:[
    {text:'Thầy Thiện nhờ vẽ đường về nhà. Ba mươi đứa ở ba mươi nhà, đứa nào cũng vẽ cùng một cánh cửa.',
     choices:[
      {label:'Ghép tranh cả lớp',result:'Ghép đủ ba mươi tờ, thầy thấy một cầu thang đi xuống gầm chợ. Đứa nhỏ nhất nói “Thầy đứng lên cửa rồi kìa.”',gift:'Bản đồ phấn màu',kind:'clue',sound:3},
      {label:'Kể chuyện đầu hẻm',result:'Thầy hỏi nhà ai dễ kiếm nhất. “Nhà con. Đi tới đâu nghe ba rao xôi thì nhà con ở đó.”',gift:'Giấy mời ăn xôi',kind:'bond',sound:3}
     ]},
    {text:'Trống thủng ngay trước giờ ra chơi. Thầy Thiện liếc đồng hồ. “Em có năm phút cứu uy tín thầy.”',
     choices:[
      {label:'Gõ muỗng vô ca nhôm',result:'Bọn nhỏ vỗ tay theo, Thiện chỉ huy luôn một dàn nhạc giờ chơi.',gift:'Nhịp ca nhôm',kind:'art',sound:1},
      {label:'Phụ thầy căng mặt trống',result:'Thủ quỹ lớp trịnh trọng trao phong bì tiền công có dán hình con vịt.',gift:'Phong bì con vịt',kind:'cash',sound:0}
     ]}
   ]},
  {name:'Lâm Di Khang',place:'Phòng mẫu B3',task:'Soi mẫu',face:'assets/duo72/khang.face.webp',
   lines:['Đeo găng vô. Đôi bên trái đó.','Bữa nay cậu ghi sổ, tôi cầm đèn.','Nghe tiếng đập thì cứ nắm tay áo tôi.'],
   scenes:[
    {text:'Khang soi một giọt nước cống. Dưới kính, cả chợ đang dọn hàng. “Đừng lau. Mấy bữa trước tôi lỡ tay rồi.”',
     choices:[
      {label:'Đổi độ phóng đại',result:'Khang vặn kính. Cô bán cá ngước lên, lấy rổ che nắng. Tấm bảng sau lưng cô ghi CHỢ MỚI.',gift:'Lam kính Chợ Mới',kind:'clue',sound:3},
      {label:'Chụp ảnh qua thị kính',result:'Lúc bấm máy, cả chợ đứng yên nhìn lên. Khang rửa ảnh. Ai cũng tạo dáng, trừ người đang chỉ tay vào anh.',gift:'Ảnh vi thể B3',kind:'art',sound:4}
     ]},
    {text:'Con thiêu thân vừa đổi màu trên hộp cơm nguội. Khang ngó đồng hồ. “Trạm bơm cần nó. Tôi cần ăn.”',
     choices:[
      {label:'Hâm lại hộp cơm',result:'Lần đầu tiên Khang tháo kính, cười vì có thêm nguyên cái trứng ốp la.',gift:'Lời mời ăn khuya',kind:'bond',sound:1},
      {label:'Đem mẫu qua trạm bơm',result:'Kỹ sư Thái trả công ngay khi thấy cánh nó đổi màu báo nước lên.',gift:'Phiếu xét mẫu',kind:'cash',sound:2}
     ]}
   ]},
  {name:'Dacol',place:'Chân cầu Ba Son',task:'Freestyle',face:'assets/ghost/face.webp',
   lines:['Đứng sát vô. Gió giựt mic.','Tao vô sau mày bốn nhịp.','Tao tính đi rồi. Thôi, thêm một verse.'],
   scenes:[
    {text:'Dacol gõ lan can cầu hai cái. Dưới gầm gõ trả hai cái. Duy cười. “Fan mày hả?”',
     choices:[
      {label:'Đổi nhịp bất chợt',result:'Dacol định gõ ba cái rồi thôi. Dưới cầu vẫn gõ đủ ba. “Fan gì. Nó biết trước tao tính làm gì.”',gift:'Nhịp đi trước',kind:'clue',sound:1},
      {label:'Vô verse Rắn Đen',result:'Dacol nhả nửa câu Rắn Đen. Dưới cầu rap nửa còn lại. Duy tắt beat. Lần này anh hết cười.',gift:'Verse Ba Son',kind:'art',sound:2}
     ]},
    {text:'Đám nhỏ bên kia đường thuộc từng chữ bài Rắn Đen. Dacol chìa mic. Cả đám im bặt.',
     choices:[
      {label:'Nhường mic một câu',result:'Thằng nhỏ quên bài. Dacol ghé sát nhắc từng chữ rồi xin chữ ký nó. “Để mai mày nổi tao đem bán.”',gift:'Chữ ký đầu tiên',kind:'bond',sound:3},
      {label:'Nhận kèo quay một đúp',result:'Ông chủ quán trả tiền quay rồi xin thêm đoạn Dacol cười hụt hơi.',gift:'Thẻ nhớ một đúp',kind:'cash',sound:4}
     ]}
   ]}
 ];
 const jobs=[
  {name:'Cô Tư',place:'Cơm tấm Cô Tư',task:'Phụ quán',face:'assets/ghost/npc0.webp',
   lines:['Bưng hai tay nghen, coi chừng đổ canh.','Khỏi dặn. Cơm thêm mỡ hành, đúng hông?','Hộp có hai cái trứng là của con đó.'],
   scenes:[
    {text:'“Hai chú xe ôm ghé trễ, cô còn đúng một miếng sườn. Chia cho hai chú hay con phụ cô nướng thêm?”',
     choices:[
      {label:'Chia sườn, thêm bì',result:'Hai chú ăn hết sạch. Cô Tư trả thêm tiền công. “Mai con tới sớm. Cô để dành cho con nguyên miếng.”',gift:'Đồng xu dính mỡ',kind:'cash',sound:3},
      {label:'Nướng thêm sườn',result:'Cô Tư đưa kẹp cho Duy. “Trở mặt đi con.” Duy khựng lại. “Miếng sườn! Cô nói miếng sườn!”',gift:'Công thức của cô',kind:'bond',sound:1}
     ]},
    {text:'“Một người đặt cơm. Hai người tới lấy. Cả hai đều có phiếu số 44. Con coi giùm cô ai in thêm phiếu.”',
     choices:[
      {label:'So hai tờ phiếu',result:'Một phiếu in ngày mai. Cô Tư cầm lên soi. “Mai cô nghỉ bán. Để cô coi đứa nào mở quán.”',gift:'Biên lai hai đầu',kind:'clue',sound:5},
      {label:'Bán thêm một hộp',result:'Duy bán thêm một phần. Khách trả bằng tờ tiền gấp tư. Cô Tư vuốt phẳng. “Tiền thiệt. Vậy được.”',gift:'Tờ tiền gấp tư',kind:'cash',sound:0}
     ]}
   ]},
  {name:'Anh Hải',place:'Bãi giữ xe',task:'Giữ xe',face:'assets/npc-hai.webp',
   lines:['Ghi biển số, đừng ghi màu xe nghen.','Trực giùm anh chút, con anh mới gọi.','Từ nay vô đây cứ để xe kế xe anh.'],
   scenes:[
    {text:'Hải chỉ chiếc xe chiếm hai chỗ. “Thu nó hai vé thì nó hỏi cái giỏ có chạy xe được hông.”',
     choices:[
      {label:'Xếp lại nguyên hàng',result:'Lọt thêm bốn chiếc, anh Hải chia tiền dư ngay tại chỗ.',gift:'Xấp vé xanh',kind:'cash',sound:1},
      {label:'Tìm chủ xe ngoài chợ',result:'Chủ xe mời ăn bánh ít, trong giỏ còn đúng một cái nóng hổi.',gift:'Bánh ít lá gai',kind:'bond',sound:3}
     ]},
    {text:'Hải tua camera lúc 04:44. Chiếc Cub tự lùi vô bãi. “Anh nên thu tiền ai đây?”',
     choices:[
      {label:'Tua chậm từng khung',result:'Trong gương xe có người dắt chiếc Cub đi ra. Hải lật sổ. Cùng một biển số, một vé vô, một vé ra, cùng phút.',gift:'Khung hình ngược',kind:'clue',sound:4},
      {label:'Trực thêm tới giao ca',result:'Hải gửi tiền tăng ca kèm cái áo mưa còn nguyên nếp gấp.',gift:'Áo mưa bãi xe',kind:'cash',sound:0}
     ]}
   ]},
  {name:'Vy Sửa Xe',place:'Hẻm Cơ Khí',task:'Sửa xe',face:'assets/npc-vy.webp',
   lines:['Khóa mười hai. Ừ, cây đó.','Khéo tay ha, bữa sau vô ca chung.','Tôi làm riêng cho ông cái móc khóa nè.'],
   scenes:[
    {text:'Chú khách bóp thắng. Xe cất tiếng hát. Vy hỏi “Chú muốn hết kêu hay muốn nó hát đúng tông?”',
     choices:[
      {label:'Thay má thắng',result:'Xe hết hát. Chú chạy thử, trả tiền rồi ngập ngừng. “Cho chú xin lại cái má thắng. Bả ở nhà mê bài đó.”',gift:'Má thắng cũ',kind:'cash',sound:1},
      {label:'Thu một vòng bánh',result:'Vy quay bánh bằng tay, lộ ra nguyên câu dạo đầu sáu nốt.',gift:'Giai điệu vành xe',kind:'art',sound:1}
     ]},
    {text:'Vy nhấc cái còi lên, nền xi măng nứt theo. “Ai đời dây điện mọc rễ. Phụ tui coi nó ăn điện ở đâu.”',
     choices:[
      {label:'Đo thử đường điện',result:'Vy ngắt bình. Kim đồng hồ vẫn nhảy theo tiếng gọi đò ngoài bến. Bến im, kim đứng.',gift:'Cuộn dây có rễ',kind:'clue',sound:2},
      {label:'Đấu còi mới cho khách',result:'Vy bớt công cho chú khách quen, còn phần mình vẫn trả đủ.',gift:'Tem bảo hành đỏ',kind:'cash',sound:1}
     ]}
   ]},
  {name:'Dì Sen',place:'Sạp vải Chợ Đêm',task:'Bán hàng',face:'assets/npc-sen.webp',
   lines:['Giá trên bảng mà đọc nhỏ thôi con.','Dì chừa khúc vải đẹp cho tụi bây nè.','Cái sạp này hồi trước là chỗ má dì ngồi.'],
   scenes:[
    {text:'Khách muốn màu trời bến tàu ngay trước cơn mưa. Dì Sen ngó mây. “Chốt nhanh đi con. Trời đổi màu bây giờ.”',
     choices:[
      {label:'Trải xấp lụa xám',result:'Cổ ưng quá lấy hết nguyên cây, dì Sen thưởng nóng.',gift:'Mẩu lụa xám',kind:'cash',sound:0},
      {label:'Chụp màu trời cho cô',result:'Cô cười nói đúng màu này, đặt tên tấm hình là Mưa chưa rớt.',gift:'Mưa chưa rớt',kind:'art',sound:4}
     ]},
    {text:'Dì Sen trải tấm vải thêu số nhà cả xóm. “Hồi trưa số nhà dì còn đây. Chiều nó chạy đâu mất rồi?”',
     choices:[
      {label:'Lần theo đường chỉ',result:'Sợi chỉ vừa tuột, ngoài hẻm nghe cái keng. Bảng số nhà dì Sen rớt xuống ngay chân cửa.',gift:'Sơ đồ thêu tay',kind:'clue',sound:3},
      {label:'Giao vải cho đoàn hát',result:'Dì Sen trả công giao, cô đào chánh gửi thêm tấm vé hàng đầu.',gift:'Vé xem tuồng',kind:'cash',sound:5}
     ]}
   ]},
  {name:'Bình Gác Đêm',place:'Bến Hàng',task:'Bốc hàng',face:'assets/npc-binh.webp',
   lines:['Coi chừng cái bậc thứ ba.','Có chỗ khô trong kho, vô nghỉ đi.','Bữa nay đi chung nghen. Tui hơi ngán khúc này.'],
   scenes:[
    {text:'Ba thùng dán chữ DỄ VỠ. Trong thùng có tiếng trống. Bình thở dài. “Hồi nhận hàng nó mới tập đánh.”',
     choices:[
      {label:'Lót bao bố đẩy xe',result:'Tới nơi hổng bể cái lu nào, Bình đưa luôn tiền hai chuyến.',gift:'Phiếu lãnh công',kind:'cash',sound:2},
      {label:'Gõ nhịp lên nắp thùng',result:'Cả bến gõ theo, chú lái tàu kéo còi chốt một nhịp thiệt dài.',gift:'Trống thùng gỗ',kind:'art',sound:2}
     ]},
    {text:'Bình chỉ phiếu cân. “Lạ lắm. Ai cầm sổ thì kiện hàng nặng đúng bằng người đó.”',
     choices:[
      {label:'Nhờ Bình đọc thay',result:'Bình cầm sổ, phiếu nhảy lên 73 ký. Anh đặt sổ xuống. Cân về số không. Trong thùng có tiếng thở phào.',gift:'Phiếu cân sống',kind:'clue',sound:1},
      {label:'Chốt sổ lô cá khô',result:'Đếm đủ từng bó, được trả thêm tiền ngồi chịu mùi cá cả buổi.',gift:'Sổ công bến cá',kind:'cash',sound:3}
     ]}
   ]}
 ];
 const locals=[
  {name:'Tín Radio',place:'Đài 444',task:'Dò sóng',face:'assets/npc-tin.webp',
   lines:['Ngồi xa cái loa coi chừng hú.','Tôi để trống một khung giờ cho ông đó.','Nếu nghe tên tôi trên đài, đừng trả lời nghen.'],
   scenes:[
    {text:'“Cho nghe tiếng mưa nhà tui.” Tín xin tên để đọc lên sóng. “Thôi. Bữa trước anh đọc địa chỉ, họ tới dỡ nhà.”',
     choices:[
      {label:'Đưa mic ra ban công',result:'Tín hứng mưa ngoài ban công. Người gọi bật cười. “Đúng rồi. Mái tôn nhà tui dột ngay chỗ đó.”',gift:'Lời cảm ơn từ xa',kind:'bond',sound:0},
      {label:'Rà lại số gọi tới',result:'Số 444. Tín rút dây điện thoại phòng thu. Giọng người gọi vẫn vang lên từ cái mic trước mặt anh.',gift:'Cuộc gọi số 444',kind:'clue',sound:5}
     ]},
    {text:'Tín tua lại bốn giây im lặng giữa hai bản tin. “Ông coi cái kim. Im kiểu gì mà nó nhảy muốn gãy?”',
     choices:[
      {label:'Hạ tốc độ băng',result:'Hạ tốc độ băng, Tín nghe rõ tiếng mình đọc bản tin ngày mai. Câu đầu tiên báo đài đã đóng cửa.',gift:'Bốn giây đỏ',kind:'clue',sound:5},
      {label:'Cắt làm nhạc chuyển',result:'Đèn trên bàn nháy đúng bốn nhịp trước điệp khúc.',gift:'Nhạc hiệu Đài 444',kind:'art',sound:5}
     ]}
   ]},
  {name:'Chú Bảy',place:'Đầu hẻm',task:'Đi một vòng',face:'assets/npc-bay.webp',
   lines:['Lên xe. Để chú chở.','Nón xanh của con, chú mới thay quai.','Còn sáng đèn là chú còn đợi tụi con.'],
   scenes:[
    {text:'Chú Bảy quẹo vô hẻm cụt. “Đường này chú chạy mười năm chưa tốn giọt xăng. Con tin hông?”',
     choices:[
      {label:'Chạy thử một vòng',result:'Qua ba ngã tư, xe trở về chỗ cũ. Ly cà phê chú vừa để trên yên còn chưa kịp đổ.',gift:'Lộ trình vòng kín',kind:'clue',sound:2},
      {label:'Mời chú ly cà phê',result:'Chú kể hồi trẻ chạy xe đi tán cô Bảy, lạc tới giờ còn nhớ.',gift:'Ly bạc xỉu',kind:'bond',sound:3}
     ]},
    {text:'Khách trả tiền xe bằng ba tấm ảnh cầu Khánh Hội. Chú Bảy lật mặt sau. “Ủa, chữ cô Bảy mà.”',
     choices:[
      {label:'So ảnh với cây cầu',result:'Ảnh chụp cách nhau mười năm. Cô Bảy đứng cùng một chỗ, tay cầm tấm ảnh chụp mười năm sau.',gift:'Bộ ảnh cây cầu',kind:'clue',sound:4},
      {label:'Ngồi nghe chú kể',result:'Chú lật mặt sau cho coi nét chữ cô Bảy hồi mới biết yêu.',gift:'Lưu bút mực tím',kind:'bond',sound:2}
     ]}
   ]},
  {name:'Bé Mi',place:'Xe bánh mì',task:'Chơi ô ăn quan',face:'assets/ghost/npc3.webp',
   lines:['Anh coi chừng em ăn hết quân đó nha.','Mai anh tới em chừa ghế cho.','Em kể anh nghe vụ cái bóng. Anh hứa đừng cười.'],
   scenes:[
    {text:'Mi nhặt viên sỏi lên. Cái bóng còn nằm trong ô. “Anh làm chứng nghen. Em đâu có ăn gian.”',
     choices:[
      {label:'Vẽ viền bằng phấn',result:'Mi khoanh cái bóng bằng phấn. Nó bò qua ô bên kia, ăn sạch quân của Duy.',gift:'Viên sỏi mất bóng',kind:'clue',sound:0},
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
    {text:'Ông Sáu mở hộp băng. “Một cuộn thu bữa cơm nhà con. Cuộn kia thu lời con chưa dám gửi. Nghe cái nào?”',
     choices:[
      {label:'Nghe bữa cơm nhà',result:'Má gõ đũa vô chén. “Hai đứa rửa tay vô ăn.” Duy xin tua lại. Lần này anh dạ.',gift:'Băng cơm chiều',kind:'bond',sound:1},
      {label:'Nghe tin chưa gửi',result:'Duy nghe chính giọng mình. “Ông Sáu, con có năn nỉ cỡ nào cũng đừng cho con nghe cuộn này.”',gift:'Lời nhắn chưa gửi',kind:'clue',sound:5}
     ]},
    {text:'Ông Sáu chìa cây bút chì. “Có người cắt mất khúc giữa. Con nối thử, coi họ sợ ai nghe.”',
     choices:[
      {label:'Nối lại từng đoạn',result:'Nối hai đầu băng, Duy nghe ông Sáu đọc số phòng B3. Ông khóa cửa tiệm. “Ông giấu băng gốc ở đó.”',gift:'Mối nối B3',kind:'clue',sound:5},
      {label:'Đảo đầu cuộn băng',result:'Tiếng còi tàu chạy ngược nghe y hệt đàn dây kéo một hơi.',gift:'Đàn dây bến cảng',kind:'art',sound:2}
     ]}
   ]},
  {name:'Dì Hạnh',place:'Hè phố Tôn Đản',task:'Quét hẻm',face:'assets/ghost/npc5.webp',
   lines:['Nhấc chân lên cái coi con.','Mai đi ngang nhớ đem theo ly nghen.','Dì pha sẵn bình trà cho cả đám rồi.'],
   scenes:[
    {text:'Dì Hạnh chỉ đống lá bàng trước miệng cống. “Con ngó giùm dì. Cả đường trồng me, lá bàng ở đâu ra?”',
     choices:[
      {label:'Lật mặt lá coi thử',result:'Mỗi lá in một số phòng chung cư cũ. Dì Hạnh lật lá cuối. “Phòng dì. Dưới đó còn nguyên cái lầu.”',gift:'Lá bàng đánh số',kind:'clue',sound:0},
      {label:'Phụ dì hốt lá',result:'Hốt xong, dì rót trà tắc. Duy nhấc chổi lên. Dì kéo ghế. “Con quét rồi. Giờ ngồi uống trà với dì.”',gift:'Bình trà tắc',kind:'bond',sound:3}
     ]},
    {text:'Dì Hạnh quét tới đâu, dưới nắp cống có tiếng chổi quét theo tới đó. Dì dừng. Nó quét tiếp.',
     choices:[
      {label:'Gõ cán chổi ba cái',result:'Cán chổi gõ ba tiếng. Bên dưới gõ bốn. Dì Hạnh lẩm bẩm “Hồi nhỏ chị em dì mở cửa cho nhau kiểu đó.”',gift:'Nhịp chổi thứ tư',kind:'clue',sound:1},
      {label:'Ghi tiếng chổi tre',result:'Dì quét nhanh dần rồi hất một đường dài kết bài rõ điệu nghệ.',gift:'Nhịp tre đầu hẻm',kind:'art',sound:0}
     ]}
   ]},
  {name:'Mai Kính Gỉ',place:'Quán ốc khuya',task:'Đấu khẩu',face:'assets/npc-mai.webp',
   lines:['Tới trễ thì trả tiền ốc nha.','Bữa nay cho ngồi chung bàn.','Có kèo này tao chỉ tin tụi bây thôi.'],
   scenes:[
    {text:'Mai giơ vỏ ốc bàn bốn. “Đố ông trong này có tiếng gì. Trúng, tui bao nguyên bàn.”',
     choices:[
      {label:'Áp sát vô tai',result:'Trong vỏ ốc, Mai gọi thêm đôi đũa. Duy vừa ngước lên, ghế trống kế bên tự kéo ra.',gift:'Vỏ ốc bàn bốn',kind:'clue',sound:3},
      {label:'Đoán đại “tính tiền”',result:'Mai sặc nước ngọt, nhận thua rồi giành trả nguyên bàn.',gift:'Giao kèo miệng',kind:'bond',sound:3}
     ]},
    {text:'Cả hẻm cúp điện. Trong kính Mai có bảng hiệu xanh nhấp nháy. “Ông chụp lẹ. Tui sắp chớp mắt rồi.”',
     choices:[
      {label:'Canh chụp lúc lóe',result:'Dũng phóng lớn tấm hình. Chữ XUÂN VỀ hiện rõ trong tròng kính. Mai nhìn thẳng, bảng hiệu lại ở sau lưng.',gift:'Phản quang xanh',kind:'clue',sound:4},
      {label:'Chia đôi dĩa ốc cuối',result:'Mai lựa con bự nhất cho mình, còn dặn đừng kể đám Kính Gỉ.',gift:'Vỏ ốc mỡ',kind:'bond',sound:1}
     ]}
   ]},
  {name:'Minh Lưu Trữ',place:'Kho hồ sơ',task:'Lục hồ sơ',face:'assets/npc-minh.webp',
   lines:['Rửa tay rồi hẵng lật sổ.','Tôi đánh dấu sẵn mấy trang ông cần.','Ngăn kéo cuối cùng mở bằng chìa này.'],
   scenes:[
    {text:'Minh mở sổ. “Giấy khai sinh đường Tôn Đản. Tôi tìm được người đỡ đẻ cho nó rồi. Còn thiếu người làm chứng.”',
     choices:[
      {label:'Soi chữ ký dưới đèn',result:'Minh quét chữ ký, cho máy đọc như sóng âm. Từ loa vang lên tiếng người rao số nhà đầu tiên của Tôn Đản.',gift:'Chữ ký biết hát',kind:'clue',sound:5},
      {label:'Phụ Minh bọc sổ',result:'Minh ép tặng một bông giấy mọc sát cửa sổ kho hồi còn nhỏ.',gift:'Bông giấy ép khô',kind:'bond',sound:0}
     ]},
    {text:'Minh đưa phong bì rỗng. “Chủ nhật tới mới gửi. Kỳ cái là hôm nay tôi nhận được rồi.”',
     choices:[
      {label:'Chụp xuyên phong bì',result:'Trên tem, Duy chụp phong bì bằng tay trái. Ngoài đời, anh đang cầm máy bên phải.',gift:'Tem Chủ nhật',kind:'clue',sound:4},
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
   ask:'“Một viên thôi. Đào ba nhát mà hụt hết là về tay không nghen!”',
   gift:'Dấu đá B3',result:'Linh phủi đất trên viên tinh thể. “Coi nè, có ai khắc dấu ngay dưới viên đá.”'},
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
