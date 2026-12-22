# Đề xuất cải thiện tốc độ chuyển trang và phát video trên Vita Dream

## 1. Vấn đề và bằng chứng

Khi thử Vita Dream, mình gặp vấn đề độ trễ tương đối lớn khi chuyển giữa các mục và khi phát video trong Gallery. Điều này làm gián đoạn việc tìm, xem và duyệt nội dung. kết quả test thể hiện trong video dưới đây:

[video ghi lại quá trình thử sản phẩm](https://drive.google.com/file/d/1Z1RSoJWGuGncQRfGzB80Kxf773Fp_JCm/view?usp=drive_link),

Quá trình chậm này diễn ra hầu như phần lớn thời gian trong ngày chủ nhật 20/12. Từ video chưa thể kết luận vấn đề nằm ở agent, frontend, API, mạng hay hệ thống lưu trữ video.

## 2. Phương án thực hiện

| Kết quả kiểm tra | Hướng xử lý đề xuất                                                                                                                                         |
|---|-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| API trang đích chậm hoặc gọi tuần tự | Tối ưu truy vấn, chạy song song những yêu cầu độc lập. Kiểm tra cache theo brand, quyền và thời hạn phù hợp.                                                |
| JavaScript hoặc render chiếm nhiều thời gian | Trì hoãn thành phần phụ và giảm lượng dữ liệu cần render ban đầu.                                                                                           |
| Tải video hoặc metadata chậm | Kiểm tra byte-range, vị trí metadata trong MP4 và phân phối qua CDN. Cân nhắc bản preview nhẹ hoặc streaming thích ứng nếu phù hợp với chi phí và thiết bị. |
| Đã tải dữ liệu nhưng giải mã chậm | Kiểm tra codec, độ phân giải và hiệu năng thiết bị trước khi chọn định dạng preview.                                                                        |

Trong lúc tải, giữ giao diện ổn định và hiển thị trạng thái rõ ràng. Với video, có thể hiện poster và thông báo đang tải sau khi nhấn Play. Khi lỗi, cho phép thử lại. Cải thiện trạng thái chờ cần đi cùng đo lường tốc độ thực tế.

## 3. Nhiều yêu cầu tạo video và cách gọi agent

Khi nhiều người cùng yêu cầu **tạo video**, agent có thể tiếp nhận yêu cầu, tạo mã tác vụ rồi đưa việc xử lý vào hàng đợi. Bộ điều phối giới hạn số tác vụ chạy đồng thời theo hạn mức từng nhà cung cấp và phân chia lượt chạy hợp lý giữa các brand hoặc người dùng. Mỗi tác vụ có trạng thái chờ, đang tạo, hoàn thành hoặc thất bại để người dùng theo dõi.

Phần này liên quan đến **thời gian tạo video khi hệ thống chịu tải cao**. Vấn đề này không thể hiện ở video phía trên nhưng là một khía cạnh quan trọng trong vấn đề tối ưu performance cho hệ thống.
