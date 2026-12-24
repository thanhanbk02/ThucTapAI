# Self-correcting creative pipeline

Prototype tạo poster SVG từ brief, kiểm tra và tự sửa tối đa 4 vòng. Công cụ chạy độc lập, chưa tích hợp Dream hoặc xử lý video.

Xem [hướng dẫn chạy từng bước](RUN_GUIDE.md) để cài thư viện, chạy mẫu, xem ảnh và xử lý lỗi.

Nếu PowerShell không nhận lệnh `node`, dùng `.\creative-pipeline\run.cmd` từ thư mục repo. File này cũng tìm Node có sẵn trong runtime Codex; dùng `--test` để chạy bộ kiểm thử.

```powershell
node creative-pipeline/pipeline.cjs
node creative-pipeline/pipeline.cjs creative-pipeline/brief.example.json creative-pipeline/output
node creative-pipeline/test.cjs
```

Cần Node.js, Playwright trong runtime Codex, Microsoft Edge và font Arial trên Windows. Có thể chọn đường dẫn Edge bằng biến `CREATIVE_BROWSER`. Nếu không mở được trình duyệt hoặc font, kết quả là `needs_review` (exit code 2), không đánh dấu đạt.

Mỗi lần chạy có thư mục `run-…` riêng chứa bản sao brief, từng SVG và `report.json`. Báo cáo ghi phiên bản cuối, kết quả từng phép kiểm tra, bounding box thực tế bằng `getBBox()` trong Edge, phiên bản trình duyệt, font, các thay đổi, lỗi được xử lý, lỗi mới và thời gian. `checks_passed` chỉ nói các phép kiểm tra này đạt; cần người duyệt trước khi sử dụng.

Brief cho phép khai báo `allowedTextColors`, `minHeadlineSize`, `headlineSize`, `bodySize` và `ctaY`. Pipeline chỉ chọn màu được phép, thử xuống dòng trước khi giảm headline và giữ headline không nhỏ hơn mức tối thiểu hoặc chữ thường. Nếu không có phương án trong giới hạn số vòng, trả `needs_review`. Màu ban đầu không nằm trong danh sách được phép sẽ được phát hiện và sửa nếu có lựa chọn phù hợp. Brief mẫu cố ý có lỗi màu và CTA để dễ quan sát vòng sửa; có thể bỏ `ctaY` để dùng mặc định.

Giới hạn: chỉ kiểm tra SVG do template này tạo, không đánh giá logo, claim, ảnh sản phẩm, quyền, tính thẩm mỹ hoặc video. Font fallback cho một số ký tự và khác biệt giữa trình duyệt có thể làm bố cục thay đổi; cần xem sản phẩm trong môi trường đích. Đo bounding box không chứng minh mọi yêu cầu accessibility đã đạt. Văn bản chứa ký tự XML không hợp lệ, tab hoặc xuống dòng sẽ bị từ chối với exit code 1; pipeline có thể tự xuống dòng headline hợp lệ.
