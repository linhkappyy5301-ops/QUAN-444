# Quận 444 · Bàn giao 21/12/2026 · Visual Remaster 10.3

**10.3 · Bản thử riêng, chờ Duy duyệt.** [Nhánh thử](https://github.com/linhkappyy5301-ops/QUAN-444/tree/codex/visual-remaster-10) nối tiếp cad3c0e của PR #20. Game gốc b5a7100. Không gộp, phát hành hoặc công khai bộ hình và nội dung truyện. Xem [D21–D23](DECISION_LOG.md), [công cụ và cách chạy](CONG-CU-103.md), [kiểm thử](TECHNICAL_BIBLE.md).

1. Dùng **Quan444-10.3-Playtest.zip** của Duy. Giải nén, mở Choi-10.cmd, chọn Chơi ngay. Đọc đủ 11 đoạn hoặc Bỏ qua. Tải lại trang để thử đường còn lại. Máy chủ chỉ nghe ở 127.0.0.1. Mọi tiến trình thử nằm trong RAM. Không nhập thông tin tài khoản. Trang play10.html trong Git chỉ dùng tài sản công khai và không có truyện riêng.
2. **Quan444-10.3-iPhone.mp4** ghép năm đoạn đầu với cảnh 10.2 trên cùng mã hình và chiến đấu. Đội hình trận quay được dàn sẵn để kiểm chiêu. Gói chơi vẫn buộc tuyển người theo luật gốc. So đứng/chạy/hành động ở Trụ sở → Trang phục, đối chiếu chân ở phố. Mẫu Godot, lớp GIMP và sơ đồ Tiled nằm trong ZIP.
3. Đã chấp nhận mẫu đứng Duy, Dũng và Linh. Hoãn thay dàn dân mới. Bản thử giữ xử lý màu chung và dân hiện hành. Duy chưa duyệt toàn bộ chuyển động, chế độ truyện hay phát hành. Kiểm tiếp trên iPhone và Windows thật, thiết bị ít RAM, khu băng và nhịp đổi hướng. Chỉ nối cảnh tiếp theo sau khi kiểm với bản thảo do Duy giữ. Không đưa tình tiết riêng vào tài liệu công khai.

## Mốc 10 đã qua

**Chờ Duy duyệt tổng thể.** Tiếp tục ở [nhánh thử riêng](https://github.com/linhkappyy5301-ops/QUAN-444/tree/codex/visual-remaster-10) trên nền [cad3c0e của PR #20](https://github.com/linhkappyy5301-ops/QUAN-444/commit/cad3c0e446a85f0a5ef75c754e91dc1e8c546b2d), cùng bản chơi 9.9.9d với main b5a7100. Chưa phát hành. Xem [D18–D20](DECISION_LOG.md), [danh mục hình](ASSET_REGISTRY.md) và [kết quả kiểm](TECHNICAL_BIBLE.md).

1. Dùng **Quan444-10-Playtest.zip** riêng để đánh giá mỹ thuật. Giải nén, mở Choi-10.cmd hoặc phục vụ thư mục bằng HTTP cục bộ rồi vào Duy-10.html. Dùng Vãng lai, tải lại trang sẽ mất tiến trình thử. Bản trong kho chỉ có play10.html và hình công khai dự phòng. Không đưa gói đầy đủ, phim hoặc hồ sơ vào Git.
2. Xem **Quan444-10-Review.mp4**. So bìa, đảo, kho, bảng chạy tám mẫu, Vào phố và các trận thử. Bảng chạy là cảnh đối chiếu. Một số màn dùng tình huống và đội hình dựng sẵn để kiểm hình. Giữ lại hệ đánh thật và toàn bộ menu cũ. Duy đã hủy ý tưởng phóng từng vùng làm nút.
3. Kiểm lại trên iPhone thật và máy Windows. Quan sát chân trụ khi đổi hướng, tay áo, tỉ lệ cửa, tên dài, khu băng và thời gian chuyển cảnh. Chạy lại node tests/remaster10.cjs và các bài trình duyệt gốc trước khi tính đến phát hành. Không dùng save người chơi. Đóng trang thử để quay lại game gốc.
4. Tách riêng quyết định phát hành, quyền công bố tư liệu và việc gộp nhánh. Bên dưới là ghi chú lịch sử đến mốc 09.

## Mốc 09 đã qua

**Duy đã duyệt Đảo 08 và Duy/Quái 04 làm hai chuẩn mỹ thuật chung.** Theo [D17 và P09](DECISION_LOG.md), thử nhiều nhóm hình chung trong một lượt duyệt. Mốc 09 là sân thử riêng, không phải bản chơi 9.9.9d đã remaster.

Mở `Quan444-Visual-09.html` và Nhận kèo, chọn 4 khu, WASD, Q đổi dạng, J đánh, Esc về đảo. Có clip riêng `Quan444-Visual-09.mp4`. Gói riêng `Quan444-Nguon-Visual-09.zip` chứa mã vẽ, danh mục 340 hình trong choi/assets và adapter thử hai điểm nối trình vẽ. Bản thử không lưu tiến trình hay cấp thưởng. Chưa kiểm trình duyệt thật.

Kế hoạch khi đó là đối chiếu mẫu qua phản hồi của Duy, lấy bản clone đầy đủ từ main hiện hành, thử trên bản sao riêng với hồ sơ giả và từng trạng thái thực. Bản mã cục bộ ở mốc 09 thiếu một số script và gói assets đầy đủ. Chưa đổi các khu, NPC, dị thể, boss, skin và UI của game thật. Giữ hình riêng ngoài kho công khai. Xem [kết quả kiểm](TECHNICAL_BIBLE.md).

## Mở lại đúng chỗ

1. Đọc [AGENTS.md](../AGENTS.md), [quyết định D06–D17](DECISION_LOG.md), [mỹ thuật](ART_BIBLE.md) và [lộ trình](ROADMAP.md) trên [nhánh bàn giao, PR #20](https://github.com/linhkappyy5301-ops/QUAN-444/pull/20) nếu main chưa có. Kiểm đầu các nhánh và PR mới trước khi sửa.
2. [main b5a7100](https://github.com/linhkappyy5301-ops/QUAN-444/tree/b5a71000f45422a1cb263731cb547904ebf2e55d) mang mốc mã 9.9.9d. Trang vào vẫn ghi 9.9.8. [Ngày thứ 29 cf9fb0a](https://github.com/linhkappyy5301-ops/QUAN-444/tree/cf9fb0a0c7e8b0ee26a0cb681807c37703eb337b) chứa bộ chữ Băng Đỏ 444 v04 và các thử nghiệm riêng. Nhận định “chờ ảnh” ở [phiếu cũ](https://github.com/linhkappyy5301-ops/QUAN-444/blob/cf9fb0a0c7e8b0ee26a0cb681807c37703eb337b/docs/THU-LE-DUY.md) đã được thay bằng mốc này. Chưa gộp hoặc phát hành.
3. Xem `Quan444-So-Dang-04.png` rồi `Quan444-Tram-Radio-04.mp4` trong tệp riêng của Duy. Mở `Quan444-Tram-Radio-04.html` ngoại tuyến. Dừng ở pha chạy hoặc đòn bồi, chọn Duy và Quái để đổi hình tại cùng tư thế. Ảnh `img#new` trong HTML phải khớp [PNG gốc 04](ASSET_REGISTRY.md). Không dùng ảnh tạo trung gian. Không đăng tệp riêng lên kho công khai.

## Đối chiếu nhân vật 04 khi trở lại chuyển động

- So dáng lớn 514 / 523 px, trước camera 75 / 76,30814 đơn vị. Cùng đường đế. Ngoài vùng thay giáp vai, PNG giữ nguyên điểm ảnh từ 03. Xem [bộ khớp thử](CHARACTER_BIBLE.md).
- Phim thử 20 giây. Đổi dạng lúc 3,18 và 9,06 giây ở hai pha bước. Né, nhảy, tiếp đất, ba đòn vào bao tập và chạy sau cột. Từ giây 11 xem cận cảnh ở nửa tốc độ. Đã thử trên Node và Canvas, chưa thử trong bản chơi, HUD, trình duyệt hoặc thiết bị thật. [Chi tiết phép kiểm](TECHNICAL_BIBLE.md).
- Lấy 04 làm chuẩn tạo hình. Chưa chốt tỉ lệ cảnh hay việc ghép vào bản chơi. Nếu cần sửa, giữ đúng phần Duy muốn giữ. Sau khi duyệt, kiểm trong bản chơi tách biệt, so va chạm, nhịp trúng, góc lật và các cỡ màn hình. Dũng và Linh chờ sau phần tổng thể. Ánh sáng sân trạm, skin và phát hành có lượt duyệt riêng.
- [#19](https://github.com/linhkappyy5301-ops/QUAN-444/pull/19) là thử ngoại tuyến chưa gộp. Kiểm trình duyệt và hồ sơ giả riêng. Giữ nguyên [#11](https://github.com/linhkappyy5301-ops/QUAN-444/pull/11), [#8](https://github.com/linhkappyy5301-ops/QUAN-444/pull/8) và mọi công việc khác. Mốc cũ ở [nhật ký](CHANGELOG.md). Muốn quay lại chỉ cần đóng tệp thử, bản chơi và save chưa đổi.
