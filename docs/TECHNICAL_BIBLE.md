# Hướng dẫn kỹ thuật · bản 9.9.9d

## 10.3 · Chạy trên bản sao 9.9.9d

- Tách dữ liệu trước khi nạp script đầu bằng v10-preview.js. Mở chế độ khách. Nếu không tách được kho lưu thì dừng tải. Không thay khóa hoặc định dạng save. Giữ thứ tự 172 script và 103 CSS gốc cùng 57 ID. Tệp Duy-10.html của gói riêng đặt dữ liệu mở đầu và v10-reader.js sau thẻ đóng main, trước mua98.js để nhận phím trước keys59.js. Luôn thử cả nút Bỏ qua và Enter cuối. Nếu thiếu dữ liệu hay hộp thoại gốc của trình duyệt thì giữ luồng cũ.
- node tests/remaster10.cjs qua chín bộ kiểm tách biệt, gồm lịch, giá, phục hồi lưu, 60 định nghĩa kỹ năng, hạng, boss, thử thách. node tests/stride101.cjs qua 5.984 mẫu chuyển động, 126 tư thế chân trụ và 4 chuỗi trang phục tầm xa. node tests/map103.cjs đối chiếu 5 khu ở 34 trạng thái, 13 biến thể lối ra, 28 vùng tương tác và 16 vị trí dân. Xem [lệnh tái tạo](CONG-CU-103.md).
- WebKitGTK với hồ sơ giả 390×844 và 844×390. Xem hết 11 đoạn, thử bỏ qua, tới hướng dẫn, trụ sở, trang phục, phố, đối thoại rồi quay về. Ba phiên lần lượt 30, 20 và 13 thao tác. Không có lỗi tải, tràn chữ hoặc đổi dấu kiểm dữ liệu bên ngoài. Phím X11 ở 844×390 và sự kiện DOM ở 390×844, 1024×576. Kiểm CRC 816 tệp của gói riêng và mở lại 328 tài nguyên qua HTTP cục bộ.
- Chưa đo FPS, bộ nhớ hay âm thanh trên iPhone và Windows thật. Chưa chơi liên tục mọi nhánh nhiệm vụ và mọi tổ hợp trang phục. Đừng suy kết quả thiết bị từ trình duyệt giả lập.

## Visual 09 · phạm vi kỹ thuật đã kiểm

- Bốn khung phối cảnh dựng bằng mã từ 07, sân thử riêng gồm chuyển động phím, đòn trúng, chuyển dạng, cư dân, dị thể thử và so màu skin. Đảo giữ 08. Clip 36 giây 1440 × 810, 864 khung ở 24 fps. Không âm thanh.
- Mã riêng `visual09-bridge.js` thử hợp đồng Q73Rig.render và Q67Art.paint, có fallback skin và loại quái chưa hỗ trợ, có phương án gỡ. `verify-bridge.cjs` kiểm bằng Node Canvas và API giả. Không tự nạp vào game. `film.cjs` kiểm dựng hình, đòn và chuyển động đơn giản của sân mẫu, không thay bài kiểm game thật.
- Bản main b5a7100 không đổi. Bản sao game29 chưa đầy đủ script/assets, không phải clone Git. Chưa xác nhận trình duyệt/điện thoại, save, va chạm hoặc hiệu năng game thật. Cần bản clone thật và chạy bộ kiểm tương ứng ở phần dưới trước tích hợp.

## Màn đảo 08 · Mẫu chuyển động riêng

- `prep.cjs` và `split.cjs` đọc mã dựng 07, giữ tọa độ và tách nền, mắt, bánh răng, tàu và bản đồ che khuất. Dùng lớp Canvas trong suốt để xóa phần thiết bị ở sau dây và mái nhà. Hai mức xem dùng cùng đồng hồ. Mục tiêu 30 hình/giây. Khi đổi thẻ hoặc mở bảng khác, dừng đồng hồ để tránh chạy bù. Với thiết lập giảm chuyển động, bắt đầu ở khung đứng.
- Bản thử dùng 32 bánh răng và 60 người trên 18 tuyến. Bật Z để kiểm người qua cầu, đèn và bóng nước. P dừng hoặc tiếp tục ngay trong kính lúp. Lỗi đã sửa trong mẫu gồm hình tàu bị cắt khi nhân đôi tỉ lệ và nút dừng lấn tên đảo ở chiều ngang 320 px. Kiểm lại hai tàu trong ảnh ghép và khoảng cách tiêu đề khi quay dọc.
- `proof.cjs --all` kiểm bố cục 15 cỡ bằng Node Canvas, vùng bấm tối thiểu 44 px. `verify.cjs` mô phỏng giờ, dừng và mở lại, đổi thẻ, giảm chuyển động, xem gần, phím, kéo, chụm, kho, sân 05 và đối chiếu ảnh. Phim dùng cùng mã vẽ, 480 khung ở 24 hình/giây. Chưa đo hiệu năng, giải mã hình hoặc xác nhận cử chỉ trên trình duyệt và điện thoại thật. Cần kiểm trước khi tích hợp.

## Màn đảo 07 · Bản thử độc lập

- Khung thiết kế 1600 × 900, xuất tranh 3200 × 1800. Dùng trục không gian cho các mặt nhà, hệ tọa độ riêng của mái và tường, chuyển sang Canvas để tô, kẻ, che lớp và hắt sáng. Góc cố định. Kính lúp phóng to và kéo tranh, không xoay mô hình. Vùng Mắt Xanh ở (826, 356) theo khung thiết kế. Bản so từ 06 vẫn dùng góc cũ.
- Đã dời các dãy nhà chắn đầu cầu trong lúc dựng. Dùng Node và Canvas kiểm 15 khổ từ 320 × 480 đến 2560 × 1080, gồm 390 × 844 và 844 × 390. Kiểm mép đảo, tâm Mắt Xanh và sáu vùng thao tác, tối thiểu 44 × 44, không chồng nhau. Xem cả khung dọc, ngang và toàn cảnh.
- Mô phỏng nút, phím, kéo, chụm hai điểm, lăn chuột, đặt lại, đổi khổ, so ảnh, về đảo, kho và mở lại sân 05. Đối chiếu các tệp nhúng. Chưa thử trình duyệt và cảm ứng thật, hiệu năng, bộ nhớ, vùng khuyết màn hình, di chuyển trong đảo hay đường đi của NPC. Kiểm lại trên PC và điện thoại trước khi cân nhắc tích hợp.
- Xem README trong [gói nguồn riêng](ASSET_REGISTRY.md) để dựng lại. Dùng bản sao. Bản kiểm ở đây chỉ áp dụng cho giao diện xem tranh.

## Màn đảo 06 · Bản thử độc lập

- Dựng khối nhà bằng phép chiếu trực giao. Vẽ tiếp bằng Canvas 2D. Đảo là một góc nhìn cố định, có lớp sáng nhẹ tự tắt khi chọn giảm chuyển động. Không có camera 3D tự do. Bản sân trạm 05 mở riêng trong trang và có điều khiển thị sai chín lớp. Đóng bảng để bỏ trạng thái thử.
- Tệp riêng chứa mã dựng và README. Node 24, @napi-rs/canvas 0.1.100. Chạy `plate.cjs`, `proof.cjs`, `pack.cjs`, `verify.cjs` trong bản sao. Sửa nhãn sát mép dưới ở khung ngang. Kiểm lại vùng bấm tối thiểu 44 × 44, không chồng và không ra ngoài ở 11 khung từ 320 × 480 đến 2560 × 1080. So ảnh tĩnh trên Canvas.
- Mô phỏng mở, thoát và mở lại sân, chuyển kho, so đảo, ẩn giao diện, thay khổ. Đối chiếu dữ liệu nhúng với ảnh, font và HTML sân 05. Kiểm riêng chín lớp, kéo máy, đi và đổi dạng bằng mô phỏng. Giải nén lại gói nguồn, kết xuất được hai PNG và HTML khớp từng byte trong môi trường này. Chưa xác nhận phông, iframe, bàn phím, tay chạm, hiệu năng hoặc vùng khuyết màn hình trên trình duyệt thật. Cần thử PC và điện thoại dọc ngang. Không thử bằng hồ sơ thật.

## Thử chuyển động 04 · Riêng tư, chờ duyệt

- Chỉ trong trang HTML độc lập, nạp lại đúng ảnh Duy và `nb3.js`, điều chỉnh bản sao `rig73.js` theo [mốc khớp 04](CHARACTER_BIBLE.md). Đặt `height` ở `Q73Rig.draw` theo đúng tỉ lệ 75 × 175 / 172 khi mặc giáp. Lúc nghỉ, điểm neo ngang của quái trên khung 400 là 109. Giữ tỉ lệ ảnh và cùng đường đế. PNG 04 khác 03 ở 71.430 điểm trong vùng vai, không đổi điểm nào ngoài vùng đó.
- Dùng cùng quãng đường để tính pha. Tốc độ chạy đối chiếu 204 đơn vị/giây, sải trọn 79,56. Chuyển dạng lúc pha 0,5 và 0,25. Hai giới hạn đoạn tay 64 và 61 trước khi cộng tầm với. Né 0,2 giây. Nhảy theo `248t − 290t²` trước chiếu. Chuỗi ba đòn 10, 10 và 11 nhịp ở 30 Hz, chạm sau 2, 2 và 3 nhịp tính từ đầu mỗi đòn. Bao tập và phản hồi va chạm dựng theo thời gian. Không suy ra sát thương hay tầm trúng thật từ phim.
- Lớp cảnh thử lấy lại từ sân trạm, dựng bằng Canvas. Phim 1280 × 720, 60 fps, 1.200 khung, không âm thanh. Giây 0–11 là diễn tiến thường, 11–20 phát cận cảnh nửa tốc độ từ mốc 2,8 tới 7,3 giây của lượt gốc. Trong HTML dùng Dừng, Duy, Quái, Toàn sân, Cận và nút ±1 để so tại cùng thời điểm.
- Đã kiểm hàm tạo tư thế, tính liên tục tại hai lần đổi dạng, ba mốc chạm, nút đổi dạng, tua, chọn góc, phát lại bằng Node, Canvas và mô phỏng sự kiện. So ảnh từ phim đã giải mã. Chưa kiểm trình duyệt, điện thoại, va chạm, hồ sơ, HUD hay hiệu năng bản chơi. Bản thử so cùng tốc độ ở hai dạng, tránh suy ra thay đổi tốc độ game. Nếu duyệt, kiểm cả nhánh tỉ lệ gốc bên dưới trên một bản tách riêng.

## Phép đo dáng 03 · Lưu lịch sử, chiều cao đã đổi theo D10

Ở mốc `b5a7100`, `ti-le999.js` dùng hai mốc đứng riêng cho Duy. Dòng `original:[75,84]` giữ dáng quái ở 84. `rig73.js` cũng có chiều cao mặc định riêng. Khi được duyệt, truy từ `district25.js` qua `Q73Rig.render`, kiểm thêm nhánh giảm chuyển động, `Duy24` và hàm bọc `actor57`. Đo lại trước khi sửa hệ số để tránh nhân tỉ lệ hai lần hoặc thu nhỏ cả skin khác. Không thay một PNG trực tiếp.

Phép đo riêng đã chạy bằng Canvas. Bỏ lề dọc theo hàng có ít nhất hai pixel với alpha trên 60. Thu đều theo chiều cao, đặt đế chung, vẽ lại ở 514 và 75. Ở khung kiểm có 10 px đệm trên, cả hai cùng chiếm hàng 10–523 và 10–84 tương ứng. So từng điểm lớp đầu tới đường cắt mép khăn với nguồn 02 được 0 điểm sai khác. Chưa chạy `tests/ti-le999.cjs` trên game. Máy thử không có Chromium thực thi được, mã chạy vẫn nguyên.


## Đường chạy

| Khu vực | Cần đối chiếu |
|---|---|
| Mở game | [Trang gốc](../index.html) dùng cơ sở ./choi/. [Trang 98](../98/index.html) dùng ../choi/. [Trang choi](../choi/index.html) chuyển về 98. [release98.cjs](../tools/release98.cjs) ghi lại bản sao của trang gốc. Chỉ chạy khi có thay đổi trang vào và xem diff trước khi lưu. |
| Mô phỏng và hình | [game.js](../choi/game.js) có bước 1/60 giây. [district25.js](../choi/district25.js) chiếu X/Y/Z lên Canvas. [khoi444.js](../choi/khoi444.js) dựng khối phố. [rig73.js](../choi/rig73.js), [nb3.js](../choi/nb3.js) và [ti-le999.js](../choi/ti-le999.js) tham gia tư thế và tỉ lệ. Đọc theo thứ tự nạp vì hàm có thể được bọc lại. |
| Lưu | [mua98.js](../choi/mua98.js) dùng tiền tố q98/ cho bộ nhớ cục bộ và phiên. [taikhoan77.js](../choi/taikhoan77.js) xử lý hồ sơ. Không thay tiền tố, xóa kho hoặc thử nhập lên hồ sơ thật. |
| Ngoại tuyến | [Trang cài](../tai/index.html), [danh sách](../tai/files.json), [trình tải](../tai/install.js), [worker](../sw444.js). Kiểm cả tải mới và chuyển phiên bản. Thư mục dist và tests/smoke.cjs thuộc luồng cũ. |

## Windows · chỉ khi muốn kiểm thử tại máy

1. Cứ chơi ở đường dẫn quen thuộc trong Cốc Cốc. Khi cần sao lưu, vào **Cài đặt → Mã chuyển máy**, xuất tệp hoặc chép mã, cất riêng. Tránh nhập ngược vào hồ sơ thật vì có thể thay tiến độ. Không gửi mã lưu lên GitHub.
2. Người kiểm thử dùng một bản sao riêng của kho và hồ sơ trình duyệt thử. Kiểm tên nhánh trong GitHub Desktop hoặc PowerShell. Không dùng thư mục đang chơi. Nếu dùng bản ZIP, giải nén trước, đối chiếu tên nhánh trên trang tải. Lệnh Git cần bản clone.
3. Mở PowerShell ở thư mục chứa index.html. Nếu máy đã có Python 3 với trình chạy py, dùng lệnh dưới rồi giữ cửa sổ mở.

```powershell
py -3 -m http.server 8044 --bind 127.0.0.1
```

4. Mở [bản khách cục bộ](http://127.0.0.1:8044/98/?khach=1) hoặc [trang cài cục bộ](http://127.0.0.1:8044/tai/). Đóng bằng Ctrl+C trong PowerShell. Địa chỉ cục bộ không tự mang tiến trình từ GitHub Pages. Khi so hai nhánh, dùng hai cổng hoặc hồ sơ riêng để tránh lẫn bộ đệm. Riêng phép thử nâng cấp phải dùng cùng địa chỉ, cổng và hồ sơ giả.
5. Nếu không muốn chạy lệnh, chỉ cần gửi ảnh/clip từ bản chơi hiện tại. Việc chuẩn bị công cụ phát triển thuộc người kiểm thử.

## Kiểm thử theo phần thay đổi

| Phạm vi | Bài kiểm tra |
|---|---|
| Ngoại tuyến | Trên nhánh [#19](https://github.com/linhkappyy5301-ops/QUAN-444/pull/19), tại bản clone đủ tệp chạy `node tests/offline444.cjs` với Git và Node 24. Phép thử dùng mạng giả. Thử thêm mất mạng thật, mở lại khi ngoại tuyến, tải tiếp, không gian ổ đĩa và âm thanh. |
| Tỉ lệ, skin | `node tests/ti-le999.cjs`, đối chiếu chân, khoảng trống, tỉ lệ khi đánh và đứng. |
| Chiêu và đấu trường | `node tests/tuyet999.cjs`, `node tests/arena999.cjs`. |
| Lưu | `node tests/reset98.cjs` trên hồ sơ giả. Thử xuất và nhập trên hai hồ sơ thử riêng, kiểm tiền, đội, skin, ngày và nhánh luyện. |
| Hình ảnh | Quay cùng kèo ở 1366×768, 390×844 và 844×390. Ghi trình duyệt, hệ điều hành, tỉ lệ hiển thị, thời gian tới lúc điều khiển, thời gian khung hình và lỗi. Xoay ngang → dọc → ngang ba lần. Kiểm vùng chạm sau khi xoay trên điện thoại thật. |

Các bài trình duyệt kể trên cần Playwright và Chromium tương thích. Chưa có bộ phiên bản phụ thuộc được khóa ở gốc kho. Tách phụ thuộc thử nghiệm khỏi mã game. Trước khi gộp, so danh sách tệp, kiểm lại bản gốc, ghi bằng chứng và phương án quay lui. Nếu thử thất bại, bỏ nhánh thử hoặc hoàn tác commit trong nhánh, giữ nguyên tiến trình.
