# Gửi ChatGPT 6.3: ghép TIÊU BẢN CHIẾN vào QUẬN 444

Dán nguyên trang này vào ChatGPT. Chủ dự án là Duy. Trả lời Duy bằng tiếng Việt, ngắn, không thuật ngữ.

## Lấy ở đâu

- Kho: https://github.com/linhkappyy5301-ops/quan-444
- Nhánh: `claude/dau-u-di-the`
- Thư mục: https://github.com/linhkappyy5301-ops/quan-444/tree/claude/dau-u-di-the/prototypes/tieu-ban-chien
- Tách ra từ `main` ở `1080d40` (game 14.3.9). Nhánh chỉ thêm thư mục này, không sửa file nào của game.

Đọc theo thứ tự: `CLAUDE.md` ở gốc kho (luật nhà), `README.md`, `LUAT.md`, `GHEP.md`, `KIEM-KE.md`.

## Luật không được phá

1. Không push hay merge vào `main` khi Duy chưa đồng ý cho đúng lần đó. `main` là game đang chạy.
2. Làm trên nhánh mới tách từ `main` MỚI NHẤT, ví dụ `chatgpt/ghep-tieu-ban-chien`. Không ghi đè nhánh `claude/*`.
3. Không đổi luật, chỉ số, chữ trên bài, tranh, nhạc trong lúc ghép. Thấy cần đổi thì hỏi Duy.
4. Không dựng lại giao diện. Không thay hình thật bằng hình tạm. Linh và Dũng để nguyên "CHỜ HÌNH DUYỆT".
5. Không xóa save. Không đụng khóa `qt444-*`, `q444-*` có sẵn, trừ đúng các chỗ ghi ở Bước 2.
6. Tên viết đúng `QUÁI! lêDUY`.

## Bước 1: cho vào game, chưa nối dữ liệu

Làm xong bước này, cho Duy chơi thử rồi mới sang Bước 2.

1. Chép `index.html`, `style.css`, `src/`, `asset/` vào thư mục mới `11/tieu-ban-chien/`. Không chép `ve/`, `tests/`, `ra/`.
2. Đây là trang độc lập, đường dẫn tương đối. KHÔNG gộp vào `11/choi/gom-*`, không thêm vào `tools/gom.py`: tên biến và CSS của nó sẽ đụng game.
3. Thêm một nút mở `/11/tieu-ban-chien/` trong menu của game. Sửa `11/goc.html` hoặc file nguồn trong `11/choi`, rồi chạy `python3 tools/gom.py`. Không sửa tay `11/index.html`, `11/dau-di-ban.html`, `gom-*`.
4. Trước khi rời trang game phải lưu bằng `ldSave()`. Hàm này trả `false` khi ghi hỏng, lúc đó báo người chơi và đừng chuyển trang.
5. Trong bản thẻ bài, thêm nút "Về Quận 444" ở `trangChu()` trong `src/ui.js`, dẫn về `/11/`.

Bản thẻ bài lưu riêng ở khóa `q444-card-prototype-v1`. Ở bước này Xu trong đó vẫn là Xu giả, phải ghi rõ trên màn hình.

## Bước 2: nối Xu, Tiêu bản, trận hạng A

Chỉ làm sau khi Duy trả lời các câu ở cuối trang.

**Chỗ đọc và ghi trong game** (đã xem ở 14.3.9, kiểm lại trên bản mới nhất):

| Thứ | Ở game | Ở thẻ bài |
|---|---|---|
| Xu | `LD.coins`, ghi bằng `ldSave()`, file `11/choi/living.js` | `xu` |
| Xong một hợp đồng | `ldComplete(win)` trong `living.js`. Thắng thật khi nhánh `ok&&ldAccepted` chạy | `ghiTran({id,nguoi,hang,ket,thamGia})` |
| Hạng hợp đồng | `ldContract.rank`, cần đúng `'A'` | `hang:'A'` |
| Trang phục | chưa đối chiếu được mã, phải tự tra | `skin`: `duy:qua-tai`, `linh:hoa`, `dung:long` là mã tạm |
| Tiêu bản, Giấy ảnh, Hóa chất | chưa có ô riêng, Duy phải quyết | `tieu`, `giay`, `hoa` |

**Coi chừng tên khóa.** `/11/` lưu qua lớp đệm `mvs-10.25/` (`11/choi/v10-preview.js`), nên khóa thật trong trình duyệt là `mvs-10.25/qt444-living-v1`. Trang thẻ bài không có lớp đệm đó. Đừng để nó tự ghi thẳng vào save của game.

**Cách nối an toàn:** thẻ bài ghi yêu cầu có mã vào hộp thư riêng, game mới là bên trừ và cộng.

1. Thẻ bài ghi `{id, xu, mon}` vào khóa mới `q444-the-hop-thu-v1`.
2. Khi vào lại `/11/`, game đọc hộp thư. Yêu cầu nào `id` đã xử lý thì bỏ qua. Chưa xử lý thì đổi `LD.coins`, ghi `id` vào `LD` rồi gọi `ldSave()` MỘT lần.
3. `ldSave()` thành công mới đánh dấu xong. Mẫu có sẵn: `LD.receipt80` trong `11/choi/life72.js`, hàm `post()`.
4. Không cho Xu âm, không cộng hai lần khi tải lại trang.

**Mã trận:** mỗi hợp đồng cần một mã không trùng, tạo lúc nhận hợp đồng và lưu cùng save. Đừng lấy tên hợp đồng làm mã.

## Hàm có sẵn

- `TBC.taoTran(boA, boB, hat)`: mở trận. Cùng hạt giống và cùng nước đi thì ra cùng trận.
- `TBC.hopLe(s)`: mọi nước đi được. `TBC.di(s, nuoc)`: trả `{s, e}`, trạng thái mới và sự kiện để diễn.
- `TBC.nghi(s, muc, rnd)`: bot. `s.xong`: `null`, `0`, `1` hoặc `"hoa"`.
- `TBC.moKho(localStorage)`: sổ thẻ, có `cheTao`, `ghiTran`, `mua`, `thuong`. Cái nào cũng nhận mã để chống trừ hai lần.
- `du-lieu-mau.json`: dữ liệu mẫu và một trận chép đủ nước đi.

## Kiểm trước khi báo xong

```
bash tests/chay.sh
node prototypes/tieu-ban-chien/tests/luat.cjs
node prototypes/tieu-ban-chien/tests/kho.cjs
PLAYWRIGHT=… CHROMIUM=… TRANG=<địa chỉ trang đã ghép> node prototypes/tieu-ban-chien/tests/giao-dien.cjs
```

Lúc giao: luật đạt 20, kho đạt 16, giao diện đạt 21. Tự kiểm thêm:

- Vào thẻ bài rồi quay ra, save game còn nguyên.
- Tải lại trang giữa trận thẻ, chơi tiếp đúng ván.
- Bước 2: gửi cùng một yêu cầu ba lần, Xu chỉ đổi một lần.
- iPhone thật, màn dọc và ngang. Claude chưa thử được chỗ này.

Báo cho Duy: file đã sửa, kết quả kiểm, cái gì chưa làm. Chỗ nào đoán thì nói là đoán.

## Hỏi Duy trước khi làm Bước 2

1. Nút vào thẻ bài đặt ở đâu? Bản thảo cũ nhắc quán cà phê.
2. Trận hạng A mà nhân vật chỉ hỗ trợ có tính vào mốc 20 trận không? Hiện tạm tính nếu tham gia từ 30%.
3. Tiêu bản, Giấy ảnh, Hóa chất lấy từ đâu trong game?
4. Giá Xu và phần thưởng thẻ bài giữ như bản thử không?
5. `11/choi/q444-next.js` đã có một kiểu đấu tay đôi (`duelMove`). Giữ song song hay thay?
