# Đề xuất hệ thống đánh giá video sáng tạo theo thương hiệu

## 1. Bài toán

Một video trông đẹp chưa chắc đã dùng được. Logo có thể đúng ở khung đầu nhưng bị méo ở giữa clip; chữ trên bao bì có thể thay đổi; nhạc có thể nghe được nhưng không có quyền sử dụng. Ngược lại, một video không thật ấn tượng vẫn có thể đáp ứng đầy đủ brief và được dùng sau vài chỉnh sửa nhỏ.

Tôi đề xuất đánh giá theo hai câu hỏi riêng:

1. **Nếu có đủ thông tin cần thiết, người duyệt có chấp nhận xuất bản video nguyên trạng không?** Evaluator dự đoán quyết định đó, nêu lý do và chuyển trường hợp không chắc chắn cho người kiểm tra. Quyết định xuất bản cuối cùng thuộc người có thẩm quyền.
2. **Agent cần cải thiện ở bước nào?** Mỗi lỗi được gắn với thời điểm, bằng chứng và nguyên nhân có thể kiểm tra, sau đó đưa vào bộ kiểm thử để so sánh phiên bản agent.

Đơn vị đánh giá là **một phiên bản video cụ thể, gắn với brief, thương hiệu, kênh và tài sản được duyệt tại thời điểm tạo**. Cùng một video có thể đạt với một kênh nhưng không đạt với kênh khác. Không dùng một điểm thẩm mỹ chung để đại diện cho tất cả các yêu cầu.

Trong [phiên Dream đã khảo sát](HarnessArchitecture.md), agent tạo video quảng cáo 12 giây, đọc brand guidelines và kiểm tra một số khung hình. Agent cũng nói chưa nghe nội dung nhạc và đề nghị người dùng xem/nghe trước khi sử dụng. Đây là một ví dụ về giới hạn kiểm tra trong một phiên, không phải kết luận về mọi video do Dream tạo. Thiết kế dưới đây chưa được triển khai hay xác thực trên dữ liệu thật.

## 2. Đầu vào, đầu ra và luồng xử lý

```mermaid
flowchart LR
    A[Brief + kênh + guidelines + asset đã duyệt] --> B[Chuẩn hóa yêu cầu thành checklist]
    V[Video + audio + metadata + trace] --> C[Kiểm tra kỹ thuật và nội dung]
    B --> C
    C --> D[Video, audio, chữ, logo, sản phẩm, claim]
    D --> E[Đối chiếu rubric và quy tắc bắt buộc]
    E --> F{Đủ bằng chứng?}
    F -->|Có lỗi bắt buộc| G[Cần sửa]
    G --> S[Agent hoặc người sửa]
    S --> N[Phiên bản video mới]
    N --> C
    F -->|Thiếu hoặc không chắc| H[Người kiểm tra]
    F -->|Có vẻ đạt| H
    H --> I[Nhãn cuối + lỗi + bằng chứng]
    I --> J[Phân tích nguyên nhân và cải thiện agent]
    J --> K[Chạy lại bộ kiểm thử và so sánh]
    K --> C
```

Đầu vào cần lưu theo phiên bản: brief gốc và bản đã xác nhận; kênh/định dạng; danh sách logo, ảnh sản phẩm, font và thông điệp được phép dùng; quy định nhận diện và nội dung; video/audio đầu ra; trace có thể truy cập; thời gian, model, prompt/cấu hình và chi phí khi có. Nếu không có nguồn xác nhận cho một yêu cầu, hệ thống trả **chưa xác minh**, không tự xem là đạt.

Đầu ra gồm: trạng thái **Có vẻ đạt / Cần sửa / Cần người kiểm tra**, danh sách tiêu chí, kết quả từng tiêu chí, bằng chứng có timestamp hoặc vùng ảnh, mức độ chắc chắn và đề xuất sửa. Điểm số chỉ dùng để ưu tiên kiểm tra hoặc so sánh những video đã qua các điều kiện bắt buộc.

Khi chỉ có giao diện Dream, evaluator có thể là một ứng dụng riêng: người dùng tải video xuống và cung cấp brief, asset, guideline cùng hồ sơ quyền; ứng dụng tự kiểm tra những mục có thể đo rồi trả báo cáo. Có thể tự động lấy dữ liệu nếu một tích hợp được phép thực sự hỗ trợ đủ thao tác; browser automation cũng là một khả năng nhưng phụ thuộc đăng nhập và thay đổi giao diện. Chưa xác minh được tích hợp nào của Dream đủ cho luồng này. Đây là thiết kế, chưa phải ứng dụng đã được xây dựng.

## 3. Rubric: thế nào là publish-ready?

Trước mỗi chiến dịch, người phụ trách thương hiệu xác nhận checklist cho brand, mục đích và kênh. Các ví dụ dưới đây là khung khởi đầu, không phải quy định cố định của Vita Dream.

| Nhóm | Điều cần kiểm tra | Cách đánh giá ban đầu | Nếu không đạt hoặc thiếu bằng chứng |
|---|---|---|---|
| Yêu cầu bắt buộc | Đủ nội dung/cảnh, thời lượng, tỉ lệ, ngôn ngữ, CTA theo brief đã duyệt | So metadata và checklist; người xem toàn bộ clip để xác nhận nội dung | Sai yêu cầu bắt buộc: cần sửa. Brief mâu thuẫn hoặc thiếu: hỏi người phụ trách |
| Thương hiệu | Đúng logo được duyệt, màu, cách dùng tên/font, khoảng cách và khả năng đọc | So với asset/guidelines đúng phiên bản; kiểm tra các cảnh có xuất hiện thương hiệu | Logo sai, méo hoặc dùng bản chưa duyệt là lỗi nghiêm trọng; không tìm thấy logo gốc là chưa xác minh |
| Sản phẩm và thông tin | Đúng sản phẩm, số lượng, hình dáng, bao bì; không thêm giá, ưu đãi hay công dụng chưa được xác nhận | So hình gốc, OCR, transcript và danh sách claim đã duyệt; người duyệt các điểm không chắc | Sản phẩm sai hoặc claim đã xác nhận sai/không được phép: không đạt; thiếu nguồn để kiểm chứng claim: chưa xác minh |
| Hình ảnh và chuyển động | Không có lỗi hình nghiêm trọng, nhấp nháy, vật thể biến dạng hoặc chuyển cảnh gây khó hiểu | Xem clip liên tục và đối chiếu các mốc; công cụ chỉ khoanh vùng nghi ngờ | Lỗi ảnh hưởng nội dung/sản phẩm là cần sửa; lỗi nhẹ ghi kèm mốc và mức độ |
| Văn bản và audio | Chữ chính xác, dễ đọc trên màn hình mục tiêu; lời thoại, âm nhạc và âm lượng phù hợp | OCR/ASR hỗ trợ; nghe toàn bộ và xem bản hiển thị ở kích thước đích | Chữ quan trọng sai hoặc âm thanh lỗi là cần sửa; không nghe được thì chưa xác minh |
| Kỹ thuật và quyền sử dụng | File mở được; codec, kích thước, thời lượng phù hợp yêu cầu; quyền dùng hình, nhạc, giọng và các phê duyệt cần thiết | `ffprobe`, kiểm tra file và đối chiếu hồ sơ quyền/phê duyệt | Xác nhận không có quyền dùng: không đạt; thiếu hồ sơ hoặc không giải mã được: chưa xác minh, chưa thể chuyển xuất bản |
| Chất lượng sáng tạo | Bố cục, nhịp, cảm xúc, thông điệp và mức phù hợp với đối tượng | Người chấm rubric 1–5 với mô tả cụ thể cho từng chiến dịch | Điểm thấp tạo yêu cầu chỉnh sửa; không bù được lỗi bắt buộc ở các nhóm trên |

Với từng tiêu chí, người đánh giá ghi **đạt / không đạt / không áp dụng / chưa xác minh**, kèm thời điểm và lý do. Ví dụ “không có lời thoại” là *không áp dụng* cho kiểm tra phát âm khi brief không yêu cầu; file âm thanh không đọc được là *chưa xác minh*. Mức độ lỗi gồm **nghiêm trọng** (ngăn xuất bản), **cần sửa** và **nhẹ**. Chủ thương hiệu phải duyệt danh sách lỗi nghiêm trọng trước khi sử dụng rubric.

**Ví dụ để hai người chấm cùng một cách.** Trước khi chấm, brand owner phê duyệt rubric và ngưỡng áp dụng cho chiến dịch:

- **Logo:** Đạt khi đúng phiên bản được duyệt, không bị thay đổi nhận diện và đáp ứng vị trí/kích thước bắt buộc trong brief. Không đạt nếu dùng sai logo hoặc bị biến dạng làm đổi nhận diện. Không áp dụng nếu brief và guideline xác nhận không cần logo; chưa xác minh nếu thiếu logo gốc hoặc không xem được đoạn có logo. Ghi thời điểm, khung hình và asset đối chiếu.
- **Độ rõ thông điệp**, chấm sau một lượt xem ở kích thước thiết bị đích: **1** = người xem không xác định được thông điệp chính; **3** = xác định được nhưng cần xem lại hoặc cân nhắc; **5** = xác định đúng ngay sau một lượt. Điểm 2 và 4 nằm giữa các mốc. Trong pilot, đề xuất **dưới 3 là phải sửa**, nhưng chỉ áp dụng sau khi brand owner duyệt ngưỡng; đây là ví dụ cần hiệu chỉnh, không phải kết quả thử nghiệm. Nếu brief quy định vùng an toàn cho chữ/logo hoặc phụ đề, kiểm tra theo bản quy định đó; không tự đặt quy tắc của kênh.

Nhãn tham chiếu được gắn cho video nguyên trạng, dựa trên **quyết định dự kiến của người duyệt nếu có đủ thông tin**, gồm cả nội dung và quyền sử dụng. Tách nhãn này khỏi trạng thái xử lý hồ sơ:

- **Ready:** người duyệt có đủ thông tin và chấp nhận đưa nguyên phiên bản đó sang bước xuất bản, không cần chỉnh sửa nội dung.
- **Not ready:** đã xác nhận ít nhất một lỗi hoặc vi phạm quyền khiến người duyệt yêu cầu sửa/không chấp nhận xuất bản nguyên trạng. Nếu vừa có lỗi đã xác nhận vừa có mục chưa rõ, ghi Not ready cùng các mục chưa rõ.
- **Chưa xác định:** chưa thấy lỗi đủ để kết luận Not ready nhưng còn thiếu bằng chứng cần thiết để kết luận Ready. Không đưa vào mẫu tính chỉ số nhị phân cho tới khi bổ sung bằng chứng hoặc phân xử; vẫn báo cáo số lượng và tỷ lệ.

**Trạng thái vận hành** là một trường khác: **Có thể chuyển xuất bản** chỉ khi người có thẩm quyền đã duyệt video nguyên trạng và mọi hồ sơ, quyền, bước phê duyệt bắt buộc đều hoàn tất; các trường hợp còn lại là **Chưa thể chuyển**. Ví dụ, đã xác nhận giấy phép không cho dùng nhạc thì nhãn là Not ready; chưa tìm được giấy phép thì nhãn là Chưa xác định. Cả hai đều chưa thể chuyển xuất bản. Nếu nội dung đã qua review nhưng còn thiếu thủ tục không dùng để phán đoán nội dung, kết quả vận hành vẫn là chưa thể chuyển cho đến khi hoàn tất. Không dự đoán “Ready” đồng nghĩa với đã được duyệt thực tế.

Không lấy trạng thái “đã lưu Gallery” hay “đã đăng” làm nhãn tự động: video có thể đã bị sửa, hoặc đã được đăng dù còn thiếu kiểm tra. Nếu đo phiên bản cuối được đăng, phải liên kết đúng ID, hash file và lịch sử chỉnh sửa.

## 4. Bộ đánh giá kết hợp máy và người

### Máy kiểm tra những gì có thể đo

1. **Kỹ thuật:** đọc metadata bằng `ffprobe`, kiểm tra thời lượng, tỉ lệ, độ phân giải, video/audio stream, khả năng giải mã và các khoảng âm thanh bất thường. Âm lượng không chứng minh nội dung nhạc phù hợp hoặc có bản quyền.
2. **Theo dõi nội dung:** lấy mẫu khung hình theo thời gian và ở chỗ chuyển cảnh; dùng OCR để tìm chữ và nhận diện vị trí logo/sản phẩm. Các phương pháp này có thể bỏ sót lỗi diễn ra giữa hai mẫu, nên phải ghi rõ phạm vi đã xem. Với lỗi thoáng qua, tăng mật độ lấy mẫu hoặc phân tích toàn bộ video khi công cụ cho phép.
3. **Audio và lời nói:** dùng ASR để đối chiếu script, kiểm tra đoạn im lặng hoặc mức âm bất thường. Nếu brief xác nhận video không cần audio thì tiêu chí tương ứng không áp dụng; nếu có audio nhưng không đọc hoặc không nghe được thì chưa xác minh. Người duyệt nghe toàn bộ khi audio là một phần của sản phẩm; ASR chỉ hỗ trợ.
4. **Đối chiếu brand và claim:** tìm điểm bất đồng giữa OCR/ASR, checklist và tài sản đã duyệt. Model đa phương thức có thể đưa ra nhận xét kèm timestamp, nhưng nhận xét cần được kiểm chứng như một dự đoán, không coi model là nguồn xác nhận sự thật.
5. **Tổng hợp:** một lỗi kỹ thuật hoặc brand được quy định là bắt buộc có thể chặn trạng thái “có vẻ đạt”. Thiếu nguồn tham chiếu hay công cụ thất bại dẫn tới **cần người kiểm tra**, không phải tự động pass.

Với mỗi lần model judge chạy, lưu phiên bản model, prompt, cấu hình, brief/asset được cung cấp, thời điểm, những đoạn video/audio thực sự đã xem và kết quả. Chạy lặp một tập con với cùng đầu vào, báo tỷ lệ đổi quyết định và lỗi/timestamp khác nhau; điều này đo độ ổn định, không chứng minh độ đúng.

Không đưa ra ngưỡng cụ thể cho OCR, logo hay model judge trước khi có dữ liệu nhãn và đo lỗi. Ví dụ: so khớp pixel đơn thuần không phù hợp khi logo được đặt trên nền khác hoặc thay đổi kích thước hợp lệ; ngược lại, điểm tương đồng cao không bảo đảm logo không bị méo ở một đoạn ngắn.

### Người duyệt làm gì?

Người duyệt nhận brief, asset gốc và video nguyên trạng; xem toàn bộ video, nghe audio, kiểm tra các cảnh và thông tin quan trọng, sau đó ghi quyết định theo rubric. Với tập dùng để đánh giá chất lượng evaluator, người chấm **không thấy điểm hay gợi ý của evaluator trước khi đưa ra nhãn đầu tiên**, tránh bị dẫn dắt. Các ca bất đồng được chuyển cho người thứ ba phân xử và lưu cả nhãn ban đầu lẫn lý do quyết định cuối.

Ở giai đoạn đầu, evaluator chỉ hỗ trợ sắp xếp công việc và đề xuất điểm cần xem. Nếu sau này dùng tự động phân luồng, các trường hợp rủi ro cao, thiếu bằng chứng hoặc độ chắc chắn thấp vẫn phải qua người duyệt; chưa đề xuất tự xuất bản.

## 5. Xây bộ dữ liệu và nhãn tham chiếu

Chọn các brief và tài sản **được phép dùng cho đánh giá**. Tập dữ liệu cần có cả kết quả đạt, lỗi rõ ràng, lỗi khó phát hiện và các trường hợp thiếu bằng chứng. Phân tầng theo brand, loại sản phẩm, ngôn ngữ, kênh, tỉ lệ, độ dài, có/không có thoại, cách tạo và phiên bản agent. Ghi nguồn gốc dữ liệu, quyền sử dụng, phiên bản guideline, mức độ nhạy cảm và thời hạn lưu.

Một bộ khởi động khả thi:

- **10 brief** khác nhau, mỗi brief chạy hai cấu hình agent, lưu mọi phiên bản và chi phí. Đây là pilot kiểm tra quy trình, không đủ chứng minh hệ thống tổng quát.
- Với pilot, hai người chấm độc lập toàn bộ video; đo mức đồng thuận thô theo nhãn và từng loại lỗi, liệt kê các bất đồng rồi phân xử. Ở tập lớn hơn, tính thêm Cohen’s kappa khi phù hợp và báo cáo số mẫu mỗi nhóm; không dùng một con số đồng thuận để che việc định nghĩa rubric chưa rõ.
- Khi mở rộng, tách **phát triển**, **chọn ngưỡng/hiệu chỉnh** và **kiểm định cuối** theo mục tiêu sử dụng. Nếu kiểm tra **brand/asset đã biết với brief mới**, chia theo brief hoặc chiến dịch, có thể dùng chung logo giữa các tập khi đó là điều sẽ xảy ra trong thực tế; công bố asset dùng chung. Nếu kiểm tra **brand hoặc asset mới**, giữ riêng brand/asset chưa dùng trong phát triển hay hiệu chỉnh. Video cùng nguồn, các bản sửa và brief gần trùng luôn vào cùng một tập; thêm một tập theo thời gian để đo thay đổi sau này. Không dùng kết quả một phép chia để khẳng định đã tổng quát cho mọi trường hợp.
- Tách một tập lỗi nghiêm trọng hiếm gặp để kiểm thử khả năng phát hiện, nhưng báo riêng cách lấy mẫu. Không lấy tỷ lệ lỗi từ tập cố tình chứa nhiều lỗi làm tỷ lệ lỗi trong thực tế.

Người gắn nhãn cần hướng dẫn kèm ví dụ ranh giới: logo nhỏ nhưng đúng, logo bị biến dạng, claim thiếu nguồn, video không có audio theo yêu cầu. Trước khi chấm chính thức, cùng chấm thử và sửa định nghĩa ở những tiêu chí gây bất đồng. Không huấn luyện người chấm bằng chính video thuộc tập kiểm định cuối.

## 6. Kiểm chứng evaluator có dự đoán được người duyệt không

Đánh giá trên tập chưa dùng để thiết kế rubric hoặc chọn ngưỡng. Nhãn người duyệt đã phân xử là chuẩn tham chiếu cho thử nghiệm này, không phải chân lý bất biến; khi chính sách brand thay đổi cần gắn nhãn lại hoặc tạo phiên bản tập mới.

| Chỉ số | Cách tính và ý nghĩa |
|---|---|
| **Precision của “có vẻ đạt”** | Số video máy nói Có vẻ đạt và người xác nhận Ready / số video máy nói Có vẻ đạt **có nhãn người xác định**. Báo thêm số video máy nói đạt nhưng người Chưa xác định. |
| **False-pass toàn bộ** | Số video thực tế Not ready bị máy đánh dấu Có vẻ đạt / **tổng số video Not ready có nhãn xác định**, gồm cả video máy chuyển người kiểm tra. |
| **False-pass khi máy ra quyết định** | Cùng tử số / số video thực tế Not ready mà máy đã đánh dấu Có vẻ đạt hoặc Cần sửa; không tính ca máy chuyển người kiểm tra trong mẫu số. Báo cả số tuyệt đối. |
| **Báo cần sửa nhầm** | Số video thực tế Ready bị máy đánh dấu Cần sửa / tổng số video Ready có nhãn xác định; báo thêm mẫu số trong nhóm máy ra quyết định và số ca chuyển người kiểm tra. |
| **Recall của lỗi nghiêm trọng** | Trong các video có lỗi nghiêm trọng theo người duyệt, bao nhiêu được evaluator phát hiện đúng loại lỗi. Báo riêng logo, sản phẩm, claim, audio…; không gộp để che nhóm hiếm. |
| **Coverage và abstention** | Coverage = số ca máy đánh dấu Có vẻ đạt hoặc Cần sửa / tổng số ca có nhãn xác định; abstention = số ca máy chuyển người kiểm tra / cùng mẫu số. Báo riêng mỗi tỷ lệ trên nhóm Ready và nhóm Not ready, và cả số ca nhãn người Chưa xác định. |
| **Hiệu chuẩn xác suất** | Nếu hệ thống trả xác suất ready, chia nhóm theo xác suất và so tỷ lệ ready thực tế; báo calibration plot/Brier score khi có đủ mẫu. Không diễn giải độ tự tin tự khai của model là xác suất đã hiệu chuẩn. |
| **Hiệu quả thực tế** | So thời gian người duyệt, số vòng sửa và chi phí cho mỗi video được chấp nhận với quy trình không có evaluator; vẫn đo lỗi lọt qua sau review. |

Ví dụ giả định: trong **100 video có nhãn xác định**, có 50 Ready và 50 Not ready. Máy nói Có vẻ đạt với 36 Ready và 4 Not ready; nói Cần sửa với 8 Ready và 26 Not ready; chuyển người kiểm tra 6 Ready và 20 Not ready. Precision = **36/40 = 90%**; false-pass toàn bộ = **4/50 = 8%**; false-pass khi máy ra quyết định = **4/(4+26) = 13,3%**. Báo cần sửa nhầm = **8/50 = 16%**; coverage = **74/100 = 74%**; abstention trên nhóm Not ready = **20/50 = 40%**. Đây không phải kết quả thử nghiệm. Những ca người gán Chưa xác định không có trong 100 ca này và phải được báo riêng.

Chọn ngưỡng trên tập hiệu chỉnh theo chi phí lỗi và năng lực review, sau đó **khóa ngưỡng** trước khi chạy tập kiểm định cuối. Báo theo từng brand/kênh/ngôn ngữ và loại lỗi, kèm số mẫu và khoảng tin cậy; nhóm quá nhỏ chỉ dùng để phát hiện vấn đề, không tuyên bố đạt mục tiêu. Với mẫu phụ thuộc nhau, bootstrap theo **brief hoặc chiến dịch**, không coi các phiên bản cùng brief là độc lập. Tỷ lệ ready thực tế ảnh hưởng precision: nếu tập kiểm định bị cân bằng nhân tạo, cần đánh giá thêm trên mẫu gần phân bố sử dụng thực tế hoặc ước tính lại theo tỷ lệ nền có căn cứ.

**Tiêu chí triển khai đề xuất:** trước pilot, nhóm sản phẩm và brand owner thống nhất mức false-pass và tỷ lệ bỏ sót lỗi nghiêm trọng chấp nhận được, mức bao phủ và thời gian review kỳ vọng. Ví dụ ngưỡng thử nghiệm nội bộ có thể là false-pass ≤ 5%, nhưng chỉ dùng khi có đủ mẫu và cận trên khoảng tin cậy cũng đáp ứng mức đó. Không tuyên bố hệ thống đáng tin chỉ vì kết quả điểm đạt trên vài chục video.

Để hình dung quy mô: với **0 false-pass trong 59 ca Not ready độc lập**, cận trên khoảng tin cậy một phía 95% theo phép tính nhị thức chính xác là `1 − 0,05^(1/59) ≈ 4,95%`. Đây chỉ là minh họa trường hợp không có lỗi, không phải tính cỡ mẫu đầy đủ; nhiều video cùng brief không mặc nhiên độc lập. Kiểm tra recall của lỗi logo hay claim cần đủ ca thực sự có từng loại lỗi, không phải 59 video bất kỳ.

### Kiểm tra evaluator có giúp người duyệt không

Độ chính xác so với nhãn tham chiếu và hiệu quả khi dùng trong công việc là hai thử nghiệm khác nhau. Sau khi khóa rubric, tổ chức một thử nghiệm review:

1. Gom các biến thể cùng brief vào một cụm; phân bổ ngẫu nhiên các cụm tương đương về brand, độ khó và kênh vào **review thông thường** hoặc **review có gợi ý evaluator**. Cân bằng người duyệt và thứ tự xử lý; không để cùng một người xem phiên bản gần trùng ở cả hai nhóm.
2. Nhóm có hỗ trợ thấy timestamp và lý do máy gợi ý; nhóm đối chứng nhận cùng video, brief và tài liệu nhưng không thấy gợi ý. Ghi thời gian từ lúc nhận đủ đầu vào đến quyết định, thời gian sửa, lỗi báo nhầm, số vòng sửa và chi phí trên mỗi video được chấp nhận. Tính cả chi phí evaluator.
3. Một nhóm kiểm tra độc lập, không biết video thuộc nhánh nào, xem lại toàn bộ video sau review ở cả hai nhóm và đối chiếu lỗi nghiêm trọng còn sót. Lưu cả video trước/sau sửa và quyết định, không chỉ trường hợp đã xuất bản.
4. Trước thử nghiệm, thống nhất mức giảm thời gian tối thiểu có ý nghĩa và giới hạn tăng lỗi lọt có thể chấp nhận. Báo chênh lệch cùng khoảng tin cậy theo cụm brief, số ca, thời gian và chi phí. Pilot nhỏ chỉ kiểm tra tính khả thi; chưa đủ kết luận về hiệu quả hay không thua kém.

Nếu chỉ kiểm tra các ca máy nói Có vẻ đạt, sẽ không đo được lỗi báo cần sửa nhầm. Do đó tập kiểm định evaluator phải có nhãn người độc lập cho **cả ba đầu ra của máy**, kể cả ca Cần sửa và chuyển người kiểm tra.

## 7. Dùng kết quả để cải thiện agent

Mỗi lỗi cần có một bản ghi có thể hành động:

| Trường | Ví dụ |
|---|---|
| Phiên bản đầu vào/đầu ra | Brief B12, guideline G3, asset A7, video V2, cấu hình agent C1 |
| Lỗi và bằng chứng | `PRODUCT_LABEL_CHANGED`, nghiêm trọng, 00:04.2–00:05.1; ảnh crop và ảnh sản phẩm gốc |
| Bước liên quan | Chọn asset, viết prompt, gọi model, ghép cảnh hoặc kiểm tra output |
| Giả thuyết nguyên nhân | Ví dụ: agent không chuyển ảnh gốc sang bước dựng hoặc model vẽ lại sản phẩm. Đây là giả thuyết cần xác nhận bằng trace. |
| Hành động | Gắn asset gốc khi dựng; yêu cầu người dùng cung cấp ảnh rõ hơn; bổ sung kiểm tra nhãn hoặc chọn cấu hình khác |
| Kiểm tra lại | Cùng brief, so bản cũ/mới; đo lỗi mục tiêu, lỗi mới, chi phí và thời gian |

Phân nhóm lỗi theo **loại × bước × brand/kênh**, ưu tiên theo số video bị ảnh hưởng, mức nghiêm trọng và chi phí sửa. Không tự quy mọi lỗi cho model tạo video: có thể lỗi do brief mơ hồ, guidelines thiếu, agent chọn nhầm asset, bước dựng hoặc chính evaluator nhận diện sai.

Để so sánh thay đổi agent A/B, dùng cùng brief và đầu vào, chạy nhiều lần nếu ngân sách cho phép; ghi lại model, cấu hình và seed nếu có nhưng không giả định seed bảo đảm tái lập. Xáo thứ tự, ẩn nhãn cấu hình khi người duyệt chấm, và so sánh theo cặp trên cùng brief. Báo chênh lệch tỷ lệ ready, lỗi nghiêm trọng, chi phí và thời gian, với khoảng tin cậy theo brief. Chỉ đưa thay đổi vào sử dụng khi cải thiện được mục tiêu đã chọn mà không làm xấu các giới hạn chất lượng quan trọng. Giữ lại các ví dụ lỗi đã xác nhận thành regression set và có tập kiểm định cuối riêng để tránh tối ưu quá mức vào các ca đã biết.

### Đo theo tất cả brief, kể cả khi không có video

Trước khi chạy A/B, ghi rõ tập brief, số lần thử mỗi brief/cấu hình, giới hạn thời gian, credit và các thao tác người dùng được phép thực hiện. Đếm **mỗi cặp brief × cấu hình** là một lượt giao việc; các lần thử lại là chi phí của lượt đó, không được chọn bỏ những lần thất bại. Đặt trước quy tắc chọn video để duyệt: ví dụ, đánh giá video đầu tiên agent bàn giao trong ngân sách; nếu không có thì tính không tạo được video. Không chọn thủ công bản đẹp nhất của một bên sau khi thấy kết quả.

| Chỉ số theo brief giao việc | Tử số / mẫu số |
|---|---|
| Tạo được video | Số lượt có video giải mã được theo quy tắc chọn trước / tổng lượt giao việc. |
| Video nguyên trạng được duyệt | Số lượt mà video được chọn được người duyệt chấp nhận nguyên trạng / tổng lượt giao việc. Các lượt không có video tính là không đạt; ca người duyệt chưa đủ bằng chứng báo riêng, không tự gán thất bại nội dung. |
| Ready trong giới hạn | Số lượt có video Ready và thỏa giới hạn thời gian/credit đã công bố / tổng lượt giao việc. Ca chưa xác định nhãn báo riêng, kèm cận dưới–trên nếu cần so sánh; không mặc định là Ready. |
| Render lỗi, timeout, thiếu đầu vào, cần can thiệp | Số lượt gặp từng trạng thái / tổng lượt giao việc; một lượt có thể thuộc nhiều nhóm nên tỷ lệ không cộng thành 100%. Định nghĩa timeout theo giới hạn đã đặt, không lẫn với thời gian người dùng chờ duyệt. |

Báo thêm tỷ lệ Ready **trong số video đã tạo và có nhãn xác định**, cùng số ca chưa xác định, để tách chất lượng đầu ra khỏi độ ổn định tạo video. Chi phí/tổng thời gian tính cả các lần render lỗi và thử lại; báo cả chi phí trên mỗi lượt và trên mỗi lượt Ready. Giữ riêng các trường hợp chờ người cung cấp đầu vào để thấy ảnh hưởng của thao tác con người.

### Ví dụ từ lỗi tới thử nghiệm sửa agent

Giả sử evaluator đánh dấu một số clip có nhãn bao bì khác ảnh gốc. Trước hết người duyệt xác nhận lỗi và thời điểm; OCR sai hoặc ảnh gốc mờ có thể là nguyên nhân báo nhầm. **Giả thuyết** là bước dựng không nhận được ảnh sản phẩm gốc. Kiểm tra trace và đầu vào của bước dựng: nếu xác nhận thiếu asset, thử một thay đổi duy nhất là truyền đúng asset sang bước đó; nếu không quan sát được trace, giữ nguyên đây là giả thuyết và không khẳng định nguyên nhân.

Chạy cấu hình cũ và mới trên cùng brief, mỗi bên nhiều lần trong ngân sách định trước; người duyệt chấm mù thứ tự. So tỷ lệ sai nhãn bao bì, tỷ lệ Ready theo brief, lỗi mới, thời gian và credit, đồng thời ghi các lượt không ra video. Các brief giúp tìm cách sửa trở thành regression set; đánh giá cuối trên brief chưa dùng để chọn cách sửa. Chỉ khi so sánh cho thấy cải thiện và không vi phạm các giới hạn khác mới có cơ sở đưa thay đổi vào vận hành.

Nếu chỉ có giao diện Dream và không sửa được agent, thay đổi có thể thử là cách viết brief, asset đính kèm hoặc cấu hình được phép chọn trên UI. Khi đó kết luận chỉ áp dụng cho cách sử dụng/cấu hình đã thử, không chứng minh mã agent nội bộ được cải thiện. Việc thay đổi cách agent truyền asset ở backend cần quyền kỹ thuật hoặc phối hợp với đội phát triển.

## 8. Pilot và vận hành

| Giai đoạn | Công việc | Kết quả cần có |
|---|---|---|
| 1. Chuẩn bị | Chọn 10 brief được phép sử dụng, xác nhận asset/quy định, định nghĩa rubric và cách phân xử | Checklist theo brand, phiên bản dữ liệu, phân công người duyệt |
| 2. Chạy thử | Hai cấu hình cho mỗi brief; lưu output, trace, credit, lỗi render và thời gian nếu đo được | Tập video và log; ghi cả tác vụ thất bại, không chỉ video đẹp |
| 3. Chấm và so sánh | Hai người chấm độc lập, phân xử bất đồng; evaluator chấm mọi video có đủ đầu vào, kể cả ca máy báo cần sửa/chuyển người | Bảng nhầm lẫn có abstention, các ca evaluator sai, mức đồng thuận và danh sách lỗ hổng rubric |
| 4. Sửa một vấn đề | Chọn một lỗi phổ biến có nguyên nhân đủ rõ, chỉnh agent, chạy lại các brief liên quan | So sánh trước/sau theo cặp, có chi phí, thời gian và kiểm tra lỗi phát sinh |
| 5. Mở rộng | Thu thập dữ liệu đa dạng, khóa tập test, hiệu chỉnh ngưỡng, thử nghiệm review có/không gợi ý và audit độc lập | Bằng chứng để quyết định có nên tự động phân luồng hay tiếp tục chỉ hỗ trợ người duyệt |

Trong vận hành, lưu phiên bản evaluator, rubric và guideline cùng kết quả; theo dõi drift theo model, brand và loại chiến dịch. Lấy mẫu kiểm tra ngẫu nhiên cả video máy đánh giá đạt lẫn không đạt, và điều tra các lỗi lọt. Khi thay model, evaluator hoặc guideline, chạy lại kiểm định và hiệu chỉnh trước khi dùng ngưỡng cũ. Người phụ trách brand quyết định nội dung, nhóm sản phẩm theo dõi chất lượng evaluator, còn nhóm agent chịu trách nhiệm sửa và kiểm tra regression.

## 9. Tài liệu tham khảo

- [NIST — Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf): gợi ý kết hợp đo lường, kiểm thử và phản hồi trong bối cảnh sử dụng thực tế; benchmark trong điều kiện hạn chế không tự bảo đảm hệ thống hoạt động tốt ngoài thực tế.
- [VBench: Comprehensive Benchmark Suite for Video Generative Models](https://arxiv.org/abs/2311.17982): ví dụ chia chất lượng video thành nhiều chiều đánh giá. Benchmark này không thay thế rubric và dữ liệu duyệt riêng của từng thương hiệu.
- [Google Machine Learning Crash Course — Classification metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall): định nghĩa precision và recall dùng để thiết kế thước đo dự đoán.
