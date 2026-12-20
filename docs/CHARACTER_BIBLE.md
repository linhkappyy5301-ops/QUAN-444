# Nhân vật · mốc đối chiếu trong game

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

## CHAR-003 · Duy quái · bản 03 · nguyên bản · đứng nhìn phải

Duyệt hình tĩnh. Mã nguồn của mốc đo là [b5a7100](https://github.com/linhkappyy5301-ops/QUAN-444/tree/b5a71000f45422a1cb263731cb547904ebf2e55d). Duy gốc lấy từ `choi/assets/human-idle.png`. Mẫu quái lấy đầu 02 và thân vẽ theo tư thế đứng chibi. So lên cùng mặt sàn, giữ tỉ lệ cả hai trục. Đây là chuẩn cho bản duyệt, chưa thay rig.

| Mốc | Dạng người gốc | Quái cũ | Mục tiêu 03 |
|---|---:|---:|---|
| Chiều cao hiển thị trước zoom | 75 | 84 | 75 từ đỉnh gai tới đế |
| Cổ ở hệ cao 400 | 120 | 169 | Dùng bộ khớp người làm gốc |
| Vai / khuỷu / cổ tay | 166 / 218 / 264 | 197 / 238 / 281 | Đăng ký lại tay áo, giáp và găng |
| Đai / gối / đế | 249 / 331 / 400 | 251 / 324 / 400 | Kiểm khớp bên dưới đai và ốp gối |

Đầu, chiều cao và chân trụ là ba phép kiểm riêng. Đai và ốp gối mẫu 03 nhìn cao hơn mốc người. Chưa có bằng chứng hai bộ khớp trùng khi chạy. Chờ duyệt trước khi cắt lớp. Tới lượt thử chuyển động, giữ pha bước, tầm đánh, khung trúng và va chạm. Kiểm cả hướng lật, ảnh đứng khi giảm chuyển động, đường vẽ dự phòng và skin cũ.
