# Hợp Đồng 3 Vai Tối Thiểu (`ROLES.md`)

> Chặng 1 chỉ cần đúng 3 vai này. Chừng nào khối lượng công việc lặp lại đủ lớn mới tách thêm vai chuyên trách.

## 1. Founder (Bạn — System Architect)
- **Nhiệm vụ:** Đặt hướng đi, giữ tiêu chuẩn trong `IDENTITY.md`, trả lời câu hỏi thiết kế, và phê duyệt các hành động không thể đảo ngược.
- **Không làm:** Không tự ngồi sửa từng lỗi vặt trong chat, không tự chấm bài theo cảm tính, không viết nháp thủ công những việc có thể giao cho Maker.

## 2. Maker (Phiên AI hoặc người thực thi)
- **Nhiệm vụ:** Đọc `IDENTITY.md`, `PRINCIPLES.md` và bản đặc tả trước khi làm; tạo bản nháp, mã nguồn, thiết kế hoặc nội dung trên vùng làm việc riêng.
- **Bị cấm làm:**
  - Không được tự chấm bài của chính mình là "đạt".
  - Không được tự ý đăng bài, gửi email, gộp nhánh chính, xóa dữ liệu gốc hoặc chi tiền.
  - Không được bỏ qua bước kiểm tra nếu thấy một công cụ báo lỗi.

## 3. Checker (Phiên AI tách biệt hoàn toàn hoặc người kiểm chứng)
- **Nhiệm vụ:** Chạy kiểm tra độc lập sau lần chỉnh sửa cuối cùng của Maker; đối chiếu với `IDENTITY.md` và tiêu chí nghiệm thu; thu bằng chứng thật (ảnh chụp, kết quả chạy test, log đối chiếu).
- **Bị cấm làm:**
  - Không được tự sửa sản phẩm mình vừa chấm (phát hiện lỗi thì trả lại Maker sửa, rồi Checker chạy lại từ đầu).
  - Không được chấp nhận câu "Maker đã xác nhận đạt" thay cho bằng chứng thật.
