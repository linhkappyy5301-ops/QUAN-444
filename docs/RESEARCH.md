# Nghiên cứu trước khi sửa code hoặc tạo hình

**Chỉ làm khi có việc cụ thể.** Đây là sổ tra lại, không có lịch gửi tin. Mục tiêu là giảm lần thử không cần thiết và phát hiện sớm vấn đề tác động tới người chơi.

1. Ghi câu hỏi có thể thay đổi cách làm. Đọc đúng mã, ảnh hoặc clip hiện tại và bằng chứng đã lưu. Ví dụ đoạn phim nói đã vào hầm nhưng nhân vật còn ở phố, cần kiểm thời điểm gọi phim trước khi tạo nền mới.
2. Kiểm tra nguồn đã có còn đúng bản đang dùng. Tìm thêm bằng tiếng Anh hoặc tiếng Trung khi có lỗ hổng hoặc thay đổi phiên bản. Ưu tiên repo gốc, tài liệu chính thức và bài viết của người trực tiếp làm. Phân biệt kinh nghiệm ở game khác với lỗi đã tái hiện.
3. Chọn một phép thử rẻ nhất, ghi điều kiện giữ hoặc bỏ. Dùng lại asset và công cụ dự án. Không tự tải tiện ích lạ, cấp quyền máy, đưa dữ liệu người chơi lên mạng, mua dịch vụ hay tạo nhiều hình để dò phong cách.
4. Chỉ ghi lại kết quả nếu giúp quyết định hoặc tránh lặp lỗi. Mẫu ghi gồm ngày, SHA, câu hỏi, nguồn, điều áp dụng được, kết quả đo và lúc cần kiểm lại.

## Nguồn đã xem ngày 21/12/2026

| Nguồn | Áp dụng cho Quận 444 | Giới hạn |
|---|---|---|
| [Riot Games · Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) | Giữ dáng nhận diện qua các skin. So tín hiệu chiêu với vùng trúng và kiểm cảnh có nhiều hiệu ứng. | Thử ở góc máy và kích thước thực của game này. |
| [Motion Twin · quy trình hoạt ảnh 3D sang 2D](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-) | Nếu sửa tư thế tốn quá nhiều thời gian, thử một đòn từ khung xương tới sprite sau khi duyệt mẫu. | Đo nhấp nháy, trượt chân và thời gian sửa. Chưa cần đổi engine. |
| [Cocos Trung Quốc · xoay iPhone](https://forum.cocos.org/t/topic/155054) | Sau ba vòng ngang, dọc, ngang, bấm lại đúng nút, kiểm vùng nhìn và tiến độ. | Là báo cáo trên Cocos và Safari, cần thử riêng với Canvas của game. |
| [Cocos Trung Quốc · bộ nhớ tải trước](https://forum.cocos.org/t/topic/169110) | So thời gian vào trận và ảnh đã giải mã khi trì hoãn tải hình chưa dùng. Tách dung lượng tải và bộ nhớ khi chơi. | Nguồn dùng mini game WeChat. Không áp số tiết kiệm hay định dạng nén của họ trực tiếp. |

## GitHub đáng giữ lại

| Công cụ gốc | Quyết định ở mốc này |
|---|---|
| [OpenAI · kiểm thử game](https://github.com/openai/plugins/blob/main/plugins/game-studio/skills/game-playtest/SKILL.md) và [hướng dẫn AGENTS.md](https://developers.openai.com/codex/guides/agents-md/) | Dùng hướng dẫn kiểm màn đầu, thao tác, chuyển cảnh và HUD. Đọc tại nguồn, chưa cần cài hay sao chép gói lệnh. |
| [Microsoft Playwright](https://github.com/microsoft/playwright) · Apache-2.0 | Các bài tests/ti-le999.cjs và tests/arena999.cjs đã gọi Playwright. Chỉ cần trong môi trường kiểm thử có trình duyệt tương thích. Khi so ảnh, cố định máy, phông, khung hình và trạng thái theo [hướng dẫn](https://playwright.dev/docs/test-snapshots). |
| [Tencent vConsole](https://github.com/Tencent/vConsole) · MIT theo README | Để dành cho lỗi chỉ có trên máy di động. Có thể đọc và sửa bộ nhớ trình duyệt, chỉ cân nhắc trên bản thử cô lập với dữ liệu giả. Không nhúng vào bản phát hành. |
| [nb3-pixel-character-craft](https://github.com/cayden970207/nb3-pixel-character-craft) | [nb3.js](../choi/nb3.js) đã ghi nguồn công thức tư thế, [rig73.js](../choi/rig73.js) gọi nb3Pose. Đây là tính tư thế lúc chạy. Không thể kết luận ảnh được tạo bằng mô hình nào từ tên tệp. Giữ ghi công, kiểm giấy phép theo từng phần nếu thêm tài sản. |

Chưa cần cài phần mềm mới ở Windows để duyệt hình hoặc bắt đầu công việc này. Trước khi đưa thư viện mới vào dự án, kiểm trạng thái bảo trì, phiên bản, bên phát hành, chi phí, giấy phép, dữ liệu công cụ truy cập và cách gỡ. Chỉ làm khi có lợi ích kiểm chứng được.

## 21/12/2026 · Có nên ép hai tệp ảnh về cùng khổ?

Đối chiếu [Cocos · Sprite](https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/sprite.html) về kích thước gốc và khổ sau cắt lề, [Spine · đóng gói](https://esotericsoftware.com/spine-texture-packer) về khoảng trống trong ảnh và nguyên tắc đọc dáng từ Riot ở trên. Chỉ áp dụng cách đo. Giữ Canvas, không cài thêm công cụ.

Với ảnh có cần vươn ra, ép cùng chiều ngang làm đổi hình đầu. Lấy chiều cao phần nhìn thấy và đường đế làm chuẩn. Giữ tỉ lệ ngang dọc và neo riêng. [Kết quả ở bảng tĩnh](TECHNICAL_BIBLE.md) chưa chứng minh khớp khi chuyển động, đã bổ sung [đoạn thử riêng 04](TECHNICAL_BIBLE.md) cho bước chạy cả hai hướng. Dùng đường đế và chiều cao hiển thị theo D10 để so. Giữ phép kiểm tầm đòn thật cho bước thử trong game.
## 21/12/2026 · Giữ hình đảo nhất quán giữa cỡ màn hình

Đọc lại [bộ hướng dẫn đã chọn trong dự án](https://github.com/linhkappyy5301-ops/QUAN-444/blob/cf9fb0a0c7e8b0ee26a0cb681807c37703eb337b/docs/CONG-CU-29.md) về điều khiển, chiều sâu và phản hồi. Áp dụng các nguyên tắc dễ đọc và đo vùng hiển thị đã ghi ở trên. Giữ công cụ vẽ Canvas, dựng lô nhà bằng tọa độ không gian, chốt điểm nhìn rồi vẽ mảng màu, hạt và nguồn sáng bằng mã. Tách lớp chữ và vùng bấm để có thể đổi bố cục dọc mà không vẽ lại đảo. [Kết quả 11 cỡ và giới hạn](TECHNICAL_BIBLE.md). Chưa thêm engine, plugin hay phụ thuộc vào mã đang chạy.
