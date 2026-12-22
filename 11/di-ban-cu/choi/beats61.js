// QUẬN 444 · Âm bản. Mỗi hàng cùng số với một băng trong story444.js.
(() => {
  'use strict';
  const act = (label, reply, echo, effect, choice = null) => ({label, reply, echo, effect, choice});
  const beat = (kind, who, line, ...actions) => ({kind, who, line, actions});
  window.BEATS61 = [
    // 0 · 04:44
    [
      beat('person', 'Chú Bảy', 'Ba trăm cái đồng hồ đứng lúc 04:44. Của con?',
        act('Vặn tới 04:45', 'Cạch! Thấy hông? Kim phút tự lùi về 04:44.', 'Chú Bảy thử vặn lần thứ tư.', 'scan'),
        act('Tháo pin thử', 'Cái đồng hồ im rồi. Cục pin kêu tích tắc!', 'Cục pin trong túi vẫn tích tắc.', 'charge')),
      beat('event', 'Loa rè', 'Loa đầu hẻm nhại Duy. “Dũng, bữa nào nhạc tao…”',
        act('Thử ho một tiếng', 'Duy vừa hít vô, cái loa đã ho trước.', 'Duy nín thở. Loa cũng nín.', 'charge'),
        act('Rút dây loa', 'Máy ảnh của Dũng nói tiếp “…lên đài”.', 'Máy ảnh vẫn nói giọng Duy.', 'guard')),
      beat('beast', 'Ma Lon', 'Đừng lắc! Tui mới bắt được sóng 444!',
        act('Áp tai vô lon', '“Tín Radio đây. Ai đang lắc cái đài vậy?”', 'Tín gõ ba cái từ trong lon.', 'scan'),
        act('Khui nắp', 'Xì… “Bây giờ là 04:44.” Đậy nắp là im.', 'Lần nào khui, đài cũng báo 04:44.', 'heal'))
    ],
    // 1 · Ảnh lỗi
    [
      beat('person', 'Chú Hòa', 'Dũng nói chụp con quỷ. Sao ra nồi cơm nhà chú?',
        act('Soi chỗ móp', 'Đúng nó! Chú bán ve chai ba năm rồi mà!', 'Nồi cơm trong ảnh vừa bật nút.', 'scan'),
        act('Xin giữ âm bản', 'Cầm mép phim thôi con. Cơm mới chín, nóng!', 'Hơi nước đọng trong túi phim.', 'guard')),
      beat('event', 'Ảnh lấy liền', 'Dũng chụp con quỷ. Ảnh khô, nó hóa cái ghế gỗ.',
        act('Lật mặt sau', 'Nét chữ run run. “Ghế của ngoại, đừng bán.”', 'Cái ghế trong ảnh xoay ra cửa.', 'scan'),
        act('Gõ lên hình ghế', 'Cốc cốc. “Khẽ thôi, ngoại đang ru em.”', 'Tiếng ru lẫn trong tiếng ghế.', 'heal')),
      beat('beast', 'Xe Máy Quỷ', 'Chụp nghiêng giùm. Bên này tui còn cái kiếng.',
        act('Chụp qua kiếng', 'Anh Năm xe ôm cười toe. Yên xe trống trơn.', 'Anh Năm trong ảnh ngoắc khách.', 'scan'),
        act('Chụp lúc rồ ga', 'Ủa, lên hình sao tui thành cái quạt máy?', 'Rồ ga, quạt trong ảnh quay tít.', 'charge'))
    ],
    // 2 · Điểm danh
    [
      beat('person', 'Tín Radio', 'Đêm đầu đài gọi 4.444 tên. Nay thiếu bà Sáu.',
        act('Gọi bà Sáu', '“Có!” Bả đứng kế tui. Loa vẫn bỏ tên bả.', 'Bà Sáu dạ tới khàn giọng.', 'heal'),
        act('Tua lại đoạn đó', 'Giữa ông Tư với ông Bảy có tiếng xu rớt.', 'Cứ thiếu một tên là nghe xu rớt.', 'scan')),
      beat('event', 'Sổ thiếu nợ', 'Hai ổ bánh mì thêm chả. Tên bay mất, nợ còn.',
        act('Tô chì lên giấy', 'Còn dấu bút. Huỳnh Thị Hai. Cô Hai vé số!', 'Ngón tay dính chì, rõ chữ Hai.', 'scan'),
        act('Xin xóa nợ', 'Vừa gạch nợ, tên cô Hai hiện lại.', 'Cô Hai ký tên bên chỗ gạch.', 'heal')),
      beat('beast', 'Ốc Mặt Người', 'Đài kêu tới Lê Văn Bảy chưa? Tui đợi từ khuya.',
        act('Gọi Lê Văn Bảy', 'Có! Đợi cả đêm để dạ có một tiếng vậy đó.', 'Vỏ ốc còn vang tiếng “Có!”', 'charge'),
        act('Áp tai vô vỏ ốc', 'Loa bỏ tên ai, người đó dạ trong vỏ tui.', 'Cả xóm còn rì rầm trong vỏ ốc.', 'guard'))
    ],
    // 3 · Tiền âm phủ
    [
      beat('person', 'Mai Kính Gỉ', 'Soi xu qua kính đỏ đi. Ban trả bây bằng vàng mã!',
        act('Hỏi Ban về xu', 'Ban nhắn lại có bốn chữ. “Nộp đủ tinh thể.”', 'Ban vẫn né vụ tiền công.', 'scan', 'hoi'),
        act('Giấu xu, làm tiếp', 'Tùy bây. Tao nghỉ. Tao còn sống mà.', 'Đồng xu trong túi gấp tư được.', 'guard', 'giau')),
      beat('event', 'Phiếu lãnh công', 'Mặt trước ghi “Trả bằng xu”. Mặt sau dặn “Đốt”.',
        act('Gọi Ban hỏi lương', '“Thắc mắc về tiền công? Phí một xu.”', 'Ban in hóa đơn lên giấy cúng.', 'charge', 'hoi'),
        act('Giấu xu, làm tiếp', 'Vừa cất xu, phiếu tự in chữ “ĐỒNG Ý”.', 'Tàn nhang rơi từ nếp gấp.', 'guard', 'giau')),
      beat('beast', 'Bánh Mì Răng', 'Xu Ban trả hả? Tui cắn rồi. Giấy cúng. Dai nhách!',
        act('Hỏi thẳng Ban', 'Ban nói tui hổng biết nói? Đưa máy đây!', 'Ổ bánh mì đòi gặp trưởng ban.', 'scan', 'hoi'),
        act('Giấu đồng xu', 'Tui hổng méc đâu. Ăn miếng bánh đỡ đói đi.', 'Dấu răng còn in trên vàng mã.', 'heal', 'giau'))
    ],
    // 4 · Người giữ tên
    [
      beat('person', 'Bà Sáu bán xôi', 'Con nộp viên tinh thể đó là cả xóm quên dì.',
        act('Áp tai nghe thử', 'Nghe cải lương hông? Ký ức của dì đó.', 'Dì Sáu ca theo câu vọng cổ.', 'scan'),
        act('Gọi “Dì Sáu ơi!”', 'Dì đây! Một gói nhiều đậu, như cũ hen?', 'Trên gói xôi còn ghi tên dì Sáu.', 'heal')),
      beat('event', 'Máy ghi âm', 'Dũng thu tiếng gầm ở cống B3. Nghe như gọi tên.',
        act('Tua chậm bốn lần', 'Giọng Mồm Cống. “…cô Hai vé số… bé Út…”', 'Mồm Cống đọc tên cho khỏi quên.', 'scan'),
        act('Đọc phụ một tên', 'Mồm Cống ngừng gầm. “Đọc nữa đi. Tao mệt.”', 'Máy hết pin vẫn đọc tên bé Út.', 'charge')),
      beat('beast', 'Mồm Cống', 'Nộp một viên tinh thể, cả quận quên một người.',
        act('Hỏi cách trả tên', 'Quét tiêu bản. Thắng mới trả được tên.', 'Một tiêu bản gọi lại một tên.', 'guard'),
        act('Xin nghe tên Út', 'Phạm Văn Út… nghe kéo cắt kẹo hông?', 'Kéo của Út lại kêu leng keng.', 'heal'))
    ],
    // 5 · Sổ đen
    [
      beat('person', 'Minh Lưu Trữ', 'Ban đóng dấu lên tên ai, cả quận quên người đó.',
        act('Đọc dấu đỏ', '“ĐÃ GIẢI TỎA.” Dưới cùng là tên ba đứa.', 'Ba dòng cuối vẫn chưa đóng dấu.', 'scan'),
        act('Lật trang cuối', 'Ba tên chờ đóng dấu. Duy, Dũng, Linh.', 'Minh ghì chặt con dấu đang giãy.', 'guard')),
      beat('event', 'Ảnh kẹp sổ', 'Duy, Dũng, Linh đứng đủ trong hình. Ai chụp?',
        act('Soi mắt kính', 'Trong mắt kính có bóng bạn. Bạn cầm máy.', 'Dũng nhìn thẳng vào bạn.', 'scan'),
        act('Kiểm tra hẹn giờ', 'Máy không hẹn giờ. Nút chụp còn dấu tay.', 'Dấu tay đó trùng với tay bạn.', 'charge')),
      beat('beast', 'Cua Kìm Sắt', 'Cứu! Sổ đen của Ban kẹp trúng càng tui rồi!',
        act('Gỡ trang cuối', 'Thoát rồi! Duy, Dũng, Linh… tên bây nè!', 'Càng cua khoanh ba tên chờ dấu.', 'heal'),
        act('Chặn con dấu', 'Keng! Suýt nữa Ban đóng dấu “ĐÃ GIẢI TỎA”.', 'Dấu đỏ sứt một miếng hình càng.', 'guard'))
    ],
    // 6 · Ban Giải Tỏa
    [
      beat('person', 'Mai Kính Gỉ', 'Ban Giải Tỏa đòi băng cuối. Bây tính nộp thiệt?',
        act('Nộp băng, xóa quận', 'Ừ. Mai mốt gặp, lỡ tao quên thì kêu Mai.', 'Mai nhắc lại tên cả ba đứa.', 'charge', 'giao'),
        act('Giữ băng, gọi tên', 'Vậy quét thêm tiêu bản. Phải nhớ đủ tên.', 'Mai đi gõ cửa gọi tên từng nhà.', 'guard', 'nho')),
      beat('event', 'Ban Giải Tỏa', 'Thưa bạn cầm máy, bạn hứa giao băng cuối chứ?',
        act('Nộp băng, xóa quận', 'Đã ghi nhận. Xin cảm ơn thay mặt cả quận.', 'Phiếu hẹn bỏ trống mục địa chỉ.', 'scan', 'giao'),
        act('Giữ băng, gọi tên', 'Muốn nhớ được nhau, bạn phải gọi đủ tên.', 'Ban dò sóng tìm cuộn băng.', 'guard', 'nho')),
      beat('beast', 'Ma Áo Mưa', 'Giao băng cho Ban, bây quên tui luôn hả?',
        act('Nộp băng, xóa quận', 'Vậy cho tui che mưa cho bây lần chót.', 'Áo mưa còn đó. Ai mặc ta?', 'guard', 'giao'),
        act('Giữ băng, gọi tên', 'Nhớ gọi tên cả xóm. Tui đi gõ cửa phụ.', 'Có tiếng gõ cửa lẫn trong mưa.', 'heal', 'nho'))
    ],
    // 7 · Âm bản
    [
      beat('person', 'Ông Bảy', 'Ba trăm cái đồng hồ im re. Con nghe gì hông?',
        act('Ghé tai vô đồng hồ', 'Có người gọi tên con ở trong đó kìa!', 'Ông Bảy chờ một tiếng dạ.', 'scan'),
        act('Nắm tay ông', 'À, tiếng tim con. Ông tưởng máy chạy rồi.', 'Ông Bảy đếm nhịp tim thay giây.', 'heal')),
      beat('event', 'Âm bản', 'Ảnh trắng trơn. Trên âm bản còn nguyên con hẻm.',
        act('Soi ngược sáng', 'Cửa nhà số 444 hé ra. Có người ngó lại.', 'Cánh cửa trong phim vẫn hé.', 'scan'),
        act('Bọc phim vô áo', 'Mưa trên mái tôn nghe rào rào trong ngực.', 'Mùi mưa còn trong áo bọc phim.', 'guard')),
      beat('beast', 'Người Giữ Tên', 'QUÁI! lêDUY… Khứa Dũng… Phương Linh… Nghe tao hông?',
        act('Dạ, đủ ba đứa', 'Ừ. Tao đọc tới sáng, tụi bây cứ dạ nghen.', 'Ba tiếng dạ nối đuôi nhau.', 'charge'),
        act('Ai giữ tên mày?', 'Tụi bây còn kêu tao Mồm Cống là được rồi.', 'Mồm Cống cũng có tên để gọi.', 'heal'))
    ],
    // 8 · Chuyện trong xóm
    [
      beat('person', 'Bé Tí', 'Em đứng yên mà dấu dép em đi trước kìa!',
        act('Kêu nó đứng lại', 'Nó đứng rồi. Ủa, chân em dính cứng luôn!', 'Hai dấu dép chờ Tí ở đầu hẻm.', 'scan'),
        act('Cõng Tí một khúc', 'Dấu dép em leo lên dấu giày luôn kìa!', 'Hai dấu nhỏ nằm trong hai dấu to.', 'guard')),
      beat('event', 'Chuông xe kem', 'Hẻm vắng tanh. Chuông reo tới đâu lạnh tới đó.',
        act('Kêu cây đậu xanh', 'Chưa thấy xe. Kem đã chảy đầy tay.', 'Hột đậu xanh còn dính ngón cái.', 'heal'),
        act('Gõ chuông đáp lại', 'Nguyên dàn chuông xe đạp reo theo!', 'Sương đọng trắng từng tay lái.', 'charge')),
      beat('beast', 'Ghẹ Mắt Đèn', 'Tui chớp mắt cái là đèn Quận 4 tắt hết. Tin hôn?',
        act('Nháy một mắt coi', 'Đó! Đèn bên số lẻ tắt hết. Bên kia còn!', 'Bên số chẵn vẫn sáng trưng.', 'scan'),
        act('Cho mượn kính râm', 'Đỡ chói ghê. Để tui canh cho bây đi.', 'Cặp kính đen rọi hai đốm vàng.', 'guard'))
    ],
    // 9 · Tên bỏ trống
    [
      beat('person', 'Dì Ba tạp hóa', 'Dì quên tên thằng nhỏ. Tay cứ bốc dư hai cục kẹo.',
        act('Sao tới hai cục?', 'Một cho nó, một đem về cho em. À, Tí!', 'Dì Ba gói riêng hai cục kẹo.', 'scan'),
        act('Xin đem cho nó', 'Nó khoái vị me. Em nó thích vị gừng.', 'Trong túi thơm mùi me với gừng.', 'heal')),
      beat('event', 'Áo học trò', 'Bảng tên trống trơn. Tay áo đã nới ba lần.',
        act('Gỡ đường chỉ cuối', 'Giọng con gái. “Má, con cao hơn má rồi!”', 'Trên khung cửa thêm một vạch.', 'charge'),
        act('May lại bảng tên', 'Mũi kim cứ theo lỗ cũ mà thành chữ Lan.', 'Chữ Lan nổi lên bằng chỉ trắng.', 'guard')),
      beat('beast', 'Cơm Sườn Quỷ', 'Quên tên khách rồi. Tay tui cứ chan mỡ hành.',
        act('Gọi anh Năm xe ôm', 'Ờ! Ảnh chạy khuya, bốn giờ mới ghé ăn.', 'Có tiếng gạt chống xe ngoài quán.', 'charge'),
        act('Đậy dĩa cơm lại', 'Cám ơn nghen. Ảnh về trễ cũng có cơm nóng.', 'Mỡ hành còn thơm dưới lồng bàn.', 'heal'))
    ],
    // 10 · Dư âm
    [
      beat('person', 'Ông Ba hớt tóc', 'Ngồi yên. Sao cái bóng trong kiếng cứ nhúc nhích?',
        act('Nhắm mắt', 'Con nhắm rồi. Nó còn ngó ông trân trân.', 'Bóng trong kiếng chưa chớp mắt.', 'heal'),
        act('Xoay ghế một vòng', 'Ê, con dừng rồi. Nó còn quay!', 'Trong kiếng, ghế vẫn kêu cót két.', 'charge')),
      beat('event', 'Kính mờ', 'Hà hơi lên kiếng, hiện ra một bàn tay nhỏ xíu.',
        act('Áp tay lên thử', 'Năm ngón bé xíu ôm lấy ngón cái của bạn.', 'Dấu tay nhỏ còn ấm.', 'guard'),
        act('Vẽ thêm con cá', 'Một ngón tay bên kia vẽ giùm cái đuôi.', 'Đuôi cá quẫy trong làn hơi nước.', 'scan')),
      beat('beast', 'Ông Thần Bếp Than', 'Ban cấm bán hàng ở đây. Ăn giùm trái bắp cuối?',
        act('Quạt giùm bếp', 'Quạt nữa đi. Khói sắp che hết bảng cấm rồi!', 'Bồ hóng bám đen chữ “CẤM”.', 'charge'),
        act('Bẻ đôi trái bắp', 'Ban cấm bán. Đâu có cấm tui mời!', 'Vị ngọt nằm ngay chỗ cháy xém.', 'heal'))
    ]
  ];
})();
