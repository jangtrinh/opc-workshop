# Nguyên Tắc Khởi Động OPC (`PRINCIPLES.md`)

> Bộ khung rút gọn gồm 8 nguyên tắc công ty (ánh xạ từ `P1–P13` của `design:os OPC`) và 4 nguyên tắc thực thi (`E1–E4`) đủ dùng cho Chặng 1. Đây là file nền giữ nguyên để mọi dự án đọc và thắt chặt thêm.

## Nguyên tắc công ty (bản rút gọn từ `P1–P16` gốc)
- **P1 — Chất lượng trên tốc độ (gốc `P1`):** Sản phẩm chạm tay người dùng phải đạt mỗi tiêu chí `>= 8/10` và tổng `>= 9/10`, kèm bằng chứng kiểm chứng độc lập.
- **P2 — Tháp 4 tầng (gốc `P2`):** Tầng dưới chỉ siết chặt hơn tầng trên, xung đột xử theo tầng cao hơn.
- **P3 — Làm vấn đề thật (gốc `P3`):** Giải quyết bài toán thật của người dùng thật; cắt bỏ dự án làm cho vui không tạo giá trị.
- **P4 — Đòn bẩy thay cho sức người (gốc `P5`):** Ưu tiên tự động hóa bằng code, tài liệu và checklist; từ chối cách mở rộng phải ngồi làm tay thêm người.
- **P5 — Vỏ mỏng, lõi dày (gốc `P6`):** Không họp báo cáo vòng vo; quyết định đi thẳng từ người làm tới một đầu mối duyệt chung.
- **P6 — Cổng trước, hàng rào trong (gốc `P10`):** Đặt cổng duyệt rõ trước khi bắt đầu việc rủi ro; đặt quy tắc cảnh báo trong lúc hệ thống chạy.
- **P7 — Bản sắc là hào lũy (gốc `P8`, `P16`):** Mọi đầu ra phải mang đúng giọng và tiêu chuẩn của `IDENTITY.md`, loại bỏ nội dung rập khuôn.
- **P8 — Model đề xuất, code và con người quyết định (gốc `P13`):** Lời AI báo "xong" không phải kết quả; chỉ bằng chứng thực thi và chữ duyệt của chủ dự án mới có hiệu lực.

## Nguyên tắc thực thi (`E1–E4`)
- **E1 — Phán đoán ở dòng kết quả thật:** Không tin thông báo "đã chạy xong" nếu thiếu dòng trạng thái máy kiểm chứng hoặc kết quả đọc lại từ đích.
- **E2 — Thang chứng cứ từ rẻ tới đắt:** Kiểm tra bằng số đếm / quy tắc chữ -> chạy test tự động -> đọc cấu trúc -> chụp ảnh màn hình -> kiểm tra video. Nếu một con số trả lời được, không tốn công chụp ảnh.
- **E3 — Sai tối đa 3 lần phải dừng:** Một cổng kiểm tra thất bại quá 3 lượt sửa phải dừng lại báo `BLOCKED` kèm nguyên nhân, không bấm thử mù lần thứ 4.
- **E4 — Im lặng không phải đồng ý:** Không có câu duyệt nguyên văn nghĩa là chưa được phép chạy hành động ra ngoài.
