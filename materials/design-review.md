# Báo Cáo Kiểm Định Thiết Kế Độc Lập (`design-review.md`)

- **Đối tượng kiểm định:** Gói workshop `./`
- **Người kiểm định độc lập (Maker != Checker):** `Pedagogy & OPC Auditor` (subagent `research` dùng mô hình `pro`, chỉ đọc)
- **Tài liệu đối chiếu:**
  - `Agent Teacher/90-agent-runtime/evals/course-design-acceptance.md` (8 tiêu chí)
  - `design-os-opc-2026-12-11/company/IDENTITY.md` (Authenticity Gate)
  - Các nguồn gốc `SRC1–SRC7` (`design-os-opc-2026-12-11/` và `Article/2026-10-29-po-ai-design-agent-workflow/article.md`)

---

## Vòng 1 (Pre-Revision Audit — 2026-12-14)
- **Kết luận Vòng 1:** `REVISE_REQUIRED` (`3 pass`, `5 revise`; `Authenticity Gate: 8/10`)
- **Các lỗi P0/P1/P2 đã phát hiện ở Vòng 1:**
  1. **[P0] Lệch hệ nhãn bài tập `P2` giữa 3 tài liệu:** Slide 13 ghi nhãn 4 là `Sai vai Checker`, `learner-workbook.md` định nghĩa `(D)` thiếu Q4/Q8, `Q3` mơ hồ giữa `(C)` và `(D)`, và `facilitator-guide.md` thiếu chữ cái `(A/B/C/D)`.
  2. **[P0] Chưa trung thực về trạng thái rà soát & file thiếu:** `README.md` ghi đã qua rà soát và trỏ vào `design-review.md` khi file chưa tồn tại.
  3. **[P0] Lệch tổng thời lượng Slide & Bảng thời gian:** Slide `U4` cộng bằng `50 phút` làm tổng 24 slide thành `185 phút` thay vì `180 phút`, kèm sai lệch thời lượng từng khối nhỏ giữa `slides-and-script.md` và `facilitator-guide.md`.
  4. **[P1] Bản rút gọn 90 phút chưa phủ đủ `O2` và `O4`:** Bộ `P2` cũ chỉ chọn `1, 3, 5, 7` (bỏ sót Q2 tháp 4 tầng và Q6 tham vấn `>= 2` vai); cắt `U4.3` làm mất Transfer Probe; chưa tính thời lượng 30p bài về nhà trong `course-blueprint.yaml`.
  5. **[P1] Thiếu bảng tra `A2`, thiếu mốc chấm `0/1/2` trong workbook, lệch 4 vs 5 file `starter-kit/`, và lệch mã `P1–P8` so với gốc `P1–P16`.**
  6. **[P2] Authenticity Gate `8/10`:** Cần tách ngắn các câu nói dài 35–53 chữ trong `slides-and-script.md`, bỏ câu kết sáo rỗng Slide 24, bỏ mẫu câu kiểu agency trong `starter-kit/IDENTITY.md`, bổ sung cổng so kè `3–5 mốc chuẩn` vào Slide 09, và cân bằng độ dài các lựa chọn `M0-D1..D4`.

---

## Tổng Hợp Sửa Chữa Sau Vòng 1
- Đã đồng bộ 100% hệ nhãn `(A)/(B)/(C)/(D)` cho `P2`, chuyển `Q3` sang dạng câu hỏi quyết định rõ đáp án `(C)`, thêm `(A)/(B)/(C)/(D)` vào `facilitator-guide.md`, và đổi bộ 90 phút thành `1, 2, 3, 5, 6` để giữ đủ 4 nhãn và 4 vế của `O2`.
- Đã cân lại toàn bộ thời lượng `180 phút` và `90 phút` chuẩn từng phút giữa `course-blueprint.yaml`, `slides-and-script.md` (cả bảng tổng hợp, tiêu đề 24 slide và lời giảng), `facilitator-guide.md` và `learner-workbook.md`; bổ sung rõ 30 phút về nhà cho bản 90 phút.
- Đã bổ sung Bảng tra nhanh 3 mức tự chủ vào `learner-workbook.md` (đáp ứng `A2`), mốc `0/1/2` trong bảng chấm chéo `P4`, phần làm mẫu 3 lớp từ ca `30/10` vào Slide 19, bảng đối chiếu mã nguyên tắc gốc `P1–P13` vào `starter-kit/PRINCIPLES.md`, và phân biệt rõ `2` file tham chiếu + `3` file tự sửa.
- Đã chỉnh lại giọng văn ngắn gọn theo `IDENTITY.md`, bổ sung Taste Gate `3–5 mốc chuẩn` vào Slide 09 và `starter-kit/IDENTITY.md`, và cân bằng độ dài lựa chọn `M0-D1..D4`.

---

## Vòng 2 (Post-Revision Re-Audit — 2026-12-14)
- **Kết luận Vòng 2:** **`PASS`** (8/8 tiêu chí `course-design-acceptance` đạt `pass`; `Authenticity Gate: 9/10` đạt ngưỡng `>= 9` sản phẩm hướng ra ngoài).
- **Bảng kết quả từng tiêu chí sau Vòng 2:**
  | Tiêu chí | Vòng 1 | Vòng 2 | Tóm tắt bằng chứng đã kiểm |
  |---|---|---|---|
  | 1. Context | `pass` | `pass` | Ghi đủ `stage: S5`, tuổi `22-45`, phạm vi loại trừ, 4 giả định đảo ngược được, và 30p tự làm cho bản 90p. |
  | 2. Subject accuracy | `revise` | `pass` | Đồng bộ nhãn `(A/B/C/D)` cho `P2`, chuyển `Q3` thành câu hỏi quyết định, ánh xạ `starter-kit/PRINCIPLES.md` về `P1–P13`, kiểm đủ số liệu/ngày từ `SRC1–SRC7`. |
  | 3. Alignment | `revise` | `pass` | Chuỗi `O1–O4 -> A1–A4 -> P1–P4` khớp 1-1; bộ 90p giữ đủ 4 vế `O2` (`1,2,3,5,6`) và 1 Transfer Probe `O4`. |
  | 4. Progression | `pass` | `pass` | Thứ tự `PRE1 -> PRE2 -> O1..O4` không vòng lặp; lựa chọn `M0-D1..D4` cân bằng `15–17` chữ và thống nhất cách hỏi thói quen hiện tại. |
  | 5. Teaching usability | `revise` | `pass` | Đồng bộ Slide 13, workbook và hướng dẫn giảng viên; Slide 19 có mẫu 3 lớp từ ca `30/10`; workbook đủ bảng tra `A2` và mốc chấm `0/1/2`. |
  | 6. Access and fairness | `pass` | `pass` | Song song nhánh laptop và giấy bút; có bảng quy đổi 4 thuật ngữ kỹ thuật cho người không lập trình; bổ sung bảng tra 3 mức tự chủ vào workbook. |
  | 7. Feasibility | `revise` | `pass` | `slides-and-script.md` và `facilitator-guide.md` cộng chuẩn `180 phút` và `90 phút` từng chặng; công khai 30p về nhà cho bản 90p. |
  | 8. Evidence honesty | `revise` | `pass` | Tách rõ kết quả rà soát thiết kế (`passed_round_2`) với `subject_expert: pending_user_review`, `learner_pilot: not_run` và `learning_effectiveness: not_assessed`. |

- **Chỉnh sửa tinh gọn cuối cùng sau Vòng 2 (không chặn `PASS`):**
  - Đồng bộ `"5 file Markdown"` ở `facilitator-guide.md` (`Probe 1`) và `"đặt bộ 5 file"` ở `slides-and-script.md` (`Slide 24`).
  - Chia ngắn câu ở kịch bản `Slide 17`, làm rõ `25 phút (4p hướng dẫn + 21p tự làm)` tại `O4` và bổ sung `(hoặc >= 4/5 câu ở bản 90p)` vào `A2` của `course-blueprint.yaml`.
