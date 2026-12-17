// QUẬN 444 · Âm bản. Mỗi hàng cùng số với một băng trong story444.js.
(() => {
  'use strict';
  const act = (label, reply, echo, effect, choice = null) => ({label, reply, echo, effect, choice});
  const beat = (kind, who, line, ...actions) => ({kind, who, line, actions});
  window.BEATS61 = [
    // 0 · 04:44
    [
      beat('person', 'Chú Bảy', 'Đồng hồ cả đường Tôn Đản đứng hết. Của con sao?',
        act('Cho chú coi', 'Cũng 04:44. Mà kim giây chạy ngược kìa!', 'Chú Bảy đếm ngược tới số 4.', 'scan'),
        act('Lên dây cót', 'Nghe hông? Cái loa cũng tích tắc theo.', 'Tiếng tích tắc chen vô sóng 444.', 'charge')),
      beat('event', 'Loa rè', '…một, hai… Dũng, bữa nào nhạc tao lên đài…',
        act('Hát nối câu', 'Ủa, sao loa hát trước mình một chữ?', 'Câu hát hụt mất chữ cuối.', 'charge'),
        act('Rút dây loa', 'Còn giọng Duy. Lần này từ trong máy ảnh.', 'Máy ảnh ngân nga giọng Duy.', 'guard')),
      beat('beast', 'Ma Lon', 'Lắc tui chi? Trong bụng có đài Quận 4 à.',
        act('Áp tai vô lon', 'A lô? Tín đây. Ai bắt được sóng 444 vậy?', 'Tín còn gọi qua cái lon rỗng.', 'scan'),
        act('Khui nắp', 'Xì… Bốn giờ bốn mươi bốn. Nữa rồi!', 'Nắp lon in đúng số 04:44.', 'heal'))
    ],
    // 1 · Ảnh lỗi
    [
      beat('person', 'Chú Hòa', 'Dũng nói chụp con quỷ. Sao ra nồi cơm nhà chú?',
        act('Soi đáy nồi', 'Vết móp này… hồi nhỏ thằng Út làm rớt!', 'Trong ảnh, nồi móp vừa bật nút.', 'scan'),
        act('Xin giữ âm bản', 'Cất kỹ nghen. Trong phim còn thơm mùi cơm.', 'Bao phim ấm như cơm mới nấu.', 'guard')),
      beat('event', 'Ảnh lấy liền', 'Bốn chân, hai nanh. Mực ráo, còn cái ghế gỗ.',
        act('Lật mặt sau', 'Nét chữ run run. “Ghế của ngoại, đừng bán.”', 'Chữ “ngoại” hằn qua tấm ảnh sau.', 'scan'),
        act('Xoa vết xước', 'Cót… két… Ngoại hay ngồi ru ngay ghế này.', 'Tiếng ru lẫn trong tiếng ghế.', 'heal')),
      beat('beast', 'Xe Máy Quỷ', 'Chụp nghiêng giùm. Bên này tui còn cái kiếng.',
        act('Chụp qua kiếng', 'Trong kiếng là anh Năm xe ôm. Ảnh cười.', 'Anh Năm trong ảnh vừa chớp mắt.', 'scan'),
        act('Đề máy thử', 'Nghe pô dữ hông? Lên hình ra quạt máy!', 'Cánh quạt trong hình còn quay.', 'charge'))
    ],
    // 2 · Điểm danh
    [
      beat('person', 'Tín Radio', 'Đêm đầu đài đọc 4.444 tên. Nay hụt tới khúc Sáu.',
        act('Gọi bà Sáu', '“Có!” Nghe rõ hén? Mà đài cứ đọc lướt.', 'Có người dạ thay bà Sáu.', 'heal'),
        act('Dò lại sóng', 'Đúng chỗ tên bả, có tiếng xu rớt.', 'Lại một tiếng xu giữa hai tên.', 'scan')),
      beat('event', 'Sổ thiếu nợ', 'Hai ổ bánh mì, thêm chả. Tên người mua bay mất.',
        act('Tô chì lên giấy', 'Còn dấu bút. Huỳnh Thị Hai. Cô Hai vé số!', 'Tên cô Hai dính chì trên tay.', 'scan'),
        act('Trả giùm hai ổ', 'Tờ biên lai nóng hổi. “Cám ơn con nghen.”', 'Có ai để dành nửa ổ thêm chả.', 'heal')),
      beat('beast', 'Ốc Mặt Người', 'Đài kêu tới họ Lê chưa? Tui đợi từ khuya.',
        act('Đọc tên Lê Văn Bảy', 'Tui nè! Sao cái loa nuốt mất chữ Bảy?', 'Vỏ ốc lặp hoài một chữ Bảy.', 'charge'),
        act('Che miệng loa', 'Im cái là nghe nguyên xóm dạ dưới đáy ốc.', 'Cả xóm còn rì rầm trong vỏ ốc.', 'guard'))
    ],
    // 3 · Tiền âm phủ
    [
      beat('person', 'Mai Kính Gỉ', 'Nhìn xu qua kính đỏ nè. Vàng mã đó, tin chưa?',
        act('Hỏi Ban về xu', 'Ban nhắn lại có bốn chữ. “Nộp đủ tinh thể.”', 'Ban vẫn né vụ tiền giấy.', 'scan', 'hoi'),
        act('Giấu xu đi', 'Ừ. Tao nghỉ săn cho Ban từ bữa nay.', 'Xu giấu trong túi đã gấp đôi.', 'guard', 'giau')),
      beat('event', 'Phiếu lãnh công', 'Giấy thấm mồ hôi. Chữ “xu” loang ra “vàng mã”.',
        act('Gọi Ban hỏi lương', '“Đã ghi nhận.” Rồi nó trừ một xu tiền gọi.', 'Tiền gọi Ban cháy thành tro.', 'charge', 'hoi'),
        act('Gấp phiếu giấu đi', 'Mùi nhang. Y như giấy tiền đốt ngày rằm.', 'Tàn nhang rơi từ nếp gấp.', 'guard', 'giau')),
      beat('beast', 'Bánh Mì Răng', 'Cắn thử xu của bây rồi. Giấy cúng. Dai nhách!',
        act('Hỏi thẳng Ban', '“Dị thể không biết nói.” Ủa, ai nói đó?', 'Loa Ban lặp y tiếng nhai giấy.', 'scan', 'hoi'),
        act('Giấu miếng xu', 'Tui hổng méc đâu. Ăn miếng bánh đỡ đói đi.', 'Dấu răng còn in trên vàng mã.', 'heal', 'giau'))
    ],
    // 4 · Người giữ tên
    [
      beat('person', 'Bà Sáu bán xôi', 'Con nộp viên đó rồi, ai còn nhớ xôi của dì?',
        act('Nghe tinh thể', 'Đài cải lương lúc bốn giờ. Ký ức của dì đó.', 'Câu vọng cổ của dì Sáu còn vang.', 'scan'),
        act('Gọi dì Sáu ơi', 'Dì đây! Một gói nhiều đậu, như cũ hen?', 'Lá chuối gói xôi còn ghi tên dì.', 'heal')),
      beat('event', 'Máy ghi âm', 'Tiếng gầm từ B3 nghe như ai ráng đọc cho kịp.',
        act('Tua chậm bốn lần', '…cô Hai vé số… bé Út bán kẹo kéo…', 'Máy hết pin vẫn đọc tên bé Út.', 'scan'),
        act('Đọc phụ một hơi', 'Hết gầm. Có tiếng lấy hơi ở đầu dây kia.', 'Có người chờ mình đọc tiếp.', 'charge')),
      beat('beast', 'Mồm Cống', 'Mỗi viên bây nộp, quận quên một người. Tao nhớ.',
        act('Hỏi cách trả tên', 'Quét một tiêu bản, một cái tên về nhà.', 'Mồm Cống chừa một nhịp chờ tên.', 'guard'),
        act('Xin nghe tên Út', 'Phạm Văn Út… nghe kéo cắt kẹo hông?', 'Kéo của Út lại kêu leng keng.', 'heal'))
    ],
    // 5 · Sổ đen
    [
      beat('person', 'Minh Lưu Trữ', 'Ban đóng dấu từng tên mình nộp. Mực còn ướt.',
        act('Đọc dấu đỏ', '“ĐÃ GIẢI TỎA.” Dưới cùng là tên ba đứa.', 'Ba dòng cuối vẫn chưa đóng dấu.', 'scan'),
        act('Kẹp giấy thấm', 'Dấu in ngược. Đọc qua kiếng ra “GIẢI TỎA”.', 'Giấy thấm dính mực của Ban.', 'guard')),
      beat('event', 'Ảnh kẹp sổ', 'Duy, Dũng, Linh đứng đủ trong hình. Ai chụp?',
        act('Soi mắt Dũng', 'Trong tròng mắt có cái máy. Bạn cầm mà.', 'Ống kính vẫn chĩa về phía bạn.', 'scan'),
        act('Bấm hẹn giờ', 'Máy đếm tới ba. Có tiếng bạn đếm tới bốn.', 'Tiếng đếm thứ tư lại vang lên.', 'charge')),
      beat('beast', 'Cua Kìm Sắt', 'Sổ đen của Ban kẹp trúng càng tui. Gỡ hông?',
        act('Gỡ trang cuối', 'Ba cái tên chưa gạch. Lê Duy, Khứa Dũng…', 'Vết càng khoanh tên Phương Linh.', 'heal'),
        act('Chặn con dấu', 'Keng! Suýt chút nữa là “ĐÃ GIẢI TỎA”.', 'Dấu đỏ sứt một miếng hình càng.', 'guard'))
    ],
    // 6 · Ban Giải Tỏa
    [
      beat('person', 'Mai Kính Gỉ', 'Ban Giải Tỏa đòi băng cuối. Hết tên là mất quận.',
        act('Hứa nộp băng', 'Ừ. Mai mốt gặp, lỡ tao quên thì kêu Mai.', 'Mai nhắc tên mình thêm một lần.', 'charge', 'giao'),
        act('Giữ băng lại', 'Quét đủ tiêu bản trước chuyến cuối nghen.', 'Mai gửi kính đỏ cho người giữ băng.', 'guard', 'nho')),
      beat('event', 'Ban Giải Tỏa', 'Người đang xem, bạn sẽ giao băng cuối cho Ban?',
        act('Nộp băng cho Ban', 'Cảm ơn. Bản đồ mới sẽ không còn Quận 444.', 'Bản đồ của Ban trắng một góc.', 'scan', 'giao'),
        act('Tui giữ băng', 'Bạn định gọi tên lại cho cả xóm sao?', 'Ban dò sóng tìm cuộn băng.', 'guard', 'nho')),
      beat('beast', 'Ma Áo Mưa', 'Ban Giải Tỏa xin băng. Bây muốn quên tui hả?',
        act('Chọn nộp băng', 'Vậy cho tui che mưa cho bây lần chót.', 'Áo mưa còn đó. Ai mặc ta?', 'guard', 'giao'),
        act('Chọn giữ băng', 'Nhớ gọi tên tui. Tui còn nhớ đường về nhà.', 'Giọt mưa trên băng có mùi cơm.', 'heal', 'nho'))
    ],
    // 7 · Âm bản
    [
      beat('person', 'Ông Bảy', 'Lần chót con nghe đồng hồ nhích là hồi nào?',
        act('Nghe sát mặt số', 'Giữa hai nhịp có người gọi tên con đó.', 'Ông Bảy còn đợi một tiếng tích.', 'scan'),
        act('Nắm tay ông', 'Ấm rồi. Hồi nãy tay ông lạnh như kim phút.', 'Một nhịp tim thay tiếng đồng hồ.', 'heal')),
      beat('event', 'Âm bản', 'Chỗ trắng trên tấm hình, sao trên phim đen thui?',
        act('Soi ngược sáng', 'Chỗ đen còn nét. Thấy mái tôn Tôn Đản rồi!', 'Một mái tôn còn trong âm bản.', 'scan'),
        act('Bọc phim vô áo', 'Trong ngực rào rào tiếng mưa cả xóm.', 'Mùi mưa còn trong áo bọc phim.', 'guard')),
      beat('beast', 'Người Giữ Tên', 'Lê Duy… Khứa Dũng… Phương Linh… Nghe tao hông?',
        act('Dạ, đủ ba đứa', 'Ừ. Tao đọc tới sáng, tụi bây cứ dạ nghen.', 'Ba tiếng dạ nối đuôi nhau.', 'charge'),
        act('Hỏi ai giữ tên nó', 'Tụi bây còn kêu tao Mồm Cống là được rồi.', 'Mồm Cống cũng có tên để gọi.', 'heal'))
    ],
    // 8 · Chuyện trong xóm
    [
      beat('person', 'Bé Tí', 'Dép em dính bùn. Mà dấu chân đi trước em kìa!',
        act('Đo thử dấu chân', 'Y chang! Cũng đứt quai bên trái luôn.', 'Dấu dép đứt quai vừa quẹo trái.', 'scan'),
        act('Cõng Tí một khúc', 'Hết đi rồi! Giờ nó nhảy lò cò.', 'Dấu dép lò cò theo sau lưng.', 'guard')),
      beat('event', 'Chuông xe kem', 'Leng keng. Cứ nghe chuông là nổi da gà vì lạnh.',
        act('Kêu một cây đậu', 'Hai ngón tay dính đậu xanh. Kem đâu ta?', 'Còn hột đậu xanh trên đầu ngón.', 'heal'),
        act('Gõ chuông đáp lại', 'Nguyên dàn chuông xe đạp reo theo!', 'Có tiếng leng keng bắt nhịp.', 'charge')),
      beat('beast', 'Ghẹ Mắt Đèn', 'Tui chớp mắt cái là đèn Quận 4 tắt hết. Tin hôn?',
        act('Thử chớp một bên', 'Ủa, đèn bên số lẻ tắt thiệt kìa!', 'Đèn bên số lẻ chớp liên hồi.', 'scan'),
        act('Cho mượn kính râm', 'Đỡ chói ghê. Để tui canh cho bây đi.', 'Cặp kính đen rọi hai đốm vàng.', 'guard'))
    ],
    // 9 · Tên bỏ trống
    [
      beat('person', 'Dì Ba tạp hóa', 'Dì quên tên thằng nhỏ. Tay cứ bốc dư hai cục kẹo.',
        act('Hỏi sao tới hai cục', 'Một cho nó, một đem về cho em. À, Tí!', 'Dì Ba gói riêng hai cục kẹo.', 'scan'),
        act('Xin đem cho nó', 'Nó khoái vị me. Em nó thích vị gừng.', 'Trong túi thơm mùi me với gừng.', 'heal')),
      beat('event', 'Áo học trò', 'Bảng tên trống trơn. Cổ tay áo lên lai ba lần.',
        act('Tháo một đường chỉ', '“Năm nay con cao hơn má rồi nghen.”', 'Sợi chỉ tuột ra dài cả gang.', 'charge'),
        act('May lại bảng tên', 'Mũi kim cứ theo lỗ cũ mà thành chữ Lan.', 'Chữ Lan nổi lên bằng chỉ trắng.', 'guard')),
      beat('beast', 'Cơm Sườn Quỷ', 'Quên tên ảnh rồi. Mà tay tui cứ chan mỡ hành.',
        act('Kêu anh Năm xe ôm', 'Ờ! Ảnh chạy khuya, bốn giờ mới ghé ăn.', 'Tiếng xe anh Năm xen tiếng mỡ reo.', 'charge'),
        act('Đậy dĩa cơm lại', 'Cám ơn nghen. Ảnh về trễ cũng có cơm nóng.', 'Mỡ hành còn thơm dưới lồng bàn.', 'heal'))
    ],
    // 10 · Dư âm
    [
      beat('person', 'Ông Ba hớt tóc', 'Ngồi yên nghen. Còn cọng tóc con sau gáy.',
        act('Xin quét chút phấn', 'Thơm hén? Hồi nhỏ con cứ hắt xì hoài.', 'Mùi phấn còn vương trên cổ áo.', 'heal'),
        act('Xoay ghế một vòng', 'Cót két. Hồi đó ngồi còn hổng tới đất.', 'Mũi giày nhớ nhịp ghế xoay.', 'charge')),
      beat('event', 'Kính mờ', 'Hà hơi lên kiếng, hiện ra một bàn tay nhỏ xíu.',
        act('Áp tay lên thử', 'Lọt thỏm trong lòng bàn tay mình.', 'Hơi ấm đọng giữa lòng bàn tay.', 'guard'),
        act('Vẽ thêm con cá', 'Một ngón tay bên kia vẽ giùm cái đuôi.', 'Đuôi cá quẫy trong làn hơi nước.', 'scan')),
      beat('beast', 'Ông Thần Bếp Than', 'Bắp nướng hông? Nghe mùi là biết trời trở gió.',
        act('Quạt giùm bếp', 'Tàn than bay lên y như đom đóm hồi xưa.', 'Một đốm than đỏ trên tay quạt.', 'charge'),
        act('Bẻ đôi trái bắp', 'Nửa nào hơi khét là của tui nghen.', 'Vị ngọt nằm ngay chỗ cháy xém.', 'heal'))
    ]
  ];
})();
