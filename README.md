# OPC Workshop — Vận Hành One-Person Company

Bộ giáo trình và ứng dụng web tương tác do Jang Trịnh biên soạn để dạy học viên chuyển từ thói quen dùng AI hỏi-đáp rời rạc sang vận hành một **One-Person Company (OPC)** có hệ điều hành rõ ràng.

- **Web App & Slide Deck trực tiếp:** [https://jangtrinh.github.io/opc-workshop/](https://jangtrinh.github.io/opc-workshop/)
- **Thời lượng linh hoạt:** Bản chuẩn **180 phút** (có nghỉ 15 phút) hoặc bản rút gọn **90 phút** (kèm 30 phút tự hoàn thiện tại nhà), giữ đủ 4 mục tiêu học tập `O1–O4`.
- **Giấy phép:** `PolyForm Shield License 1.0.0` (miễn phí, mã nguồn cung cấp kèm điều khoản chống bán lại hoặc tạo sản phẩm cạnh tranh trực tiếp; xem [LICENSE](LICENSE)).

---

## Đối chiếu nhanh: Chat AI rời rạc vs. Hệ điều hành OPC

| Tiêu chí | Dùng AI kiểu "Chợ Chat Hỏi-Đáp" | Vận hành theo hệ OPC |
|---|---|---|
| Vai trò của bạn | Tự gõ từng lệnh vặt, tự sửa, tự dán qua lại | `System Architect`: đặt hướng, giữ gu thẩm mỹ, duyệt điểm chốt |
| Kiểm tra chất lượng | Chính AI viết ra tự khen đạt chuẩn | Tách bạch `Maker != Checker`; chứng minh bằng ảnh hoặc test |
| Đổi công cụ hoặc phiên | Mất ngữ cảnh, phải dặn lại từ đầu | Luật lưu trong Markdown thuần, chạy tiếp trên mọi công cụ |
| Khi gặp sự cố lặp | Nhắc lại bằng lời trong chat | Biến thành cổng kiểm tra tất định trước khi xuất |

---

## Ba trục nội dung chính trong workshop

1. **Tại sao cần OPC (`U1` — 30 phút):** Phân tích 4 điểm gãy cấu trúc (nút thắt Founder, tự chấm tự qua, trượt ngữ cảnh, lặp lỗi mù) kèm chi phí thật ghi nhận từ hệ thống (`75%` mức dùng bot tuần, lộ ký tự cấu hình lên Facebook ngày `30/10/2026`, xuất nhầm nguồn ngày `02/11/2026`).
2. **Lối tư duy OPC (`U2` — 40 phút):** 6 trụ cột của `System Architect`, tháp nguyên tắc 4 tầng (`Company > Project > Role > Task`), `Taste Gate` đối chiếu `3–5` chuẩn tham chiếu, ma trận tự chủ 3 mức theo tính đảo ngược được, và vòng học hỏi `§6b`.
3. **Ứng dụng, Case thật & Lab thực hành (`U3` 35 phút + `U4` 45 phút):** Giải phẫu gói `design:os OPC` (`451` file, `20` hồ sơ, `71` user skill, `106` routine), 4 ca thực tế (`34` thread Figma tuần `23/10–29/10/2026`, kiểm tra tệp xuất cuối, quy tắc `Idempotency` sau timeout `>= 60` giây, lớp lọc rẻ `System One` `44/44 @ 0.7`), lộ trình 3 chặng và Lab dựng bộ `starter-kit/` chấm chéo `0–2`.

---

## Cấu trúc kho lưu trữ

| Đường dẫn | Mục đích |
|---|---|
| [index.html](index.html) & `assets/` | Ứng dụng web tĩnh (HTML5 + CSS3 + Vanilla JS): 24 slide trình chiếu, bài tập `M0/P2/P3`, Lab dựng bộ tối thiểu, bảng chấm chéo và `starter-kit/` sao chép 1 chạm |
| [materials/slides-and-script.md](materials/slides-and-script.md) | Giáo án 24 slide, sơ đồ Mermaid và lời giảng đầy đủ cho 180 phút & 90 phút |
| [materials/facilitator-guide.md](materials/facilitator-guide.md) | Tài liệu dành riêng cho giảng viên: kịch bản từng phút, Live Demo an toàn, toàn bộ đáp án và bảng xử lý 6 ngộ nhận |
| [materials/learner-workbook.md](materials/learner-workbook.md) | Phiếu thực hành sạch cho học viên (không chứa đáp án), dùng được bằng laptop hoặc giấy bút |
| [materials/starter-kit/](materials/starter-kit/HOW-TO-RUN.md) | 2 file nền (`PHILOSOPHY.md`, `PRINCIPLES.md`), 3 file tự sửa (`IDENTITY.md`, `ROLES.md`, `COORDINATION.md`) và hướng dẫn chạy 3 phút |
| [materials/course-blueprint.yaml](materials/course-blueprint.yaml) & [materials/design-review.md](materials/design-review.md) | Khung thiết kế ngược và kết quả rà soát thiết kế độc lập Vòng 2 (`PASS`, `8/8` tiêu chí, `Authenticity Gate 9/10`; lớp thí điểm chưa chạy `learner_pilot: not_run`) |

---

## Chạy cục bộ

Không cần cài thêm gói ngoài. Mở bằng máy chủ tĩnh trên cổng cố định `4365`:

```bash
python3 -m http.server 4365 --bind 127.0.0.1
```

Sau đó truy cập `http://127.0.0.1:4365/`.
