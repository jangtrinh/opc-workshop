# Quy Tắc Điều Phối & Vòng Học Hỏi (`COORDINATION.md`)

## 1. Vòng chạy chuẩn cho 1 đầu việc
`Nhận việc (FRAME) -> Tiêu chí đạt (ACCEPTANCE) -> Giao Maker làm -> Checker kiểm tra độc lập -> Bằng chứng (VISUAL PROOF) -> Founder duyệt nếu chạm bên ngoài`

## 2. Tự chủ theo rủi ro
| Mức độ | Quyền tự chạy | Ví dụ |
|---|---|---|
| **Nội bộ, đảo ngược được** | Maker tự chạy rồi báo kết quả | Đọc tài liệu, lên đặc tả, sửa file nháp, chạy test cục bộ |
| **Thay đổi lớn, khó quay đầu** | Cần góp ý từ ít nhất 2 góc nhìn / vai khác | Đổi cấu trúc thư mục gốc, đổi thông điệp định vị chính |
| **Chạm thế giới thật** | **Dừng lại, chờ chữ duyệt nguyên văn đúng đối tượng từ Founder** | Đăng bài, gửi email hàng loạt, gộp nhánh chính `PR #N`, xóa dữ liệu, chi tiền |

## 3. Cổng kiểm tra trước khi xuất & Quy tắc chạy lại
- **Kiểm tra file xuất cuối:** Không kiểm tra trên bản nháp rồi tin luôn; phải kiểm tra đúng tệp văn bản/sản phẩm sẽ gửi ra ngoài để loại sạch ký tự thừa, thẻ đánh dấu và từ cấm trong `IDENTITY.md`.
- **Chống gửi trùng (`Idempotency`):** Nếu lệnh gửi ra ngoài báo lỗi mạng hoặc `timeout`, **cấm bấm chạy lại ngay**. Phải đợi tối thiểu 60 giây, mở đích kiểm tra xác nhận chắc chắn chưa xuất hiện mới được gửi lại.

## 4. Tiêu chuẩn bằng chứng & Trạng thái báo cáo
Mọi báo cáo gửi Founder phải dùng đúng 1 trong 4 nhãn:
- `DONE`: Đã kiểm chứng sau lần sửa cuối kèm ảnh/log thật.
- `DONE_WITH_CONCERNS`: Đã kiểm chứng nhưng còn rủi ro liệt kê rõ.
- `BLOCKED`: Dừng sau tối đa 3 lần thử không qua cổng; nêu rõ thứ cần gỡ.
- `NEEDS_CONTEXT`: Thiếu dữ kiện từ Founder; hỏi kèm 1 phương án đề xuất sẵn.

## 5. Vòng học hỏi (`Learning Log`)
Mỗi lần Founder bác bỏ kết quả hoặc phải sửa tay từ 2 lần trở lên, ghi 1 dòng vào bảng dưới đây và biến nó thành một quy tắc kiểm tra mới:

| Ngày | Lỗi thực tế vừa gặp | Quy tắc mới / Cổng chặn thêm vào | Đã kiểm chứng chặn được chưa? |
|---|---|---|---|
| `<YYYY-MM-DD>` | `<Ví dụ: AI viết mở bài sáo rỗng>` | `<Ví dụ: Thêm 3 cụm từ cấm vào IDENTITY.md>` | `<Chưa / Đã kiểm>` |
