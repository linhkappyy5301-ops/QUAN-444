# Game hiện hữu · các luồng cần bảo toàn

| Luồng | Kiểm tra khi thay đổi |
|---|---|
| Chơi ngay, đảo và hoạt động theo ngày | Hồ sơ cũ quay lại đúng trạng thái. Không mất thêm lượt vì xem một màn hình hay xoay máy. |
| PvE → Nhận kèo → hồ sơ → vào trận | Phần giới thiệu nêu rõ mục tiêu và địa điểm. Hạng kèo và hạng đội có ý nghĩa riêng. Ghi lại kèo đã bốc để so cùng tình huống. |
| Qua ải, chọn lộ trình, thưởng và về trụ sở | Thử cả thắng và thua trên hồ sơ giả. Không nhận thưởng hai lần sau tải lại. Giữ các hoạt động luyện, đội và skin. |
| Chiến đấu 2.5D | Thử người mới chỉ có Duy, đội đã mở thêm hỗ trợ, tiến hóa và đổi skin. Kiểm nhịp lấy đà, chạm đòn, hồi thế, né và dấu hiệu nguy hiểm. |
| Luyện chiêu, Tốc chiến và Ban phước | Đối chiếu mốc 3 và 5, cách giữ nhánh cũ và phạm vi áp dụng. Đổi hình không đổi sát thương hay thời gian trúng đòn. |
| Đấu trường | Mã hiện tại ghép đối thủ do máy điều khiển. Kiểm đóng/mở, chọn đội, thắng, thua và trở về. Tránh hứa hẹn ghép người thật. |
| Tiêu bản, thẻ, nhạc và các chế độ phụ | Giữ lối vào đang có. Kiểm không che HUD, không chồng âm khi đổi màn và không làm mất vật phẩm. |

Mốc quan sát trực tiếp ở [bàn giao](HANDOVER.md). Bảng trên là phạm vi cần kiểm tra. Chưa có kết quả chơi trọn mọi luồng. Mọi thay đổi về cân bằng và điều kiện mở khóa cần quyết định riêng.
