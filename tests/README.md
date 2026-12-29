# Kiểm tra QUẬN 444 trước khi giao bản chơi

Chỉ chạy khi mở việc. Mỗi lần chạy dùng Chromium với hồ sơ khách riêng trên máy thử. Không cài lịch, nối dịch vụ ngoài hay tự đưa mã lên nhánh chính.

## Bộ kiểm tra của QUÁI! Team

Trên nhánh thử, lần đầu chạy `bash tools/quai/setup.sh`, sau đó chạy `bash tools/quai/check.sh`. Khi cần kiểm tra cả bộ cũ và các luồng 14.3, dùng `bash tools/quai/check.sh --full`. Xem [cách cài, chạy và đọc kết quả](../tools/quai/README.md). Lệnh kiểm tra cũ bên dưới vẫn dùng được độc lập.

## Chọn phạm vi

| Khi cần | Lệnh từ thư mục gốc |
| --- | --- |
| Kiểm tra gia nhập, nút đài, xếp đội và đổi trang phục trước trận | `bash tests/chay.sh join1423 ui142 keo1423` |
| Đo lại tỉ lệ, hình đứng và chân dung ở 5 cỡ màn hình | `bash tests/chay.sh tile444` |
| Kiểm tra cả điều hướng, trang phục và giao diện trong trận | `bash tests/chay.sh doi1403 portrait1421 portrait1421-skins portrait1421-battle tile444` |
| Trước khi giao bản chơi | `bash tests/chay.sh` |

Lệnh đầy đủ kiểm tra cú pháp, so bản gom với mã nguồn và chạy 25 bài. Thiếu tệp, tệp trống, hết 300 giây cho một bài hoặc có lỗi đều trả mã thoát khác 0. Trình chạy tiếp tục thu kết quả các bài khác. Nếu chạy lại, ghi cả lỗi lần đầu và điều kiện đã thay đổi.

Cần Bash, GNU timeout, Python 3, Node.js, Playwright và Chromium. Dùng `npm install --prefix tools` theo hướng dẫn dự án. Cần đảm bảo `node -p "require.resolve('playwright')"` tìm được Playwright. Có thể dùng `CHROMIUM_PATH` để trỏ đến trình duyệt sẵn có. Khi thay mã game, chạy `python3 tools/gom.py` trước khi kiểm tra. Không tự chạy lại lệnh gom để che sai khác khi đang kiểm tra bản giao.

Bài `polish141` đối chiếu bản lưu với commit `3dadb3ca5d7dd0324da4dbd861949a93b68c9b02`. Nếu không có lịch sử Git, đặt `Q444_1404_DIR` trỏ tới thư mục gốc bản 14.0.4 đã giải nén, trong đó có `11/choi/gom.json`. Bài thử xác minh tệp này và các tệp đã gom trước khi mở.

## Chiều cao từ 14.2.2

U Nhi 164 cm, An 172 cm và cả hai dạng của Giấc Mơ Có Thật 200 cm, lấy Duy 172 cm làm mốc. Bài `tile444` đo thêm bốn tư thế đứng ở độ phóng đại 10 lần, so chân và chiều cao với mốc chiến đấu rồi ghi `tile444-combat.json` khi có `PREVIEW_DIR`. Giữ khoảng lơ lửng riêng của dạng Tâm Linh. Có thể chạy thêm `bash tests/chay.sh epic139` để kiểm tra hai phòng đấu thử và tiến trình.

Riêng Xếp đội trên màn hình ngang thấp, bản 14.2.2 cố định hàng xem trước ở 65% chiều cao bảng để tên dài không làm thay đổi chiều cao nhân vật. Bài đo đối chiếu với kích thước màn hình ở trường hợp này.

## Đọc kết quả hình ảnh

Đặt `PREVIEW_DIR` ở ngoài kho để lưu bằng chứng. Ví dụ trong Bash

```bash
PREVIEW_DIR="$(mktemp -d)"
export PREVIEW_DIR
bash tests/chay.sh tile444
printf '%s\n' "$PREVIEW_DIR"
```

`tile444` mở Trụ sở, Chọn đội và Xếp đội ở 320 × 568, 390 × 844, 667 × 375, 844 × 390 và 1280 × 720. Mỗi cỡ có 40 lượt đo hình đứng và 30 lượt đối chiếu chân dung. Tệp `tile444-<rộng>x<cao>.json` ghi số đo bằng px giao diện. Khi lỗi, bài thử cố lưu ảnh màn hình mang đuôi `-loi.png`. Dùng thư mục mới để tránh lẫn bằng chứng cũ.

- Đối chiếu 20 cặp ảnh gốc và chân dung với manifest. So vùng có hình thật, bỏ nền trong suốt. Dũng tiến hóa dùng tư thế đứng của mô hình chiến đấu. U Nhi và An dùng chung ô số 8. Bài đo tắt chuyển động, còn `doi1403` kiểm tra chuyển động và nhịp đổi hình.
- So với tỉ lệ nhân vật và phần khung thực tế. Giới hạn sai lệch lấy mức lớn hơn giữa 2,5 px và 3%. Dạng rộng được phép vừa chiều ngang. Điểm đặt chân hai dạng chênh tối đa 3 px hoặc 1,2% chiều cao gốc, lấy mức lớn hơn.
- So thêm với số đo cố định trong `tile444-1421.json` theo thứ tự mã 0–9. Nếu cả khung bị thu nhỏ, chiều cao mất hơn 5% và hơn 3 px sẽ báo lỗi. Chỉ cập nhật số đo sau khi xem và duyệt thay đổi hình, tránh lấy bản vừa hỏng làm chuẩn.
- Dòng **Xem lại** đánh dấu dạng đổi có hình thấp hơn trên 15% so với gốc. Kiểm riêng cánh, vũ khí, mặt và chân. Mốc 14.2.1 có Linh, Thiện và Khang cần xem lại ở màn hình 390 × 844. Đây là cảnh báo cần duyệt bằng mắt, tách khỏi lỗi sai ảnh hoặc sai tỉ lệ kỹ thuật.

Trước khi đưa lên bản chính, xác nhận kết quả trên thiết bị thật khi cần và chờ Duy duyệt. Không dùng hồ sơ người chơi để chạy bài thử.
