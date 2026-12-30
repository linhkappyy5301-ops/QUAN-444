# QUẬN 444 — Hứng thú trước, tính năng sau

## Mục tiêu của đợt nâng cấp
Duy không muốn mở game như mở bảng công việc. Giữ các hệ thống đã duyệt và quyền tự do chơi, nhưng bớt quyết định vô nghĩa, làm lựa chọn dễ đọc và đưa bản sắc đồ họa vào trải nghiệm thật. Chưa tự ý đổi lore, rank, giới hạn ngày, điều kiện mở khóa, dữ liệu lưu hoặc giá trị kinh tế.

## Nguồn thiết kế
- [Dave the Diver — trao đổi với game director Jaeho Hwang](https://www.gamedeveloper.com/design/dave-the-diver): các hoạt động đa dạng có ý nghĩa khi cùng phục vụ nhân vật và vòng đời chính; thay đổi nhịp để tránh lặp.
- [Hades — Supergiant FAQ](https://www.supergiantgames.com/blog/hades-faq/): biến thể chuyến đi, kết hợp sức mạnh và tiến triển câu chuyện khiến mỗi lượt có lý do riêng.
- [Slay the Spire — đội Mega Crit](https://www.gamedeveloper.com/game-platforms/road-to-the-igf-mega-crit-games-i-slay-the-spire-i-): ít lựa chọn nhưng mỗi lựa chọn có khác biệt, thưởng cho thử nghiệm tổ hợp thay vì một đường tối ưu duy nhất.
- [Interesting Decisions — GDC](https://www.gdcvault.com/play/1015756/Interesting): lựa chọn cần thông tin và phản hồi đủ để người chơi thấy hệ quả.

## Ưu tiên trải nghiệm
1. Vào trò chơi: ngay một nút nổi bật, mục tiêu trong một câu. Không biến Duy thành người đọc hướng dẫn.
2. Trong phố: cho người chơi muốn đi dạo, tò mò vì cảnh vật và dị thể; các công việc chỉ xuất hiện khi phù hợp. Không bắt chạy checklist.
3. Đi săn: gặp tình huống khác nhau, đường an toàn và đường thử thách có ích nối tiếp nhau, kết quả cho thấy lựa chọn đáng giá.
4. Quay về: thấy cái đã kiếm được dùng ở đâu, hoặc có thể làm gì tiếp. Người chơi có thể nghỉ, đổi hoạt động hay đi một chuyến nữa.
5. Art: ưu tiên tài sản đã duyệt 14+, Đảo 08, Quái Lê Duy; texture giấy, ánh sáng retro, phân lớp cảnh vật, accent neon chọn lọc. Không tăng hiệu ứng đến mức che nhân vật. Không thay thế model đã duyệt bằng hình cũ hoặc art AI chung chung.

## Tiêu chí kiểm mỗi bản
- Mở từ link thật; kiểm khách mới và hồ sơ đang có, tách dữ liệu kiểm thử.
- 390×844 và 844×390: nút chính thấy được; không cuộn ngang, không đè đầu nhân vật, chữ điều khiển đọc được, đóng cửa sổ quay về đúng nơi.
- Một vòng chơi thật: vào → nhận kèo → chọn đội → đánh → lựa chọn có hệ quả → kết quả → đi tiếp. Kiểm đúng trạng thái skill, lưu, xu/tiêu bản và không thưởng hai lần. Art phải so với khung đã duyệt, không chỉ nhìn test logic.
- Một vòng phố thật: chọn hoặc giữ nhân vật, đến hoạt động, quay về đúng nhân vật; kiểm pet, di chuyển và audio.
- Trước phát hành: so sánh A (main) và B (candidate) cùng thiết bị/cùng hồ sơ thử. Ghi số thao tác từ mở game đến hành động, thời gian tới quyết định thực, nút thừa, lỗi/tràn chữ và hiện tượng tụt khung hình. Báo riêng thông số đo được và cảm nhận.
- Test người thật: cho vài người lần đầu chơi 10 phút mà không hướng dẫn miệng. Hỏi họ có muốn đi tiếp không, lúc nào thấy chán, họ nhớ điều bất ngờ gì. Không giả định nhiều tính năng hoặc nhiều test pass chứng minh game vui; hoàn thiện khi phản hồi thực tốt hơn. Không gửi dữ liệu người chơi lên dịch vụ ngoài trong đợt này.
