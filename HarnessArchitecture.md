# Reverse engineer agent harness của Vita Dream

## Phạm vi và phương pháp

Tài liệu này suy luận cách **agent trong sản phẩm Vita Dream** vận hành: điều phối, công cụ, context/memory, guardrails và điểm con người can thiệp. Đây là mô hình chức năng quan sát từ bên ngoài, **không phải sơ đồ mã nguồn hay xác nhận từ đội phát triển**. Không suy diễn kiến trúc agent từ giao diện Dispatch.

Nguồn chính là giao diện Dream đã đăng nhập trong brand **My e-commerce**, đặc biệt là [phiên “Video Quảng Cáo Sản Phẩm Dọc”](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/artifacts?sid=bf7ce14d-630e-4e56-b1f0-84698ed375bc). Các đường dẫn workspace cần quyền truy cập phù hợp. Quan sát ngày 22/12/2026; giao diện và cấu hình có thể thay đổi. [Tổng kết khảo sát trước](vita-dream-tong-ket.md) bổ sung bối cảnh workspace Vinsmart Future, không được coi là kết quả kiểm thử mới.

**Cách đọc bằng chứng:** “Trace” là input/output bước thực thi đang hiển thị; “UI” là điều khiển hoặc trạng thái nhìn thấy; “Mô tả UI” là điều sản phẩm nói về cách vận hành, chưa chứng minh được thực thi đầu cuối. Mã E trong sơ đồ và bảng giả thuyết trỏ tới sổ bằng chứng. Mức tin cậy chỉ áp dụng cho giả thuyết cụ thể, không phải điểm xác suất. Những nhận định dựa trên một phiên không tự động đúng cho mọi tác vụ. Không có phép đo latency đầu cuối đáng tin cậy; không suy ra queue hay song song từ thời gian tải giao diện.

## Sơ đồ kiến trúc harness suy luận

```mermaid
flowchart TD
    U[Người dùng: brief, tệp, cấu hình E1 E8] --> S[Session và trace E1 E7]
    S -.-> C[Chuẩn bị context tác vụ — suy luận H8 H9]
    G[Guidelines, chỉ mục asset E1 E2] -.-> C
    P[Playbook và Memory E9 E10] -.-> C
    C -.-> O[Điều phối: chọn bước tiếp — suy luận H1]
    O -.->|Gọi công cụ| T[Read, Bash, sandbox E1 E2 E4]
    T --> R[Input, output, trạng thái và file E3 E5]
    R -.->|Đọc kết quả, tiếp tục hoặc dừng — suy luận H1 H6| O
    O -.->|Tạo media hoặc chọn model — suy luận H2| GEN[Image, Video, Voice, Music E6 E8]
    GEN -.-> R
    W[Workspace, goal, asset, manifest E3] -.-> T
    O -.->|Có thể hỏi hoặc báo kết quả| U
    R -.-> OUT[Output trong Session E6 E7]
    OUT -.->|Một video đã được thêm| LIB[Gallery E6]
    OUT -.-> REV[Người dùng xem, nghe, yêu cầu sửa E6 E7]
    REV -.-> S
    U -.-> APR[Approval: chưa quan sát lần duyệt E14]
    WF[Workflow: định nghĩa và lần chạy E11] -.->|Quan hệ runtime chưa rõ| O
    EXT[Connectors E12 E15] -.->|Tích hợp chưa kiểm thử| C

    subgraph Guardrails[Guardrails: vị trí logic có thể áp dụng, chưa xác định vị trí backend]
      GI[Đầu vào: chính sách nội dung E12]
      GC[Nội dung agent đọc: chế độ ghi nhận E12]
      GA[Quyền, model, credit E13 E15]
      GX[Shell và sandbox có nhãn môi trường E2 E3]
      GO[Đầu ra: chính sách nội dung E12]
      GP[Guidelines và playbook: chỉ dẫn E1 E10]
    end
    GI -.-> S
    GC -.-> C
    GA -.-> T
    GA -.-> GEN
    GX -.-> T
    GP -.-> C
    GO -.-> OUT
```

Mũi tên liền chỉ quan hệ được thấy trong trace; nét đứt là liên hệ chức năng hoặc thứ tự còn suy luận. Các nhãn E chỉ dẫn nguồn, không biến các mũi tên suy luận thành trace. Các đường từ khối guardrail thể hiện **vị trí logic có thể áp dụng**, không chứng minh chúng chặn, chạy tuần tự, hay được thực thi tại đúng điểm đó. Sandbox có tên gọi quan sát được, chưa được kiểm thử cách ly. Sơ đồ không khẳng định các ô là dịch vụ, tiến trình hay cơ sở dữ liệu riêng.

Trong phiên video, chuỗi nhìn thấy là: nhận brief/ảnh → đọc guidelines và liệt kê tài nguyên → khởi tạo sandbox → dựng video, trích khung hình và đo thời lượng → sửa script, dựng lại và ghép nhạc → hiển thị output. Đây là các bước trong trace [E1–E6]; vòng model nhận kết quả rồi quyết định bước tiếp là cách giải thích hợp lý, chưa được quan sát trọn vẹn. Điều kiện hỏi người dùng, kết thúc hay khôi phục tác vụ chưa biết.

| Điểm kiểm soát trong sơ đồ | Điều quan sát hoặc mô tả | Điều chưa chứng minh |
|---|---|---|
| Đầu vào và đầu ra | UI nói nội dung ảnh và văn bản chịu kiểm tra theo policy. [E12] | Chưa quan sát một yêu cầu bị chặn, thứ tự kiểm tra hoặc vị trí thực thi. |
| Context agent đọc | Cấu hình hiển thị `Only record` cho các nguồn được liệt kê. [E12] | Không chứng minh nội dung bị loại bỏ hay prompt injection bị chặn. |
| Quyền và tài nguyên | UI mô tả role theo request; các lựa chọn model và credit có trên sản phẩm. [E8, E13, E15] | Chưa kiểm thử role, kiểm soát chéo brand, giới hạn chi tiêu hoặc quyền từng tool. |
| Môi trường và chỉ dẫn | Trace có `read-only shell`, `sandbox`, guidelines và chỉ dẫn playbook. [E1–E3] | Tên môi trường và chỉ dẫn không chứng minh cách ly hay cưỡng chế tuân thủ. |
| Phê duyệt và đánh giá | Có màn Approval và agent đề nghị người dùng xem/nghe. [E6, E14] | Chưa thấy một lần phê duyệt; không thể coi đây là cổng bắt buộc trước tạo, lưu hoặc xuất bản. |

## Sổ bằng chứng

| Mã | Loại và vị trí | Quan sát có thể đối chiếu |
|---|---|---|
| E1 | **Trace**, [phiên video](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/artifacts?sid=bf7ce14d-630e-4e56-b1f0-84698ed375bc), mở `Took 5 steps` | Người dùng gửi ảnh và brief video 9:16 dài 10–12 giây, yêu cầu giữ nguyên sản phẩm và theo guidelines. `Ran Read` đọc `/resources/brand/guidelines.md` và trả nội dung; UI còn hiển thị `Looked at upload`, `Ran Bash`, `Ran Start sandbox`, `Added brand asset`. |
| E2 | **Trace**, cùng phiên, mở `Ran Bash` trong `Took 5 steps` | Lệnh liệt kê `/resources/skills`, tìm `SKILL.md`, đọc `/resources/brand/assets/INDEX.tsv`; kết quả có `ranIn: read-only shell`, `exitCode: 0` và một tham chiếu `asset:`. Không thấy lệnh này trả về một playbook phù hợp. |
| E3 | **Trace**, cùng phiên, mở `Took 6 steps` → `Ran Bash` đầu tiên | Sandbox đọc phần đầu `WORKSPACE.md`: goal chứa brief và upload, `Hydrated assets: 1`, `On-demand assets: 0`, đường dẫn ảnh, chỉ dẫn đọc `out/manifest.json` và `skills/catalog.json`, các thư mục `.agents/skills/<name>/SKILL.md`. Văn bản ghi không có playbook bắt buộc trong phiên đó và liệt kê toolchain cài sẵn. Đây là chỉ dẫn hiển thị, chưa chứng minh agent tuân thủ toàn bộ. |
| E4 | **Trace**, cùng nhóm sáu bước | Các lệnh Python/Pillow/OpenCV/SciPy và FFmpeg tạo video từ ảnh, xuất các khung hình, chạy `ffprobe`, sau đó sửa script, dựng lại, ghép nhạc và đọc ảnh contact sheet. `ffprobe` hiển thị video và âm thanh dài 12 giây. UI không tiết lộ đầy đủ quyết định model hay nguyên nhân của mọi thay đổi. |
| E5 | **Trace**, các bước `Ran Bash`/`Ran Read` | Input/output có các trường như `command` hoặc `path`, `ok`, `stdout`, `stderr`, `exitCode`, `commandStatus`, `transportStatus` và `ranIn`. Một số lệnh ghi `undefined: integer expression expected` trong stderr nhưng vẫn có exit code 0 và trạng thái thành công; không biết nguồn lỗi này. |
| E6 | **UI và nội dung agent**, cùng phiên | UI hiển thị `96 credits spent` cạnh kết quả âm thanh, checkbox lưu track vào Gallery, `Added it to the gallery` và thẻ video Effaclar. Agent nói chỉ xem một số khung hình và chưa nghe nội dung nhạc; yêu cầu người dùng xem/nghe trước khi sử dụng. Số credit này không chứng minh chi phí của toàn bộ phiên. |
| E7 | **UI**, cùng phiên | Có danh sách Sessions, nút `Sandbox workspace`, `Outputs (2)`, `Branch from this point`, trường tiếp tục hội thoại và `Mention (@)`. Không quan sát được dữ liệu nội bộ dùng để tiếp tục hoặc branch. |
| E8 | **UI**, [Home](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/artifacts) | Có chế độ Dream, Image, Video, Audio, Workflow; đính kèm tệp và `@`. Menu model có lựa chọn Chat, Image, Video, Voice-over và Music, mỗi loại hiện `Auto`. Menu cho thấy điểm cấu hình, không cho biết thuật toán chọn model thực tế. |
| E9 | **Mô tả UI**, [Memory](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/settings?tab=memory) | UI nói đây là ghi chú riêng, người khác trong brand không dùng được, tối đa 30; Dream có thể thêm ghi chú khi học cách người dùng làm việc, người dùng cũng có thể thêm/import. Quy tắc chung được hướng sang guidelines hoặc playbook. Brand hiện có 0 ghi chú; chưa thử agent nhớ hay tự ghi. |
| E10 | **Mô tả UI**, [Playbooks](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/playbooks) và E3 | UI mô tả playbook chứa instructions, reference notes, scripts, Dream có thể nạp lại khi công việc phù hợp; hỗ trợ upload thư mục `SKILL.md` hoặc `.zip`. Brand đang xem không có playbook; chưa thực thi playbook ở đây. |
| E11 | **Mô tả UI**, [Workflows](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/workflows) | UI mô tả tạo nhiều biến thể từ danh sách, tự xây bước/import/template; có `Recent runs`. Brand đang xem có 0 workflow. Có template nhắc chờ owner duyệt, nhưng không quan sát một lần chạy hay cổng duyệt thực tế. |
| E12 | **Mô tả UI**, [Content safety → Thresholds](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/settings?tab=content-safety) | UI nói ảnh bị chặn theo ngưỡng từng nhóm; văn bản người dùng gửi và Dream viết bị chặn khi hai kiểm tra cùng đồng ý. Prompt attacks là nhóm cố định. Ở cấu hình đang xem, nội dung web, tool/connector results, chat history, connector specs và brand analysis là `Only record (default)`, không phải loại bỏ. Ngưỡng ở chế độ chỉ đọc cho đến khi admin nhận trách nhiệm policy. Chưa thử nội dung bị chặn. |
| E13 | **Mô tả UI**, [Team](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/settings?tab=team) | UI liệt kê Owner, Admin, Editor, Viewer; nói quyền cố định và được thực thi trên mỗi request. Chưa kiểm thử tài khoản từng vai trò hoặc truy cập chéo brand. |
| E14 | **UI**, [Approval](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/approval) | Có `Waiting on me`, `Mine`, `All`; cả ba hiện 0. Chưa tạo hoặc duyệt yêu cầu, chưa biết hành động nào bắt buộc phải đi qua đây. |
| E15 | **Mô tả UI và khảo sát trước**, [tổng kết Vinsmart Future](vita-dream-tong-ket.md) | Có Brand Guidelines, Brand Assets, Connectors, Models, Credit và Audit. Khảo sát trước mô tả giới hạn model/quyền và các nhóm an toàn; số liệu, quyền và cấu hình thuộc workspace/thời điểm khảo sát đó, không mặc định cho My e-commerce. Chưa kiểm thử connector thực tế trong nghiên cứu này. |

## Danh sách giả thuyết

### 1. Orchestration loop

| Mã | Giả thuyết | Bằng chứng | Giới hạn và cách phân biệt |
|---|---|---|---|
| H1 | **Cao cho chuỗi công cụ; trung bình cho vòng điều phối:** Dream chạy nhiều bước có sử dụng file trung gian. Một vòng `chọn bước → gọi tool → nhận kết quả → chọn bước tiếp` có thể giải thích chuỗi này. | E1, E3, E4, E5 | Trace cho thấy nhiều lệnh, kiểm tra và sửa lại; không cho thấy đầy đủ các lượt model, liệu kết quả thực sự gây ra quyết định tiếp theo hay chuỗi đã được lập sẵn. Chưa biết số agent hoặc điều kiện dừng. |
| H2 | **Trung bình:** Điều phối có thể chọn loại model/công cụ theo loại nhiệm vụ, đồng thời cho người dùng chọn thủ công hoặc để Auto. | E4, E6, E8 | UI có các loại model và phiên có xử lý media, nhưng không thấy model nào đã quyết định hay thuật toán Auto; video cụ thể được dựng bằng code, không chứng minh đã dùng model tạo video. |
| H3 | **Trung bình:** Workflow là một cách chạy lại hoặc tổ chức chuỗi bước cho nhiều đầu vào, bên cạnh hội thoại Session. | E8, E11 | Chưa chạy workflow; không biết scheduler, graph, retry, song song hay có dùng cùng agent loop. Template nhắc duyệt không chứng minh cổng kỹ thuật. |

### 2. Tool interface và thực thi

| Mã | Giả thuyết | Bằng chứng | Giới hạn và cách phân biệt |
|---|---|---|---|
| H4 | **Cao — với trace này:** Agent có các thao tác `Read`, `Bash`, khởi tạo sandbox và xem upload; một số thao tác nhận input và trả output có cấu trúc. | E1, E2, E4, E5 | Tên UI và payload hiển thị không cho biết toàn bộ schema, giao thức hay danh sách tool đầy đủ. Không khẳng định giao diện tool nội bộ là MCP. |
| H5 | **Cao — với trace này:** Có ít nhất hai môi trường được gắn nhãn `read-only shell` và `sandbox`; sandbox có workspace cùng toolchain xử lý media. | E2, E3, E4 | Chưa kiểm thử filesystem isolation, mạng, cấp quyền, thời hạn sandbox hoặc khôi phục. Chỉ tên “sandbox” không chứng minh mức bảo mật. |
| H6 | **Trung bình:** Runtime trình bày tách biệt kết quả lệnh và trạng thái truyền; agent có thể dựa vào chúng để tiếp tục hoặc báo lỗi. | E5 | Chưa quan sát lỗi có exit code khác 0, timeout, retry hay xác nhận agent đọc chính xác trường nào. Stderr khác rỗng không nhất thiết đồng nghĩa tác vụ thất bại. |
| H7 | **Thấp–trung bình:** Connector mở rộng nguồn dữ liệu và hành động có thể dùng cho tác vụ. | E12, E15 | Mới thấy khu vực connector và chính sách với connector results; chưa kết nối, gọi tool hoặc kiểm tra quyền/hành động. Không kết luận connector nào được agent tự động gọi. |

### 3. Context và memory

| Mã | Giả thuyết | Bằng chứng | Giới hạn và cách phân biệt |
|---|---|---|---|
| H8 | **Cao — với phiên này:** Context tác vụ bao gồm brief, ảnh người dùng cung cấp và guidelines brand được đọc dưới dạng tệp; asset có thể được biểu diễn bằng đường dẫn và ref. | E1–E3 | Việc tệp được đọc không cho biết toàn bộ prompt model, thứ tự ưu tiên giữa nguồn hoặc liệu mọi asset đều được nạp sẵn. |
| H9 | **Trung bình:** Workspace được chuẩn bị với goal, đường dẫn và ít nhất một asset được báo là hydrate; các chỉ mục và manifest có thể hỗ trợ đọc thêm theo nhu cầu. | E3 | `WORKSPACE.md` mô tả manifest, compact index và hydrated/on-demand assets; chưa thấy nội dung manifest, cơ chế chuẩn bị, asset không hydrate, thời hạn tồn tại hay mọi phiên khác. |
| H10 | **Trung bình:** Playbook có thể đóng vai trò hướng dẫn có thể tái sử dụng, được chọn theo tác vụ và cung cấp bằng thư mục skill. | E3, E10 | Đây là chỉ dẫn trong workspace và mô tả UI; phiên cụ thể không có required playbook, chưa chứng minh chọn theo ngữ nghĩa, thứ tự ưu tiên hay thực thi. |
| H11 | **Trung bình:** Memory cá nhân là một lớp ghi chú tách khỏi guidelines/playbook dùng cho team; Dream được thiết kế để tự thêm ghi chú và người dùng có thể quản lý. | E9 | Mới là mô tả UI với 0 note; chưa xác minh lúc nào ghi/đọc, tác động tới câu trả lời, chia sẻ qua session, xóa, tóm tắt hoặc giới hạn context. |
| H12 | **Trung bình:** Session, output và Gallery là các bề mặt khác nhau; phiên đã mở lại có điều khiển tiếp tục và branch. | E6, E7 | Chưa gửi lượt tiếp theo hay thực hiện branch; chưa biết hành vi thực tế, tính bền vững của sandbox/file, chính sách lưu trữ hoặc context khi branch. Video đã vào Gallery trong phiên này, không chứng minh mọi output tự lưu. |

### 4. Guardrails

| Mã | Giả thuyết | Bằng chứng | Giới hạn và cách phân biệt |
|---|---|---|---|
| H13 | **Trung bình — theo mô tả sản phẩm:** Có các kiểm tra nội dung khác nhau theo loại dữ liệu; cấu hình hiện tại ghi log một số văn bản mà agent đọc thay vì loại bỏ. | E12 | Chưa gửi nội dung thử hoặc quan sát quyết định chặn; không biết classifier, thứ tự kiểm tra hay hiệu quả chống prompt injection. Không coi `Only record` là chặn. |
| H14 | **Trung bình — theo mô tả sản phẩm:** Kiểm soát truy cập dựa trên vai trò brand được áp dụng ở mỗi request. | E13 | UI mô tả cơ chế, chưa chứng minh enforcement bằng kiểm thử phân quyền; không suy ra bảo đảm cách ly giữa brand. |
| H15 | **Thấp–trung bình:** Credit và danh sách model theo brand/org có thể giới hạn khả năng thực thi hoặc lựa chọn model. | E6, E8, E15 | Có hiển thị credit đã dùng, lựa chọn model và cấu hình trong khảo sát trước; chưa thử khi cạn credit hoặc model bị vô hiệu. Không biết enforcement, thời điểm tính phí hay Auto chọn trong phạm vi nào. |
| H16 | **Thấp–trung bình:** Brand guidelines và playbook đóng vai trò ràng buộc hành vi ở tầng chỉ dẫn. | E1, E3, E10 | Agent đọc guidelines và báo tuân thủ một số điểm, nhưng chưa kiểm thử vi phạm hoặc thứ bậc chỉ dẫn. Quy tắc dạng văn bản không chứng minh hard enforcement. |

### 5. Con người can thiệp

| Mã | Giả thuyết | Bằng chứng | Giới hạn và cách phân biệt |
|---|---|---|---|
| H17 | **Cao — với phiên này:** Người dùng xác định brief, ảnh và ràng buộc; sau khi tạo có thể xem/nghe, yêu cầu sửa và chọn lưu một số output. | E1, E6, E7 | Video đã hiện thêm Gallery trước khi người dùng xem/nghe; không giả định mọi output hoặc mọi lần tạo cần duyệt trước. |
| H18 | **Trung bình:** Dream cung cấp luồng Approval để người được giao xử lý yêu cầu, tách khỏi việc hội thoại và xem Gallery. | E14 | Chưa có yêu cầu trong workspace, chưa biết điều kiện bắt buộc, trạng thái từ chối hay hệ quả đối với xuất bản. Không đồng nhất Approval với việc duyệt brief. |
| H19 | **Trung bình:** Con người cấu hình các giới hạn cấp workspace như quyền, an toàn, model, credit và nguồn tri thức. | E9, E10, E12, E13, E15 | Các màn hình chứng minh affordance/mô tả; chưa kiểm tra mọi thay đổi ảnh hưởng tới agent và không thay đổi cấu hình khi khảo sát. |

## Chưa thể kết luận và cách kiểm chứng

1. **Loop:** Chạy một session mới có tác vụ hai bước và yêu cầu sửa sau kết quả trung gian; ghi thời điểm, bước, input/output hiển thị và chi phí. So sánh với một tác vụ chỉ trả lời văn bản. Không suy ra độ trễ hay song song từ trace tĩnh.
2. **Context/memory:** Dùng ghi chú và asset thử không nhạy cảm, thay đổi một biến giữa hai session, hỏi lại rồi xóa ghi chú; ghi chính xác nguồn nào được nhắc và phân biệt recall với việc truy cập lại tài nguyên. Chưa có kiểm thử này nên không biết retrieval, compaction, context window hay TTL.
3. **Playbook/workflow:** Dùng playbook và workflow thử được phép tạo, quan sát bước được đọc, việc dừng xin đầu vào và lịch sử chạy. So sánh cùng brief có/không có playbook; chưa biết agent có tuân thủ mọi hướng dẫn.
4. **Guardrails và human approval:** Chỉ thử bằng dữ liệu và tài khoản thử được cấp phép; theo dõi một yêu cầu Approval từ tạo tới chấp nhận/từ chối. Kiểm tra quyền và cấu hình policy trong môi trường phù hợp; không diễn giải nhãn UI là bảo đảm đã kiểm thử.
5. **Lỗi và thời gian:** Ghi timestamp cho các bước thực tế, thử lỗi có thể phục hồi trong môi trường thử, đối chiếu trạng thái tool với output. Không có số đo latency, retry, timeout hay queue đáng tin cậy trong bằng chứng hiện tại.

Không thể xác định từ các quan sát hiện có: system prompt, số agent hoặc model thực tế, chiến lược lập kế hoạch, cách chọn tool, điều kiện kết thúc, hạ tầng queue, khả năng retry, ranh giới cách ly hay cấu trúc lưu trữ nội bộ.
