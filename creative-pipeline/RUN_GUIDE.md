# Hướng dẫn chạy trên Windows

## Sơ đồ luồng xử lý

```mermaid
flowchart TD
    U[Người dùng chạy run.cmd] --> N[run.cmd tìm Node.js]
    N -->|Tìm thấy| B[Đọc brief JSON]
    N -->|Không tìm thấy| X[Báo lỗi và dừng]
    B --> V{Đầu vào hợp lệ?}
    V -->|Không| E[Báo lỗi, exit code 1]
    V -->|Có| R[Tạo thư mục run và lưu brief]
    R --> L[Khởi động Edge qua Playwright]
    L --> G[Tạo phiên bản SVG từ template]
    G --> Q[Đo và kiểm tra SVG]
    Q --> C{Kết quả kiểm tra}
    C -->|Tất cả đạt| P[checks_passed]
    C -->|Còn lỗi| S{Còn vòng và có cách sửa?}
    S -->|Có| F[Chọn màu được phép, chỉnh CTA hoặc headline]
    F --> G
    S -->|Không| H[needs_review]
    L -.->|Không mở hoặc đo được| H
    P --> O[Lưu report.json và kết quả từng phiên bản]
    H --> O
    O --> Z[Người dùng xem SVG và báo cáo]
```

**Cách đọc sơ đồ:**

1. `run.cmd` tìm Node.js và chạy `pipeline.cjs`. Pipeline đọc brief mặc định hoặc file JSON do bạn chỉ định. Nếu dữ liệu đầu vào không hợp lệ, chương trình báo lỗi và dừng trước khi tạo thư mục kết quả.
2. Pipeline tạo một SVG từ template, sau đó dùng Playwright mở SVG trong Edge để đo khung chữ. Các kiểm tra gồm XML, độ tương phản, màu cho phép, vùng an toàn, cỡ chữ và chồng lấn.
3. Nếu có lỗi, pipeline thử các cách sửa được lập trình sẵn rồi tạo phiên bản mới để kiểm tra lại. Ví dụ: chọn màu trong danh sách cho phép, đưa CTA lên hoặc xuống dòng headline. Tối đa **4 phiên bản**.
4. Khi các phép kiểm tra đều đạt, kết quả là `checks_passed`. Nếu hết vòng, không có cách sửa phù hợp hoặc không đo được, kết quả là `needs_review`. Báo cáo và các file SVG của lần chạy được lưu trong một thư mục `output/run-…` riêng.

**Các thành phần:** `brief.example.json` chứa đầu vào; `run.cmd` khởi động chương trình; `pipeline.cjs` tạo, kiểm tra và sửa SVG; `runtime.cjs` nạp Playwright; Edge đo bố cục; `report.json` ghi kết quả. Pipeline dùng template và quy tắc trong code, chưa gọi Dream hay model AI để sinh ảnh.

## Bắt đầu ở đây: tự chạy để hiểu pipeline

Làm lần lượt các bước dưới đây. Các lệnh trong phần này dùng thư mục `creative-pipeline`, phù hợp với terminal hiện tại của bạn.

### Bước 1. Vào thư mục

```powershell
cd D:\works\ThucTapAI\creative-pipeline
```

Trên máy này dùng `run.cmd`; không cần chạy `node --version` hoặc `npm install`.

### Bước 2. Xem đầu vào

Mở `brief.example.json` trong PyCharm. Chú ý ba điểm: màu chữ ban đầu nhạt, headline dài và `ctaY` bằng 1320 làm CTA gần mép dưới. Đây là các lỗi cố ý để trình diễn vòng tự sửa.

### Bước 3. Chạy mẫu

```powershell
.\run.cmd
```

Chờ lệnh chạy xong. Với brief mẫu, kết quả mong đợi là `result: checks_passed` và `finalFile: creative-v2.svg`. Mỗi lần chạy tạo một thư mục `run-…` riêng trong `output`.

### Bước 4. So sánh ảnh trước và sau

Trong PyCharm hoặc File Explorer, mở thư mục `output/run-…` mới nhất. Mở `creative-v1.svg` và file được ghi ở `finalFile` bằng Edge/Chrome. Với mẫu hiện tại, bản sau sửa có chữ đậm hơn, headline xuống dòng và CTA được đưa lên trên.

### Bước 5. Đọc báo cáo

Mở `report.json` trong cùng thư mục, đọc theo thứ tự:

1. `versions[0].checks`: bản đầu có lỗi gì, phép đo và giới hạn là bao nhiêu.
2. `versions[0].changes`: các thay đổi để tạo bản tiếp theo.
3. `versions[1].checks`: kiểm tra lại sau sửa, nếu có bản thứ hai.
4. `result`, `stopReason`, `finalFile`: kết quả cuối và lý do dừng.

`checks_passed` chỉ xác nhận các phép kiểm tra của prototype; vẫn cần người xem thiết kế cuối.

### Bước 6. Thay nội dung và chạy lại

Mở `brief.my.json`, sửa headline thành câu bạn muốn, lưu file rồi chạy:

```powershell
.\run.cmd brief.my.json
```

Tìm thư mục run mới, xem ảnh và báo cáo như bước 4–5. Để nguyên brief mẫu để tiện so sánh lại.

### Bước 7. Thử ca không thể tự sửa

```powershell
.\run.cmd brief.review.json
$LASTEXITCODE
```

Kết quả mong đợi: `needs_review`, mã thoát `2`. Chữ thiếu tương phản nhưng danh sách màu được phép không có màu phù hợp, nên pipeline dừng để người dùng quyết định.

### Bước 8. Chạy bộ kiểm thử

```powershell
.\run.cmd --test
```

Kết quả mong đợi: `11/11 cases passed`. Bạn có thể xem các tình huống trong `test.cjs` để biết từng ca đang kiểm tra điều gì.

Các phần bên dưới dùng để tra cứu thêm. **Lưu ý:** các lệnh ở phần tra cứu mặc định chạy từ thư mục repo `D:\works\ThucTapAI`; nếu đang ở `creative-pipeline`, tiếp tục dùng các lệnh ngắn trong phần thực hành trên.

## 1. Chuẩn bị

Prototype chạy trên máy cá nhân, tạo và kiểm tra poster SVG. Cần Node.js 20 trở lên, Microsoft Edge và font Arial. Máy đang làm bài đã chạy thử được bằng Node.js và các thư viện có sẵn trong Codex.

**Nếu PowerShell không nhận lệnh `node` trên máy này**, dùng file chạy bên dưới. File sẽ tìm Node trong PATH hoặc runtime Codex, không thay đổi cấu hình hệ thống:

```powershell
cd D:\works\ThucTapAI
.\creative-pipeline\run.cmd
```

Chạy bộ test bằng `.\creative-pipeline\run.cmd --test`; chạy brief riêng bằng `.\creative-pipeline\run.cmd creative-pipeline/brief.my.json`.

Mở **Terminal** trong PyCharm và chọn PowerShell, hoặc mở PowerShell từ Start. Trên máy hiện tại chỉ dùng `run.cmd`; bỏ qua các bước cài Node/npm. Cài đặt cho máy khác nằm ở cuối hướng dẫn.

Nếu terminal đang ở `D:\works\ThucTapAI\creative-pipeline`, dùng `.\run.cmd` để chạy mẫu và `.\run.cmd --test` để chạy test. Các lệnh bên dưới mặc định bắt đầu ở thư mục repo `D:\works\ThucTapAI`.

## 2. Chạy ví dụ có lỗi

Từ `D:\works\ThucTapAI`, chạy:

```powershell
.\creative-pipeline\run.cmd
```

Không cần mở Dream hoặc đăng nhập. Edge chạy ở chế độ nền để đo bố cục; terminal in ra kết quả sau vài giây tùy máy.

Brief mẫu cố ý có chữ tương phản thấp, headline dài và CTA sát mép. Pipeline tạo bản đầu, đo chữ, tìm lỗi, thử đổi sang màu được phép, xuống dòng và đưa CTA vào vùng an toàn, rồi kiểm tra lại. Tối đa 4 phiên bản; không có cách sửa hợp lệ thì dừng để người kiểm tra.

## 3. Xem ảnh trước và sau

Sau mỗi lần chạy, trong `creative-pipeline/output` có một thư mục `run-…` mới:

```text
run-…/
  brief.json          đầu vào của lần chạy
  creative-v1.svg     bản đầu
  creative-v2.svg     bản tiếp theo, nếu có sửa
  report.json         phép đo, thay đổi và kết quả cuối
```

Trong PyCharm, tìm thư mục mới nhất, nhấp chuột phải file SVG rồi mở bằng Edge/Chrome hoặc qua File Explorer. So sánh `creative-v1.svg` với file được ghi trong trường `finalFile` của report. Không mặc định bản cuối luôn là v2.

Có thể tìm kết quả mới nhất bằng PowerShell:

```powershell
$latestRun = Get-ChildItem .\creative-pipeline\output -Directory -Filter 'run-*' | Sort-Object LastWriteTime -Descending | Select-Object -First 1
$latestRun.FullName
Get-Content -Raw -Encoding UTF8 (Join-Path $latestRun.FullName 'report.json')
```

## 4. Đọc báo cáo

| Trường | Ý nghĩa |
|---|---|
| `result` | `checks_passed`: các phép kiểm tra đã đạt. `needs_review`: còn lỗi hoặc chưa đo được |
| `stopReason` | Dừng vì đạt, hết số vòng, không có cách sửa được phép hoặc công cụ đo gặp lỗi |
| `finalFile` | File cuối cần mở, tính từ thư mục run; có thể trống nếu chưa tạo/đo được file |
| `versions[].checks` | Từng phép kiểm tra: XML, tương phản, bảng màu, biên chữ, cỡ chữ và chồng lấn |
| `versions[].changes` | Những thay đổi được đề xuất từ bản đó để tạo bản tiếp theo |
| `summary` | Các nhóm lỗi ban đầu, nhóm đã sửa và nhóm lỗi mới ở lần kiểm tra cuối |
| `elapsedMs` | Tổng thời gian chạy, tính bằng mili giây |

Mã thoát: `0` là đạt các phép kiểm tra, `1` là lỗi đầu vào/chương trình, `2` là cần kiểm tra lại. Ngay sau lệnh chạy có thể xem bằng `$LASTEXITCODE`.

`checks_passed` chưa xác nhận logo, claim, quyền sử dụng hay thẩm mỹ đạt yêu cầu. Người dùng vẫn cần xem thiết kế cuối trước khi dùng.

## 5. Thử brief của riêng mình

Đã có sẵn `brief.my.json` với nội dung tiếng Việt. Bạn có thể chỉnh file này rồi chạy:

```powershell
.\creative-pipeline\run.cmd creative-pipeline/brief.my.json
```

| Trường | Cách dùng |
|---|---|
| `brand` | Tên thương hiệu, bắt buộc |
| `headline` | Tiêu đề, bắt buộc; nhập một dòng, pipeline có thể tự tách thành hai dòng |
| `cta` | Lời kêu gọi hành động, bắt buộc |
| `background`, `textColor` | Màu nền và màu chữ ban đầu theo dạng `#RRGGBB` |
| `allowedTextColors` | Những màu chữ được phép sửa sang; nếu bỏ trống trường này, chỉ cho dùng màu chữ ban đầu |
| `minHeadlineSize` | Cỡ headline nhỏ nhất, mặc định 48; không nhỏ hơn `bodySize` |
| `headlineSize` | Cỡ headline ban đầu, mặc định 92, tối đa 200 |
| `bodySize` | Cỡ tên thương hiệu và CTA, mặc định 40, tối thiểu 16 |
| `ctaY` | Vị trí dọc của CTA, mặc định 1200; mẫu đặt 1320 để trình diễn lỗi |

JSON cần dùng dấu ngoặc kép, không có dấu phẩy sau trường cuối. Chữ có tab, xuống dòng hoặc ký tự XML không hợp lệ sẽ bị từ chối. Brand hoặc CTA quá dài hiện chưa có cách tự sửa và sẽ chuyển review.

Đã có sẵn `brief.review.json`: nền trắng, chữ `#dddddd` và chỉ cho phép màu chữ đó. Chạy:

```powershell
.\creative-pipeline\run.cmd creative-pipeline/brief.review.json
$LASTEXITCODE
```

Kết quả mong đợi là `needs_review`, mã thoát `2`: pipeline phát hiện tương phản thấp nhưng không tự chọn màu ngoài danh sách. Đây là kết quả kiểm soát đúng, không phải lỗi cài đặt.

## 6. Chạy bộ kiểm thử

```powershell
.\creative-pipeline\run.cmd --test
```

Bộ test có 11 ca, gồm đầu vào bình thường, sửa được, không sửa được, chữ rộng, tiếng Việt, màu sai và XML lỗi. Nếu thành công, terminal in `11/11 cases passed`. Dữ liệu của test nằm trong thư mục tạm có đường dẫn được in ở cuối; không lẫn với output của demo.

Để trình bày với mentor: mở brief → chạy demo → mở v1 và bản cuối → chỉ ra lỗi và thay đổi trong report → chạy ca không sửa được → chạy bộ test. Đây là demo cho poster SVG theo template, chưa xử lý ảnh/video bất kỳ hoặc sửa trực tiếp trên Dream.

## 7. Khi gặp lỗi

| Thông báo | Cách xử lý |
|---|---|
| `Cannot find ...pipeline.cjs` | Kiểm tra đang ở `D:\works\ThucTapAI` |
| `Playwright is missing` | Chạy `npm install` trong thư mục `creative-pipeline` |
| Edge không tìm thấy / `inspection unavailable` | Kiểm tra Edge đã cài; xem lý do cụ thể trong `stopReason` |
| `invalid XML character` hoặc `multiline` | Xóa ký tự lỗi, tab, xuống dòng khỏi trường được báo |
| `no allowed correction` | Xem check nào fail; chỉnh nội dung hoặc ràng buộc rồi chạy lại |
| `iteration limit` | Hết 4 phiên bản; xem file cuối và sửa brief hoặc kiểm tra thủ công |

Nếu Edge được cài ở vị trí khác, đặt biến môi trường trong terminal trước khi chạy, dùng đường dẫn thực tế trên máy:

```powershell
$env:CREATIVE_BROWSER = 'C:\Program Files\Microsoft\Edge\Application\msedge.exe'
.\creative-pipeline\run.cmd
```

## 8. Chỉ khi chuyển sang máy khác

Nếu máy mới không có Node trong PATH hoặc runtime Codex, cài Node.js từ [trang chính thức](https://nodejs.org/), đóng và mở lại terminal. Sau đó cài thư viện:

```powershell
cd D:\works\ThucTapAI\creative-pipeline
npm install
.\run.cmd
```

Lần cài cần mạng. Pipeline dùng Edge và Arial đã cài trên Windows. Không cần bước này trên máy hiện tại khi `run.cmd` chạy được.
