---
layout: default
title: Đề xuất hệ thống đánh giá video theo thương hiệu
---

# Đề xuất hệ thống đánh giá video theo thương hiệu

## 1. Mục tiêu

Một video đẹp chưa chắc đã dùng được: logo có thể bị méo, nhãn sản phẩm bị thay đổi hoặc nội dung quảng cáo chưa có nguồn xác nhận. Em đề xuất một hệ thống đánh giá để trả lời hai câu hỏi:

1. **Nếu có đủ thông tin, người duyệt có chấp nhận xuất bản video nguyên trạng không?** Hệ thống dự đoán và chỉ ra lý do; người có thẩm quyền quyết định cuối cùng.
2. **Agent cần cải thiện ở đâu?** Mỗi lỗi được ghi lại cùng bằng chứng, bước liên quan và kết quả kiểm tra sau khi sửa.

Mỗi kết quả đánh giá gắn với một phiên bản video, brief, thương hiệu và kênh đăng cụ thể. Đề xuất này **chưa được triển khai hoặc kiểm chứng trên dữ liệu thực tế**.

## 2. Hệ thống hoạt động như thế nào?

```mermaid
flowchart LR
    A[Brief, guideline, asset đã duyệt] --> C[Hệ thống đánh giá]
    B[Video và âm thanh] --> C
    C --> D{Kết quả}
    D -->|Có vẻ đạt hoặc chưa chắc| E[Người duyệt kiểm tra]
    D -->|Cần sửa| F[Agent hoặc người sửa]
    F -->|Phiên bản mới| C
    E --> G[Quyết định và bằng chứng]
    G --> H[Phân tích lỗi, cải thiện agent]
    H --> I[Kiểm thử lại]
```

**Đầu vào** gồm video, brief, yêu cầu của kênh, guideline, logo và ảnh sản phẩm đã duyệt, cùng hồ sơ về quyền sử dụng. Khi có thể, lưu thêm phiên bản model, cấu hình, trace, thời gian và chi phí.

**Đầu ra** là báo cáo **Có vẻ đạt / Cần sửa / Cần người kiểm tra**, kèm tiêu chí, thời điểm lỗi, hình ảnh đối chiếu và đề xuất sửa. Mỗi video sửa lại được lưu thành phiên bản mới và đánh giá lại.

Khi chỉ truy cập được giao diện Dream, em đề xuất làm một ứng dụng đánh giá riêng: người dùng tải video từ Dream và cung cấp các tài liệu cần thiết. Ứng dụng tự kiểm tra rồi trả báo cáo. Việc kết nối tự động với Dream có thể xem xét sau khi xác minh quyền và khả năng tích hợp.

Trong [phiên Dream em đã khảo sát](https://thanhanbk02.github.io/ThucTapAI/HarnessArchitecture/), agent tạo một video 12 giây nhưng cho biết mới xem một số khung hình và chưa nghe nội dung nhạc. Vì vậy, hệ thống cần kiểm tra cả hình ảnh lẫn âm thanh và nói rõ những phần chưa xem được.

## 3. Đánh giá video theo những tiêu chí nào?

Trước mỗi chiến dịch, người phụ trách thương hiệu xác nhận checklist theo brief và kênh đăng.

| Tiêu chí | Nội dung kiểm tra |
|---|---|
| Brief và kỹ thuật | Nội dung bắt buộc, thời lượng, tỉ lệ, độ phân giải và khả năng phát file |
| Thương hiệu | Đúng logo, màu, tên và cách sử dụng tài sản đã duyệt |
| Sản phẩm và thông tin | Hình dáng, bao bì, số lượng chính xác; giá, ưu đãi và công dụng có nguồn xác nhận |
| Hình ảnh và âm thanh | Không có lỗi hình nghiêm trọng; chữ dễ đọc; lời thoại và âm nhạc phù hợp |
| Quyền sử dụng | Có quyền dùng hình ảnh, nhạc, giọng nói và đủ hồ sơ cần thiết |
| Chất lượng sáng tạo | Bố cục, nhịp và thông điệp phù hợp với mục tiêu chiến dịch |

Mỗi tiêu chí nhận một trong bốn trạng thái: **Đạt / Không đạt / Không áp dụng / Chưa xác minh**. Một lỗi bắt buộc không được bù bằng điểm sáng tạo. Ví dụ, logo sai phiên bản là *Không đạt*; thiếu logo gốc để đối chiếu là *Chưa xác minh*.

Nhãn tham chiếu do người duyệt gắn cho **video nguyên trạng**:

- **Ready:** đủ thông tin và người duyệt chấp nhận xuất bản phiên bản đó.
- **Not ready:** đã xác nhận có lỗi cần sửa hoặc vi phạm quyền sử dụng.
- **Chưa xác định:** chưa thấy lỗi đủ để kết luận Not ready nhưng còn thiếu bằng chứng để kết luận Ready.

Trạng thái **có thể chuyển xuất bản** được ghi riêng: ngoài chất lượng video, còn cần quyết định duyệt và hồ sơ bắt buộc. Ví dụ, xác nhận giấy phép không cho dùng nhạc là Not ready; chưa tìm thấy giấy phép là Chưa xác định. Cả hai đều chưa thể chuyển xuất bản.

## 4. Máy và người phối hợp ra sao?

| Phần việc | Cách thực hiện | Giới hạn |
|---|---|---|
| Kỹ thuật | Dùng `ffprobe` kiểm tra thời lượng, tỉ lệ, độ phân giải và khả năng giải mã | File phát được chưa có nghĩa nội dung đúng |
| Hình ảnh, chữ và logo | Lấy mẫu khung hình, dùng OCR và so sánh với asset đã duyệt; ghi mốc nghi ngờ | Có thể bỏ sót lỗi giữa các khung hình hoặc nhận diện nhầm |
| Âm thanh | Kiểm tra âm lượng, đoạn im lặng và dùng nhận dạng lời nói để đối chiếu kịch bản | Nếu audio là một phần sản phẩm, người duyệt vẫn nghe toàn bộ; âm lượng không chứng minh quyền dùng nhạc |
| Nội dung và thương hiệu | Model đa phương thức đối chiếu video với brief và guideline, đưa lý do kèm mốc thời gian | Kết luận của model là dự đoán, cần kiểm chứng; thiếu tài liệu thì ghi Chưa xác minh |

Ở giai đoạn đầu, em dùng kết quả máy để **gợi ý người duyệt xem chỗ nào**, chưa giao máy tự xuất bản. Người duyệt xem toàn bộ video, nghe audio khi có, đối chiếu các yêu cầu bắt buộc rồi đưa ra quyết định. Những ca không chắc chắn hoặc thiếu hồ sơ được chuyển cho người phụ trách.

## 5. Làm sao biết evaluator dự đoán đáng tin?

### Chuẩn bị dữ liệu

Em đề xuất bắt đầu với **10 brief**, mỗi brief chạy hai cấu hình agent và lưu cả lần render lỗi. Hai người chấm độc lập từng video, không xem trước kết quả của máy; người thứ ba phân xử khi bất đồng. Đây là pilot để kiểm tra quy trình, chưa đủ kết luận hệ thống đáng tin cậy.

Khi mở rộng, tách tập phát triển, chọn ngưỡng và kiểm định cuối. Các bản sửa và video gần trùng của cùng brief nằm cùng một tập. Nếu muốn kiểm tra trên brand đã biết, có thể dùng chung logo giữa các tập nhưng phải công bố; nếu muốn kiểm tra trên brand hoặc asset mới, cần giữ riêng chúng khỏi tập phát triển.

### Chỉ số chính

So sánh kết quả máy với nhãn người duyệt đã phân xử; báo riêng các ca người duyệt **Chưa xác định**.

| Chỉ số | Cách tính trên các ca có nhãn xác định |
|---|---|
| **Precision nhóm Có vẻ đạt** | Số video máy báo đạt và người duyệt xác nhận Ready / tổng video máy báo đạt |
| **False-pass toàn bộ** | Số video Not ready bị máy báo đạt / tổng video Not ready, bao gồm ca máy chuyển người kiểm tra |
| **False-pass khi máy ra quyết định** | Cùng tử số / số video Not ready mà máy báo đạt hoặc cần sửa |
| **Báo cần sửa nhầm** | Số video Ready bị máy báo cần sửa / tổng video Ready |
| **Coverage** | Số video máy báo đạt hoặc cần sửa / tổng video; báo riêng tỷ lệ chuyển người kiểm tra theo nhãn Ready và Not ready |
| **Recall lỗi nghiêm trọng** | Số video có lỗi nghiêm trọng được máy phát hiện đúng loại / tổng video có lỗi đó; báo riêng từng loại như logo hoặc claim |

Em sẽ chọn ngưỡng trên tập hiệu chỉnh và khóa ngưỡng trước khi kiểm tra trên tập cuối. Các kết quả cần có số mẫu, khoảng tin cậy và thống kê theo brand/kênh. Nhóm quá nhỏ chỉ dùng để tìm vấn đề, chưa đủ kết luận.

### Kiểm tra người duyệt có thực sự được hỗ trợ không

Chia ngẫu nhiên các brief tương đương thành hai nhóm: **review thông thường** và **review có gợi ý của evaluator**. Nhóm kiểm tra độc lập xem lại kết quả của cả hai nhóm. So sánh thời gian review, lỗi nghiêm trọng còn sót, số lỗi báo nhầm, số vòng sửa và chi phí cho mỗi video được chấp nhận. Mục tiêu về thời gian và mức lỗi lọt chấp nhận được phải thống nhất trước khi thử.

## 6. Dùng kết quả để cải thiện agent

Với mỗi lỗi, lưu **brief và phiên bản video**, loại lỗi, timestamp, hình ảnh đối chiếu, bước liên quan và giả thuyết nguyên nhân. Sau đó ưu tiên lỗi theo mức nghiêm trọng, số video bị ảnh hưởng và công sửa.

Ví dụ: evaluator phát hiện nhãn bao bì thay đổi ở giây thứ 4. Người duyệt xác nhận lỗi rồi kiểm tra trace. Nếu thấy bước dựng không nhận ảnh sản phẩm gốc, nhóm phát triển có thể thử truyền đúng asset vào bước đó. Chạy lại cấu hình cũ và mới trên cùng brief, cho người duyệt chấm mù, rồi so tỷ lệ sai nhãn, tỷ lệ Ready, chi phí, thời gian và lỗi mới. Nguyên nhân chỉ được coi là xác nhận khi có bằng chứng từ trace hoặc kiểm thử.

Cần đo trên **tất cả brief được giao**, gồm cả lượt không tạo được video: tỷ lệ tạo thành công, tỷ lệ video nguyên trạng được duyệt, tỷ lệ Ready trong giới hạn thời gian/chi phí và số lượt lỗi hoặc cần người can thiệp. Đồng thời báo riêng chất lượng của các video tạo thành công để phân biệt chất lượng với độ ổn định.

Nếu chỉ dùng được giao diện Dream, em có thể thử thay đổi brief, asset đính kèm hoặc cấu hình trên giao diện. Việc sửa agent ở backend cần phối hợp với đội phát triển.

## 7. Kế hoạch triển khai

1. **Chuẩn bị:** chọn brief và tài sản được phép dùng; thống nhất checklist và người duyệt.
2. **Pilot:** chạy 10 brief với hai cấu hình; lưu cả video, lỗi, thời gian và chi phí.
3. **Kiểm chứng:** hai người chấm độc lập; so kết quả máy với người và tìm các lỗi máy bỏ sót hoặc báo nhầm.
4. **Cải thiện:** chọn một lỗi có nguyên nhân đủ rõ, thử thay đổi và so sánh trước/sau trên cùng brief.
5. **Mở rộng:** bổ sung dữ liệu, kiểm tra trên tập mới và thử nghiệm quy trình review có/không có evaluator trước khi cân nhắc tự động phân luồng.

## Tài liệu tham khảo

- [NIST — Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf): kiểm thử và đo lường trong bối cảnh sử dụng thực tế.
- [VBench](https://arxiv.org/abs/2311.17982): ví dụ đánh giá video theo nhiều khía cạnh; cần bổ sung rubric riêng của thương hiệu.
- [Google — Classification metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall): định nghĩa precision và recall.
