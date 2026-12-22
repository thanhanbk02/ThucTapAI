# Giả thuyết về kiến trúc agent harness của Vita Dream

Tài liệu này suy luận từ trải nghiệm sử dụng Dream qua ChatGPT/Dispatch, kết quả công cụ và giao diện Dream. Sơ đồ mô tả các ranh giới chức năng có thể quan sát hoặc suy ra, không khẳng định đây là sơ đồ triển khai nội bộ. Độ tin cậy phản ánh mức độ bằng chứng hỗ trợ **giả thuyết được nêu**, không phải xác suất ước lượng.

## Sơ đồ kiến trúc suy luận

```mermaid
flowchart TD
    U[Người dùng] -->|Yêu cầu, chọn ảnh, quyết định lưu| C[ChatGPT / MCP client]
    C -->|Tìm operation, schema và gửi lệnh| D[Dispatch / giao diện công cụ]
    D -->|Tìm tài nguyên theo brand| R[Brand assets, playbook, Gallery]
    D -->|Nhận brief và tham chiếu| G[Thực thi tạo nội dung]
    G -->|requestId, jobId, trạng thái| J[Theo dõi tác vụ render]
    J -->|pending / done / failed| D
    J -->|artifact tạm| A[Kết quả trong phiên]
    D -->|Panel tiến độ, preview| U
    U -->|Keep hoặc yêu cầu lưu| D
    D -->|finalize| L[Thư viện brand / Gallery]
    U -->|Lệnh và phản hồi| S[Dream Sessions]
    S -.->|Khả năng: agent chọn và gọi công cụ qua nhiều bước| O[Điều phối agent trong Dream]
    O -.->|Khả năng: nhận kết quả công cụ rồi quyết định bước tiếp| S
    D -.->|Một số connector action cần duyệt| P[Panel phê duyệt]
    U -.->|Approve khi được yêu cầu| P
```

Nét liền thể hiện đường đi hoặc tương tác đã thấy qua Dispatch và giao diện. Nét đứt biểu thị thành phần hoặc luồng **chưa quan sát trực tiếp**. Đặc biệt, vòng lặp trong Dream Sessions là giả thuyết; vòng lặp quan sát được trong các lần thử Dispatch có ChatGPT đứng ở phía client. Không thể suy ra hai vòng lặp dùng chung một bộ điều phối.

## Nhật ký bằng chứng

| Mã | Bằng chứng có thể đối chiếu |
|---|---|
| E1 | Công cụ Dispatch công khai `search_operations`, trả schema của `generate_video`, các trường `prompt`, `refs`, `firstFrame`, `durationSeconds`, `aspectRatio`, cùng `contractHash`. Gửi yêu cầu SVR trả `requestId`, `jobId`, `artifactId` và trạng thái `rendering`. |
| E2 | Với yêu cầu SVR `bbf6c21b-bee5-5a67-8e56-095385f919d4`, các lần kiểm tra trong cuộc hội thoại trả `pending`, sau đó `done`. Ngày kiểm tra lại, `keptRefs` chứa artifact SVR. Trong thử nghiệm, Gallery tăng từ hai lên ba video sau lệnh `finalize`. [Video SVR đã lưu](https://dream.vita.day/brands/1f8461c2-8833-4627-af1e-6e403b167c41/artifacts/422b9c23-a35d-538f-b4db-3aeda126d720) |
| E3 | Yêu cầu Gold Elements `47abf16f-bc5e-5695-b64f-8dbb2f39e482` được kiểm tra lại và trả `done`, thời lượng 6 giây, `keptRefs: []`. Ảnh chụp cho thấy thẻ video trong Dispatch, lời chat lúc đó vẫn ghi đang chờ và Gallery có ba mục. [Ảnh Dispatch và Gallery](ThucTapDispatch/dispatch.png) · [Ảnh trình phát video](ThucTapDispatch/gold-elements-playback.png) |
| E4 | `search_workspace_resources` trả các tham chiếu dạng `asset:<id>` và có thể tìm playbook. Trong thử nghiệm SVR, `view` trả ảnh sản phẩm và `generate_video` báo `sourceUsed` thuộc brand My e-commerce. Trước đó, tab Dream từng hiển thị brand Vinsmart Future trong khi kết nối Dispatch truy cập My e-commerce. |
| E5 | Mô tả operation nêu `check_render_status` báo từng job, `finalize` đưa artifact vào thư viện, `unkeep` bỏ khỏi thư viện, và `cancel_render` không dừng được job đã chạy. Các mô tả là hợp đồng công cụ, không phải kiểm thử từng nhánh. |
| E6 | Dispatch yêu cầu `idempotencyKey` riêng cho mỗi lần thực thi có chủ đích và `contractHash` từ kết quả tìm operation. Thử liệt kê với `limit: 50` bị schema từ chối vì giới hạn là 20. Đây là quan sát về giao diện và xác thực đầu vào, chưa chứng minh cơ chế chống tạo trùng hoạt động đầu cuối. |
| E7 | Trong Dream, giao diện Sessions hiển thị các bước như `Ran Bash`, kết quả lệnh và phần Output với video, âm thanh. Gallery, Brand Assets, Playbooks, Workflows, Approval là các khu vực riêng trong menu. Không có trace đầy đủ của model hoặc toàn bộ tool call. |
| E8 | `connector_action_result` mô tả các trạng thái pending, running, denied, failed, done và nói rằng nút Approve trong panel mới chạy action cần duyệt. `open_panel` hỗ trợ progress, upload, gallery, delivered, approval. Chưa thực hiện một action cần phê duyệt trong các lần thử này. |
| E9 | Ở trang chi tiết clip SVR, Dream hiển thị 1134 × 812 và trình phát cho thấy 6 giây. Yêu cầu gửi đi có `aspectRatio: 16:9`. Đây là một quan sát đơn lẻ; chưa xác định nguyên nhân hoặc quy tắc xử lý tỷ lệ. |

## Các giả thuyết

| Mã | Giả thuyết và mức tin cậy | Bằng chứng | Giới hạn hoặc cách kiểm tra tiếp |
|---|---|---|---|
| H1 | **Điều phối theo vòng gọi công cụ — cao đối với client Dispatch; thấp đối với vòng lặp nội bộ Dream.** ChatGPT chọn operation, gửi tham số, đọc kết quả rồi chọn thao tác tiếp theo. Dream Sessions có thể dùng vòng lặp tương tự. | E1, E2, E7 | Trace Dispatch cho thấy chuỗi gọi từ client. `Ran Bash` trong Sessions cho thấy có thực thi công cụ, nhưng không cho thấy số lượt model, prompt hệ thống hay thuật toán lập kế hoạch. Cần một session Dream có nhiều bước và trace được phép xem. |
| H2 | **Công cụ có hợp đồng khai báo — cao.** Dispatch công bố tên, mô tả, schema, hash hợp đồng và kết quả có cấu trúc để client chọn và gọi operation. | E1, E6 | Schema cho thấy ranh giới công cụ, chưa chứng minh Dream agent nội bộ dùng đúng cùng giao diện MCP. |
| H3 | **Tạo video dùng tác vụ bất đồng bộ — cao cho hai lần thử.** Lệnh tạo trả mã theo dõi trước khi hoàn tất; client có thể hỏi trạng thái và nhận artifact sau đó. | E1, E2, E3 | Không xác định được hệ thống dùng queue, worker hay polling nội bộ. Thời gian chờ phụ thuộc model và tải, hai lần thử không đủ suy rộng. |
| H4 | **Kết quả render và Gallery là hai trạng thái khác nhau — cao trong luồng đã thử.** Artifact có thể hoàn tất nhưng chưa được giữ; `finalize` làm nó xuất hiện trong thư viện. | E2, E3, E5 | Chưa xác định thời hạn lưu artifact chưa giữ hoặc các đường dẫn truy cập khác. `pending` trong `reviewStatus` là trạng thái duyệt, không nên nhầm với trạng thái render. |
| H5 | **Context được tập hợp từ nhiều nguồn — trung bình.** Client có thể kết hợp lời yêu cầu, brand, asset và playbook được tìm thấy vào brief gửi cho operation. | E1, E4 | Chưa quan sát được prompt thực sự gửi tới model hay cách Dream chọn phần nào trong context. Playbook search là yêu cầu được nêu trong hợp đồng công cụ; lần tìm này không trả playbook. |
| H6 | **Session, thư viện và context của ChatGPT có phạm vi khác nhau — trung bình.** ChatGPT dùng ngữ cảnh hội thoại để quyết định; Dream có Sessions và Gallery; các artifact chưa giữ được truy cập theo mã yêu cầu trong thử nghiệm. | E2, E3, E7 | Chưa xác định bộ nhớ dài hạn, chính sách tóm tắt, giới hạn context, thời hạn giữ dữ liệu hay cách chia sẻ context giữa các session. Việc một asset có thể tìm được không chứng minh model ghi nhớ nó. |
| H7 | **Có guardrail ở giao diện công cụ và tại điểm hành động — trung bình.** Schema từ chối tham số vượt giới hạn; một số action được mô tả là cần người duyệt; key/hash giúp client gắn lệnh với hợp đồng. | E6, E8 | Chưa kiểm tra phê duyệt, retry trùng, kiểm soát quyền giữa brand, moderation hoặc chống prompt injection. Không thể kết luận bảo đảm an toàn từ mô tả. |
| H8 | **Con người tham gia chọn đầu vào, đánh giá và lưu — cao trong các luồng đã thử.** Người dùng tải ảnh, đưa brief, kiểm tra Gallery và yêu cầu lưu SVR. | E2, E4 | Thử nghiệm không xác lập rằng mọi render đều cần duyệt trước khi tạo hay trước khi lưu. Quy trình Approval trong sản phẩm chưa được thử. |
| H9 | **Trạng thái có thể được cập nhật qua các bề mặt khác thời điểm — trung bình.** Panel Gold Elements đã hiện thẻ video trong khi lời chat trên ảnh còn ghi pending; kết quả status sau đó là done. | E3 | Ảnh tĩnh không cho biết thẻ lúc đó có phát được hay không, hoặc liệu chat có tự cập nhật sau đó. Cần ghi thời gian cho từng bề mặt trong lần thử mới. |
| H10 | **Tham số đầu vào không đủ để bảo đảm thuộc tính đầu ra — trung bình cho một trường hợp.** Đã yêu cầu 16:9 nhưng chi tiết SVR hiển thị 1134 × 812. | E9 | Cần kiểm tra file gốc và lặp lại với nhiều model/cấu hình trước khi quy cho model, bộ chuyển đổi hay giao diện. |

## Những điểm chưa xác định

- Số lượng agent, cách phân vai, model nào quyết định gọi tool, prompt hệ thống và điều kiện kết thúc vòng lặp.
- Context window, cơ chế tóm tắt hoặc truy hồi, chính sách lưu session và thời gian sống của artifact.
- Hạ tầng queue, retry, idempotency thực tế, kiểm soát chi phí và cách xử lý lỗi một phần.
- Cách thực thi workflow dạng graph, phạm vi hỗ trợ qua Dispatch và mối quan hệ với Dream Sessions. Đề bài cho biết workflow chưa có trong Dispatch; các lần thử ở đây không xác minh toàn bộ khả năng hiện tại.
- Phạm vi thực thi phê duyệt, kiểm soát truy cập và moderation. Các nút hoặc mô tả giao diện chưa chứng minh toàn bộ cơ chế phía server.

## Cách kiểm chứng tiếp

1. Trong một Dream Session, yêu cầu một tác vụ có ít nhất hai bước, ghi lại từng tool call/kết quả hiển thị và thời điểm. So sánh với chuỗi call của cùng tác vụ qua Dispatch.
2. Ghi đồng thời trạng thái trên panel, chat, `check_render_status` và Gallery trước/sau Keep, rồi mở lại sau khi rời session. Không suy ra thời gian lưu tối đa từ một lần thử.
3. Dùng brand và tài sản thử được phép truy cập để kiểm tra asset nào được chọn khi thay brand trong giao diện; đối chiếu brand của kết nối Dispatch và nguồn tham chiếu trước khi render.
4. Nếu có một connector action an toàn được phép thử, quan sát trạng thái trước và sau khi người dùng duyệt hoặc từ chối. Chỉ kiểm tra retry/idempotency trong môi trường thử và trong giới hạn chi phí được cho phép.
