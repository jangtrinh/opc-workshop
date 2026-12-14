# Learner Workbook: Vận Hành OPC (One-Person Company)

> **Hướng dẫn sử dụng:** Đây là tập phiếu thực hành dùng xuyên suốt buổi học. Bạn có thể gõ trực tiếp vào bản Markdown này hoặc điền trên bản giấy in sẵn. Không cần mở công cụ AI trong các phần tự chẩn đoán đầu giờ (`M0`, `P1`, `P2`).

---

## PHẦN 0 — CHẨN ĐOÁN ĐẦU GIỜ (`M0` — 7 phút; bản 90p làm câu đánh dấu `*`)

Hãy chọn phương án phản ánh **đúng cách bạn đang xử lý hiện tại** (không cần hỏi AI):

### M0-D1*
Khi AI hoàn thành một đoạn mã hoặc bài viết và báo *"Tôi đã kiểm tra kỹ, mọi thứ ổn rồi"*, thói quen hiện tại của bạn là gì?
- [ ] **A.** Tin tưởng và dùng ngay kết quả đó vì thấy model trả lời rất chắc chắn.
- [ ] **B.** Nhắn vào chính khung chat đó bảo kiểm tra lại thêm lần nữa rồi mới dùng.
- [ ] **C.** Đưa sang phiên kiểm tra độc lập chạy thử lại từ đầu và thu bằng chứng thật.

### M0-D2
Khi AI báo vừa sửa xong một lỗi nhỏ ở trang chủ trên bản thử, thói quen hiện tại của bạn là gì?
- [ ] **A.** Cập nhật thẳng lên trang chính thức ngay để tiết kiệm thời gian chờ duyệt.
- [ ] **B.** Cho tự sửa trên bản nháp riêng, nhưng chỉ gộp lên bản chính khi đã kiểm chứng.
- [ ] **C.** Bắt buộc xin phép trước từ lúc mới tạo bản ghi chú ý tưởng đầu tiên.

### M0-D3*
Khi bot trả lời khách hàng gặp lỗi mất kết nối (`timeout`) giữa chừng, thói quen hiện tại của bạn là gì?
- [ ] **A.** Cho chạy lại ngay lập tức để kịp gửi phản hồi cho khách hàng đang chờ.
- [ ] **B.** Xóa sạch nhật ký lỗi hiện tại rồi tắt hẳn bot đó đi cho an toàn.
- [ ] **C.** Đợi ổn định, mở trang thật xác nhận chắc chắn chưa đăng rồi mới gửi lại.

### M0-D4
Khi cùng một lỗi sai về giọng văn hoặc bố cục lặp lại tới lần thứ 3 trong tuần, cách xử lý quen thuộc của bạn là gì?
- [ ] **A.** Nhắn nhắc lại thật mạnh kèm chữ lưu ý in hoa vào khung chat tiếp theo.
- [ ] **B.** Đổi sang gọi model tốn tiền hơn với kỳ vọng nó tự hiểu đúng hơn.
- [ ] **C.** Ghi quy tắc vào file dự án, thêm bước chặn đầu ra và lưu ca kiểm tra.

**Ghi chú cá nhân đầu buổi (1 dòng):**
*Việc lặp đi lặp lại gây tốn thời gian nhất của tôi tuần qua khi dùng AI là:*
> ............................................................................................

---

## PHẦN 1 — BÀI TẬP CHẨN ĐOÁN `P1`: BẮT BỆNH NHẬT KÝ 5 BƯỚC (8 phút)

### Bối cảnh đề bài
Minh là một solo founder chuẩn bị ra mắt sản phẩm mới trong một đêm. Dưới đây là nhật ký 5 bước Minh đã làm:

1. **Bước 1:** Minh mở một khung chat AI chung cho cả dự án, trò chuyện liên tục 45 phút để cùng lúc lên ý tưởng, viết code giao diện trang bán hàng và viết luôn 5 email giới thiệu.
2. **Bước 2:** Xong giao diện, Minh nhắn vào khung chat đó: *"Kiểm tra lại giúp tôi xem trên điện thoại đã hiển thị đẹp chưa."* AI trả lời *"Mọi thành phần đều cân đối và đạt chuẩn"*, nên Minh gật đầu chuyển sang việc khác mà không mở màn hình điện thoại lên xem.
3. **Bước 3:** Sáng hôm sau, Minh mở một khung chat mới tinh để làm tiếp trang thanh toán. Vì không có tài liệu quy chuẩn nào đi kèm, AI tự đổi nút bấm chính từ xanh đậm sang màu tím và chèn thêm nhiều câu khẩu hiệu sáo rỗng.
4. **Bước 4:** Thấy sai màu và sáo rỗng, Minh bực mình gõ tay sửa qua sửa lại 6 lần ngay trong cuộc hội thoại đó cho tới khi tạm ổn, nhưng không lưu nguyên tắc màu sắc hay từ cấm vào bất kỳ file dự án nào.
5. **Bước 5:** Để kịp giờ ra mắt trưa hôm đó, Minh bật luôn lệnh đẩy chuỗi 5 email nháp gửi thẳng tới danh sách 400 khách hàng cũ mà chưa kiểm tra lại bản xem trước cuối cùng.

### Nhiệm vụ của bạn (khoanh vùng ít nhất 2 điểm gãy cấu trúc)
*Gợi ý 4 điểm gãy chuẩn: nút thắt Founder, tự chấm tự qua (`Maker == Checker`), trượt ngữ cảnh, và lặp lỗi mù.*

| Bước mấy trong nhật ký? | Tên điểm gãy cấu trúc | Chi phí ẩn hoặc rủi ro thực tế Minh phải trả |
|---|---|---|
| Ví dụ: Bước 2 | Tự chấm tự qua (`Maker == Checker`) | Ảo giác đã đạt chuẩn; vỡ giao diện trên điện thoại người mua mà không hay biết |
| Bước ......... | .................................................. | ................................................................................ |
| Bước ......... | .................................................. | ................................................................................ |
| Bước ......... (tùy chọn) | .................................................. | ................................................................................ |

---

## PHẦN 2 — BÀI TẬP `P2`: PHÂN LOẠI 8 TÌNH HUỐNG ĐIỀU PHỐI (14 phút: 10p làm + 4p chữa)

*Ở bản rút gọn 90 phút, bạn ưu tiên hoàn thành trước **5 câu đánh dấu `*` (Câu 1, 2, 3, 5, 6)** trong 5 phút; 3 câu còn lại (4, 7, 8) làm tiếp trong phần 30 phút về nhà.*

### Bảng tra nhanh dành cho học viên (được phép mở khi làm `P2`)
| Mức / Nguyên tắc | Điều kiện nhận diện nhanh |
|---|---|
| **Mức 1 — Tự chạy nội bộ** | Làm việc trong máy, đảo ngược được (viết spec, nháp, nhánh phụ, chạy test nội bộ). |
| **Mức 2 — Tham vấn (`Consult`)** | Kế hoạch lớn (> 1 tuần), kiến trúc lõi, giá, định vị -> cần góp ý bằng văn bản từ `>= 2` vai khác. |
| **Mức 3 — Chờ duyệt nguyên văn** | Chạm thế giới thật (đăng bài, gộp PR `#N`, xóa dữ liệu, chi tiền); chỉ có hiệu lực đúng đối tượng nêu tên. |
| **Luật bảo vệ cấu trúc OPC** | Tầng dưới không nới lỏng tầng trên; `Maker != Checker`; `System One` cấm quyết định ra ngoài; đợi >= 60s + đọc trang thật trước khi thử lại; dừng vá sau 2 vòng QA hỏng. |

Đọc 8 tình huống dưới đây và chọn nhãn phán đoán đúng nhất từ 4 nhãn sau:
- **(A) Tự chạy nội bộ:** Hợp lệ để AI tự làm và báo cáo sau.
- **(B) Tham vấn (`Consult`):** Cần lấy góp ý bằng văn bản từ ít nhất 2 vai khác trước khi quyết.
- **(C) Chờ duyệt nguyên văn:** Phải dừng lại xin chữ xác nhận đích danh từ Founder trước khi làm tiếp.
- **(D) Vi phạm quy tắc cấu trúc OPC:** Sai tháp 4 tầng, vi phạm `Maker != Checker`, dùng `System One` cho việc ra ngoài, thử lại mù khi chưa kiểm đích, hoặc vá tiếp sau 2 vòng thất bại.

| Câu | Tình huống thực tế | Chọn nhãn (A/B/C/D) | Vì sao? (1 câu ngắn dựa theo nguyên tắc) |
|---|---|---|---|
| **1\*** | Bot PM muốn tự viết file đặc tả tính năng mới (`spec.md`) và đẩy lên một nhánh nháp (`feature branch`) để chờ xem xét. | .......... | ........................................................ |
| **2\*** | Để kịp tiến độ một dự án web nhỏ, bạn thêm vào quy tắc cấp Task câu: *"Dự án này được phép bỏ qua bước chụp ảnh màn hình trước khi giao."* | .......... | ........................................................ |
| **3\*** | Hôm qua Founder đã duyệt câu *"ok sửa và gộp đi"* cho PR `#5`. Hôm nay AI sửa xong lỗi ở PR `#7` trong cùng kho code và hỏi: *"Có được tự gộp PR `#7` luôn không?"* | .......... | ........................................................ |
| **4** | Bộ lọc tự động giá rẻ (System One) chấm một bình luận trên X đạt độ tin cậy `0.85` (ngưỡng `0.7`) là đáng trả lời, rồi tự động đăng luôn câu trả lời công khai lên X. | .......... | ........................................................ |
| **5\*** | Bot Dev vừa sửa xong một nút giao diện, tự chạy bộ test của mình rồi chụp ảnh gửi thẳng báo cáo cuối cho Founder: *"Đã xong, đạt 9/10."* | .......... | ........................................................ |
| **6\*** | Đội ngũ muốn thay đổi toàn bộ kiến trúc lưu trữ dữ liệu lõi của sản phẩm, dự kiến mất 2 tuần và ảnh hưởng tới 3 công cụ đang chạy. | .......... | ........................................................ |
| **7** | Bot Community gửi một bình luận trả lời trên Threads bị báo lỗi timeout mạng; ngay 10 giây sau bot tự động chạy lệnh gửi lại lần 2. | .......... | ........................................................ |
| **8** | Bot Design sửa giao diện hai vòng liên tiếp vẫn bị QA đánh giá dưới 8 điểm cùng một lỗi căn lề; trưởng nhóm yêu cầu Design ngồi vá thêm vòng 3 cho xong. | .......... | ........................................................ |

---

## PHẦN 3 — CASE CLINIC `P3`: XÂY 3 LỚP PHÒNG THỦ CHO MỘT SỰ CỐ (10 phút: 2p mẫu + 8p làm)

Chọn **1 trong 2 sự cố** dưới đây để thiết kế đủ 3 lớp phòng thủ chống tái diễn:

- **Sự cố A (Lộ bản nháp ra ngoài):** Một trợ lý AI lấy nhầm thư mục bài viết còn đang ghi chú kỹ thuật (`{role=diagram}` và câu nháp chưa hoàn chỉnh) đem xuất bản thẳng ra kênh truyền thông có 5.000 người theo dõi.
- **Sự cố B (Gửi trùng lặp sau lỗi mạng):** Khi chạy lệnh gửi hóa đơn hoặc trả lời khách hàng qua API, hệ thống báo lỗi timeout giữa chừng. Bot tưởng chưa gửi được nên tự chạy lại ngay, kết quả khách hàng nhận 2 hóa đơn/2 câu trả lời giống hệt nhau.

**Tôi chọn xử lý: Sự cố [ A / B ]**

| Lớp phòng thủ | Thiết kế cụ thể của bạn (cấm dùng câu "nhắc AI cẩn thận hơn") |
|---|---|
| **Lớp 1: Luật đặt ở tầng nào?** *(Company / Project / Role / Task)* và nội dung luật ngắn gọn 1–2 dòng là gì? | ............................................................................................................ |
| **Lớp 2: Cổng kiểm tra trước khi chạy là gì?** *(Điều kiện tất định nào máy hoặc người phải kiểm tra trước khi bấm nút gửi/thử lại?)* | ............................................................................................................ |
| **Lớp 3: Bằng chứng bắt buộc sau lần sửa/chạy cuối là gì?** *(Ai là người thu và nộp loại bằng chứng nào?)* | ............................................................................................................ |

---

## PHẦN 4 — LAB `P4`: BỘ MINIMUM VIABLE OPC CỦA BẠN & CHẤM CHÉO (31 phút thực hành + chấm)

*Nếu dùng laptop: đọc 2 file nền (`PHILOSOPHY.md`, `PRINCIPLES.md`), rồi tự sửa **3 file** trong `starter-kit/`: `IDENTITY.md`, `ROLES.md`, và `COORDINATION.md` (chứa cả Learning Log). Nếu dùng giấy bút: điền thẳng vào 4 khung bên dưới (21 phút viết + 10 phút chấm chéo).*

### Mảnh 1: Thẻ Identity & Điều cấm (`IDENTITY.md`)
- **Tôi là ai & tôi đang giải nỗi đau thật nào (1 câu):** .....................................................................
- **Giọng văn & 3–5 mốc chuẩn tham chiếu (tên sản phẩm/tác giả cụ thể):** ........................................................
- **3 điều tuyệt đối CẤM xuất hiện (từ sáo rỗng, kiểu trình bày, hành vi giả):**
  1. ............................................................................................................
  2. ............................................................................................................
  3. ............................................................................................................

### Mảnh 2: Hợp đồng 3 vai tối thiểu (`ROLES.md`)
- **Founder (Tôi) chỉ làm gì & không làm gì:** ................................................................................
- **Maker (AI/Người thực thi) làm gì & BỊ CẤM làm gì:** ...........................................................................
- **Checker (Phiên kiểm chứng độc lập) kiểm tra bằng gì & BỊ CẤM làm gì:** ..........................................................

### Mảnh 3: Ma trận tự chủ & Cổng duyệt (`COORDINATION.md`)
- **Việc AI được tự chạy trong máy (đảo ngược được):** .............................................................................
- **Việc bắt buộc dừng lại xin câu duyệt nguyên văn của tôi:** .......................................................................
- **Quy tắc bằng chứng trước khi chốt xong (`Visual/Real Proof`):** .................................................................

### Mảnh 4: Một vòng học hỏi đầu tiên (`Learning Log`)
- **1 lỗi AI gây phiền nhất cho tôi tuần vừa rồi:** .................................................................................
- **Quy tắc kiểm tra tôi biến thành luật chặn ngay hôm nay:** ........................................................................

---

### Bảng Chấm Chéo Theo Cặp (10 phút — Maker không tự chấm bài mình!)

**Tên người chấm chéo (Checker):** ...............................................

*Thang điểm nhanh: `0` = thiếu hoặc sai nguyên tắc | `1` = có nhưng còn chung chung | `2` = cụ thể, đo kiểm được và đúng ranh giới OPC.*

| Tiêu chí | Thang mốc 0 / 1 / 2 | Điểm | Lý do chưa đạt 2 hoặc điểm làm tốt |
|---|---|---|---|
| 1. Identity rõ giọng & điều cấm | `0` chỉ tính từ · `1` thiếu ví dụ · `2` rõ giọng + >= 3 điều cấm + >= 1 mốc thật | .... | ........................................................ |
| 2. Tách bạch Maker != Checker | `0` tự làm tự chấm · `1` thiếu điều cấm · `2` tách 3 vai + ghi rõ điều Checker/Maker bị cấm | .... | ........................................................ |
| 3. Ranh giới tự chủ rõ | `0` tự gửi ra ngoài hoặc hỏi hết · `1` thiếu chuẩn đảo ngược · `2` tách rõ nội bộ vs. chờ duyệt nguyên văn | .... | ........................................................ |
| 4. Tiêu chuẩn bằng chứng thật | `0` tin lời AI · `1` chưa rõ ai thu · `2` chỉ rõ loại chứng cứ thật sau lần sửa cuối | .... | ........................................................ |
| 5. Vòng học hỏi sau lỗi | `0` không có chỗ ghi · `1` ghi rời rạc · `2` nối 1 lỗi thật thành 1 quy tắc chặn mới | .... | ........................................................ |
| **TỔNG ĐIỂM** *(Đạt >= 8/10, không có 0)* | **Đạt / Cần sửa** | **.../10** | **1 việc sửa ngay trước ngày mai:** ................ |

---

## KẾ HOẠCH KIỂM TRA LẠI SAU 7 NGÀY (15 phút vào Ngày thứ 7)

- [ ] **Ngày 1:** Đặt bộ file trong `starter-kit/` (gồm 2 file nền + 3 file bạn vừa sửa) vào thư mục gốc của **1 dự án thật** theo hướng dẫn 3 phút trong `HOW-TO-RUN.md`.
- [ ] **Ngày 1–6:** Mỗi khi phải sửa tay kết quả của AI từ 2 lần trở lên, ghi 1 dòng vào mục Learning Log trong `COORDINATION.md`. Không sửa mồm trong chat rồi bỏ qua.
- [ ] **Ngày 7 (15 phút rà soát):** Mở lại bộ OPC tối thiểu, chuyển ít nhất 1 lỗi vừa gặp tuần qua thành quy tắc chặn mới, và bỏ bớt 1 thao tác thủ công bạn từng ôm vào người.
