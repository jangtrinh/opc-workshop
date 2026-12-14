# Slide Deck & Speaker Script: Vận Hành OPC (One-Person Company)

> **Tài liệu dành cho giảng viên:** Dùng cho bản đầy đủ **180 phút** (có giải lao 15 phút) hoặc bản rút gọn **90 phút**.
> **Giọng giảng:** Trực diện, ngôi thứ nhất ("Tôi"), câu ngắn, chốt bằng số liệu và sự cố thật từ hệ thống `design:os OPC` (bản xuất ngày 11/12/2026) và case thực tế tuần 23/10–29/10/2026.

---

## Bản đồ thời lượng: 180 phút (chuẩn) vs. 90 phút (rút gọn)

| Chặng | Slide | 180 phút | 90 phút (bản rút gọn) | Ghi chú cắt gọn cho bản 90 phút |
|---|---|---|---|---|
| **M0: Khởi động & Chẩn đoán** | Slide 01–03 | 15 phút | 5 phút | Làm nhanh 2 câu giơ tay (`M0-D1*`, `M0-D3*`); giao `M0-D2`, `M0-D4` vào 30p về nhà. |
| **U1: Tại sao cần OPC?** | Slide 04–07 | 30 phút | 15 phút | Làm P1 theo cặp (5p) + chốt A1 nhanh (2p); lướt gọn Slide 04–06 (8p). |
| **U2: Lối tư duy OPC (6 trụ cột)** | Slide 08–13 | 40 phút | 25 phút | Giữ trọn 6 trụ cột; P2 làm 5 câu (`1, 2, 3, 5, 6`) đủ 4 nhãn & tháp 4 tầng (3 câu còn lại về nhà). |
| **B1: Nghỉ giải lao** | Slide 14 | 15 phút | 0 phút | Bỏ nghỉ giữa giờ khi dạy bản 90 phút. |
| **U3: Ứng dụng & 4 Case thật** | Slide 15–20 | 35 phút | 20 phút | Tập trung 34 thread Figma + ca Facebook/Threads + Case Clinic P3 (9p); lướt System One 1 câu trong Slide 17. |
| **U4: Lab & Chấm chéo** | Slide 21–24 | 45 phút | 25 phút | Lab 15p (2p mẫu + 13p viết), chấm chéo 6p, hỏi 1 Transfer Probe + chốt 7-Day Revisit 4p. |
| **Tổng cộng** | **24 slide** | **180 phút** | **90 phút** | **Giữ nguyên 4 mục tiêu `O1–O4` (+ 30p về nhà cho bản 90p).** |

---

## PHẦN 0 — KHỞI ĐỘNG & CHẨN ĐOÁN (`M0` — 15 phút)

### Slide 01 | Thời lượng: 3 phút (Bản 90p: 2 phút)
**Tiêu đề:** Một người, đúng hệ thống, làm việc ngang đội 50 người

**Visual / Sơ đồ trên slide:**
```mermaid
flowchart LR
    A["1 người + Chat AI rời rạc\n(Nhắc đi nhắc lại, tự dọn rác)"] -->|"Thay thế cách làm"| B["1 System Architect + Hệ điều hành OPC\n(Luật rõ + Tách vai + Kiểm chứng thật)"]
```

**Lời giảng gợi ý (Jang):**
"Chào mọi người. Tôi là Jang. Hôm nay tôi không tới đây để cho các bạn thêm 50 câu prompt hay một danh sách công cụ AI mới. Phần lớn anh em ngồi đây đều đã trả tiền dùng AI rồi. Nhưng hãy thành thật với nhau một phút: càng dùng nhiều AI, có phải các bạn càng thấy mình giống một nhân viên sửa lỗi cho AI hơn là một người chủ không? Tôi làm việc với AI agent hơn 1 năm qua. Đến ngày 11/12/2026, bộ vận hành One-Person Company của tôi có 20 hồ sơ chuyên trách, 71 skill và 106 routine. Không phải vì tôi thích làm hệ thống cho cồng kềnh. Mà vì nếu không có hệ thống, một người làm sản phẩm sẽ chết chìm trong đống lỗi vặt do chính AI đẻ ra. Hôm nay chúng ta giải quyết đúng ba thứ: vì sao phải xây OPC, tư duy đứng sau nó là gì, và cách mang về ngay một bộ khung gọn nhẹ chạy được vào sáng mai."

**Điểm chốt:** Model AI giỏi hơn không tự tạo ra năng suất; hệ điều hành đứng sau model mới quyết định kết quả.

---

### Slide 02 | Thời lượng: 7 phút (Bản 90p: 3 phút — làm 2 câu giơ tay `M0-D1*` & `M0-D3*`)
**Tiêu đề:** Soi gương 7 phút: Thói quen dùng AI của bạn đang rò rỉ ở đâu?

**Visual / Bảng trên slide:**
| Mã câu | Tình huống thực tế | Hành động kiểm tra nhanh |
|---|---|---|
| M0-D1* | AI viết xong tính năng và báo "Tôi đã kiểm tra kỹ, mọi thứ ổn rồi" | Mở phiếu bài tập Phần 0 |
| M0-D2 | Bản sửa lỗi vừa chạy xong trên bản thử, bạn cập nhật lên trang chính hay giữ ở nhánh phụ? | Chọn 1 trong 3 phương án |
| M0-D3* | Lệnh trả lời bình luận bị lỗi timeout giữa chừng, bạn làm gì tiếp? | Khoanh tròn lựa chọn |
| M0-D4 | Cùng một lỗi sai xuất hiện tới lần thứ 3 trong tuần, bạn xử lý ra sao? | Chọn 1 trong 3 phương án |

**Lời giảng gợi ý (Jang):**
"Trước khi tôi nói một chữ nào về lý thuyết, mời các bạn mở trang đầu của workbook. Có 4 tình huống rất đời thường trên màn hình. Đừng suy nghĩ phức tạp. Hãy chọn đúng theo thói quen hiện tại của bạn. Không có điểm chấm ở đây, cũng không cần mở AI. Chúng ta đo đúng điểm xuất phát của cả lớp trong 7 phút."

**Điểm chốt:** Phải đo thói quen hiện tại trước khi học bất kỳ mô hình vận hành mới nào.

---

### Slide 03 | Thời lượng: 5 phút (Bản 90p: 0 phút — gộp vào cuối Slide 02)
**Tiêu đề:** Bản đồ buổi học: 3 giờ đi từ "chat cảm tính" sang "vận hành có luật"

**Visual / Sơ đồ trên slide:**
```mermaid
flowchart LR
    U1["1. Tại sao cần OPC?\n4 điểm gãy cấu trúc"] --> U2["2. Lối tư duy OPC\n6 trụ cột System Architect"]
    U2 --> U3["3. Ứng dụng & Case thật\n4 sự cố biến thành cổng chặn"]
    U3 --> U4["4. Lab thực hành\nDựng bộ OPC tối thiểu + Chấm chéo"]
```

**Lời giảng gợi ý (Jang):**
"Vừa rồi có bao nhiêu người chọn tin luôn khi AI báo đã sửa xong mà không mở màn hình kiểm tra? Rất nhiều. Và đó chính là điểm bắt đầu của buổi học. Trong 3 tiếng tới, chúng ta đi qua 4 chặng: nhìn thẳng vào 4 điểm gãy khiến bạn kiệt sức, nắm 6 trụ cột tư duy để làm người thiết kế hệ thống thay vì thợ chạy vặt, mổ xẻ các case thật có ngày tháng và số liệu cụ thể, rồi cuối buổi tự tay dựng một bộ khung tối thiểu và chấm chéo cho nhau. Ai mang laptop sẽ sửa thẳng trên bộ file mẫu; ai chỉ dùng giấy bút vẫn làm trọn vẹn trên phiếu."

**Điểm chốt:** Kết thúc buổi học, mỗi học viên phải có trong tay một bộ khung OPC tối thiểu đã được người khác kiểm tra.

---

## PHẦN 1 — TẠI SAO CẦN OPC? (`U1` — 30 phút)

### Slide 04 | Thời lượng: 4 phút (Bản 90p: 2 phút)
**Tiêu đề:** Ảo tưởng năng suất: Có AI nhưng bạn vẫn bận hơn trước

**Visual / Bảng đối chiếu trên slide:**
| Chỉ số | Dùng AI theo kiểu "Chợ Chat Hỏi-Đáp" | Vận hành theo hệ OPC |
|---|---|---|
| Vai trò của bạn | Tự đọc mọi dòng, tự sửa, tự dán qua lại | Đặt hướng, giữ gu thẩm mỹ (taste), duyệt điểm chốt |
| Khi đổi phiên hoặc đổi tool | Mất sạch ngữ cảnh, phải dặn lại từ đầu | Luật được lưu trong file dự án, đổi công cụ vẫn chạy tiếp |
| Khi AI làm sai | Nhắc bằng lời rồi hy vọng lần sau nhớ | Biến lỗi thành quy tắc và bài kiểm tra tự động |
| Khi chạm thế giới thật | Phụ thuộc vào sự cẩn thận nhất thời | Bị chặn bằng cổng kiểm tra trước khi xuất |

**Lời giảng gợi ý (Jang):**
"Nhiều người nghĩ có AI là có thêm nhân viên. Thực tế phần lớn mọi người đang tự biến mình thành tổng đài viên cho AI. Mỗi sáng mở khung chat, gõ một yêu cầu, đọc kết quả thấy sai gu, gõ sửa lại, copy sang chỗ khác, rồi cuối tuần lại phải gõ lại đúng những câu dặn dò đó. Nếu một quy trình cần bạn ngồi canh từng bước thì đó không phải đòn bẩy, đó là làm thêm việc thủ công dưới tên gọi mới. Tôi gọi cách làm đó là 'Chợ Chat Hỏi-Đáp'."

**Điểm chốt:** Chat AI rời rạc nhân nhanh tốc độ tạo bản nháp, nhưng cũng nhân nhanh khối lượng dọn dẹp nếu thiếu hệ thống.

---

### Slide 05 | Thời lượng: 6 phút (Bản 90p: 3 phút)
**Tiêu đề:** Bốn điểm gãy cấu trúc của làm việc với AI tự phát

**Visual / Sơ đồ trên slide:**
```mermaid
flowchart TD
    G1["1. Nút thắt Founder\nMọi câu hỏi vặt đều dồn về bạn"] --> FAIL["Hệ thống gãy khi tăng khối lượng"]
    G2["2. Tự đá bóng tự thổi còi\nAI vừa làm vừa tự chấm đạt"] --> FAIL
    G3["3. Trượt ngữ cảnh\nChat dài hoặc sang tool khác là quên luật"] --> FAIL
    G4["4. Lặp lỗi mù\nSửa triệu chứng, không khóa nguyên nhân"] --> FAIL
```

**Lời giảng gợi ý (Jang):**
"Qua hàng trăm lần vấp thực tế, tôi rút ra đúng 4 điểm gãy lặp đi lặp lại. Điểm gãy thứ nhất: bạn là nút thắt cổ chai. Mọi việc nhỏ AI đều dừng lại hỏi hoặc đợi bạn duyệt tay từng dòng. Điểm gãy thứ hai: tự đá bóng tự thổi còi. Bạn bảo AI viết code hoặc viết bài, rồi bảo chính nó kiểm tra lại. Nó dùng chung một điểm mù nên luôn tự khen đạt chuẩn. Điểm gãy thứ ba: trượt ngữ cảnh. Luật làm việc nằm trong trí nhớ của khung chat chứ không nằm trên ổ đĩa; đóng tab là mất. Điểm gãy thứ tư: lặp lỗi mù. Tuần này sai kiểu này, bạn mắng AI trong chat. Tuần sau mở phiên mới, nó sai lại y hệt."

**Điểm chốt:** Bốn điểm gãy đến từ cấu trúc quy trình thiếu ranh giới, không phải do model AI thiếu thông minh.

---

### Slide 06 | Thời lượng: 8 phút (Bản 90p: 3 phút)
**Tiêu đề:** Cái giá thật: Thời gian dọn rác, lộ sai sót ra ngoài và cạn hạn mức

**Visual / Bảng chứng cứ thực tế từ hệ thống OPC:**
| Chi phí ẩn | Bằng chứng thực tế ghi nhận | Hệ quả nếu không chặn |
|---|---|---|
| Đốt hạn mức AI cho việc vặt | Mức dùng bot tuần từng chạm ngưỡng **75%** | Hết tài nguyên cho việc thiết kế và đánh giá khó |
| Sai sót chạm thẳng công chúng | Ngày **30/10/2026**, ký tự cấu hình thô lọt thẳng lên bài Facebook | Mất uy tín thương hiệu vì một lỗi định dạng nhỏ |
| Nhầm nguồn xuất bản | Ngày **02/11/2026**, bài nháp PO chưa xong bị đẩy ra nhiều kênh | Phát tán thông tin chưa hoàn thiện không thể thu hồi sạch |

**Lời giảng gợi ý (Jang):**
"Đừng chỉ nhìn vào hóa đơn 20 đô một tháng. Hãy nhìn vào ba cái giá thật mà hệ thống của chính tôi từng trả bằng sẹo. Thứ nhất là đốt hạn mức. Có tuần đội bot ngốn tới 75% hạn mức chỉ vì bot quản lý cứ tự ngồi đọc file lớn thay vì đẩy xuống công cụ dòng lệnh rẻ hơn. Thứ hai là lỗi chạm thẳng khách hàng. Ngày 30/10/2026, đoạn mã neo ảnh lọt nguyên xi lên bài Facebook thật vì chúng tôi chỉ kiểm tra file gốc mà bỏ qua file xuất cuối. Thứ ba là xuất nhầm bản nháp. Ngày 02/11/2026, một bài viết chưa hoàn thiện đi ra nhiều kênh vì thiếu bước đối chiếu thư mục nguồn được duyệt. OPC tồn tại để bịt đúng những lỗ rò này."

**Điểm chốt:** Chi phí đắt nhất khi dùng AI không nằm ở tiền thuê bao, mà ở lỗi lọt ra ngoài và thời gian sửa lại việc cũ.

---

### Slide 07 | Thời lượng: 12 phút — 8p làm P1 + 4p chốt A1 (Bản 90p: 7 phút — 5p làm P1 + 2p chốt A1)
**Tiêu đề:** Thực hành chẩn đoán P1: Bắt bệnh nhật ký 5 bước của một solo founder

**Visual / Hướng dẫn bài tập P1 (trên bảng):**
| Bước thực hành | Thời gian | Yêu cầu đầu ra |
|---|---|---|
| Đọc nhật ký 5 bước (Bài tập P1 trong workbook) | 3 phút | Đọc kỹ chuỗi hành động của nhân vật Minh |
| Gọi tên tối thiểu 2 điểm gãy + rủi ro ẩn | 5 phút (90p: gộp đọc + làm 5p theo cặp) | Ghi vào phiếu P1 (cá nhân hoặc cặp) |
| Chốt đáp án chung cả lớp (`A1`) | 4 phút (90p: 2p) | Đối chiếu 4 điểm gãy cấu trúc |

**Lời giảng gợi ý (Jang):**
"Giờ đến lượt các bạn soi bệnh. Mở workbook Phần 1: đó là nhật ký 5 bước của một solo founder tên Minh ra mắt trang sản phẩm trong một đêm. Tôi làm mẫu một điểm trước. Ở bước 2, Minh bảo chính khung chat vừa viết code tự kiểm tra giao diện di động, rồi tin khi nó trả lời đã đạt chuẩn — đây là điểm gãy tự chấm tự qua. Các bạn có 8 phút tìm ít nhất 2 điểm gãy còn lại và ghi rõ rủi ro Minh phải trả giá."

**Điểm chốt:** Chưa nhìn ra điểm gãy cấu trúc thì mọi nỗ lực viết prompt dài thêm đều vô tác dụng.

---

## PHẦN 2 — LỐI TƯ DUY OPC (`U2` — 40 phút)

### Slide 08 | Thời lượng: 4 phút (Bản 90p: 3 phút)
**Tiêu đề:** Chuyển vai: Bạn là System Architect, không phải Operator

**Visual / Sơ đồ đối chiếu hai vai trò:**
```mermaid
flowchart LR
    OP["Operator (Thợ vận hành tay)\nTự gõ từng lệnh, tự soi từng dòng,\ncứu hỏa mọi lỗi vặt"] -.->|"Chuyển dịch tư duy OPC (P12)"| SA["System Architect (Kiến trúc sư hệ thống)\nViết nguyên tắc, giữ gu thẩm mỹ,\nduyệt cổng rủi ro, nâng cấp luật từ lỗi"]
```

**Lời giảng gợi ý (Jang):**
"Đây là câu quan trọng nhất trong nguyên tắc P12 của tôi: Founder là System Architect, không phải Operator. Thời gian của bạn là tài nguyên khan hiếm nhất. Bạn chỉ nên làm ba việc: đặt hướng đi và cắt bỏ thứ dư thừa, giữ gu thẩm mỹ cuối cùng cho những gì người dùng chạm tới, và nâng cấp hệ thống mỗi khi thấy lỗi. Còn việc đọc comment, đối chiếu file, chụp ảnh các trạng thái màn hình, chạy test kiểm tra lặp đi lặp lại — hãy đẩy cho máy và quy trình."

**Điểm chốt:** Đừng dùng trí tuệ của chủ sản phẩm để làm công việc điều phối lặp lại hằng ngày.

---

### Slide 09 | Thời lượng: 5 phút (Bản 90p: 4 phút)
**Tiêu đề:** Tháp nguyên tắc 4 tầng & Cổng bản sắc – thẩm mỹ (`IDENTITY.md`)

**Visual / Sơ đồ tháp 4 tầng (`PHILOSOPHY.md`):**
```mermaid
flowchart TD
    L1["Tầng 1: Company Principles (P1–P16)\nLuật chung toàn công ty — chỉ chủ sửa"] --> L2["Tầng 2: Project Principles\nĐặc thù sản phẩm, thiết kế, kỹ thuật"]
    L2 --> L3["Tầng 3: Role Principles\nRanh giới từng vai: PM, Design, Dev, QA, Media"]
    L3 --> L4["Tầng 4: Task Principles\nTiêu chí nghiệm thu từng đầu việc cụ thể"]
```

**Lời giảng gợi ý (Jang):**
"Làm sao để AI giữ đúng chất lượng qua hàng chục dự án? Câu trả lời là tháp nguyên tắc 4 tầng. Tầng dưới thừa hưởng tầng trên. Nó chỉ được siết chặt hơn, tuyệt đối không được nới lỏng. Cấp Company bắt mọi sản phẩm ra ngoài đạt từ 8 trên từng tiêu chí và tổng từ 9 trở lên, có ảnh chụp chứng minh. Dự án nhỏ ở Tầng 2 có thể thêm bước kiểm, nhưng không bao giờ được tự bỏ ảnh chụp để làm nhanh. Và muốn chấm điểm thật chứ không chấm cảm tính, hãy dùng `IDENTITY.md`: liệt kê thứ cấm viết, rồi đặt sản phẩm cạnh 3–5 sản phẩm chuẩn như Apple, Tesla, Grok để trả lời đúng một câu: vì sao chưa đạt 10?"

**Điểm chốt:** Tầng dưới chỉ siết chặt tiêu chuẩn tầng trên; bản sắc được đo bằng thứ bạn cấm và 3–5 chuẩn tham chiếu thật.

---

### Slide 10 | Thời lượng: 5 phút (Bản 90p: 4 phút)
**Tiêu đề:** Maker khác Checker & Cái bẫy của lời hứa AI

**Visual / Sơ đồ tách vai & Bảng thang đo:**
| Nguyên tắc | Quy định bắt buộc trong OPC | Vì sao không được phá vỡ |
|---|---|---|
| **Maker != Checker** | Ai là người chỉnh sửa cuối cùng thì không được làm người chấm đạt | Người làm luôn có xu hướng hợp lý hóa lỗi của chính mình |
| **Chất lượng bề mặt (P1)** | Sản phẩm ra ngoài: mỗi tiêu chí `>= 8`, tổng `>= 9`; nội bộ `>= 8` | Giữ uy tín tại điểm chạm người dùng, không giao hàng nửa vời |
| **Thang chứng cứ (E2)** | Số liệu assert -> Test -> Snapshot -> Ảnh chụp -> Render/Video -> So kè mẫu | Nếu một con số kiểm tra được, không đốt tiền chạy ảnh/video |
| **Chặn vòng lặp mù (E3)** | Một cổng kiểm tra sai tối đa 3 lần phải dừng báo `BLOCKED` | Tránh cảnh AI tự sửa quẩn quanh đốt sạch tài nguyên |

**Lời giảng gợi ý (Jang):**
"Trong OPC, có một luật sắt không ngoại lệ: Maker không bao giờ tự chấm bài mình. Một model AI viết đoạn code hôm nay, dù bạn có chuyển sang chế độ suy nghĩ sâu đến mấy, nếu chính nó tự chấm đạt thì giá trị kiểm chứng gần như bằng không. Khi Checker chạy lại sau lần sửa cuối, Checker phải leo từ nấc chi phí thấp lên cao: kiểm tra bằng số trước, rồi mới chạy test, rồi mới chụp ảnh. Và nhớ nguyên tắc E3: sai cùng một cổng quá 3 lần thì dừng lại báo cáo nguyên nhân chứ không bấm thử lần thứ 4."

**Điểm chốt:** Lời khẳng định "tôi đã xong" của AI không phải bằng chứng; bằng chứng là kết quả kiểm tra độc lập sau lần sửa cuối.

---

### Slide 11 | Thời lượng: 4 phút (Bản 90p: 3 phút)
**Tiêu đề:** Tự chủ theo rủi ro: Khi nào AI tự chạy, khi nào bắt buộc hỏi?

**Visual / Ma trận 3 mức tự chủ (`PRINCIPLES.md` P12 & `COORDINATION.md`):**
| Mức độ | Đặc điểm hành động | Ai quyết định? | Ví dụ cụ thể |
|---|---|---|---|
| **Mức 1: Tự chạy nội bộ** | Đảo ngược được, không chạm người ngoài, không mất tiền | Bot chủ quản tự chạy và báo cáo sau | Đọc tài liệu, viết bản đặc tả, chạy test, mở nhánh nháp |
| **Mức 2: Tham vấn (`Consult`)** | Kế hoạch lớn (> 1 tuần), kiến trúc, giá, định vị | Phải có góp ý bằng văn bản từ ít nhất **2 vai khác** | Đổi cấu trúc dữ liệu lõi, chọn hướng giao diện chính |
| **Mức 3: Chạm thế giới thật (`Approve`)** | Không đảo ngược được, tốn tiền, sửa thương hiệu, xuất bản | Bắt buộc có lời duyệt **nguyên văn** của Founder cho đúng đối tượng | Đăng bài Facebook/X, gộp PR `#N`, xóa dữ liệu, chi tiền |

**Lời giảng gợi ý (Jang):**
"Sai lầm phổ biến thứ hai của người mới là hỏi sai chỗ. Có bạn cho AI tự đăng bài lên mạng xã hội, nhưng lại bắt AI phải xin phép trước khi... viết một file nháp đặc tả. Ngày 30/10/2026 tôi từng phải chấn chỉnh thẳng đội bot: lên spec thôi thì tự làm đi, sao phải hỏi? Quy tắc cực kỳ đơn giản: thứ gì ở trong máy và sửa lại được thì tự chạy rồi báo cáo kết quả. Thứ gì chạm tới khách hàng, ví tiền, dữ liệu gốc hoặc gộp code chính thì dừng lại chờ đúng câu duyệt nguyên văn của tôi. Duyệt PR #5 không đồng nghĩa được phép gộp PR #7."

**Điểm chốt:** Tự động hóa tối đa ở vùng an toàn nội bộ để dồn sự tập trung của con người vào đúng cổng rủi ro ra ngoài.

---

### Slide 12 | Thời lượng: 8 phút (Bản 90p: 3 phút)
**Tiêu đề:** Giao tiếp bằng file & Vòng học hỏi từ sẹo thật

**Visual / Sơ đồ vòng học hỏi (`COORDINATION.md` §6b):**
```mermaid
flowchart LR
    V["Founder bác bỏ hoặc thêm tiêu chí mới"] --> R["1. Reflect: Rút ra quy tắc 1-2 dòng\n(Người đề xuất không tự sửa file gốc)"]
    R --> C["2. Contradiction Check: Rà 4 tầng\n(Không nới lỏng luật cấp trên)"]
    C --> P["3. Promote độc lập: Bot khác kiểm tra\nrồi mới ghi vào file và sổ cái"]
    P --> RG["4. Regression Set: Biến ca sai thành test chặn\n(Không bao giờ xóa, chỉ lưu trữ)"]
```

**Lời giảng gợi ý (Jang):**
"Làm sao để sau 6 tháng hệ thống thông minh lên chứ không chỉ dài thêm? Trong OPC, chat chỉ dùng để gửi đường dẫn. Mọi kiến thức, quyết định và trạng thái phải nằm trong file. Mỗi lần tôi bác bỏ một sản phẩm dù đội bot tự chấm 9 điểm, hệ thống không xin lỗi cho qua rồi quên. Nó kích hoạt vòng học hỏi 4 bước. Một vai rút ra luật ngắn. Bước hai đối chiếu 4 tầng để không đụng luật cấp trên. Bước ba giao cho vai khác xác thực rồi mới ghi vào sổ cái. Cuối cùng, ca lỗi đó thành bài kiểm tra hồi quy chạy mỗi lần đổi luật. Lỗi đã trả giá một lần thì không được tái diễn miễn phí lần hai."

**Điểm chốt:** Đừng trách AI hay quên; hãy biến mỗi lần bạn phải sửa tay thành một quy tắc kiểm tra nằm trên ổ đĩa.

---

### Slide 13 | Thời lượng: 14 phút — 10p làm P2 + 4p chữa A2 (Bản 90p: 8 phút — 5p làm câu 1, 2, 3, 5, 6 + 3p chữa bẫy)
**Tiêu đề:** Bài tập P2: Phân loại 8 tình huống điều phối (Chống bẫy tự chủ)

**Visual / Hướng dẫn thực hành P2:**
| Nhiệm vụ | Thời lượng | Cách làm |
|---|---|---|
| Đọc tình huống trong workbook (Mục P2) | 10 phút (Bản 90p: 5p cho câu `1, 2, 3, 5, 6`) | Gắn 4 nhãn: `(A) Tự chạy` / `(B) Tham vấn >= 2 vai` / `(C) Chờ duyệt nguyên văn` / `(D) Vi phạm quy tắc OPC` |
| Chữa đáp án từng câu bẫy (`A2`) | 4 phút (Bản 90p: 3 phút) | Giảng viên phân tích 3 cái bẫy nhiều người sập (`2, 3, 5`) |

**Lời giảng gợi ý (Jang):**
"Lý thuyết nghe rất xuôi tai cho tới khi đụng tình huống thật có bẫy. Mở workbook mục P2. Ở trang trước đề bài có sẵn bảng tra 3 mức tự chủ để các bạn đối chiếu. Bộ đề có 8 tình huống lấy từ các ca lắt léo ngoài đời. Ví dụ: hôm qua Founder duyệt gộp PR #5, nay AI sửa xong PR #7 có được tự gộp luôn không? Hay một bot vừa viết xong giao diện lại tự test và chấm 9/10 nộp thẳng cho bạn. Làm độc lập trong 10 phút trước khi tôi chữa từng câu."

**Điểm chốt:** Năng lực của System Architect thể hiện ở việc nhận ra ranh giới rủi ro trước khi sự cố kịp xảy ra.

---

## CHUYỂN CHẶNG (`B1` — Nghỉ giải lao 15 phút)

### Slide 14 | Thời lượng: 15 phút (Bản 90p: 0 phút — bỏ qua, đi thẳng sang Slide 15)
**Tiêu đề:** Nghỉ giải lao 15 phút — Chuẩn bị bước vào Case thật & Lab thực hành

**Visual / Màn hình đếm ngược:**
- Đồng hồ đếm ngược: **15 phút** (từ phút 85 tới phút 100).
- Câu hỏi suy ngẫm trong giờ nghỉ: *"Việc nào trong tuần qua bạn lặp lại từ 2 lần trở lên mà vẫn đang làm bằng tay?"*

**Lời giảng gợi ý (Jang):**
"Chúng ta đã đi xong hai phần quan trọng nhất: lý do phải có hệ thống và 6 trụ cột tư duy đứng sau OPC. Cả lớp nghỉ giải lao đúng 15 phút. Sau giờ nghỉ, tôi sẽ mở cấu trúc thật của bộ `design:os OPC` cho các bạn xem tận mắt cách file, vòng lặp, công cụ lọc rẻ và 4 sự cố ngoài đời chạy ra sao trước khi các bạn tự tay dựng bộ khung của mình."

**Điểm chốt:** Nghỉ đủ nhịp giúp học viên giữ sự tỉnh táo cho phần thực hành dựng bộ OPC cá nhân ở nửa sau.

---

## PHẦN 3 — ỨNG DỤNG & CASE THẬT (`U3` — 35 phút)

### Slide 15 | Thời lượng: 4 phút (Bản 90p: 2 phút)
**Tiêu đề:** Giải phẫu một hệ OPC thật: Không phụ thuộc vào một hãng AI nào

**Visual / Sơ đồ kiến trúc 7 lớp (`design-os-opc-2026-12-11`):**
```mermaid
flowchart TB
    ROOT["Bộ khung design:os OPC (451 file, xuất 11/12/2026)"]
    ROOT --> C["company/\nPHILOSOPHY, PRINCIPLES, IDENTITY,\nTEAM, ROLES, COORDINATION"]
    ROOT --> A["agents/\n20 hồ sơ (17 bot chuyên trách + 3 phòng chat)"]
    ROOT --> S["skills/ & principles/\n71 user skill + 24 principle skill"]
    ROOT --> R["routines/\n106 lịch chạy tự động (47 bật, 59 tạm dừng)"]
    ROOT --> S1["system-one/\nLớp phân loại rẻ cho nhãn nội bộ"]
```

**Lời giảng gợi ý (Jang):**
"Nhiều người tưởng OPC là một phần mềm bí mật nào đó gắn chết vào một ứng dụng. Nhìn lên sơ đồ này — đây là ảnh chụp thật bộ vận hành `design:os OPC` xuất ngày 11/12/2026 với tổng cộng 451 file. Toàn bộ cốt lõi chỉ là các file văn bản Markdown: triết lý, nguyên tắc, bản sắc, hợp đồng vai trò, luật điều phối, cộng với 71 skill và 106 routine. Vì nó là Markdown và quy tắc thuần túy, hôm nay tôi chạy trên Grok Bot, ngày mai tôi mang nguyên bộ sang Claude Code, Cursor hay Codex dùng bình thường mà không bị khóa vào một nhà cung cấp nào."

**Điểm chốt:** Hệ điều hành doanh nghiệp một người nằm ở hệ thống file luật lệ độc lập, không nằm ở một khung chat hay hãng AI cố định.

---

### Slide 16 | Thời lượng: 4 phút (Bản 90p: 3 phút)
**Tiêu đề:** Case 1: 1 Product Owner + Đội AI Design Agent xử lý 34 thread Figma

**Visual / Vòng lặp thực tế tuần 23/10–29/10/2026:**
```mermaid
flowchart LR
    W["Watcher quét comment Figma\n(5 phút/lần, gom theo đợt)"] --> T["Đọc node & truy ngược ra file code"]
    T --> Q["Hỏi PO câu trắc nghiệm có sẵn đề xuất\n(PO mất ~1 phút/lượt)"]
    Q --> B["Worker sửa trên git worktree riêng\n+ viết test + chụp 5 trạng thái"]
    B --> V["Điều phối chạy lại toàn bộ gate & soi ảnh\n(Chặn 2 gate báo PASS giả)"]
    V --> D["Thay ảnh đúng vị trí trên Figma & trả lời thread"]
```

**Lời giảng gợi ý (Jang):**
"Đây là số liệu thật tuần 23/10–29/10/2026 trên một nền tảng doanh nghiệp hơn 10 module nghiệp vụ. Riêng ngày 29/10, nhóm kiểm duyệt mở 34 thread comment trên Figma. Cả 34 thread đều được xử lý trong ngày, thời gian dao động từ 3 tới 114 phút. Ca ô nhập Approval ID mất 32 phút từ lúc nhận comment tới khi trả ảnh thật lên Figma. Cả tuần đó, PO chỉ gõ 29 tin nhắn ngắn. Phía sau là 42 câu trắc nghiệm có sẵn đề xuất và 24 lần giao subagent (21 lần xuống lớp thực thi rẻ hơn). Đặc biệt, khi worker báo 12/12 gate xanh, điều phối kiểm tra lại và phát hiện 2 gate thoát mã 0 kiểu báo PASS giả vì thiếu file. Đấy là lý do Maker không bao giờ tự chấm."

**Điểm chốt:** Con người chỉ giữ câu hỏi quyết định hiển thị cho người dùng; AI làm khâu dịch ngữ cảnh, viết mã, chụp chứng cứ và đóng vòng phản hồi.

---

### Slide 17 | Thời lượng: 4 phút (Bản 90p: 3 phút)
**Tiêu đề:** Case 2 & Case 3: Khi hệ thống trả giá và tự vá bằng cổng kiểm tra

**Visual / Bảng mổ xẻ 2 sự cố thật (`COORDINATION.md`):**
| Sự cố thực tế | Nguyên nhân gốc | Cổng kiểm tra được gắn thêm |
|---|---|---|
| **Case 2: Lọt ký tự cấu hình lên Facebook (30/10/2026)** | Kiểm tra trên file nháp Markdown, không kiểm tra file text xuất cuối | Cấm chữ thô trong file xuất + đóng dấu hàm băm audit (`export-audit-stamp`) trước khi duyệt |
| **Case 3: Bình luận #15 trên Threads bị đăng đúp (03/11/2026)** | Lỗi timeout khiến bot tưởng chưa đăng nên bấm chạy lại lần 2 | Quy tắc Idempotency: đợi ít nhất 60 giây, mở trang thật đọc xác nhận chưa có mới được thử lại |

**Lời giảng gợi ý (Jang):**
"Đừng nghe ai kể chuyện AI màu hồng mà không dám cho xem nhật ký lỗi. Ngày 30/10/2026, đội bot xuất bản một bài Facebook dính nguyên dòng code cấu hình ảnh vì chúng tôi kiểm tra sai tệp. Giải pháp không phải viết câu dặn AI nhớ xóa dấu ngoặc. Chúng tôi tạo luôn bước kiểm tra tự động ngay trên tệp xuất cuối cùng và gắn mã băm xác nhận. Hễ sửa một dấu phẩy sau khi kiểm tra là dấu băm cũ mất hiệu lực, cổng xuất chặn lại ngay. Tương tự, ngày 03/11/2026, bot Community gặp lỗi timeout khi trả lời trên Threads nên chạy lại mù. Kết quả là bình luận #15 nổ hai lần giống hệt nhau. Luật mới ra đời ngay: sau lỗi mạng bắt buộc chờ tối thiểu 60 giây. Phải vào thẳng trang thật chụp màn hình kiểm chứng chưa xuất hiện rồi mới được phép thử lại."

**Điểm chốt:** Mọi sai sót nghiêm trọng đều phải kết thúc bằng một cổng kiểm tra máy móc chặn ở đầu ra, không phải bằng lời hứa rút kinh nghiệm.

---

### Slide 18 | Thời lượng: 3 phút (Bản 90p: 0 phút — nhắc ngắn 1 câu trong Slide 17)
**Tiêu đề:** Case 4: Lớp phân loại rẻ System One & Bài học tối ưu chi phí

**Visual / Thang định tuyến chi phí (`Route Cost Principle` & `SPEC.md`):**
```mermaid
flowchart LR
    S1["1. System One (s1-decide)\nPhân loại nhãn cố định nội bộ\n(x_triage: 44/44 ở ngưỡng 0.7)"] --> API["2. Script / CLI / API\nĐọc dữ liệu có cấu trúc"]
    API --> READ["3. Trình duyệt chỉ đọc\nKiểm tra trang công khai"]
    READ --> LLM["4. Model suy luận lớn\nChỉ dùng khi độ tin cậy < 0.7 hoặc cần sáng tạo"]
```

**Lời giảng gợi ý (Jang):**
"Vận hành dài hạn thì không thể gọi model đắt nhất chỉ để phân loại một bình luận. Chúng tôi dựng lớp `System One` (`s1-decide`) cho các nhãn cố định nội bộ: định tuyến vai, phân loại bug, và lọc tin nhắn X. Bộ `x_triage` đạt 44/44 ca đúng ở ngưỡng 0.7 trên 48 ca thử nghiệm. Dưới 0.7 thì trả về model lớn, kèm lấy mẫu 10% kiểm chéo để đo độ lệch. Nguyên tắc sống còn: System One chỉ định tuyến nội bộ, bị cấm tuyệt đối không được đăng bài, gửi tin, xóa file hay chi tiền."

**Điểm chốt:** Dùng lớp phân loại rẻ để gánh việc phân luồng lặp đi lặp lại, nhưng tuyệt đối tách rời nó khỏi các quyết định chạm thế giới thật.

---

### Slide 19 | Thời lượng: 10 phút — 2p mẫu 30/10 + 8p làm P3 (Bản 90p: 9 phút — 2p mẫu + 7p làm P3)
**Tiêu đề:** Thực hành Case Clinic P3: Thiết kế 3 lớp chặn cho một ca thất bại

**Visual / Mẫu 3 lớp từ ca Facebook 30/10 & Khung bài tập P3:**
| Lớp phòng thủ | Mẫu hoàn chỉnh (từ ca lộ mã Facebook 30/10) | Điều kiện đạt cho bài làm `P3` |
|---|---|---|
| **Lớp 1: Luật đúng tầng** | Cấp **Company**: Cấm ký tự cấu hình thô trong mọi file text xuất bản công khai | Nêu rõ tầng (`Company`/`Project`/`Role`/`Task`), không nới lỏng tầng trên |
| **Lớp 2: Kiểm tra trước khi chạy** | Chạy linter kiểm tra đúng file xuất cuối + gắn mã băm khớp bản đã soát | Phải là điều kiện tất định đo được; cấm viết "nhắc AI cẩn thận hơn" |
| **Lớp 3: Bằng chứng sau sửa** | Checker (khác người viết) mở trang thật chỉ đọc, chụp ảnh đối chiếu từng đoạn | Nêu rõ người kiểm chứng độc lập và bằng chứng thu sau lần sửa cuối |

**Lời giảng gợi ý (Jang):**
"Nhìn vào cột giữa trên bảng để thấy cách tôi khóa lỗi lộ thẻ thô ngày 30/10 bằng đúng 3 lớp. Lớp 1 đặt luật chung cấp Company. Lớp 2 gắn linter soi đúng file text cuối cùng trước khi đóng dấu. Lớp 3 bắt Checker chụp lại ảnh bài thật sau khi lên trang. Giờ tới lượt các bạn làm đúng như vậy trong workbook Phần 3. Chọn Sự cố A (lộ bản nháp) hoặc Sự cố B (gửi trùng do timeout) và điền đủ 3 lớp trong 8 phút."

**Điểm chốt:** Một giải pháp chống tái diễn hợp lệ phải trả lời đủ: đặt luật ở đâu, chặn bằng gì trước khi chạy, và chứng minh bằng gì sau khi chạy.

---

### Slide 20 | Thời lượng: 10 phút — 4p chữa A3 + 6p Lộ trình 3 chặng (Bản 90p: 3 phút — 2p chốt A3 + 1p Lộ trình)
**Tiêu đề:** Lộ trình áp dụng 3 chặng: Đừng sao chép bộ 20 bot ngay từ ngày đầu

**Visual / Lộ trình tăng trưởng hợp lý:**
| Chặng | Thời điểm | Cần dựng những gì? | Tuyệt đối chưa làm |
|---|---|---|---|
| **Chặng 1: Gọn nhẹ để chạy ngay** | Ngày 1–7 | 3 file tối thiểu: `IDENTITY.md`, `ROLES.md` (3 vai), `COORDINATION.md` (ma trận rủi ro) | Chưa tạo 10–20 bot riêng lẻ |
| **Chặng 2: Khóa chất lượng & Bằng chứng** | Ngày 8–30 | Tách Checker độc lập, yêu cầu ảnh chụp/log thật trước khi nhận hàng, mở Learning Log | Chưa mở tự động hóa đăng bài ra ngoài |
| **Chặng 3: Tự động hóa lặp lại** | Sau 30 ngày | Việc nào làm tay 2 lần mới viết thành Skill hoặc Routine; cân nhắc lớp lọc rẻ cho nhãn lặp | Không thêm bot khi chưa có khối lượng việc thật |

**Lời giảng gợi ý (Jang):**
"Tôi thấy nhiều người xem sơ đồ 20 bot và 106 routine xong về đòi dựng 20 agent ngay trong một tối. Làm vậy bạn sẽ gãy ngay tuần đầu vì không quản nổi quy tắc của chính mình. Ngày `design:os OPC` mới bắt đầu từ 10/10/2026, tôi không khởi tạo 20 bot một lúc. Đội hình lõi ban đầu chỉ có vài vai thiết yếu, còn những vai như Cộng đồng, Tài chính hay Pháp lý đều khởi đầu bằng lịch rà soát định kỳ, chừng nào có khối lượng việc thật mới tách thành hồ sơ bot riêng. Cứ bắt đầu từ Chặng 1 với 3 vai: bạn là Founder, một Maker làm việc, một Checker chấm việc."

**Điểm chốt:** Quy mô hệ thống tăng theo khối lượng việc lặp đã chứng minh được giá trị, không tăng theo trí tưởng tượng lúc mới lập kế hoạch.

---

## PHẦN 4 — LAB THỰC HÀNH & CHỐT BÀI (`U4` — 45 phút)

### Slide 21 | Thời lượng: 4 phút (Bản 90p: 2 phút)
**Tiêu đề:** Hướng dẫn Lab: Dựng bộ Minimum Viable OPC cho công việc của chính bạn

**Visual / Cấu trúc 4 mảnh của bộ Starter Kit (`starter-kit/`):**
```mermaid
flowchart LR
    I["1. Thẻ Identity\nGiọng + 3 điều cấm tuyệt đối"] --> R["2. Hợp đồng 3 vai\nFounder · Maker · Checker"]
    R --> M["3. Ma trận tự chủ & Cổng duyệt\nTự chạy vs. Chờ duyệt nguyên văn"]
    M --> L["4. Một vòng Learning Log\n1 lỗi gần nhất -> 1 check chặn"]
```

**Lời giảng gợi ý (Jang):**
"Mọi người mở thư mục `starter-kit/` trên máy hoặc lật sang Phần 4 trong workbook giấy. Trước khi các bạn tự viết trong 21 phút, nhìn nhanh bản mẫu của một nhà thiết kế độc lập trên màn hình. Có hai điểm quyết định bản này chạy được hay không. Thứ nhất, `IDENTITY.md` phải liệt kê được ít nhất 3 thứ bạn ghét nhất thay vì khẩu hiệu chung chung. Thứ hai, `ROLES.md` phải ghi rõ điều gì Maker bị cấm làm."

**Điểm chốt:** Bộ khởi động tối thiểu chỉ cần 1 trang rõ ràng cho 4 mảnh: Bản sắc, 3 Vai, Ranh giới rủi ro, và Vòng sửa lỗi.

---

### Slide 22 | Thời lượng: 21 phút (Bản 90p: 13 phút)
**Tiêu đề:** Thời gian Lab: Tự viết bộ Minimum Viable OPC Pack của bạn

**Visual / Màn hình hướng dẫn Lab + Đồng hồ chạy lùi:**
- Nhánh A (có laptop): Giữ nguyên 2 file nền (`PHILOSOPHY.md`, `PRINCIPLES.md`); sao chép và tự sửa **3 file** trong `starter-kit/`: `IDENTITY.md` (Mảnh 1), `ROLES.md` (Mảnh 2), và `COORDINATION.md` (Mảnh 3 + Mảnh 4 Learning Log).
- Nhánh B (giấy bút): Điền trực tiếp vào 4 khung trống của Bài tập P4 trong `learner-workbook.md`.
- Nguyên tắc: làm độc lập với dự án thật của mình; AI chỉ dùng để gợi ý cấu trúc câu hỏi chứ không tự quyết điều cấm và ranh giới duyệt.

**Lời giảng gợi ý (Jang):**
"Đồng hồ chạy 21 phút (bản 90 phút: 13 phút). Đừng viết cho một công ty giả định nào hết. Hãy viết cho chính dự án bạn đang đau đầu nhất sáng nay. Làm thiết kế thì khóa màu ngoài design system. Làm nội dung thì cấm sẵn 3 kiểu mở bài sáo rỗng. Làm sản phẩm thì khóa danh sách thao tác không cho AI tự xuất bản. Tôi và trợ giảng sẽ đi từng bàn hỗ trợ."

**Điểm chốt:** Giá trị của bộ tài liệu nằm ở những ràng buộc thật được rút từ nỗi đau công việc hiện tại của chính bạn.

---

### Slide 23 | Thời lượng: 10 phút (Bản 90p: 6 phút)
**Tiêu đề:** Chấm chéo theo cặp: Áp dụng ngay luật Maker != Checker tại lớp

**Visual / Thang chấm chéo 5 tiêu chí (Tổng 10 điểm, đạt >= 8/10 và không có điểm 0):**
| Tiêu chí | 0 điểm | 1 điểm | 2 điểm |
|---|---|---|---|
| **1. Identity cụ thể** | Toàn tính từ chung chung | Có giọng hoặc điều cấm nhưng còn mơ hồ | Có giọng rõ + >= 3 điều cấm cụ thể + >= 1 mốc chuẩn |
| **2. Tách vai Maker != Checker** | Một bên vừa làm vừa tự chấm | Có tách vai nhưng chưa nêu điều bị cấm | Tách rõ 3 vai và ghi rõ Checker không tự sửa bài |
| **3. Ranh giới tự chủ** | Để AI tự phát tán hoặc cái gì cũng hỏi | Phân chia được nhưng thiếu ranh giới đảo ngược | Tách rạch ròi tự chạy nội bộ vs. chờ duyệt nguyên văn |
| **4. Tiêu chuẩn bằng chứng** | Chỉ ghi "kiểm tra kỹ" | Có nêu bước kiểm nhưng thiếu người/dữ liệu | Chỉ rõ loại bằng chứng thật sau lần sửa cuối |
| **5. Vòng học hỏi sau lỗi** | Không có chỗ ghi lại lỗi | Có chỗ ghi nhưng không biến thành kiểm tra | Nối được 1 lỗi cụ thể thành 1 quy tắc chặn mới |

**Lời giảng gợi ý (Jang):**
"Hết giờ viết. Bây giờ bạn không được tự chấm bài mình. Đổi máy hoặc đổi phiếu với người bên cạnh. Mỗi người có 4 phút chấm điểm bài của bạn mình theo bảng 5 tiêu chí trên slide (thang 0–2), rồi 1 phút nói thẳng vì sao tiêu chí nào chưa đạt điểm 2 (bản 90 phút: 3 phút chấm + 3 phút trao đổi). Cổng đạt là từ 8/10 trở lên và không có điểm 0."

**Điểm chốt:** Chấm chéo ngay tại lớp là lần tập dượt đầu tiên để thấy rõ khoảng mù giữa ý định của người viết và cách người khác đọc quy tắc.

---

### Slide 24 | Thời lượng: 10 phút — 7p sửa 2 bài & Transfer Probe + 3p chốt revisit (Bản 90p: 4 phút — 2p Transfer Probe + 2p chốt revisit)
**Tiêu đề:** Chữa bài thực tế, câu hỏi chuyển giao & Lời hẹn 7 ngày

**Visual / Checklist 7-Day Revisit:**
1. Sáng ngày 1: Đặt 2 file nền + 3 file vừa sửa từ `starter-kit/` vào gốc 1 dự án thật (xem `HOW-TO-RUN.md`).
2. Ngày 1–6: Mỗi lần phải sửa tay cho AI từ 2 lần trở lên, ghi 1 dòng vào Learning Log trong `COORDINATION.md`.
3. Ngày 7 (dành 15 phút): Biến 1 lỗi ghi nhận trong tuần thành 1 quy tắc chặn mới và bỏ bớt 1 thao tác làm tay.

**Lời giảng gợi ý (Jang):**
"Tôi vừa xem nhanh hai bài ở bàn đầu. Bài của bạn A tách vai rất gọn, nhưng ở tiêu chí số 4 vẫn ghi 'AI rà lại lỗi chính tả trước khi gửi' — hãy đổi thành chạy bộ kiểm lỗi hoặc chụp màn hình bản xem trước cuối cùng. Trước khi kết thúc, trả lời nhanh một câu chuyển giao: sáng mai nếu công cụ AI bạn đang dùng dừng chạy, bạn sang công cụ mới thì giữ lại được gì từ bộ vừa viết? Đúng: cả 5 file Markdown giữ nguyên, chỉ đổi chỗ cắm. Đừng giữ bản thiết kế này trong thư mục lưu trữ. Sáng mai đặt bộ 5 file vào dự án thật, chạy 7 ngày, rồi quay lại sửa đúng 1 quy tắc từ lỗi đầu tiên. Bắt tay vào làm thôi."

**Điểm chốt:** Một quy trình tối thiểu chạy thật trong 7 ngày có giá trị hơn một bản thiết kế 20 bot nằm yên trong thư mục lưu trữ.
