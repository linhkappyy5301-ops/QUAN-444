# Ghép vào game

Hướng dẫn từng bước cho ChatGPT: `GHEP-CHATGPT.md`. Trang này là phần tra cứu.

Bản thử chưa nối với game. Chưa đọc, chưa ghi save thật. QUÁI! Team làm phần nối.

## Cách nhúng gợi ý

Mở `index.html` trong một khung riêng ở đường dẫn riêng. Bản thử lưu ở khóa `q444-card-prototype-v1`, không đụng khóa `qt444-*` của game.

## Dữ liệu cần game đưa vào

Mẫu: `du-lieu-mau.json`. Hàm nhận: `TBC.moKho(...)` trong `src/kho.js`.

| Cần | Vào | Ghi chú |
|---|---|---|
| Xu | `xu` | Game đang giữ ở `LD.coins` |
| Tiêu bản, Giấy ảnh, Hóa chất | `tieu`, `giay`, `hoa` | Giấy ảnh và Hóa chất chưa có trong game |
| Trang phục đang có | `skin` | Mã dạng `duy:qua-tai`, `linh:hoa`, `dung:long` là mã TẠM |
| Trận hạng A xong | `ghiTran({id,nguoi,hang,ket,thamGia})` | Gọi một lần mỗi trận. Trùng `id` không cộng thêm |

## Trừ tiền an toàn

`cheTao(ma,id)`: phía gọi tạo `ma` một lần rồi giữ nguyên khi gửi lại. Mã đã xử lý thì trả kết quả cũ, không trừ thêm. Khi nối thật, phần trừ Xu và cộng thẻ phải nằm trong cùng một lần ghi save của game.

## Trận đấu

- `TBC.taoTran(boA, boB, hat)` trả trạng thái JSON. `TBC.di(s, viec)` trả `{s, e}`: trạng thái mới và danh sách sự kiện để diễn.
- Cùng bộ, cùng hạt, cùng nước đi thì ra cùng trận. Lưu `{boA, boB, hat, cacNuoc}` là xem lại được.
- `TBC.hopLe(s)` cho mọi nước hợp lệ. `TBC.nghi(s, muc, rnd)` là bot.
- Kết quả: `s.xong` là 0, 1 hoặc `"hoa"`.

## Thẻ giấy

Mỗi hồ sơ có `id` cố định và `ma` tạm `TBC-001`… cùng số luật `luat: 3`. Khi có mã thật thì thay `ma`, đừng đổi `id`. `in-the.html` xuất mặt trước 63 × 88 mm, chưa có lề cắt, chưa có mặt sau dàn trang. Đừng gửi in.

## Duy cần chốt

1. Trận A tính thế nào cho nhân vật chỉ hỗ trợ? Tạm: tham gia từ 30%. Trận S có tính không?
2. Trận A đánh trước khi có tính năng này có được cộng bù không?
3. Tên lá, tên kỹ thuật, tên dạng, tên ba đối thủ.
4. Giá Xu, Giấy ảnh, Hóa chất.
5. Game đã có một kiểu đấu thẻ trong `11/choi/q444-rules.js`. Giữ song song hay thay?
6. Khứa Dũng tiến hóa ở 14.3.9 có hai kiểu hình. Dùng kiểu nào?
7. Hình Linh và Dũng cho lá và cho sân.
