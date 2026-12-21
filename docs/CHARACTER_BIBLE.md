# Nhân vật · mốc đối chiếu trong game

## Bộ ba · mẫu đã duyệt 10.2

Trong bản so đứng 10.3, lấy Lê Duy người làm 100%, Khứa Dũng 93,3%, Phương Linh 96%. Đây là tỉ lệ trình bày. Đế giày chung một đường. Không nhân các hệ số này lần nữa vào ti-le999.js. Giữ Duy 1,72 m và dạng Quái 04 khoảng 1,75 m kể cả giáp. Tạm dừng thay tạo hình cư dân theo [D21–D22](DECISION_LOG.md).

Thứ tự và tỉ lệ dưới đây theo [ti-le999.js](../choi/ti-le999.js). Đây là hệ số vẽ so với Duy dạng người. Không suy ra chiều cao thật từ số điểm ảnh.

| Vị trí trong bảng | Nhân vật | Tỉ lệ | Dấu hiệu kiểm trên màn hình |
|---|---|---:|---|
| 0 | Lê Duy | 1 | Dạng người có kính và khăn cam. Tách rõ dạng người, dạng Quái và skin. Kiểm sống kính xanh, cần quặp và hướng thiết bị khi lật. Không có chấm đỏ. |
| 1 | Khứa Dũng | 0,933 | Máy ảnh, tông vàng nâu. Kiểm tay cầm và khoảnh khắc chụp. |
| 2 | Phương Linh | 0,96 | Cung và tinh thể xanh nhạt. Kiểm hướng kéo cung và vùng đóng băng. |
| 3 | Thiện Tori | 0,977 | Phi dao, hướng chuyển động và dấu hiệu trước khi lao. Tỉ lệ chờ duyệt. |
| 4 | Lâm Di Khang | 0,988 | Đèn và đàn thiêu thân. Tỉ lệ chờ duyệt. |
| 5 | Dacol | 1 | Đọc đường viền nhân vật trên nền tối. Tỉ lệ chờ duyệt. |

![Dải tư thế có trong thư mục game](../choi/assets/motion/duy-nguoi-attack.png)

Dải trên là một tệp trong bản game. Kiểm tra đúng hàm vẽ và trang phục trước khi quy một tư thế trên màn hình cho tệp này. Trong [thư mục duyệt](../art-reference/motion-review/README.md) có một tệp cùng tên với bố cục khác. Không thay thế trực tiếp.

**Phiếu duyệt một tạo hình** cần ghi nhân vật, dạng, skin, hướng, động tác, mã ảnh chính thức, điểm nhận diện phải giữ, phần cho phép sửa, khung chạm đất và khung ra đòn. So dáng gốc với skin ở cùng khoảng cách camera. Kiểm riêng khi quay sang trái và phải.

## CHAR-001-Q · Duy quái · mẫu 04

Mốc mã [b5a7100](https://github.com/linhkappyy5301-ops/QUAN-444/tree/b5a71000f45422a1cb263731cb547904ebf2e55d). Ảnh gốc là `choi/assets/human-idle.png`. Mẫu 04 giữ đầu 02 và trang phục chibi 03, thay vai bằng giáp sắt thường. Độ chênh 3 cm đến từ yêu cầu của Duy. Mốc vẽ là chiều cao từ đỉnh tới đế ở thế đứng. Giữ tỉ lệ hai trục.

| Mốc | Dạng người gốc | Quái trong game | Quái thử 04 |
|---|---:|---:|---:|
| Chiều cao trước camera | 75 | 84 | 75 × 175 / 172 |
| Cổ trên khung cao 400 | 120 | 169 | 122 |
| Vai / khuỷu / cổ tay | 166 / 218 / 264 | 197 / 238 / 281 | 161 / 211 / 250 |
| Đai / gối / đế | 249 / 331 / 400 | 251 / 324 / 400 | 242 / 312–313 / 400 |

Đường cắt và tâm khớp của 04 nằm trong đoạn thử riêng. Pha bước và độ dài sải theo chuyển động Duy. Kiểm hướng lật, độ hở giáp khi đánh, độ trượt chân, ảnh đứng khi giảm chuyển động, đường vẽ dự phòng và skin cũ trước khi ghép. Giữ tầm đánh, khung trúng và va chạm. [Mã cũ bị trùng với Phương Linh](ASSET_REGISTRY.md) chỉ dùng để tra lịch sử.
