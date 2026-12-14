# Workshop: Vận Hành OPC (One-Person Company)

> **Mục tiêu:** Chuyển người học từ thói quen dùng AI theo kiểu hỏi-đáp rời rạc sang vận hành một hệ điều hành cá nhân có nguyên tắc, tách vai `Maker != Checker`, đặt cổng chặn rủi ro ra ngoài, và khép vòng học hỏi từ lỗi thật.

## 1. Danh mục tài liệu trong gói workshop

| Tài liệu | Dành cho ai? | Mục đích |
|---|---|---|
| [course-blueprint.yaml](./course-blueprint.yaml) | Thiết kế & Kiểm định | Khung thiết kế ngược chuẩn `course-design` (Outcomes `O1–O4`, Alignment, Sources `SRC1–SRC8`, Timing) |
| [slides-and-script.md](./slides-and-script.md) | Giảng viên | 24 slide kèm sơ đồ Mermaid, bảng biểu, lời giảng theo giọng Jang và bảng cắt gọn 90 phút |
| [facilitator-guide.md](./facilitator-guide.md) | **Chỉ giảng viên** | Lịch chạy từng phút, kịch bản Live Demo an toàn, toàn bộ đáp án (`M0`, `P1–P4`), rubric và bảng xử lý ngộ nhận |
| [learner-workbook.md](./learner-workbook.md) | Học viên | Phiếu bài tập sạch hoàn toàn (không chứa đáp án), chạy được bằng laptop hoặc giấy bút |
| [starter-kit/](./starter-kit/HOW-TO-RUN.md) | Học viên mang về | 2 file nền tham chiếu (`PHILOSOPHY`, `PRINCIPLES`) + 3 file tự sửa (`IDENTITY`, `ROLES`, `COORDINATION`) + hướng dẫn chạy trong 3 phút |
| [design-review.md](./design-review.md) | Kiểm định độc lập | Báo cáo đánh giá độc lập theo 8 tiêu chí `course-design-acceptance` và Authenticity Gate |

## 2. Cấu trúc nội dung theo 3 trục chính của giảng viên

1. **Lý do tại sao cần OPC (`U1` — 30 phút):** Phân tích 4 điểm gãy cấu trúc của thói quen dùng AI tự phát. Gồm: nút thắt Founder, tự chấm tự qua, trượt ngữ cảnh, lặp lỗi mù, kèm chi phí thật từ hệ thống.
2. **Lối tư duy OPC (`U2` — 40 phút):** Nắm 6 trụ cột của người thiết kế hệ thống. Gồm: `System Architect` thay cho `Operator`, tháp nguyên tắc 4 tầng, `Maker != Checker`, tự chủ theo rủi ro, giao tiếp bằng file, và vòng học hỏi từ sẹo.
3. **Ứng dụng & thực hành (`U3` 35 phút + `U4` 45 phút):** Giải phẫu gói `design:os OPC` gồm 451 file, 20 hồ sơ, 71 skill và 106 routine. Sau đó mổ xẻ 4 ca thực tế: vòng 34 thread Figma trong 1 ngày, ca lộ mã Facebook 30/10, ca đăng trùng Threads 03/11, và lớp lọc rẻ System One `44/44`. Cuối buổi dựng bộ Minimum Viable OPC theo lộ trình 3 chặng và chấm chéo tại lớp.

## 3. Giả định thiết kế có thể điều chỉnh trước khi dạy

- **Thời lượng mặc định:** **180 phút**, gồm 15 phút giải lao giữa giờ ở phút 85. Nếu dạy ngắn hơn, dùng bảng **bản rút gọn 90 phút** ở đầu `slides-and-script.md` và `facilitator-guide.md` (cần thêm 30 phút tự hoàn thiện về nhà).
- **Đối tượng học viên (`stage: S5`):** Người đi làm đã từng dùng AI cơ bản nhưng chưa có hệ thống; không bắt buộc biết lập trình.
- **Công cụ:** Độc lập công cụ hoàn toàn. Học viên làm được bằng giấy bút tại lớp và cài vào Claude Code, Cursor, Codex, Antigravity hoặc ChatGPT/Claude Web trong 3 phút.
- **Trạng thái kiểm chứng sư phạm:** Tài liệu đã qua rà soát thiết kế độc lập và ghi nhận chi tiết tại `design-review.md`. Lớp thí điểm thực tế chưa chạy (`learner_pilot: not_run`, `learning_effectiveness: not_assessed`). Cần chạy thực tế một khóa thí điểm để thu dữ liệu hiệu quả học tập thật.
