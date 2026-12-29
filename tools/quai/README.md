# QUẬN 444 · Kiểm tra cục bộ trước khi giao bản thử

Bộ công cụ dành cho người phát triển game, chạy khi có yêu cầu. Không có bước phát hành, lịch nền, GitHub Actions, Git hook hay lệnh gọi mô hình. Mọi dữ liệu chơi được tạo trong hồ sơ trình duyệt tạm. Không cần API key.

## Bắt đầu

Dùng Linux hoặc WSL với Bash, Git, GNU timeout, Python 3.12, [uv](https://docs.astral.sh/uv/getting-started/installation/), Node.js 24 LTS mới và npm. Cần các thư viện hệ thống để chạy Chromium. Từ thư mục gốc của bản phát triển, chạy lần lượt hai lệnh sau.

```bash
bash tools/quai/setup.sh
bash tools/quai/check.sh
```

Lệnh đầu tải gói công khai qua npm, PyPI và GitHub. Trên Linux x86-64, trình cài lấy Chrome for Testing Headless Shell 161.0.8219.4 từ Google và đối chiếu SHA-256 trước khi giải nén. Kiến trúc khác dùng trình cài của Playwright. Cài vào thư mục riêng bên ngoài kho, mặc định là `~/.cache/quan-444/qa-v1` hoặc theo XDG_CACHE_HOME. Có thể đặt `QUAI_HOME` thành đường dẫn tuyệt đối tới một thư mục trống riêng trước cả hai lệnh. Chạy lại trình cài sẽ cài lại gói Node trong thư mục riêng này. Không dùng thư mục chứa dữ liệu khác.

Nếu đã có Chromium, đặt `export CHROMIUM_PATH=/duong/dan/toi/chromium` trước cả hai lệnh, thay bằng đường dẫn thật. Đặc biệt hữu ích nếu máy không tải được trình duyệt mặc định. Dùng bản tương thích với Playwright, ghi lại phiên bản thực tế khi đối chiếu kết quả.

Lệnh thứ hai chạy cục bộ. Xem đường dẫn thư mục bằng chứng ở dòng đầu. Tùy hệ thống, thư mục tạm có thể bị dọn sau phiên. Giữ riêng ảnh và nhật ký cần thiết trước khi đóng phiên. Mã thoát khác 0 nghĩa là chưa xác nhận đạt. Xem bước bị dừng, sửa nguyên nhân trong phạm vi được giao rồi chạy lại. Ghi rõ kết quả lần đầu.

## Một lần kiểm tra gồm những gì?

1. So phiên bản của nguồn và bản gom. [Spec Kit 1.5.1](spec-kit/README.md) tạo hồ sơ yêu cầu sau trận, kế hoạch và phiếu thử ở thư mục tạm. Kiểm tra chỉ xác nhận cấu trúc. Các mục trải nghiệm trong phiếu vẫn chờ người kiểm đánh dấu.
2. [Gitleaks 8.30.1](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) kiểm mẫu sạch, ngoại lệ và khóa giả rồi quét cây làm việc. Kết quả chỉ in vị trí và quy tắc. Xem phạm vi ở phần dưới.
3. Kiểm tra bản gom mà không tạo lại. [Playwright MCP 0.0.88](https://github.com/microsoft/playwright-mcp) mở trang game trên máy thử qua kết nối cục bộ, đối chiếu tiêu đề rồi đóng phiên. Máy chủ không được đăng ký vào cấu hình Codex của người dùng.
4. [Playwright 1.66.1](https://playwright.dev/) kiểm sáu trang phục ở Xếp đội, tải lại và mô phỏng ảnh tải chậm. Ảnh cuối nằm ở `kiem-tra.png`. Ghi `report.json` theo đúng mã thoát. Không kết luận đạt khi bước chụp ảnh hoặc tải lại hỏng.
5. [Promptfoo 0.128.0](promptfoo/README.md) kiểm mẫu trước khi chấm báo cáo trang phục thật. Dùng Echo, không dùng mô hình chấm. Kiểm metadata và phần đầu ảnh PNG. Chất lượng đồ họa cần kiểm trực tiếp bằng ảnh và các phép thử pixel của Playwright.
6. Chạy `duong143` để kiểm thao tác sau trận, bàn phím và hiển thị khi bị thương. Thử nghiệm có đặt trước kết quả trận để tái hiện đúng hoàn cảnh. Kết quả không dùng để suy ra FPS trên iPhone hoặc khả năng tự tìm đường của người mới.

## Khi chuẩn bị giao bản

```bash
bash tools/quai/check.sh --full
```

Lệnh này chạy các bước trên rồi gọi nguyên bộ `bash tests/chay.sh` và thêm `ui143`, `hang143`, `pho143`, `viec143`. Bài chuyển tiến trình cần lịch sử Git đến bản 14.0.4 hoặc thư mục giải nén đúng bản qua Q444_1404_DIR. Xem [hướng dẫn kiểm tra](../../tests/README.md). Với nhánh phát triển mới hơn, đối chiếu thay đổi với mã mới nhất trước khi dùng. Không lấy thành công của một mốc làm kết luận cho mốc khác.

## Khi một bài quá thời gian trên máy dựng hình bằng phần mềm

Giữ kết quả gốc và nhật ký. Có thể chạy riêng một bài để chẩn đoán trong thư mục tạm cho phép thực thi. Ví dụ khi bài Dị bản không ghi đủ cảnh Bà Tư do máy chậm hoặc vì nguyên nhân chưa rõ, thử lệnh sau.

```bash
bash tools/quai/retest.sh diban114
```

Lệnh này tắt tăng tốc canvas 2D và ghép lớp bằng GPU cho trình duyệt thử, giữ nguyên nội dung bài và cho phép chạy tối đa 800 giây. Xem mã thoát và nhật ký riêng. Nếu lần sau đạt, báo cả hai kết quả cùng phiên bản trình duyệt. Giới hạn 300 giây của bộ gốc vẫn giữ nguyên. Không dùng cách chạy này để kết luận về tốc độ hoặc GPU trên thiết bị thật.

## Phạm vi rà khóa bí mật

Từ thư mục gốc, sau khi cài, có thể chạy riêng trong Bash.

```bash
source tools/quai/env.sh
python3 tools/quai/gitleaks/check.py .
python3 tools/quai/gitleaks/check.py --raw .
python3 tools/quai/gitleaks/check.py --staged .
python3 tools/quai/gitleaks/check.py --history .
```

Mặc định quét tệp đang có trên đĩa theo các luật của Gitleaks, gồm tệp mới. Không giải nén tệp lưu trữ và không theo liên kết tượng trưng. Tùy chọn `--staged` kiểm phần đã chọn để ghi vào Git. Tùy chọn `--history` chỉ xét lịch sử có trên máy. Không gọi hai tùy chọn này là quét đầy đủ lịch sử nếu chỉ có bản tải ZIP hoặc bản sao nông.

Tại mốc `ace34bc`, luật gốc báo 8 vị trí thuộc 3 tên lưu cục bộ và 1 tham chiếu JavaScript. [Quy tắc dự án](gitleaks/rules.toml) yêu cầu khớp đồng thời luật, tệp và giá trị cụ thể. Dùng `--raw` để xem toàn bộ cảnh báo theo luật gốc. Không loại trừ cả thư mục hay toàn bộ tệp gom. Cảnh báo mới cần kiểm tra riêng. Không dán nội dung khóa vào báo cáo.
