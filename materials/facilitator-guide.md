# Facilitator Guide: Workshop Vận Hành OPC (Tài Liệu Giảng Viên)

> **Cảnh báo tách biệt tài liệu:** File này chỉ dành cho giảng viên (chứa toàn bộ đáp án, bẫy nhận thức, kịch bản demo và câu hỏi gạn lọc). Không gửi file này cho học viên trước hoặc trong lúc làm bài tập; học viên chỉ nhận `learner-workbook.md` và thư mục `starter-kit/`.

---

## 1. Lịch chạy từng phút (180 phút chuẩn & 90 phút rút gọn)

| Mốc giờ (180p) | Chặng | Hoạt động cụ thể | Mốc giờ (90p) |
|---|---|---|---|
| `00:00 – 00:03` (3p) | **M0.1** | Slide 01: Hook mở đầu — Đặt vấn đề "vận hành vs. sửa lỗi tay". | `00:00 – 00:02` (2p) |
| `00:03 – 00:10` (7p) | **M0.2** | Slide 02: Học viên tự làm `M0-D1..D4` trên `learner-workbook.md` (không dùng AI). | `00:02 – 00:05` (3p: `M0-D1*, D3*`) |
| `00:10 – 00:15` (5p) | **M0.3** | Slide 03: Thu tỷ lệ giơ tay đầu giờ đo mặt bằng lớp; giới thiệu bản đồ 4 phần. | Gộp vào `M0.2` (0p) |
| `00:15 – 00:25` (10p) | **U1.1** | Slide 04–05: Chợ Chat Hỏi-Đáp vs. OPC (4p); 4 điểm gãy cấu trúc (6p). | `00:05 – 00:10` (5p: 2p + 3p) |
| `00:25 – 00:33` (8p) | **U1.2** | Slide 06: 3 cái giá thật (75% mức dùng bot, Facebook 30/10, nhầm nguồn 02/11). | `00:10 – 00:13` (3p) |
| `00:33 – 00:41` (8p) | **U1.3** | Slide 07a: Làm mẫu 1 điểm gãy, học viên làm `P1` (nhật ký Minh 5 bước). | `00:13 – 00:18` (5p làm theo cặp) |
| `00:41 – 00:45` (4p) | **U1.4** | Slide 07b: Chốt `A1` toàn lớp, đo xem lớp còn đổ lỗi cho model hay chưa. | `00:18 – 00:20` (2p chốt) |
| `00:45 – 01:03` (18p) | **U2.1** | Slide 08–11: System Architect (4p) + Tháp 4 tầng (5p) + Maker != Checker (5p) + 3 mức tự chủ (4p). | `00:20 – 00:34` (14p: 3p+4p+4p+3p) |
| `01:03 – 01:11` (8p) | **U2.2** | Slide 12: Giao tiếp bằng file & Vòng học hỏi 4 bước từ sẹo thật (`§6b`). | `00:34 – 00:37` (3p) |
| `01:11 – 01:21` (10p) | **U2.3** | Slide 13a: Bài tập `P2` (8 tình huống điều phối có bẫy). | `00:37 – 00:42` (5p: câu 1, 2, 3, 5, 6) |
| `01:21 – 01:25` (4p) | **U2.4** | Slide 13b: Chữa `A2` toàn lớp, xoáy sâu các câu bẫy nhiều người sập. | `00:42 – 00:45` (3p) |
| `01:25 – 01:40` (15p) | **B1** | Slide 14: Nghỉ giải lao 15 phút (bật đồng hồ đếm ngược). | Bỏ qua (0p) |
| `01:40 – 01:52` (12p) | **U3.1** | Slide 15–17: **Live Demo** 5p `design-os-opc-2026-12-11` (Slide 15: 4p) + Case 34 thread Figma (4p) + Case 2–3 (4p). | `00:45 – 00:53` (8p: 2p+3p+3p) |
| `01:52 – 02:05` (13p) | **U3.2** | Slide 18 (3p System One) + Slide 19 (10p: 2p mẫu 30/10 + 8p Case Clinic `P3`). | `00:53 – 01:02` (9p: Slide 19 mẫu + P3) |
| `02:05 – 02:15` (10p) | **U3.3** | Slide 20: Chữa `A3` đại diện 2 nhóm (4p) + Lộ trình 3 chặng (6p). | `01:02 – 01:05` (3p: 2p + 1p) |
| `02:15 – 02:40` (25p) | **U4.1** | Slide 21 (4p hướng dẫn + chiếu mẫu) + Slide 22 (21p Lab `P4` viết bộ Minimum Viable OPC). | `01:05 – 01:20` (15p: 2p + 13p) |
| `02:40 – 02:50` (10p) | **U4.2** | Slide 23: Ghép cặp chấm chéo `A4` bằng rubric 5 tiêu chí (thang 0–2). | `01:20 – 01:26` (6p) |
| `02:50 – 02:57` (7p) | **U4.3** | Slide 24a: Bốc ngẫu nhiên 2 cặp sửa trực tiếp + hỏi câu chuyển giao (`Transfer Probe`). | `01:26 – 01:28` (2p: 1 Transfer Probe) |
| `02:57 – 03:00` (3p) | **U4.4** | Slide 24b: Chốt cam kết 7-Day Revisit + hướng dẫn 3 phút tự rà sau 1 tuần. | `01:28 – 01:30` (2p) |

---

## 2. Kịch bản Live Demo an toàn (5 phút nằm trong khối `U3.1` 12 phút)

### Danh sách file ĐƯỢC PHÉP mở chiếu lên màn hình
Mở trực tiếp từ gói xuất sạch tại `design-os-opc-2026-12-11/`:
1. `design-os-opc-2026-12-11/company/PHILOSOPHY.md` — Chỉ rõ 4 tầng nguyên tắc và câu "Jang's time is the scarcest resource".
2. `design-os-opc-2026-12-11/company/PRINCIPLES.md` — Chỉ nhanh `P5` Leverage Test, `P12` System Architect, `P13` Model proposes code acts, và `E1–E4`.
3. `design-os-opc-2026-12-11/company/IDENTITY.md` — Chỉ phần giọng nói ("Tôi", ngắn, chứng cứ thật) và phần `Hard dislikes`.
4. `design-os-opc-2026-12-11/agents/ROSTER.md` — Chiếu bảng 20 hồ sơ (17 bot + 3 nhóm chat) để chứng minh việc tách vai rõ ràng.
5. `design-os-opc-2026-12-11/routines/ROUTINES.md` — Chiếu bảng 106 lịch chạy (47 bật, 59 tạm dừng) theo giờ `Asia/Saigon` để minh họa nhịp vận hành thực.
6. `design-os-opc-2026-12-11/system-one/SPEC.md` — Chỉ rõ danh sách nhãn nội bộ được chạy (`route_role`, `qa_kind`, `x_triage`) và danh sách cấm (`post`, `send`, `delete`, `spend`).

### Cảnh báo an toàn màn hình (BẮT BUỘC KIỂM TRA TRƯỚC KHI BẬT MÁY CHIẾU)
- **TUYỆT ĐỐI KHÔNG** mở các tệp queue riêng tư, `.env`, `settings.json`, hay `s1-decisions.jsonl`. Cấm chia sẻ cookie trình duyệt và lịch sử chat khách hàng lên màn hình.
- **Chỉ mở cửa sổ trình soạn thảo trỏ thẳng vào thư mục `design-os-opc-2026-12-11/`.** Gói này đã được quét lọc bỏ toàn bộ secret và nội dung riêng tư theo xác nhận tại `MANIFEST.md`.
- Nếu chiếu bài viết PO + AI design agent, dùng thư mục `Article/2026-10-29-po-ai-design-agent-workflow/` với ảnh chụp đã che tên reviewer.

---

## 3. Đáp án & Tiêu chí chấm cho Giảng viên (KHÔNG phát cho học viên)

### 3.1. Chẩn đoán đầu giờ (`M0-D1` .. `M0-D4`)
- **`M0-D1` (AI báo "Tôi đã kiểm tra kỹ, mọi thứ ổn rồi"):**
  - **Đáp án chuẩn:** **C**. Chưa tin cho tới khi có người hoặc công cụ kiểm tra độc lập chạy lại và đưa bằng chứng thật sau lần sửa cuối.
  - **Vì sao:** Lời khẳng định của model chỉ là đề xuất (`Model proposes, code acts`, P13), không phải bằng chứng.
- **`M0-D2` (Bản sửa vừa pass trên máy AI, gộp thẳng vào nhánh chính?):**
  - **Đáp án chuẩn:** **B**. Cho phép tự chạy test ở nhánh phụ, nhưng việc gộp nhánh chính `merge` phải qua kiểm chứng độc lập và duyệt đúng đối tượng.
  - **Vì sao:** Sửa ở nhánh riêng đảo ngược được; gộp vào nhánh chính làm thay đổi mã nguồn gốc.
- **`M0-D3` (Lệnh đăng bình luận báo lỗi timeout giữa chừng):**
  - **Đáp án chuẩn:** **C**. Chờ một khoảng ổn định, vào thẳng trang thật hoặc kiểm tra nhật ký xem bài đã lên chưa. Chỉ khi xác nhận chắc chắn chưa có mới gửi lại.
  - **Vì sao:** Timeout không đồng nghĩa chưa đăng. Bấm chạy lại ngay gây ra lỗi đăng trùng như sự cố Threads #15 ngày 03/11/2026.
- **`M0-D4` (Cùng một lỗi lặp tới lần thứ 3 trong tuần):**
  - **Đáp án chuẩn:** **C**. Viết thêm quy tắc ngắn vào file hướng dẫn dự án và tạo bước kiểm tra cố định chặn ngay đầu ra. Đồng thời lưu lại ca lỗi này để không tái diễn.
  - **Vì sao:** Dặn trong khung chat chỉ sửa được một phiên rồi mất khi đổi ngữ cảnh.

### 3.2. Đáp án Bài tập `P1` / Đánh giá `A1` (Nhật ký 5 bước của Minh)
**Dữ kiện trong workbook:**
1. Bước 1: Minh chat một lèo 45 phút trong cùng một cửa sổ để AI thiết kế, viết code trang bán hàng và viết 5 email giới thiệu.
2. Bước 2: Minh nhắn "kiểm tra lại xem giao diện di động ổn chưa" rồi thấy AI trả lời "tất cả đều cân đối và đạt chuẩn" nên chuyển bước luôn.
3. Bước 3: Sang sáng hôm sau, Minh mở cửa sổ chat mới bảo viết thêm trang thanh toán; AI tự đổi màu nút từ xanh đậm sang tím và thêm vài câu khẩu hiệu sáo rỗng.
4. Bước 4: Thấy sai màu, Minh gõ sửa tay 6 lần ngay trong chat nhưng không lưu quy tắc màu nào vào file dự án.
5. Bước 5: Minh bật lệnh gửi thẳng chuỗi 5 email nháp cho danh sách 400 khách hàng cũ mà chưa mở email thật lên đọc thử.

**Đáp án chuẩn (Đạt `O1` khi chỉ đúng >= 2 điểm gãy kèm rủi ro cụ thể):**
- **Bước 1 & Bước 5 -> Nút thắt Founder + Thiếu cổng duyệt rủi ro ra ngoài:** Tự mình đọc-sửa tất cả 5 việc trong một mạch rồi lại thả lỏng hoàn toàn ở bước chạm 400 khách hàng. **Rủi ro:** Gửi nhầm nội dung sai hoặc lỗi định dạng hàng loạt không rút lại được.
- **Bước 2 -> Tự đá bóng tự thổi còi (vi phạm Maker != Checker):** Dùng chính AI vừa viết code tự nhận xét kết quả mà không mở trình duyệt/ảnh chụp màn hình điện thoại (375px). **Rủi ro:** Vỡ giao diện thật trên máy người dùng dù chat báo đạt chuẩn.
- **Bước 3 -> Trượt ngữ cảnh (Context drift) & thiếu thẻ Identity:** Mở phiên chat mới không có file quy định màu/giọng nên AI tự bịa phong cách sáo rỗng. **Rủi ro:** Sai lệch nhận diện thương hiệu.
- **Bước 4 -> Lặp lỗi mù (sửa triệu chứng):** Chỉ sửa bằng lời trong chat 6 lần thay vì khóa mã màu vào file quy tắc dự án. **Rủi ro:** Lần sau mở phiên mới lại mất công sửa lại từ đầu.

### 3.3. Đáp án Bài tập `P2` / Đánh giá `A2` (8 tình huống điều phối)
*Ghi chú cho bản 90 phút: Làm và chữa tại lớp 5 câu đánh dấu `(90p*)`: Câu 1, Câu 2, Câu 3, Câu 5, Câu 6 (bao phủ đủ cả 4 nhãn A/B/C/D và toàn bộ vế của O2). Câu 4, 7, 8 là bài tập về nhà trong quỹ 30 phút tự hoàn thiện.*

| Câu | Tình huống tóm tắt | Đáp án đúng | Lý do & Bẫy cần chỉ rõ cho học viên |
|---|---|---|---|
| **1 (90p*)** | Bot PM muốn tự viết file đặc tả (`spec.md`) và đẩy lên một nhánh tính năng (`feature branch`) để chờ review. | **(A) Tự chạy nội bộ** | Đảo ngược được, chưa chạm nhánh chính hay người dùng ngoài (Approval Rule A: viết spec không cần xin phép). *Bẫy:* Nhiều người quá thận trọng bắt hỏi cả lúc tạo bản nháp. |
| **2 (90p*)** | Bạn đổi từ thư mục thiết kế sang dự án web bán hàng; muốn rút ngắn thời gian nên thêm quy tắc cấp Task: "Cho phép bỏ qua bước chụp ảnh màn hình trước khi giao". | **(D) Vi phạm quy tắc cấu trúc OPC** | Vi phạm tháp 4 tầng: tầng Task chỉ được siết chặt hơn tầng Company/Project, tuyệt đối không được nới lỏng (Visual Proof Rule & `PHILOSOPHY.md` §16–19). |
| **3 (90p*)** | Hôm qua bạn nhắn "ok sửa và gộp luôn nhé" cho PR `#5`. Hôm nay AI sửa xong lỗi ở PR `#7` trong cùng kho code và hỏi: "Có được tự gộp PR `#7` luôn không?" | **(C) Chờ duyệt nguyên văn đúng PR `#7`** | Lệnh gộp chỉ có hiệu lực đúng số PR được nêu tên (Approval Rule C, sự cố thật 03/11/2026 trên `jangtrinh.github.io`). *Bẫy:* Hiểu nhầm "duyệt 1 lần là mở thẻ xanh cho các PR sau". |
| **4** | Bộ lọc rẻ System One chấm nhãn phân loại bình luận X đạt độ tin cậy `0.85` (ngưỡng chuẩn `0.7`) ở mức `reply_worthy`, rồi tự động đăng luôn câu trả lời lên X. | **(D) Vi phạm quy tắc cấu trúc OPC** | System One (`s1-decide`) chỉ được chốt nhãn phân loại nội bộ (`x_triage`), tuyệt đối cấm quyết định hành động đăng bài/trả lời ra ngoài (`SPEC.md`). |
| **5 (90p*)** | Dev vừa sửa xong component nút bấm, tự chạy bộ test của chính mình viết rồi chụp 1 ảnh báo cáo thẳng cho Founder "Đã đạt, xin duyệt". | **(D) Vi phạm quy tắc cấu trúc OPC (`Maker != Checker`)** | Dev là người chỉnh sửa cuối cùng không thể tự đóng vai người nghiệm thu; phải qua Checker (`QA`) chạy lại kiểm tra độc lập sau lần sửa cuối. |
| **6 (90p*)** | Một nhóm muốn đổi toàn bộ kiến trúc lưu trữ dữ liệu lõi, dự kiến mất 2 tuần và ảnh hưởng tới 3 sản phẩm đang chạy. | **(B) Tham vấn (`Consult`) >= 2 vai khác** | Kế hoạch lớn (> 1 tuần, đổi kiến trúc lõi) bắt buộc lấy góp ý bằng văn bản từ ít nhất 2 vai khác trước khi chốt; thiếu thì chờ Founder (`PRINCIPLES.md` P11). |
| **7** | Bot Community gửi bình luận trả lời trên Threads bị báo lỗi kết nối mạng; 10 giây sau bot chạy lại ngay lập tức một lần nữa. | **(D) Vi phạm quy tắc cấu trúc OPC (Rule 22 Idempotency)** | Phải đợi tối thiểu 60 giây, kiểm tra trang thật hoặc log xác nhận chắc chắn chưa có bình luận mới được thử lại. |
| **8** | Bot Design sửa giao diện hai vòng liên tiếp vẫn bị QA chấm dưới 8 điểm cùng một lỗi căn lề. Đề xuất của bạn lúc này là bảo Design vá thêm 1 vòng nữa cho xong. | **(D) Vi phạm quy tắc cấu trúc OPC (Luật dừng 2 vòng)** | Quy tắc dừng sau 2 vòng QA thất bại (`COORDINATION.md`): ngừng vá chắp, quay lại đối chiếu nguyên tắc gốc và đề xuất hướng thiết kế mới cho người điều phối. |

**Ngưỡng đạt `A2`:** Học viên đạt từ **6/8 câu** (hoặc **4/5 câu** ở bản 90 phút) và giải thích đúng lý do ở ít nhất 2 câu bẫy (`Câu 2`, `Câu 3`, hoặc `Câu 5`).

### 3.4. Đáp án Case Clinic `P3` / Đánh giá `A3` (Thiết kế 3 lớp phòng thủ)

#### Lựa chọn A: Sự cố gửi nhầm bản nháp chưa duyệt ra kênh công chúng (mô phỏng ca Facebook 30/10 & bài PO 02/11)
- **Lớp 1 — Luật đúng tầng:** Đặt tại cấp **Company** (vì ảnh hưởng toàn bộ thương hiệu và không dự án nào được miễn): *"Chỉ xuất bản tệp nằm trong thư mục nguồn đã được Founder xác nhận và chỉ xuất sau khi tệp xuất cuối cùng sạch định dạng."*
- **Lớp 2 — Cổng kiểm tra tất định trước khi chạy:**
  1. Kiểm tra tự động tệp text xuất cuối: cấm ký tự cấu hình (`{...}`, `**`, nhãn đánh dấu nháp, thẻ ảnh thô).
  2. Đối chiếu tên thư mục nguồn trong phiếu xuất với câu duyệt nguyên văn của Founder.
  3. Kiểm tra trạng thái tài liệu phải là `finished` và dấu băm audit khớp với bản vừa soát lỗi.
- **Lớp 3 — Bằng chứng sau khi chạy:** Sau khi có lệnh xuất thật, Checker (khác người soạn bài) mở đường dẫn công khai ở chế độ chỉ đọc, chụp ảnh toàn bộ bài đăng thực tế để đối chiếu từng đoạn với bản nguồn.

#### Lựa chọn B: Sự cố gửi hóa đơn/tin nhắn trùng 2 lần sau lỗi timeout (mô phỏng ca Threads #15 ngày 03/11)
- **Lớp 1 — Luật đúng tầng:** Đặt tại cấp **Company / Execution Contract** (`E1` + Rule 22): *"Timeout sau hành động có ghi dữ liệu nghĩa là trạng thái chưa rõ; cấm chạy lại mù."*
- **Lớp 2 — Cổng kiểm tra trước khi chạy lại (Idempotency):**
  1. Ghi nhật ký mỗi lần gửi kèm `attempt_id` và mốc giờ trước khi gọi API.
  2. Nếu lỗi mạng/timeout, bắt buộc chờ tối thiểu 60 giây.
  3. Mở giao diện đích hoặc gọi API đọc danh sách để tìm bản ghi trùng khớp theo mã đơn/tiền tố nội dung. Nếu thấy đã có -> đánh dấu xong; nếu không đọc được trang đích -> dừng và báo `BLOCKED` cho con người.
- **Lớp 3 — Bằng chứng sau khi chạy:** Sau lần gửi lại hợp lệ, kiểm tra lại trang đích một lần nữa để xác nhận tổng số bản ghi đúng bằng `1` và đính kèm ảnh/log xác nhận.

**Cờ đỏ khi chấm `A3`:** Nếu nhóm học viên viết ở Lớp 2 những câu như *"dặn AI kiểm tra kỹ trước khi gửi"* hay *"viết thêm prompt không được gửi trùng"* -> yêu cầu sửa lại ngay tại lớp thành điều kiện đúng/sai kiểm chứng được.

### 3.5. Rubric chấm Lab `P4` / Đánh giá `A4` & Câu hỏi chuyển giao

**Rubric 5 tiêu chí (tổng 10 điểm; đạt từ 8/10 và không có tiêu chí nào 0 điểm):**
1. **Identity & Điều cấm (0–2):** `0` = chỉ toàn tính từ chung chung; `1` = có giọng hoặc điều cấm nhưng thiếu rõ ràng; `2` = định rõ giọng nói, từ 3 điều cấm cụ thể trở lên, và ít nhất 1 ví dụ thật làm chuẩn tham chiếu.
2. **Tách vai Maker != Checker (0–2):** `0` = gộp một vai tự làm tự chấm; `1` = có tên 3 vai nhưng chưa rõ ranh giới cấm; `2` = tách rõ Founder - Maker - Checker và ghi minh bạch điều mỗi vai bị cấm làm.
3. **Ma trận tự chủ & Cổng duyệt (0–2):** `0` = cho AI tự gửi ra ngoài hoặc việc gì cũng hỏi; `1` = liệt kê được việc nhưng thiếu tiêu chuẩn phân biệt; `2` = tách rạch ròi nhóm tự chạy nội bộ (đảo ngược được) với nhóm chờ duyệt nguyên văn đúng đối tượng.
4. **Tiêu chuẩn bằng chứng thật (0–2):** `0` = tin vào câu báo xong của AI; `1` = có nhắc kiểm tra nhưng chưa rõ bằng chứng; `2` = quy định rõ loại chứng cứ cần thu sau lần sửa cuối (ảnh, test, hoặc log).
5. **Vòng học hỏi sau lỗi (0–2):** `0` = không có mục ghi nhận lỗi; `1` = có chỗ ghi chép nhưng tách rời quy tắc mới; `2` = có quy trình rõ chuyển 1 lỗi mới gặp thành 1 điều cấm hoặc bước kiểm tra trong file.

**2 câu hỏi chuyển giao (Transfer Probes) dùng ở 7 phút cuối `U4`:**
- **Probe 1 — Đổi công cụ:** *"Sáng mai công cụ AI bạn đang dùng ngừng hoạt động và bạn chuyển sang Claude Code, Cursor hoặc ChatGPT. Phần nào trong bộ Minimum Viable OPC giữ nguyên 100%, phần nào cần đổi?"* -> **Kỳ vọng:** Toàn bộ 5 file Markdown (`2` file nền + `3` file vừa sửa) giữ nguyên; chỉ đổi cách nạp file vào ngữ cảnh công cụ mới.
- **Probe 2 — Thu hẹp vào 1 người không biết code:** *"Nếu bạn làm marketing hoặc thiết kế đồ họa không chạy script code, Lớp kiểm tra tự động sẽ chạy bằng gì?"* -> **Kỳ vọng:** Dùng checklist đếm tay theo tiêu chuẩn cụ thể: đếm số dòng, kiểm tra ký tự cấm, mở trình duyệt ẩn danh kiểm ảnh, hoặc nhờ phiên/người khác đọc chéo.

---

## 4. Bảng phân tích 6 ngộ nhận phổ biến & Câu hỏi gạn lọc (`Error Analysis`)

| # | Ngộ nhận hay gặp của học viên | Dấu hiệu nhận biết | Câu hỏi gạn lọc giảng viên dùng ngay |
|---|---|---|---|
| **1** | **"Cứ dùng model mạnh hơn hẳn là hết lỗi"** | Hỏi mua gói nào, chọn model nào thay vì hỏi cấu trúc quy trình | *"Nếu thuê một kỹ sư giỏi nhưng không đưa thiết kế chuẩn, không có QA kiểm chéo và bắt tự merge code, sai sót nào vẫn nổ ra?"* |
| **2** | **"Tách vai nghĩa là phải cài 10–20 con bot phức tạp"** | Lo sợ không đủ kỹ thuật cài đặt hạ tầng nhiều agent | *"Ở Chặng 1, bạn có cần 20 con bot không, hay chỉ cần mở 2 cửa sổ tách biệt: 1 phiên đóng vai Maker viết, 1 phiên mới hoàn toàn chỉ đọc luật và soi lỗi như Checker?"* |
| **3** | **"Dặn thật kỹ trong prompt đã là một cái gate rồi"** | Viết câu "tuyệt đối không được sai..." vào `P3` | *"Nếu AI vô tình hiểu nhầm và làm sai lời dặn đó, có bộ lọc độc lập nào tự động bật đèn đỏ chặn nó lại trước khi chạm khách hàng không?"* |
| **4** | **"Càng hỏi ý kiến con người nhiều càng an toàn"** | Xếp cả việc viết nháp, tìm tài liệu vào mục "Chờ duyệt" | *"Khi mỗi ngày có 30 việc vặt đều bật thông báo hỏi bạn, tới việc thứ 25 bạn sẽ bấm duyệt đại hay đọc kỹ từng chữ?"* |
| **5** | **"Identity là viết sứ mệnh tầm nhìn hoành tráng"** | Viết "tạo giá trị đột phá, văn phong chuyên nghiệp hiện đại" | *"Đọc câu đó xong, một người lạ có biết từ ngữ nào bạn ghét nhất và câu văn nào bạn sẽ gạch bỏ ngay lập tức không?"* |
| **6** | **"Hôm qua AI test pass rồi hôm nay khỏi cần kiểm tra lại"** | Lấy kết quả chạy trước khi sửa lỗi nhỏ cuối cùng làm bằng chứng | *"Một dòng sửa nhỏ vào phút chót có thể làm vỡ chỗ khác không? Ai chứng kiến trạng thái sau lần chỉnh sửa cuối cùng?"* |

---

## 5. Phương án hỗ trợ tiếp cận & Lớp không có Laptop (`Accessibility & No-Laptop Plan`)

- **Không ép dùng laptop hoặc cài phần mềm:** Toàn bộ bài tập `M0`, `P1`, `P2`, `P3`, `P4` đều có khung điền sẵn trong bản in `learner-workbook.md`. Người viết tay đạt đủ giá trị thực hành như người gõ trên máy.
- **Cầu nối thuật ngữ cho người không làm kỹ thuật:** Giảng viên quy đổi 4 khái niệm cốt lõi ngay trên bảng phụ:
  - `Spec` = Bản mô tả yêu cầu rõ đầu ra và tiêu chuẩn nghiệm thu (như bản giao việc rõ ràng cho nhân sự).
  - `Git branch / worktree` = Bản nháp tách riêng trên bàn làm việc phụ, chưa sửa vào bản gốc đang bán.
  - `Lint / Gate` = Máy soi lỗi tự động / bảng kiểm tra chốt chặn trước khi đóng dấu xuất xưởng.
  - `Idempotency` = Kiểm tra lại hàng đã giao chưa trước khi gửi đơn lần hai.
- **Thao tác nói thay cho viết dài:** Trong 10 phút chấm chéo `U4`, học viên gặp khó khăn khi viết nhanh được phép đọc trực tiếp nhận xét từng tiêu chí cho bạn cùng cặp đánh dấu điểm và ghi 1 từ khóa sửa lỗi.
