# Rà soát yêu cầu và thứ tự ưu tiên

## Đối chiếu với đề bài

Danh sách bên dưới phù hợp để tìm và chọn một khía cạnh của Vita Dream. Mỗi mục đều có hướng vấn đề, ý tưởng và cách thử hoặc triển khai. Tuy vậy, đây là **tài liệu nghiên cứu ban đầu**, chưa phải bài nộp hoàn chỉnh. Đề bài yêu cầu chọn một hướng, xây dựng lập luận từ trải nghiệm thực tế và có demo hoặc phương pháp triển khai đủ cụ thể. Phần so sánh giá đã được phát triển chi tiết hơn, nhưng demo trong tài liệu vẫn chỉ là bản phác thảo bằng chữ. Các mục còn lại chủ yếu là ý tưởng và phương pháp kiểm chứng, chưa có demo chạy được hay bằng chứng người dùng xác nhận vấn đề.

Khảo sát hiện tại gồm xem giao diện khi đăng nhập, chưa tạo nội dung, chưa hoàn thành workflow hoặc yêu cầu phê duyệt. Các đoạn xưng “tôi” ở bên dưới mô tả phần khảo sát do trợ lý thực hiện. Bạn nên tự trải nghiệm và viết lại theo nhận xét thực tế của mình trước khi dùng làm bài nộp. Không nên trình bày các giả thuyết là lỗi đã xác nhận hoặc cho rằng sản phẩm chắc chắn chưa có tính năng được đề xuất.

## Priority theo tính khả thi

Số nhỏ hơn nghĩa là **dễ thực hiện và chứng minh hơn trong phạm vi một bài đề xuất kèm demo**, giả định người thực hiện chưa có mã nguồn, dữ liệu nội bộ hay môi trường thử riêng. Thứ tự xét mức độ đã quan sát trực tiếp, khả năng tự dựng demo, số phụ thuộc vào team và công sức kiểm chứng. Đây không phải xếp hạng theo tác động kinh doanh hoặc mức độ quan trọng về bảo mật. Khi có quyền truy cập kỹ thuật, thời gian và thế mạnh của bạn, thứ tự có thể thay đổi. Số trong ngoặc là số mục ở phần “Các hướng đề xuất bổ sung”; mục 1 trùng với phần phân tích đầu tài liệu.

| Priority | Đề xuất | Vì sao xếp ở vị trí này | Điều cần xác minh hoặc đầu ra tối thiểu |
|---:|---|---|---|
| 1 | Gallery trống có bước tiếp theo (mục 3) | Đã thấy trực tiếp trạng thái trống, phạm vi nhỏ và dễ dựng giao diện minh họa. | Thử thao tác bàn phím và menu tạo folder hiện có, dựng trạng thái trống và kiểm tra với người dùng. |
| 2 | Kiểm thử khả năng tiếp cận (mục 15) | Có thể kiểm tra trực tiếp bằng bàn phím, bằng chứng và cách tái hiện rõ. | Thực hiện kiểm thử thật, ghi lỗi cụ thể nếu có và demo cách sửa một lỗi. |
| 3 | Lọc model video theo yêu cầu (mục 2) | Đã thấy menu có nhiều model với khả năng khác nhau, có thể dựng prototype bằng dữ liệu mẫu. | Xác minh danh sách khả năng và xem Auto hoặc bộ lọc hiện có đã đáp ứng đến đâu. |
| 4 | So sánh giá model ảnh (mục 1) | Có giá sau khi chọn và có thể dựng giao diện so sánh, nhưng giá thực tế phụ thuộc cấu hình và nguồn báo giá. | Kiểm tra cùng cấu hình giữa các model, làm rõ giá giả định và thời điểm cập nhật. |
| 5 | Trạng thái rỗng theo bộ lọc Gallery (mục 4) | Phạm vi giao diện nhỏ, dựa trên các bộ lọc đã thấy, nhưng cần dữ liệu để tái hiện. | Kiểm tra trạng thái tìm kiếm và lọc không có kết quả trước khi đề xuất thay đổi. |
| 6 | Tìm Inspiration theo mục đích (mục 5) | Có nhiều ví dụ và có thể dựng demo tìm mẫu, nhưng chưa khảo sát đầy đủ View all. | Xem khả năng tìm kiếm hiện tại và thử một bộ nhãn nhỏ với người dùng. |
| 7 | Bộ đánh giá chất lượng đầu ra (mục 13) | Có thể bắt đầu bằng bộ brief nhỏ và rubric, song cần thời gian tạo kết quả, người chấm và ngân sách. | Chuẩn bị brief được phép dùng, chạy mẫu và trình bày kết quả cùng giới hạn. |
| 8 | Nguồn gốc và dùng lại cấu hình (mục 10) | Prototype khá dễ dựng nhưng cần artifact thật và xác nhận metadata đã có. | Mở kết quả thật, so với chức năng hiện tại và demo một lượt dùng lại. |
| 9 | Chọn tài sản thương hiệu (mục 11) | Có nút Mention và chọn brand, nhưng chưa kiểm tra thư viện hoặc quyền với asset. | Xem menu Mention, thử với tài sản mẫu và xác nhận chức năng đã có. |
| 10 | Phản hồi phê duyệt theo vị trí (mục 7) | Có thể demo ghim trên ảnh, nhưng cần tìm hiểu luồng Approval và xem đã hỗ trợ bình luận chưa. | Xem một yêu cầu duyệt có dữ liệu, dựng demo cho một ảnh và một nhận xét. |
| 11 | Phê duyệt đúng phiên bản (mục 6) | Có giá trị tiềm năng nhưng phụ thuộc cơ chế phiên bản, trạng thái và quy trình team. | Kiểm tra một yêu cầu duyệt với hai phiên bản và xác minh hành vi hiện tại. |
| 12 | Ước tính chi phí workflow (mục 8) | Cần hiểu workflow, giá từng bước và cách xử lý nhánh chưa xác định. | Xem một workflow thật và dựng bảng ước tính với dữ liệu mẫu có chú thích. |
| 13 | Dự báo chi phí nhóm (mục 12) | Cần dữ liệu tiêu thụ đáng tin cậy và xác minh Analytics hiện có. | Xem Analytics theo quyền được cấp và thử dự báo trên dữ liệu giả. |
| 14 | Kiểm thử phân quyền giữa brand (mục 14) | Cần tài khoản, quyền và môi trường thử phù hợp. Độ ưu tiên thấp ở đây chỉ phản ánh điều kiện thực hiện bài tập. | Thống nhất phạm vi kiểm thử, chuẩn bị hai tài khoản/brand thử và ma trận quyền. |
| 15 | Khôi phục workflow khi gián đoạn (mục 9) | Phụ thuộc kiến trúc, worker, nhà cung cấp và quy tắc tính phí, chưa quan sát được lỗi thực tế. | Trao đổi với team và xây mô phỏng lỗi có kiểm chứng trước khi đề xuất thay đổi hệ thống. |

Nếu cần chọn một bài vừa có quan sát cụ thể vừa có chiều sâu để trình bày, mục 2 về **lọc model video** là lựa chọn cân bằng. Nếu ưu tiên một demo nhỏ có thể hoàn thành nhanh, chọn mục 3 về **Gallery trống**. Thứ hạng này không dự đoán đề tài nào sẽ thắng, vì còn phụ thuộc chất lượng kiểm chứng, demo và giá trị thực tế đối với team.

---
# Gợi ý đề xuất: giúp chọn mô hình tạo ảnh theo chi phí và nhu cầu

> Tài liệu làm tư liệu phân tích. Các giả thuyết và con số dưới đây cần kiểm chứng trước khi dùng làm kết luận hoặc nộp như trải nghiệm cá nhân.

## 1. Tôi đã xem gì?

Ngày 20/12/2026, trên tài khoản đã đăng nhập, tôi mở Home → Image và xem danh sách chọn mô hình. Menu có Auto cùng nhiều mô hình, mỗi mô hình có mô tả ngắn như “Precise edits · slower”, “Fast & cheap” hoặc số ảnh tham chiếu hỗ trợ. Khi chọn Seedream 5.0 Flash, giao diện hiện thêm tỷ lệ 1:1, độ phân giải 1K, số ảnh và vùng “Estimating cost”. Điều này cho thấy sản phẩm đã có bước ước tính chi phí sau khi chọn cấu hình.

Ở thời điểm quan sát, menu chọn mô hình không hiển thị con số credit để so sánh giữa các lựa chọn. Tôi chưa gửi yêu cầu tạo ảnh, chưa đo thời gian xử lý và chưa kiểm tra toàn bộ trạng thái báo giá hoặc tất cả mô hình. Vì vậy đây là cơ hội cải thiện cần kiểm chứng, chưa phải kết luận rằng sản phẩm thiếu báo giá hay đang tính sai chi phí.

## 2. Vấn đề đáng tìm hiểu

Một người làm nội dung có thể chỉ biết mình cần một ảnh vuông cho bài đăng và có ngân sách giới hạn. Các mô tả “fast”, “cheap”, “precise” giúp định hướng, nhưng chưa cho người đó biết chênh lệch credit cụ thể giữa các mô hình ngay trong menu. Họ có thể phải chọn từng mô hình để xem ước tính, nhớ các con số rồi quay lại so sánh. Nếu mỗi lựa chọn có độ phân giải hoặc tỷ lệ hỗ trợ khác nhau, việc so sánh còn dễ bị lệch cấu hình.

Giả thuyết của tôi là nhóm người dùng chọn thủ công sẽ ra quyết định nhanh và tự tin hơn nếu thấy chi phí ước tính cho cùng một cấu hình ngay tại nơi chọn mô hình. Mức độ phổ biến của vấn đề này và nhu cầu thực tế cần được xác nhận với người dùng và dữ liệu sản phẩm.

## 3. Đề xuất

Thử bổ sung giá ước tính trong danh sách chọn mô hình của tab Image. Giữ Auto và mô tả ngắn hiện tại. Với mỗi mô hình có thể báo giá, hiển thị credit cho một ảnh theo tỷ lệ, độ phân giải và số lượng đang chọn. Với cấu hình không được hỗ trợ, ghi rõ “Không hỗ trợ 1K · 1:1” và cho phép người dùng chọn cấu hình tương thích sau khi chọn mô hình. Nếu giá phụ thuộc vào đầu vào chưa có hoặc dịch vụ báo giá chưa sẵn sàng, hiển thị “Cần thêm thông tin” hoặc “Chưa có báo giá” thay vì đoán.

Ví dụ minh họa, các số hoàn toàn giả định:

```text
Chọn mô hình                        1 ảnh · 1:1 · 1K
○ Auto                             Giá sau khi chọn mô hình
○ Seedream 5.0 Flash               ~12 credit
  Nhanh · tối đa 14 ảnh tham chiếu
○ GPT Image 2.5 Sunburst           ~40 credit
  Chỉnh sửa chính xác · chậm hơn

Giá ước tính, chi phí thực tế được xác nhận trước khi tạo.
```

Giá trong danh sách và giá cuối cùng cần dùng chung nguồn tính toán. Khi thay đổi số ảnh hoặc độ phân giải, cập nhật các báo giá và làm rõ cấu hình đang dùng. Với Auto, chỉ hiển thị khoảng giá nếu hệ thống thực sự có thể bảo đảm khoảng đó, nếu không thì giải thích thời điểm giá được xác định. Không chặn người dùng chỉ vì bảng so sánh tạm thời không tải được, vẫn giữ luồng chọn mô hình và báo giá hiện có.

## 4. Phương án triển khai

1. **Xác minh trước khi làm.** Cùng PM và người phụ trách billing xem vị trí báo giá hiện tại, quy tắc giá, các tham số ảnh hưởng, quyền truy cập và dữ liệu về việc đổi mô hình trước khi gửi. Quan sát 5–8 người làm một bài tập chọn mô hình trong ngân sách. Số người này phù hợp để phát hiện vướng mắc ban đầu, không đủ để suy rộng tỷ lệ cho toàn bộ người dùng.
2. **Thiết kế hợp đồng báo giá.** Tận dụng nguồn báo giá hiện có nếu hỗ trợ. Nếu cần một endpoint lấy giá theo nhiều mô hình, đầu vào gồm các tham số cấu hình và thông tin cần thiết cho tính giá. Đầu ra cho từng mô hình gồm giá ước tính, đơn vị, trạng thái hỗ trợ và thời điểm hoặc phiên bản báo giá. Backend vẫn là nơi quyết định giá cuối cùng. Tránh đưa thông tin nhạy cảm trong prompt vào telemetry chỉ để đo tính năng.
3. **Giao diện.** Bổ sung một dòng cấu hình chung và cột credit trong menu hiện có. Thể hiện loading, không hỗ trợ, thiếu tham số và lỗi. Chỉ đánh dấu mô hình là “rẻ nhất” khi có đủ các báo giá tương thích cho cùng cấu hình. Kiểm tra màn hình nhỏ, bàn phím và trình đọc màn hình.
4. **Tính nhất quán.** Khi người dùng thay đổi cấu hình liên tục, bỏ qua phản hồi cũ để giá không bị hiển thị sai. Đặt thời hạn cho báo giá và lấy lại khi cần. Trước hành động tạo, dùng bước xác nhận giá đang có của sản phẩm hoặc bổ sung bước xác nhận nếu giá đã thay đổi đáng kể. Cần thống nhất quy tắc thay đổi giá với team trước khi triển khai.
5. **Triển khai thử.** Đưa sau feature flag cho một nhóm nhỏ, theo dõi lỗi báo giá và độ trễ. Nếu báo giá hàng loạt gây tải lớn, giới hạn đồng thời, cache theo cấu hình và chính sách giá, hoặc chỉ lấy giá cho danh sách đang hiển thị. Chính sách cache phải theo đặc tính giá thực tế.

## 5. Đánh giá hiệu quả

Trước khi thử, ghi nhận thời gian từ lúc mở menu đến lúc chọn mô hình và gửi yêu cầu, số lần đổi mô hình, tỷ lệ có báo giá thành công và độ trễ. Sau đó so sánh nhóm có và không có bảng giá với cùng định nghĩa sự kiện và khoảng thời gian. Phân tích riêng người chọn Auto và người chọn thủ công, vì nhu cầu của họ khác nhau.

Chỉ số chính nên là tỷ lệ người chọn thủ công hoàn thành yêu cầu có báo giá trong một phiên. Chỉ số phụ gồm thời gian chọn, số lần đổi mô hình và câu trả lời sau tác vụ “Bạn có hiểu ước tính sẽ tốn bao nhiêu credit không?”. Theo dõi thêm tỷ lệ bỏ dở và chênh lệch giữa giá hiển thị với giá cuối cùng. Chọn ngưỡng thành công sau khi có số liệu nền, tránh đặt mục tiêu phần trăm tùy ý. Nếu số người dùng thấp, ưu tiên phỏng vấn và quan sát thay vì tuyên bố hiệu quả từ một thử nghiệm thiếu mẫu.

## 6. Điểm cần hỏi team

- Giá có phụ thuộc prompt, ảnh tham chiếu, loại tài khoản, khuyến mại hay thời điểm chạy không? Có thể báo trước một mức đáng tin cậy cho từng mô hình không?
- Auto chọn mô hình ở bước nào và có thể xác định giá hoặc khoảng giá trước khi chạy không?
- Có dữ liệu nào cho thấy người dùng thường đổi qua lại để xem giá, hoặc thường chọn Auto vì khó so sánh không?
- Người dùng có quan tâm giá giữa các mô hình hơn chất lượng, thời gian hay khả năng bám ảnh tham chiếu không?
- Luồng xác nhận giá và xử lý thay đổi giá hiện tại hoạt động thế nào?

## 7. Phạm vi demo đề xuất

Dựng prototype tĩnh ngay trên menu Image với ba mô hình và dữ liệu giá giả định. Cho người xem đổi 1K/2K và số ảnh, sau đó thể hiện các trạng thái báo giá, không hỗ trợ và lỗi. Kịch bản trình diễn: người dùng có ngân sách 50 credit, cần hai ảnh vuông, so sánh các lựa chọn và chọn một mô hình phù hợp. Demo này kiểm tra khả năng hiểu giao diện, không chứng minh giá thật hay chất lượng đầu ra. Nếu người dùng không cần so sánh giá ở bước chọn, dừng hoặc điều chỉnh hướng trước khi làm backend.

---

# Các hướng đề xuất bổ sung

## Phạm vi khảo sát và cách đọc

Ngày 20/12/2026, tôi xem thêm Home, Image, Video, Gallery và Approval bằng tài khoản hiện tại. Gallery ở bộ lọc Mine trống, có các tab All, Images, Videos, Audio, Archived, ô tìm kiếm, tùy chọn phạm vi tìm kiếm và bộ lọc Mine/Everyone. Trang Approval có Waiting on me, Mine, All và cả ba đều có số 0 tại thời điểm xem. Menu Video liệt kê nhiều model với khả năng khác nhau, chẳng hạn thời lượng, âm thanh, start/end frame và tham chiếu, trong đó có model chỉ dùng để sửa hoặc nâng độ phân giải video. Sau khi tải xong, cấu hình Seedream 5.0 Flash, 1K, một ảnh hiển thị 270 credit. Con số này là quan sát tại thời điểm xem, không đại diện cho bảng giá hiện tại ở thời điểm khác.

Các mục dưới đây là danh sách cơ hội có thể tiếp tục điều tra. Những tính năng trong trang có dữ liệu, chi tiết workflow, quyền truy cập và kiến trúc backend chưa được kiểm chứng. Không nên coi các giả thuyết là lỗi đã xác nhận. Tôi chưa gửi yêu cầu tạo nội dung hoặc tạo/phê duyệt một đối tượng, vì vậy chưa đo được trải nghiệm đầu cuối.

## Bảng chọn nhanh

| Hướng | Dấu hiệu nhìn thấy | Giá trị cần kiểm tra | Độ chắc chắn |
|---|---|---|---|
| 1. So sánh giá mô hình | Giá hiện sau khi chọn, menu có nhiều model | Quyết định trong ngân sách | Quan sát trực tiếp, nhu cầu chưa đo |
| 2. Chọn video theo yêu cầu | Menu Video mô tả nhiều khả năng khác nhau | Chọn model tương thích nhanh hơn | Quan sát trực tiếp, chưa thử chạy |
| 3. Gallery trống có bước tiếp theo | Gallery Mine trống hướng dẫn nhấp chuột phải tạo folder | Người mới tìm được việc cần làm | Quan sát trực tiếp, cần thử với người dùng |
| 4. Phân biệt Gallery trống và bộ lọc | Gallery có Mine/Everyone, loại nội dung và tìm kiếm | Giảm hiểu nhầm không có dữ liệu | Giả thuyết, chưa thử các tổ hợp |
| 5. Chọn và tìm nội dung mẫu | Home có nhiều Inspiration và loại Workflow/Session/Playbook | Tìm ví dụ phù hợp và tái sử dụng | Quan sát trực tiếp, chưa kiểm tra đầy đủ tìm kiếm |
| 6. Phê duyệt đúng phiên bản | Approval có các nhóm chờ duyệt, của tôi, tất cả | Tránh nhầm phiên bản khi cộng tác | Giả thuyết, chưa xem yêu cầu có dữ liệu |
| 7. Phản hồi phê duyệt cụ thể | Có khu vực Approval | Giảm số vòng sửa qua lại | Giả thuyết, chưa xem màn hình phản hồi |
| 8. Dự toán chi phí workflow | Có Workflow, Image, Video và credit | Giúp quyết định trước khi chạy nhiều bước | Giả thuyết, chưa kiểm tra trình chạy workflow |
| 9. Khôi phục khi tác vụ dài gặp lỗi | Sản phẩm hỗ trợ tạo video và workflow | Giảm công sức chạy lại | Giả thuyết kỹ thuật, chưa quan sát lỗi |
| 10. Truy xuất nguồn gốc kết quả | Gallery chứa kết quả từ session/workflow | Dễ hiểu và tái tạo kết quả | Giả thuyết, chưa mở chi tiết artifact |
| 11. Quản lý tài sản thương hiệu | Có nút Mention và chọn brand | Giảm nhầm tài sản khi tạo | Giả thuyết, chưa kiểm tra thư viện brand |
| 12. Chi phí và hạn mức theo nhóm | Có Analytics và credit | Giúp nhóm dự báo và phân bổ chi phí | Giả thuyết, chưa kiểm tra Analytics |
| 13. Đánh giá chất lượng đầu ra | Có nhiều model và định dạng | Giúp team biết cải tiến nào hiệu quả | Đề xuất nghiên cứu nội bộ |
| 14. Kiểm thử phân quyền giữa brand | Có chuyển brand và nội dung nhóm | Giảm nguy cơ truy cập sai phạm vi | Đề xuất kiểm thử, chưa có bằng chứng lỗ hổng |
| 15. Hỗ trợ bàn phím và khả năng tiếp cận | Nhiều menu, tab và điều khiển tạo | Giảm rào cản thao tác | Cần kiểm thử thực tế |

## 1. So sánh giá mô hình ảnh

Phân tích chi tiết ở phần đầu tài liệu. Hướng này phù hợp nếu muốn đóng góp có phạm vi rõ, có thể dựng prototype nhanh và kiểm chứng bằng bài tập chọn model theo ngân sách. Cần tìm hiểu trước bảng giá có thay đổi theo cấu hình, số ảnh, loại tài khoản hoặc ảnh tham chiếu hay không. Sản phẩm đã hiển thị giá sau khi chọn model, nên phần đóng góp tập trung vào việc so sánh trong cùng cấu hình.

## 2. Lọc model video theo yêu cầu đầu vào và đầu ra

**Tình huống.** Người dùng muốn tạo clip 15 giây có âm thanh từ ảnh đầu và ảnh cuối. Danh sách hiện ghi một số khả năng trong mô tả từng model. Người dùng phải đọc và đối chiếu nhiều dòng, đặc biệt khi một số model chỉ chỉnh sửa video có sẵn.

**Ý tưởng.** Thêm các bộ lọc tự chọn như tạo mới/chỉnh video, thời lượng, âm thanh, ảnh đầu/cuối và độ phân giải. Danh sách chỉ ưu tiên model phù hợp hoặc giải thích rõ điều kiện không khớp. Thông tin khả năng cần lấy từ cùng nguồn cấu hình mà hệ thống dùng khi gửi yêu cầu, tránh giữ một bảng viết tay trong giao diện. Khi không đủ thông tin, ghi “Chưa xác định” thay vì mặc định hỗ trợ.

**Demo.** Dựng menu với ba model giả lập, nhập “15 giây + audio + ảnh đầu/cuối”, xem model phù hợp và lý do model khác bị loại. Thử với 5–8 người, đo tỷ lệ chọn được model tương thích và thời gian chọn. Kiểm tra trước xem giao diện khác hoặc Auto đã giải quyết nhu cầu này tới mức nào.

## 3. Hướng dẫn ngay trong Gallery trống

**Quan sát.** Gallery ở Mine hiển thị “Nothing in the Gallery yet” và hướng dẫn nhấp chuột phải để thêm folder. Trang đã có nút New session trên thanh trên cùng.

**Ý tưởng.** Thử một nút hành động trực tiếp trong trạng thái trống, ví dụ “Tạo nội dung đầu tiên”, và một nút “Tạo thư mục” nếu việc tạo folder có ý nghĩa khi chưa có nội dung. Có thể thêm liên kết xem nội dung nhóm khi người dùng có quyền. Việc này giúp người mới thấy bước tiếp theo ở ngay vị trí họ đang nhìn và giúp người chỉ dùng bàn phím tìm được thao tác tạo folder.

**Cần kiểm chứng.** Xem thao tác chuột phải hiện có thể truy cập qua bàn phím hoặc menu khác không. Thử giao hai nhiệm vụ cho người dùng mới: tạo folder và bắt đầu nội dung đầu tiên. So sánh thời gian, tỷ lệ hoàn thành và chỗ họ dừng lại. Prototype tĩnh đủ để thử trước khi sửa sản phẩm.

## 4. Giải thích trạng thái rỗng theo bộ lọc Gallery

**Tình huống cần thử.** Người dùng bật Mine, một loại nội dung hoặc nhập từ khóa rồi thấy trang trống. Nếu thông báo giống nhau trong mọi trường hợp, họ có thể khó biết tài khoản chưa có nội dung hay chỉ không có kết quả khớp.

**Ý tưởng.** Phân biệt trạng thái chưa có dữ liệu, không khớp tìm kiếm và không khớp bộ lọc. Hiển thị các điều kiện đang áp dụng và nút xóa bộ lọc, đồng thời giữ quyền truy cập dữ liệu theo hệ thống hiện tại. Với tìm kiếm không có kết quả, đề xuất xóa từ khóa hoặc đổi phạm vi nếu người dùng được phép.

**Cách thử.** Tạo dữ liệu thử trong môi trường cho phép, lần lượt thay loại, phạm vi và từ khóa, kiểm tra thông báo. Đo tỷ lệ người tự khôi phục kết quả sau khi lọc quá hẹp. Chưa khẳng định giao diện hiện tại thiếu các trạng thái này vì Gallery đang trống.

## 5. Tìm ví dụ Inspiration theo mục đích

**Quan sát.** Home có dải Inspiration gồm nhiều ví dụ thuộc Workflow, Session và Playbook, cùng nút View all. Người dùng có thể cần tìm một mẫu theo việc muốn làm hơn là nhớ tên mẫu.

**Ý tưởng.** Khảo sát trang View all trước. Nếu chưa đủ, thêm tìm theo nhu cầu như quảng cáo sản phẩm, video đào tạo, resize đa kênh, cùng bộ lọc định dạng và mức độ phù hợp để bắt đầu. Thẻ mẫu nên cho biết đầu vào cần chuẩn bị, loại đầu ra và hành động sử dụng tiếp theo. Chỉ hiển thị chi phí khi có nguồn ước tính phù hợp.

**Demo và đo lường.** Với một danh mục mẫu giả, giao nhiệm vụ “tìm mẫu cho video đào tạo từ ảnh có sẵn”, đo tỷ lệ tìm đúng và số lần mở chi tiết. Nội dung mẫu cần được người phụ trách biên tập gắn nhãn, tránh suy luận tự động sai.

## 6. Gắn quyết định phê duyệt với đúng phiên bản

**Vấn đề cần xác minh.** Một kết quả có thể thay đổi trong lúc đang chờ phê duyệt. Nếu quyết định không gắn với phiên bản cụ thể, người làm và người duyệt có thể hiểu khác nhau về nội dung đã được thông qua.

**Ý tưởng.** Yêu cầu phê duyệt tham chiếu đến một phiên bản cố định, hiển thị thời điểm gửi và người gửi. Nếu có bản mới sau đó, đánh dấu rõ trạng thái của bản mới và cho phép gửi lại theo quy trình của team. Ghi lịch sử quyết định, người thực hiện và thời gian. Không tự coi một bản mới là đã duyệt.

**Cách kiểm chứng.** Trước hết tạo thử hai phiên bản và một yêu cầu trên môi trường thử nghiệm, kiểm tra hành vi hiện có. Nếu sản phẩm đã gắn version, hướng đóng góp có thể thu hẹp thành làm rõ trạng thái trong giao diện. Chỉ số gợi ý là số lần phải hỏi lại bản nào đã được duyệt, thu thập qua phỏng vấn hoặc phản hồi thực tế.

## 7. Phản hồi phê duyệt theo vị trí và thời điểm

**Tình huống.** Người duyệt muốn yêu cầu sửa logo ở góc ảnh hoặc đoạn 00:08 của video. Lời nhận xét chung có thể khiến người làm phải hỏi lại.

**Ý tưởng.** Cho phép gắn nhận xét vào vùng ảnh hoặc mốc thời gian video, kèm trạng thái đã xử lý. Giữ bình luận gắn với phiên bản được gửi duyệt. Khi chuyển phiên bản, hiển thị nguồn gốc nhận xét thay vì tự khẳng định vị trí đó còn chính xác.

**Phạm vi thử.** Prototype ảnh trước với một ghim nhận xét và liên kết đến phiên bản. So sánh thời gian người thực hiện hiểu yêu cầu với nhận xét văn bản thông thường. Trước khi đề xuất triển khai cần xem hệ thống Approval hiện đã hỗ trợ bình luận theo vị trí hay chưa.

## 8. Ước tính chi phí trước khi chạy workflow

**Tình huống cần xác minh.** Một workflow có thể gồm nhiều bước ảnh/video, số lần chạy hoặc cấu hình trung gian. Người dùng cần biết phạm vi chi phí trước khi khởi chạy, nhất là khi giá từng bước phụ thuộc đầu ra trước đó.

**Ý tưởng.** Hiển thị bảng các bước có thể ước lượng, điều kiện ảnh hưởng giá và tổng dự kiến. Nếu nhánh hoặc số lượt chưa xác định, hiển thị phần chưa xác định và giới hạn trên chỉ khi có cơ sở tính. Khi chạy, hiển thị chi phí đã phát sinh và dự toán còn lại nếu hệ thống hỗ trợ. Cần mô tả rõ chính sách tính phí cho bước lỗi hoặc chạy lại theo quy tắc thực tế.

**Cách thử.** Xem workflow thật và hợp đồng billing trước, sau đó mô phỏng một workflow ba bước bằng dữ liệu giả. Kiểm tra người dùng có thể xác định chi phí lớn nhất có cơ sở và phần chưa chắc chắn hay không. Cần kiểm soát tải báo giá và quyền xem chi phí.

## 9. Khôi phục workflow khi tác vụ dài bị gián đoạn

**Giả thuyết kỹ thuật.** Một bước video có thể chạy lâu, gặp timeout hoặc lỗi mạng sau khi nhà cung cấp đã nhận lệnh. Nếu chạy lại thiếu kiểm soát, có nguy cơ tạo trùng hoặc tính phí ngoài dự kiến. Chưa có bằng chứng lỗi này xảy ra trong Vita Dream.

**Ý tưởng.** Lưu trạng thái bền vững cho từng bước, dùng mã yêu cầu ổn định khi nhà cung cấp hỗ trợ idempotency, kiểm tra trạng thái trước khi gửi lại, và chỉ chạy lại các bước đủ điều kiện. Giao diện phân biệt đang chạy, chưa rõ kết quả, lỗi có thể thử lại và hoàn thành. Với nhà cung cấp không hỗ trợ chống trùng, cần cơ chế đối soát và không hứa bảo đảm tuyệt đối.

**Demo.** Dùng mock provider để mô phỏng mất phản hồi sau khi nhận lệnh, khởi động lại worker và kiểm tra không tạo lại tác vụ khi đã xác định được kết quả. Xác nhận chính sách tính phí và khả năng API của từng provider trước khi thiết kế.

## 10. Xem nguồn gốc và dùng lại cấu hình kết quả

**Tình huống cần kiểm tra.** Sau vài tuần, người dùng tìm lại một ảnh trong Gallery và muốn biết ảnh được tạo từ session nào, bằng model và cấu hình nào, hoặc muốn tạo một biến thể.

**Ý tưởng.** Trong chi tiết artifact, hiển thị thông tin nguồn mà người dùng có quyền xem, thời điểm, model, cấu hình và liên kết về session/workflow. Nút “Dùng lại cấu hình” mở bản nháp để người dùng kiểm tra trước khi chạy. Nếu model hoặc asset đã đổi, giải thích rõ. Chỉ cho xem prompt, asset tham chiếu và lịch sử khi phù hợp với quyền của người xem.

**Kiểm chứng.** Mở một artifact thật và kiểm tra thông tin hiện có. Thử tác vụ “tìm cách tạo một biến thể gần giống” và đo số bước. Không hứa tái tạo ảnh giống hệt vì model và điều kiện thực thi có thể thay đổi.

## 11. Chọn đúng tài sản thương hiệu trong lúc tạo

**Quan sát.** Có bộ chọn brand và nút Mention (@) trong ô tạo. Chưa kiểm tra nội dung hay khả năng của menu Mention.

**Ý tưởng.** Nếu chưa có, hiển thị tên, loại, phiên bản và bản xem trước của tài sản khi nhắc đến, kèm chỉ dẫn tài sản nào cần giữ nguyên. Khi tài sản bị thay thế hoặc người dùng mất quyền, báo rõ trước khi chạy. Các quy tắc giữ nguyên logo/sản phẩm phải phản ánh khả năng kỹ thuật thực tế, không dùng nhãn bảo đảm nếu pipeline không bảo đảm được.

**Demo.** Dùng asset mẫu để kiểm tra người dùng phân biệt hai phiên bản logo và biết asset nào đã được chọn. Đo tỷ lệ chọn đúng, sau đó xác minh kết quả đầu ra bằng quy trình đánh giá được team thống nhất.

## 12. Dự báo chi phí và hạn mức cho nhóm

**Giả thuyết.** Người quản lý có thể cần biết mức dùng credit theo thời gian và dự báo phần còn lại của kỳ. Sản phẩm có mục Analytics nhưng tôi chưa kiểm tra nội dung hoặc quyền xem.

**Ý tưởng.** Sau khi đối chiếu Analytics hiện có, cân nhắc bổ sung xu hướng tiêu thụ, ước lượng thời gian dùng hết theo lịch sử gần đây, cùng các cảnh báo ngưỡng do quản trị viên đặt. Nêu rõ dự báo không bảo đảm, không dùng chi phí cá nhân ngoài phạm vi quyền được cấp.

**Demo.** Dữ liệu giả cho ba tuần, thể hiện một đợt tăng chi bất thường và khoảng dự báo thay vì một ngày chính xác giả tạo. Kiểm chứng với người quản lý thực tế họ cần quyết định gì từ biểu đồ trước khi phát triển.

## 13. Bộ đánh giá chất lượng đầu ra theo công việc

**Vấn đề.** Khi thay model hoặc prompt, team cần biết thay đổi có giúp người dùng làm việc tốt hơn không. Đánh giá bằng một vài ảnh đẹp dễ bỏ sót chữ sai, sai thương hiệu hay kết quả không dùng được.

**Ý tưởng.** Xây bộ bài toán nhỏ, được phép sử dụng, đại diện cho các công việc như poster, ảnh sản phẩm và resize. Lưu input, cấu hình, thời điểm chạy và phiên bản model. Người đánh giá chấm theo rubric cụ thể như đúng yêu cầu, chữ, thương hiệu, lỗi thị giác và mức có thể sử dụng. Chấm ẩn danh cặp kết quả, có ít nhất hai người cho một tập con để kiểm tra độ nhất quán. AI có thể hỗ trợ sàng lọc nhưng điểm cuối cần người kiểm tra theo mục đích sử dụng.

**Demo.** Chạy trên 10 brief được phép dùng, so hai cấu hình với ngân sách được duyệt, ghi lại cả chi phí và thời gian. Đây là nghiên cứu nội bộ, không chứng minh model nào tốt nhất cho mọi tác vụ. Cần tránh đưa tài sản nhạy cảm vào bộ đánh giá khi chưa có quyền.

## 14. Kiểm thử phân quyền và cách ly dữ liệu giữa brand

**Bối cảnh.** Có bộ chọn brand và nội dung dùng chung, nên quyền truy cập là điều đáng kiểm tra. Chưa có bằng chứng về lỗ hổng.

**Ý tưởng.** Lập ma trận vai trò × thao tác × tài nguyên, gồm danh sách, xem chi tiết, tải xuống, tìm kiếm, xem lịch sử và phê duyệt. Dùng hai brand và tài khoản thử được cấp phép, kiểm tra cả thay đổi quyền trong lúc phiên làm việc còn mở. Đảm bảo kiểm tra quyền ở phía dịch vụ cho mọi thao tác và liên kết tệp, không chỉ ẩn nút trên giao diện.

**Demo.** Trong môi trường thử, tạo một asset giả cho mỗi brand. Xác nhận tài khoản chỉ thấy dữ liệu được cấp quyền, kể cả qua tìm kiếm và liên kết đã lưu. Ghi rõ vai trò, dữ liệu thử và kết quả cho team. Không kiểm tra trên tài khoản hay nội dung của người khác khi chưa được phép.

## 15. Kiểm thử khả năng tiếp cận các luồng chính

**Bối cảnh.** Giao diện có nhiều tab, menu model và điều khiển tạo. Gallery trống hướng dẫn nhấp chuột phải. Cần xác minh người dùng có thể hoàn thành tác vụ bằng bàn phím và công nghệ hỗ trợ.

**Ý tưởng.** Kiểm tra thứ tự focus, tên điều khiển, trạng thái được chọn, đóng menu bằng Escape, thông báo tải/báo giá, độ tương phản và thao tác tạo folder. Ưu tiên các vấn đề ngăn hoàn thành tác vụ, sau đó sửa và kiểm tra lại bằng bàn phím cùng trình đọc màn hình. Cây accessibility quan sát được có nhãn cho nhiều điều khiển, nhưng điều này chưa đủ kết luận toàn bộ luồng đạt yêu cầu.

**Demo.** Quay một lần thao tác không dùng chuột với các bước chọn Image, chọn model, chọn tỷ lệ và tìm cách tạo folder. Liệt kê bước tái hiện, hành vi quan sát, hành vi mong đợi và mức ảnh hưởng. Không cần gửi tác vụ tạo ảnh để kiểm tra phần điều hướng này.

## Chọn đề tài để phát triển sâu

Nếu muốn một đề tài dễ trình diễn và bám sát quan sát hiện tại, ưu tiên **lọc model video theo yêu cầu** hoặc **cải thiện Gallery trống**. Hướng đầu có chiều sâu về mô hình dữ liệu khả năng và bài toán chọn lựa. Hướng sau nhỏ hơn, có thể kiểm chứng nhanh bằng usability test. Nếu muốn thiên về kỹ thuật hệ thống, cân nhắc **khôi phục workflow khi gián đoạn**, nhưng phải kiểm tra kiến trúc thực tế và phạm vi được phép tiếp cận trước khi đưa ra kết luận.

Các đề xuất về Approval, workflow, analytics và phân quyền cần xem sản phẩm trong trạng thái có dữ liệu hoặc trao đổi với team trước. Một số khả năng có thể đã tồn tại ở nơi chưa khảo sát. Tài liệu này dùng để chọn hướng nghiên cứu và chuẩn bị câu hỏi, không thay thế trải nghiệm thực tế của người trình bày.

