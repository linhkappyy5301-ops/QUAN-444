# Quận 444 · Bàn giao 21/12/2026 · Quái! Lê Duy 04

**Duy đã duyệt thiết kế Quái! Lê Duy 04.** Giữ Duy thường 1m72 và quái giáp vai sắt 1m75. Duy còn lưu ý về tỉ lệ trong demo. Cần làm rõ phần đó trước khi sửa hình. Trạm Radio là sân thử chuyển động. Chưa tích hợp vào game.

## Mở lại đúng chỗ

1. Đọc [AGENTS.md](../AGENTS.md), [quyết định D06–D12](DECISION_LOG.md), [mỹ thuật](ART_BIBLE.md) và [lộ trình](ROADMAP.md) trên [nhánh bàn giao, PR #20](https://github.com/linhkappyy5301-ops/QUAN-444/pull/20) nếu main chưa có. Kiểm đầu các nhánh và PR mới trước khi sửa.
2. [main b5a7100](https://github.com/linhkappyy5301-ops/QUAN-444/tree/b5a71000f45422a1cb263731cb547904ebf2e55d) mang mốc mã 9.9.9d. Trang vào vẫn ghi 9.9.8. [Ngày thứ 29 cf9fb0a](https://github.com/linhkappyy5301-ops/QUAN-444/tree/cf9fb0a0c7e8b0ee26a0cb681807c37703eb337b) chứa bộ chữ Băng Đỏ 444 v04 và các thử nghiệm riêng. Nhận định “chờ ảnh” ở [phiếu cũ](https://github.com/linhkappyy5301-ops/QUAN-444/blob/cf9fb0a0c7e8b0ee26a0cb681807c37703eb337b/docs/THU-LE-DUY.md) đã được thay bằng mốc này. Chưa gộp hoặc phát hành.
3. Xem `Quan444-So-Dang-04.png` rồi `Quan444-Tram-Radio-04.mp4` trong tệp riêng của Duy. Mở `Quan444-Tram-Radio-04.html` ngoại tuyến. Dừng ở pha chạy hoặc đòn bồi, chọn Duy và Quái để đổi hình tại cùng tư thế. Ảnh `img#new` trong HTML phải khớp [PNG gốc 04](ASSET_REGISTRY.md). Không dùng ảnh tạo trung gian. Không đăng tệp riêng lên kho công khai.

## Kết quả và việc kế tiếp

- So dáng lớn 514 / 523 px, trước camera 75 / 76,30814 đơn vị. Cùng đường đế. Ngoài vùng thay giáp vai, PNG giữ nguyên điểm ảnh từ 03. Xem [bộ khớp thử](CHARACTER_BIBLE.md).
- Phim thử 20 giây. Đổi dạng lúc 3,18 và 9,06 giây ở hai pha bước. Né, nhảy, tiếp đất, ba đòn vào bao tập và chạy sau cột. Từ giây 11 xem cận cảnh ở nửa tốc độ. Đã thử trên Node và Canvas, chưa thử trong bản chơi, HUD, trình duyệt hoặc thiết bị thật. [Chi tiết phép kiểm](TECHNICAL_BIBLE.md).
- Lấy 04 làm chuẩn tạo hình. Chưa chốt tỉ lệ cảnh hay việc ghép vào bản chơi. Nếu cần sửa, giữ đúng phần Duy muốn giữ. Sau khi duyệt, kiểm trong bản chơi tách biệt, so va chạm, nhịp trúng, góc lật và các cỡ màn hình. Mẫu nhân vật kế tiếp là Dũng rồi Linh. Ánh sáng sân trạm, skin và phát hành có lượt duyệt riêng.
- [#19](https://github.com/linhkappyy5301-ops/QUAN-444/pull/19) là thử ngoại tuyến chưa gộp. Kiểm trình duyệt và hồ sơ giả riêng. Giữ nguyên [#11](https://github.com/linhkappyy5301-ops/QUAN-444/pull/11), [#8](https://github.com/linhkappyy5301-ops/QUAN-444/pull/8) và mọi công việc khác. Mốc cũ ở [nhật ký](CHANGELOG.md). Muốn quay lại chỉ cần đóng tệp thử, bản chơi và save chưa đổi.
