# QUẬN 444: việc còn lại trước khi xuất bản

Danh sách này dành cho ChatGPT. Phần mã đã được rà ngày 25/12/2026. Những việc dưới đây cần tranh mới, chữ viết hoặc quyết định của chủ dự án. Nhờ mỗi lần **một món**, gửi file gốc lại cho Claude để gắn vô game.

Đọc `README.md` cùng thư mục trước: có Luật nét và hình mẫu.

## A. Bắt buộc, thiếu thì chưa đăng được

1. **Biểu tượng ứng dụng.** Hiện chỉ có một tấm 320 px dùng tạm từ mặt Duy.
   > Vẽ biểu tượng ứng dụng QUẬN 444 theo nét chuẩn, vuông 1024 x 1024, không chữ, không bo góc. Hình chính nằm gọn trong vòng tròn 80% ở giữa để không bị cắt. Nhìn rõ khi thu còn 48 px.

2. **Tranh bìa.** Hiện dùng ảnh chụp menu.
   > Vẽ tranh bìa QUẬN 444: Mắt Xanh khổng lồ trên đảo máy, Duy, Linh và Dũng đứng nhỏ phía trước, tàu cá bay trước trăng. Theo nét chuẩn, không chữ. Cần hai cỡ, cùng bố cục: 1920 x 1080 và 630 x 500.

3. **Chữ giới thiệu.**
   > Viết phần giới thiệu game QUẬN 444 bằng tiếng Việt và tiếng Anh: một câu dưới 80 ký tự, một đoạn dưới 500 ký tự, năm gạch đầu dòng về điểm riêng. Thật, không phóng đại. Không so với game khác. Không kể đoạn kết.

4. **Trang quyền riêng tư và ghi công.** Game lưu mọi thứ trên máy người chơi, không gửi về đâu. Phần tài khoản có ô nhập email, email đó chỉ nằm trên máy.
   > Viết trang quyền riêng tư ngắn bằng tiếng Việt và tiếng Anh theo đúng hai ý trên. Viết thêm trang ghi công cho: nhạc QUÁI! lêDUY, các phông chữ giấy phép OFL (xem `11/choi/assets/font-license-*.txt`), Real-ESRGAN (BSD-3).

## B. Nhìn chưa chuyên nghiệp, cần tranh mới

Bảy món trong `README.md`, theo thứ tự ở đó. Hai món đầu (Bà Tư, cư dân) quan trọng nhất.

## C. Chủ dự án phải tự quyết

1. **Bản quyền nhạc.** Xác nhận các bài trong `11/choi/nhac/` đều được phép phát hành kèm game, kể cả phần của khách mời và người làm beat.
2. **Các con số thưởng.** Bảng thưởng theo ngày, tiền kèo và độ khó vẫn là số đề xuất, chưa ai chốt.
3. **Tên và hình chưa duyệt.** Các trùm và cốt truyện "Âm Bản", "ĐĨA 444", món đồ bọc vải (tên tạm Mầm Sống).
4. **Phông chữ.** Ba phông `ButDe444`, `DeMoc16`, `VietMoc16` không ghi nguồn bên trong file. Xác nhận ai làm và được dùng thương mại.
5. **Độ tuổi.** Game có máu, quái và cảnh người mất tích. Nên khai 13+ hoặc 16+ khi đăng.

## D. Phải thử trên máy thật

Máy kiểm của Claude không có iPhone. Mỗi máy chơi 20 phút: 6 khu liền nhau, một trận trùm, một cảnh truyện, xoay ngang rồi dọc, tắt màn hình rồi mở lại.

- iPhone đời cũ (cỡ iPhone 11) và đời mới
- một máy Android tầm trung
- máy tính với Chrome và Safari

Ghi lại: màn nào giật, có tự nạp lại trang không, có mất tiếng không.

## E. Đã kiểm, không cần làm lại

- Máy tự bấm ngẫu nhiên khoảng 9 phút ở màn dọc và ngang, qua hơn 40 màn: không có lỗi.
- 14 bài kiểm tra tự động đều qua (`bash tests/chay.sh`).
- Ngoài trận, các màn đã đo đều đạt 55 đến 60 khung hình một giây trên máy thử không có card đồ họa.
