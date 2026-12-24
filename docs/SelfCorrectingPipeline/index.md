---
layout: default
title: Self-correcting creative pipeline
---

# Self-correcting creative pipeline

Em xây dựng một prototype tạo poster SVG từ brief, tự kiểm tra bố cục và thử sửa lỗi. Mỗi lần sửa tạo một phiên bản mới để kiểm tra lại; nếu không có cách sửa phù hợp, hệ thống dừng và yêu cầu người dùng xem lại.

## Luồng xử lý

```mermaid
flowchart LR
    A[Brief JSON] --> B[Tạo poster SVG]
    B --> C[Kiểm tra poster]
    C -->|Còn lỗi, có cách sửa| D[Sửa trong giới hạn brief]
    D --> B
    C -->|Đạt kiểm tra| E[Lưu kết quả và báo cáo]
    C -->|Không sửa được hoặc không đo được| F[Chuyển người kiểm tra]
```

Pipeline dùng Node.js tạo SVG theo template. Playwright mở poster trong Edge để đo khung chữ; chương trình kiểm tra XML, độ tương phản, màu được phép, vùng an toàn, cỡ chữ và chồng lấn. Pipeline thử sửa màu, xuống dòng headline hoặc điều chỉnh CTA, tối đa bốn phiên bản.

## Ví dụ trước và sau

Brief mẫu cố ý đặt màu chữ tương phản thấp, headline dài và CTA gần mép dưới. Trong một lần chạy, bản đầu không đạt ba nhóm kiểm tra: tương phản, màu được phép và vùng chữ. Pipeline chuyển chữ sang màu được phép, chia headline thành hai dòng và đưa CTA lên; bản thứ hai đạt các phép kiểm tra của prototype.

| Bản đầu | Bản sau sửa |
|---|---|
| ![Poster ban đầu](creative-v1.svg) | ![Poster sau khi sửa](creative-v2.svg) |

[Xem báo cáo từng bước](report.json) · [Xem brief đầu vào](brief.json)

## Mã nguồn và kiểm thử

- [Mã nguồn pipeline](https://github.com/thanhanbk02/ThucTapAI/tree/main/creative-pipeline)
- [Hướng dẫn chạy từng bước](https://github.com/thanhanbk02/ThucTapAI/blob/main/creative-pipeline/RUN_GUIDE.md)
- [Bộ kiểm thử](https://github.com/thanhanbk02/ThucTapAI/blob/main/creative-pipeline/test.cjs) gồm 11 ca; lần chạy trên máy phát triển đạt 11/11, trong đó có đầu vào XML lỗi, chữ rộng và trường hợp không có màu phù hợp.

## Giới hạn

Đây là prototype cho **poster SVG tạo từ template**, chưa dùng AI sinh ảnh, chưa sửa video và chưa kết nối Dream. Kết quả `checks_passed` chỉ áp dụng cho các phép kiểm tra được lập trình; nội dung, logo, sản phẩm, quyền sử dụng và chất lượng thiết kế vẫn cần người đánh giá. Font và cách hiển thị có thể khác giữa các môi trường.
