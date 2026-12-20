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
 // Ngày thứ 29 · 7 mornings + 7 evenings per chapter. The three reports
 // are ordered by evidence (0–1, 2–3, 4+); a report never chooses an ending.
 const chapters=[
  {title:"Giấy khai tử Tôn Đản",
   lead:"Sổ khai tử ghi tên Linh vào Chủ nhật tới. Ai đã dùng giọng Duy để báo tin?",
   days:[
     "Từ dưới đò leo lên, ba đứa ướt nhẹp. Tấm vé Vãng lai còn khô đúng chỗ ghi hạn 28 ngày.",
     "Linh kéo tiếng mưa xuống số không. Dũng vắt áo. Nước chảy ướt luôn cái loa.",
     "Bà Sáu bán xôi kê hai chân xuống sân, miệng nổ máy giùm chiếc xe tháo bugi.",
     "Linh vạch số tám cho bà Sáu tập lái. Thằng nhỏ vẽ thêm một vòng méo để né ổ gà.",
     "Bà Sáu dặn chừa sáng ngày 29. “Kỷ niệm ngày cưới, bữa đó tui chở ổng đi ngắm nước.”",
     "Hồi còn chạy xe ôm, ông Bảy cứ nói đang cầm lái sao ngó xuống sông được.",
     "Bà Sáu cột hai gói xôi vô ghi đông. “Có đứa nào biết Linh ăn xôi mặn hay ngọt hông?”"
    ],
   nights:[
     "Dũng bấm Thoát. Cái bảng tắt. Ba đứa vẫn đứng ngoài bến.",
     "Tín Radio tháo pin cái loa đầu hẻm. Từ trong cục pin có tiếng Duy đếm một, hai.",
     "Linh buông đuôi xe ra từ nãy. Bà Sáu chạy được nửa sân mới hay.",
     "Cái bóng Duy há miệng trước anh một nhịp. Dũng tua lại. Có cái răng mắc vô khăn cam.",
     "Duy đếm trên vé. “Ngày 29 chắc tụi con về rồi cô.” Bà Sáu gói thêm xôi đi đường.",
     "Dũng gác máy cạnh cửa. Mắt Xanh chớp một cái. Trên băng có thêm một đêm.",
     "Linh đang nhai xôi thì nghe đài đọc giấy khai tử của mình. Cô nuốt không trôi."
    ],
   proof:[
     "Tìm 2 manh mối để Tín tách tiếng lặp trong loa.",
     "Đã nghe đoạn lặp. Đủ 4 manh mối sẽ dò ra chỗ phát.",
     "Tín nối được đường dây về tiệm rửa ảnh. Tối Chủ nhật mở băng."
    ],
   broadcast:[
     "Tín rút dây loa. Điệp khúc Duy chưa kịp thu vẫn vang khắp hẻm. Linh đưa tay bịt miệng anh. Tiếng hát còn nguyên.",
     "Sau tiếng hát, Tín nghe cùng một hơi thở hụt lặp bốn lần. Duy hát lại tới lần thứ ba đã phải lấy hơi.",
     "Tín lần dây tới máy phục hồi phim ở tiệm ảnh. Mắt Xanh vừa ghép xong giọng Duy. Câu thử đầu tiên là “Linh ơi, về.”"
    ],
   end:[
     "Đài hát bằng giọng Duy ngay cả khi anh nín thở.",
     "Bốn lần hát, bốn hơi thở hụt y nhau.",
     "Máy phục hồi phim của Mắt Xanh đã học được giọng Duy."
    ],
   counter:{
    task:'Tìm phiếu cơm',line:'Con nhỏ còn thiếu cô tiền trà đá. Ai dám nói nó chết?',
    text:'“Trong sổ khai tử có tên Linh. Trưa nay nó hẹn lấy cơm mà. Con kiếm phiếu hay coi quầy cho cô?”',
    choices:[
     {label:'Coi quầy cho cô',result:'Cô Tư lôi phiếu dưới khay đũa. “Dì Hạnh đứng đây lúc Linh đặt cơm.”',gift:'Phiếu cơm của Linh',kind:'cash',sound:3},
     {label:'Phụ cô tìm phiếu',result:'Duy lật tờ phiếu. Mực tím dây ra tay. “Linh mượn bút dì Sen đó con.”',gift:'Phiếu dính mực tím',kind:'bond',sound:1}
    ]},
   hanh:{
    task:'Hỏi dì Hạnh',line:'Dì quét ngay quầy. Con Linh dặn cô Tư khỏi bỏ hành.',
    text:'“Lúc Linh đặt cơm, trên đài có đứa gọi tên nó. Dì còn nhớ câu đó. Để dì đọc lại hay kiếm đoạn thu?”',
    choices:[
     {label:'Kiếm đoạn thu',result:'Tín mở băng. Linh dặn để riêng hành. Loa ngoài hẻm chạy thử bản tin Chủ nhật ngay sáng thứ Hai.',gift:'Băng ở quầy cơm',kind:'clue',sound:0},
     {label:'Mời dì lên đài',result:'Dì Hạnh cầm mic. “Linh ơi, ra ăn đi con. Hành dì lựa hết rồi.”',gift:'Lời mời của dì Hạnh',kind:'bond',sound:3}
    ]},
   sen:{
    task:'Hỏi về cây bút',line:'Mực tím đó hả? Linh mới trả cây bút hồi trưa.',
    text:'“Cái radio sạp dì bắt trúng hai đài. Một đài kêu Linh chết rồi. Đài kia nó hỏi dì cây bút. Cần cái nào con?”',
    choices:[
     {label:'Ghi lại giờ phát',result:'Dì Sen viết giờ lên xấp vải. Nhờ Duy phụ xếp xong, dì dúi thêm mấy đồng đi đường.',gift:'Mẩu vải ghi giờ',kind:'cash',sound:0},
     {label:'Thu cả hai đài',result:'Tín tách hai giọng ra hai bên tai nghe. Vừa khít một câu hỏi, một câu trả lời.',gift:'Hai làn sóng',kind:'art',sound:4}
    ]},
   tin:{
    task:'Dò giọng trên đài',line:'Duy, hồi sáng ông có ghé phòng thu hông?',
    text:'“Tôi có đoạn ông gọi Linh vô lấy cơm. Mà bữa nay ông vừa xuống đò. Ông muốn nghe thử hay thu lại cho tôi so?”',
    choices:[
     {label:'Nghe thử với Tín',result:'Cả hai cùng cười. Duy nói nhỏ, “Tui hay kêu bả là Linh ơi. Đâu có gọi nguyên họ tên.”',gift:'Lời gọi ở bến',kind:'bond',sound:0},
     {label:'Thu lại một câu',result:'Tín chồng hai đoạn lên nhau. Chữ nào cũng khớp, trừ tiếng thở.',gift:'Bản thu đối chiếu',kind:'clue',sound:5}
    ]},
   rice:{
    receipt:true,ask:'“Hai hộp cơm, nhờ hai nhà ký nhận giùm cô. Họ mới gặp Linh hồi sáng.”',
    result:'Hai nhà ký nhận. Nhà thứ hai viết thêm “Linh đang ngồi ăn bên đây, cô Tư khỏi lo.”'
   }},
  {title:"Vé đò một chiều",
   lead:"Mười bốn đôi dép treo ở bến. Dưới lòng kênh có đoàn xe bồn chở người đi đâu?",
   days:[
     "Bảy Đò móc mười bốn đôi dép lên rào. Mỗi đôi ứng với một vé bị gạch tên.",
     "Nước rút trơ đáy kênh. Trên bãi muối có dấu bánh xe bồn và một chiếc kẹp tóc.",
     "Dũng rọi gương chiếu hậu. Sáu xe chạy. Chỉ một xe có người hà hơi lên kính.",
     "Linh đếm người qua dấu tay trên cửa xe. Có hai bàn tay nhỏ lọt thỏm trong một bàn tay lớn.",
     "Một người áo trắng phóng dao ghim lá bùa trên cổ tài xế. Cả hàng xe cùng khựng lại.",
     "Tấm thứ mười mới thấy mặt Thiện Tori. Thầy đang viết tên học trò dưới đế dép.",
     "Thiện chìa vé Vãng lai. “Bữa đó tao mở cái link thằng Dũng gửi. Khang với Dacol cũng coi.”"
    ],
   nights:[
     "Tín nghe tiếng loa đám cưới vọng từ đáy kênh. Hết mỗi câu hát lại có tiếng đập cửa.",
     "Linh lấy bút ghi tên từng khách. Viết tới đâu, tờ vé trắng trơn tới đó.",
     "Duy ghé tai vô gương. “Nín cái coi.” Trong gương có người nín thở thiệt.",
     "Một nét điện xẹt qua mui xe. Dũng lẩm bẩm, “Cái kiểu xắn tay áo này quen lắm.”",
     "Thiện ôm chặt đống dép. “Tao biết tụi nó trong game.” Duy hỏi, “Tay mày chảy máu hả?”",
     "Bà Sáu lấy nón cho ông Bảy. Ngước lên kệ, Linh thấy ổng cười trong tấm hình thờ.",
     "Bà cột giỏ đựng hũ tro lên yên sau. “Hồi xưa ổng nặng bảy mươi mấy ký. Giờ tui chở nổi.”"
    ],
   proof:[
     "Tìm 2 manh mối để xác định xe đang chở người.",
     "Đã định vị xe. Đủ 4 manh mối sẽ tìm được lối tắt tới phòng máy.",
     "Đã có tọa độ xe và lối tắt. Tín chờ Thiện báo tin."
    ],
   broadcast:[
     "Thiện về tới bến, lưng áo cháy xém. Xe bồn mất dấu. Dũng với tay tắt máy. Trong màn hình, tay anh đã hạ xuống.",
     "Thiện báo tọa độ xe thật. Trên phim, Dũng bấm dừng trước khi ngón tay anh chạm nút. Mắt đã học được cả động tác.",
     "Thiện khoanh xe thật và lối tắt vào phòng máy. Dũng định tắt máy rồi thôi. Trong phim, tay anh vẫn bấm xuống."
    ],
   end:[
     "Gặp Thiện ở bến. Mất dấu chiếc xe chở khách.",
     "Thiện xác định được xe thật. Mắt bắt chước được cả tay Dũng.",
     "Định vị được xe và đường tắt. Bản sao không đổi ý theo Dũng."
    ]},
  {title:"Mặt B của khu chung cư",
   lead:"Loa chung cư phát toàn giọng Duy. Lật mặt băng xem ai đã đứng sau mic.",
   days:[
     "Tín rút cuộn băng kẹt trong máy. Trên hộp có hàng chữ “Sân chung cư, trước lúc mất hình”.",
     "Đầu băng, một đứa nhỏ gọi má. Tiếng “Má ơi” bật ra bằng giọng Duy.",
     "Khang thả thiêu thân lên dải phim. Đoạn nào đã bị dựng lại, chúng bay qua.",
     "Tín dán giấy đánh dấu chỗ cánh thiêu thân đậu. Có một khúc chỉ dài bằng móng tay.",
     "Dacol thử đường dây. Tới nhịp cuối anh im. Loa vẫn rap nốt phần anh bỏ trống.",
     "Mắt Xanh chép lại tiếng người hít vô. Khang chỉ chỗ cắt. “Coi kỹ. Không ai thở ra.”",
     "Tín hạ cần thu. “Còn ai giữ được băng gốc, cho tui mượn tới hết buổi tối.”"
    ],
   nights:[
     "Dũng hỏi xin bản chưa cắt. Tín rút cuộn băng trong túi áo. “Ông dám coi hết hông?”",
     "Linh ghi tên từng nhà lên vỏ hộp. Có người cô chỉ biết bằng tiếng rao.",
     "Dưới chân cầu thang, Khang nối dây đồng bằng bùa giấy. Cái đèn đỏ chớp lại.",
     "Dacol ghé môi sát mic. “Hồi đó tụi mình sợ nhất đi diễn mà không ai lên tiếng.”",
     "Loa nhà nào cũng phát tiếng Linh kể chuyện riêng của hai đứa. Cô quên mất câu sau.",
     "Duy giơ tay vặn nhỏ. Linh giữ cổ tay anh. “Để em nghe. Em muốn nhớ lại.”",
     "Tín nhường ghế cho Duy. Anh đặt hai bàn tay lên đầu gối. Đèn thu lên đỏ."
    ],
   proof:[
     "Tìm 2 manh mối để Khang tách đoạn thu gốc.",
     "Tìm được tiếng gốc. Đủ 4 manh mối sẽ giữ thêm một bản dự phòng.",
     "Khang đã sao băng. Chờ Tín phát mặt B tối Chủ nhật."
    ],
   broadcast:[
     "Từ lúc Duy giết sạch quái lẫn dân ngoài sân, chỉ còn tiếng anh trên băng. “Kể tới khúc tụi mình thoát thì tao giống anh hùng ha.”",
     "Tín phát tiếng gốc. Quái đã im, tiếng đòn còn dội. Duy không né mic nữa. “Khúc đó tao muốn đánh tiếp.”",
     "Khang cất băng dự phòng. Duy xin Tín để nguyên đoạn sau khi quái chết. “Tao nói tao cứu người. Mà lúc đó tao khoái được đánh.”"
    ],
   end:[
     "Không còn ai ngoài sân để trả lời Duy. Mắt đã học được ký ức của Linh.",
     "Tách được đoạn thu gốc. Tiếng đòn kéo dài sau khi quái đã im.",
     "Còn một bản dự phòng. Duy yêu cầu giữ đủ những gì anh đã làm."
    ]},
  {title:"Người cầm máy",
   lead:"Tuần cuối. Chuyền máy cho người tự nguyện trước khi Mắt Xanh quyết định giùm cả đội.",
   days:[
     "Chiếc xe tập lái vẫn dựng ngoài sân. Linh lau cái yên sau, chừa nguyên sợi dây cột giỏ.",
     "Dũng hơ tấm hình đầu tiên dưới đèn. Trong tròng kính Linh có một cái áo bông.",
     "Khang gỡ dây dưới sàn B3. Linh vẽ số tám trên sơ đồ, chừa cả vòng méo thằng nhỏ vẽ thêm.",
     "Muốn về mà Quận vẫn sống, phải để người trong Quận tự quay tiếp. Duy xách máy đi hỏi.",
     "Một cô chủ tiệm hỏi, “Lỡ bữa sau tui muốn nghỉ thì sao?” Khang tháo cái khóa một người.",
     "Thiện mở sổ nhận ca. Có người ký tên, rồi xin gạch. Thầy đưa cục gôm.",
     "Ngày 28. Tín chừa trống khúc cuối bản tin. Chỗ đó để người cầm máy tự nói."
    ],
   nights:[
     "Mưa xuống, còn một khoanh nền khô chỗ cái xửng xôi từng đặt. Linh ngồi đợi nó ướt.",
     "Trong băng cũ có tiếng đá đập vô nắp thùng. Dũng lần ra chỗ bà Sáu giấu máy.",
     "Dacol kéo dài đoạn dạo. Mấy người thử mic cứ hỏi, “A lô, ở ngoài có nghe hông?”",
     "Khang thử cắt dây ngoài. Linh giữ hình bên trong thêm được đúng một cái chớp mắt.",
     "Dũng xóa tấm hình hoàn hảo Mắt dựng. Tấm anh giữ chỉ ló vành tai mình ở mép ảnh.",
     "Duy giơ máy lên ngắm khung. Linh hạ tay anh xuống. “Để người ta tự lựa chỗ đứng.”",
     "Lượt cuối. Mắt Xanh xếp sẵn một buổi sáng cho ba đứa. Ngoài kia, máy vẫn chờ người nhận."
    ],
   proof:[
     "Tìm người tự nguyện nhận máy. Đủ 2 manh mối sẽ thấy ai quay tấm hình đầu tiên.",
     "Đã nhận ra bà Sáu trên phim. Đủ 4 manh mối sẽ mở được đoạn quay thử.",
     "Đoạn quay thử còn nguyên. Chuyện trao máy vẫn do đội quyết định."
    ],
   broadcast:[
     "Tín đọc giờ lần chót. “Bốn giờ bốn mươi bốn. Ai còn ở đầu dây thì nắm cho chắc. Tới phiên mấy người chọn rồi.”",
     "Phóng lớn tròng kính của Linh mới thấy bà Sáu giơ máy từ phía bên kia. Trên tay bà còn cái bao ni lông bán xôi.",
     "Đoạn quay thử nối sau hình bà Sáu. Một bàn tay che ống kính. “Bấm chỗ nào để chuyền cho người kế?”"
    ],
   end:[
     "Tín dừng ở 04:44, chừa phần còn lại cho người nhận máy.",
     "Bà Sáu đã cầm máy ngay từ khung hình đầu tiên.",
     "Đã mở đoạn thử máy. Người nhận ca có thể chuyền cho người kế."
    ]}
 ];
 const heroes=[
  {name:'QUÁI! Lê Duy',place:'Phòng thu Xuân Về',task:'Thu âm',face:'assets/human-face.png',
   lines:['Chờ tao tắt cái quạt. Nó bè lớn hơn tao nữa.','Vô đây nghe thử. Tao mới sửa đúng một chữ.','Tao chừa nguyên khúc mày cười ở cuối bài đó.'],
   scenes:[
    {text:'Duy vừa mở bản thu trắng. Trong tai nghe, giọng bè hỏi “Ủa, nay tao hát giùm nữa hả?”',
     choices:[
      {label:'Tách riêng giọng bè',result:'Tách giọng bè ra, Duy nghe chính mình đếm nhịp. Anh thử đếm trễ. Giọng kia không chờ.',gift:'Giọng bè 04:44',kind:'clue',sound:5},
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
    {text:'Linh chỉ viên đá nhặt dưới bến. “Sao trong đây có cái cổng y chang nhà mình vậy anh?”',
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
    {text:'“Cho nghe tiếng mưa nhà tui.” Tín xin tên để đọc lên sóng. “Thôi. Bữa trước anh đọc xong, cái loa kêu tui suốt đêm.”',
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
  {name:'Chú Bảy Đò',place:'Đầu hẻm',task:'Đi một vòng',face:'assets/npc-bay.webp',
   lines:['Chú Bảy bên bến đò nè. Lên xe đi con.','Nón xanh của con, chú mới thay quai.','Còn sáng đèn là chú còn đợi tụi con.'],
   scenes:[
    {text:'Chú Bảy quẹo vô hẻm cụt. “Đường này chú chạy mười năm chưa tốn giọt xăng. Con tin hông?”',
     choices:[
      {label:'Chạy thử một vòng',result:'Qua ba ngã tư, xe trở về chỗ cũ. Ly cà phê chú vừa để trên yên còn chưa kịp đổ.',gift:'Lộ trình vòng kín',kind:'clue',sound:2},
      {label:'Mời chú ly cà phê',result:'Chú kể hồi mới chạy đò, bữa nào cũng đi lố bến để được người ta kêu tên.',gift:'Ly bạc xỉu',kind:'bond',sound:3}
     ]},
    {text:'Khách trả tiền xe bằng ba tấm ảnh cầu Khánh Hội. Chú Bảy lật mặt sau. “Ủa, chữ má chú mà.”',
     choices:[
      {label:'So ảnh với cây cầu',result:'Ảnh chụp cách nhau mười năm. Má chú Bảy đứng cùng một chỗ, tay cầm tấm ảnh chụp mười năm sau.',gift:'Bộ ảnh cây cầu',kind:'clue',sound:4},
      {label:'Ngồi nghe chú kể',result:'Chú lật mặt sau. Má ghi sẵn đường về nhà cho thằng con hay lạc.',gift:'Lưu bút mực tím',kind:'bond',sound:2}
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
   ask:'“Một viên thôi. Đào năm nhát mà hụt hết là về tay không nghen!”',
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
