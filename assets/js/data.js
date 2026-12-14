export const REAL_CASES = [
  {
    id: "yoga",
    tab: "Yoga Business",
    tag: "Studio & Lớp Online 1 người · Kinh doanh · Marketing · Vận hành",
    headline: "1 HLV Yoga chạy trọn chu trình tuyển sinh, nội dung và chăm học viên mà vẫn giữ trọn năng lượng đứng lớp.",
    metrics: [
      { value: "Kinh doanh", label: "Lớp thử 7 ngày → gói tháng → 1-1" },
      { value: "Marketing", label: "1 buổi dạy tách thành bài viết, video ngắn, bản tin" },
      { value: "Vận hành", label: "Đón học viên mới, nhắc lịch lớp và gia hạn gói" },
      { value: "Cổng kiểm", label: "Chặn gợi ý tư thế nặng cho người đau lưng hoặc mang thai" }
    ],
    flow: [
      { area: "Kinh doanh", text: "AI phân loại học viên thử theo mục tiêu (giảm đau vai gáy, ngủ sâu, phục hồi) và soạn tin nhắn mời gói phù hợp dựa trên bảng giá chuẩn." },
      { area: "Marketing", text: "Từ ghi chú của 1 buổi dạy chính, AI tách thành bài chia sẻ ngắn, kịch bản video 45 giây và thư gửi cuối tuần giữ đúng giọng giảng viên trong IDENTITY.md." },
      { area: "Vận hành", text: "Tự động chuẩn bị bộ tin nhắn chào mừng, nhắc lịch tập và tổng hợp học viên sắp hết gói mỗi sáng thay vì nhớ rời rạc trong tin nhắn." },
      { area: "Kiểm soát rủi ro", text: "Luật cấm trong tài liệu khóa cứng: AI tuyệt đối không tư vấn động tác nặng cho người có chấn thương hoặc mang thai; mọi phản hồi sức khỏe phải chờ HLV duyệt nguyên văn." }
    ],
    lesson: "HLV giữ năng lượng đứng lớp và kết nối thật với học viên; toàn bộ khâu soạn bài, nhắc lịch và phân loại do hệ thống file đảm nhiệm."
  },
  {
    id: "community",
    tab: "Xây cộng đồng",
    tag: "Cộng đồng trả phí & Creator · Kinh doanh · Marketing · Vận hành",
    headline: "Vận hành cộng đồng hàng trăm thành viên giữ đúng văn hóa mà không phải trực tin nhắn cả ngày.",
    metrics: [
      { value: "Kinh doanh", label: "Nội dung mở → workshop nhỏ → hội viên" },
      { value: "Marketing", label: "Chuyển bài học thành viên thành câu chuyện hút khách" },
      { value: "Vận hành", label: "Lộ trình 7 ngày chào người mới và tổng kết tuần" },
      { value: "Cổng kiểm", label: "Khóa riêng tư: ẩn tên và chi tiết cá nhân trước khi đăng" }
    ],
    flow: [
      { area: "Kinh doanh", text: "Gom câu hỏi lặp lại của cộng đồng thành chủ đề workshop chuyên sâu hoặc tài liệu bán kèm, xác định rõ tiêu chí sản phẩm trước khi mở bán." },
      { area: "Marketing", text: "Biến thảo luận giá trị trong tuần thành bản tin tóm tắt công khai thu hút đúng tệp người mới đồng điệu giá trị." },
      { area: "Vận hành", text: "Chuẩn hóa lịch chào thành viên mới 7 ngày đầu, bộ khung câu hỏi thảo luận hằng tuần và biên bản gọn sau mỗi buổi giao lưu trực tuyến." },
      { area: "Kiểm soát rủi ro", text: "Tách khâu kiểm duyệt độc lập trước khi đưa chia sẻ nội bộ ra mạng xã hội: bắt buộc xóa tên thật, ảnh và dữ liệu riêng tư; chủ cộng đồng duyệt trước khi gửi hàng loạt." }
    ],
    lesson: "Cộng đồng lớn nhanh nhờ người dẫn giữ vững chuẩn văn hóa trên văn bản, không nhờ thức đêm trả lời từng tin nhắn lặp lại."
  },
  {
    id: "nutritionist",
    tab: "Nutritionist",
    tag: "Tư vấn Dinh dưỡng 1-1 & Khóa học · Kinh doanh · Marketing · Vận hành",
    headline: "Đồng hành sát sao cùng hàng chục khách hàng dinh dưỡng mỗi tuần mà vẫn giữ tuyệt đối ranh giới an toàn sức khỏe.",
    metrics: [
      { value: "Kinh doanh", label: "Khảo sát đầu vào → lộ trình 4–12 tuần" },
      { value: "Marketing", label: "Chuyển thắc mắc thật thành chuỗi bài giáo dục chuẩn xác" },
      { value: "Vận hành", label: "Tóm tắt nhật ký bữa ăn tuần và chuẩn bị buổi check-in" },
      { value: "Cổng kiểm", label: "Cấm AI tự kê đơn, phán bệnh hay hứa giảm cân cấp tốc" }
    ],
    flow: [
      { area: "Kinh doanh", text: "Chuẩn hóa bảng hỏi đầu vào để chẩn đúng nhu cầu ăn uống và thói quen sinh hoạt trước buổi tư vấn trả phí đầu tiên." },
      { area: "Marketing", text: "Chuyển các ngộ nhận thường gặp của khách thành bài giải thích ngắn kèm nguồn khuyến nghị dinh dưỡng đáng tin cậy, loại bỏ lời hứa giật gân." },
      { area: "Vận hành", text: "AI tóm tắt ảnh và nhật ký bữa ăn cả tuần thành bảng 3 điểm (đủ chất, thiếu chất, thói quen cần điều chỉnh) để chuyên gia rà trước buổi hẹn 15 phút." },
      { area: "Kiểm soát rủi ro", text: "Danh sách điều cấm khóa cứng: AI chỉ được tổng hợp dữ liệu, cấm tuyệt đối chẩn đoán bệnh lý hoặc thay đổi phác đồ điều trị; mọi thực đơn gửi khách do Nutritionist duyệt." }
    ],
    lesson: "Áp dụng OPC giúp chuyên gia dinh dưỡng mở rộng số khách kèm 1-1 mà không bao giờ đánh đổi uy tín hay an toàn sức khỏe."
  }
];

export const STARTER_KIT_FILES = [
  {
    id: "INTERVIEW.md",
    role: "Bộ 34 câu hỏi phỏng vấn Owner × AI (TinyBiz + LOTUS) — dán trước để AI hỏi từng câu và tạo 3 tệp còn lại",
    content: `# Bộ 34 Câu Hỏi Phỏng Vấn Owner × AI (TinyBiz + Framework LOTUS)

> **Prompt mở đầu: Dán toàn bộ tệp này vào ChatGPT, Claude hoặc Gemini để bắt đầu.**
>
> Hãy đóng vai chuyên gia phỏng vấn chiến lược cho hệ điều hành kinh doanh một người (\`OPC\`). Nhiệm vụ của bạn là hỏi tôi đủ 34 câu dưới đây trước khi dựng hệ thống. Tuân thủ nghiêm ngặt 4 quy tắc sau:
>
> 1. Hỏi tôi **từng câu một** theo danh sách bên dưới; chờ tôi trả lời xong mới sang câu tiếp theo.
> 2. Ghi nhận **nguyên văn** câu trả lời; tuyệt đối không tự bịa số liệu, không đoán thay và không tự điền phần tôi bỏ trống.
> 3. Nếu câu trả lời sau mâu thuẫn với ranh giới hoặc từ "KHÔNG" đã chốt trước đó, nhắc ngay để tôi xác nhận lại.
> 4. Cuối buổi, tổng hợp câu trả lời thành bộ 3 tệp vận hành hoàn chỉnh: \`IDENTITY.md\`, \`ROLES.md\` và \`COORDINATION.md\`.

---

## Phần 1: TinyBiz (Giantiny Biz), Mô hình kinh doanh & Sinh tồn (Câu 1–14)

### 1.1. Khách hàng số 0 & Tri thức đặc thù

1. **Khách hàng số 0 (\`Customer Zero\`):** Ai là người đầu tiên sẵn sàng trả tiền thật cho bạn? Họ đang mất bao nhiêu thời gian, tiền bạc mỗi tuần? Vì sao họ cần giải quyết ngay?
2. **Tri thức đặc thù (\`Specific Knowledge\`):** Kỹ năng hay góc nhìn thực chiến nào bạn làm rất tự nhiên? Vì sao người khác mất nhiều năm rèn luyện mới có được điều đó?
3. **Bẫy sở thích đắt tiền ("Do-Nothing Scenario"):** Nếu khách không mua gì mà giữ nguyên hiện trạng, điều tệ nhất xảy ra là gì? Vấn đề này đủ đau để trả tiền hay mới là sở thích của bạn?

### 1.2. Vị thế đối nghịch & Lợi thế bền vững

4. **Bẫy đối nghịch (\`Counter-Positioning\`, gộp câu 11 LOTUS):** Đối thủ lớn đang làm điều gì khiến khách khó chịu mà họ không thể đổi theo? Sự thật nào trong ngành mà bạn dám nói ngược lại?
5. **Chọn lợi thế bảo vệ (\`Micro-MOAT\`):** Bạn đang xây lợi thế nào: \`Micro-Network\`, \`Proprietary Micro-Data\`, hay \`Authentic Brand\`? Bạn làm gì mỗi tháng để lợi thế này dày lên?
6. **Chi phí chuyển đổi (\`Switching Cost\`):** Khi khách đã đồng hành cùng bạn, điều gì khiến họ ngại chuyển sang nơi khác? Đó là thói quen, lộ trình riêng, cộng đồng hay lịch sử tiến bộ?

### 1.3. Đòn bẩy, Sinh tồn & Chỉ số thật

7. **Phép thử Đòn bẩy:** Nếu lượng khách tăng gấp 3 lần tháng tới, khâu nào gãy đầu tiên? Bạn dùng hệ thống tự động hay thư viện nội dung ra sao để không tăng giờ làm tay?
8. **Lớp mỡ an toàn (\`Runway\`, biên lợi nhuận thực & \`MRR\`):** Quỹ dự phòng (\`Runway\`) đủ bạn sống tốt bao nhiêu tháng nếu doanh thu về 0? Biên lợi nhuận thực, \`MRR\` và ngưỡng dự phòng tối thiểu là bao nhiêu?
9. **Bộ lọc chỉ số:** Tỷ lệ khách tự tìm đến có đạt trên 70% không? Bạn cần bỏ chỉ số ảo nào? Với từng con số, hãy hỏi xem nó có giúp bạn ở lại trong trò chơi lâu hơn không.
10. **Rủi ro nền tảng:** Nguồn khách có đang phụ thuộc quá 60% vào một kênh đơn lẻ không (cảnh báo mạnh trên 70%)? Nếu kênh đó khóa ngày mai, bạn có tệp liên hệ riêng không?
11. **Kiểm tra giai đoạn hiện tại:** Bạn đang ở bước nào: ý tưởng, sản phẩm sống, khách dùng thật, hay đạt chuẩn Sean Ellis? Nếu chưa đạt 40% khách "rất thất vọng" khi mất sản phẩm, hãy khóa quảng cáo trả phí. Đồng thời dừng tuyển dụng toàn thời gian.

### 1.4. Quyền hạn chủ doanh nghiệp, Bộ lọc cơ hội & Đích đến

12. **Phân cấp quyết định & Quyền tự chủ 3 mức:** Chia đầu việc thành 3 mức rõ ràng. Mức 1 là việc nội bộ AI tự nháp, mức 2 cần 2 góc nhìn. Mức 3 chạm khách hàng thật bắt buộc bạn duyệt nguyên văn.
13. **Bộ lọc 3 câu (\`Opportunity Filter\`):** Mọi cơ hội mới phải đạt đủ 3 tiêu chí. Có đòn bẩy sẵn, chi phí biên gần 0, giữ được tri thức đặc thù. Cơ hội nào đang làm bạn phân tâm cần bỏ ngay?
14. **Đích đến sau 3–5 năm:** Bạn muốn mô hình đi tới đích nào: \`Exit to Autopilot\`, \`Strategic Acquisition\`, hay \`Exit to Capital\`? Vì sao bạn chọn hướng đó?

---

## Phần 2: Framework LOTUS, Định vị Thương hiệu & Kiểm soát chất lượng (Câu 15–34)

### 2.1. Ngọn Hải Đăng (\`Lighthouse\`), Bộ câu hỏi Định vị gốc

15. **Kẻ thù chung (\`Common Enemy\`):** Thói quen xấu hay cách làm cũ kỹ nào trong ngành đang làm hại khách hàng? Bạn và khách hàng sẽ cùng đứng chung chiến tuyến chống lại điều gì?
16. **Vết sẹo thực chiến (\`Battle Scars\`):** Thất bại thật hay sai lầm đắt giá nào trong quá khứ đã dạy bạn bài học xương máu? Nó đã tạo nên phương pháp hiện tại ra sao?
17. **Tôn chỉ hành động (\`Core Beliefs\`):** Nêu đúng 3 niềm tin sắt đá nhất của bạn về nghề. Đó là những nguyên tắc bạn giữ vững ngay cả khi làm ngược lại giúp kiếm tiền nhanh hơn.
18. **Quyền năng của từ "KHÔNG" (\`Power of NO\`):** Bạn từ chối phục vụ nhóm khách nào và kiểu yêu cầu nào? Bạn nói không với xu hướng nào để giữ trọn chất lượng?
19. **Góc nhìn phân cực (\`Polarizing Standpoints\`):** Quan điểm chuyên môn nào bạn tin chắc là đúng? Bạn chấp nhận khoảng 30–40% người đọc có thể không đồng tình với quan điểm nào?
20. **Mỏ neo giác quan (\`Sensory Anchors\`):** Khi nghĩ đến thương hiệu của bạn, khách hàng nhớ ngay hình ảnh hay màu sắc nào? Không gian, âm thanh hay cảm giác nào lặp đi lặp lại?
21. **Kết quả ghép nối (\`Ultimate Outcome\`):** Nếu chỉ giữ 1 từ khóa kết quả gắn với tên bạn sau 1 năm, từ khóa đó là gì?
22. **Hệ thuật ngữ (\`Lexicon\`):** Liệt kê 5–7 từ khóa hoặc cách gọi riêng bạn dùng thường xuyên cho phương pháp của mình. Nhờ đó người nghe nhận ra ngay chất riêng của bạn.
23. **Giới hạn lời hứa (\`Product Constraints\`):** Giới hạn thực tế của sản phẩm, dịch vụ là gì? Bạn tuyệt đối không hứa hẹn điều gì để bảo vệ khách và uy tín dài hạn?
24. **Dung lượng hệ thống (\`System Capacity\`):** Nút thắt cổ chai thật sự của bạn là bao nhiêu khách mỗi tháng? Giới hạn này tạo khan hiếm thật thay cho chiêu trò. (Câu 11 LOTUS đã gộp tại Câu 4.)

### 2.2. Bản sắc 4 lớp, Ranh giới cấm & Giọng văn

25. **Lõi & Câu chuyện thương hiệu (\`Brand Core & Story\`):** Tóm tắt ngắn: bạn đến từ đâu, đại diện cho điều gì và đang đi về đâu? Vì sao khách hàng nên tham gia ngay lúc này?
26. **Liên kết Muốn & Không Muốn:** Liệt kê 5–7 điều bạn muốn khách hàng liên tưởng ngay khi nhắc tới bạn. Sau đó nêu 5–7 điều bạn không muốn bị gắn nhãn nhầm.
27. **Ranh giới cấm tuyệt đối:** Liệt kê rõ các chủ đề cấm bàn, cụm từ sáo rỗng và lời hứa cấm đưa ra. Giữ nguyên ranh giới này kể cả khi viết vậy rất dễ thu hút lượt xem.
28. **Hồ sơ giọng văn:** Dán 3–5 bài viết hoặc đoạn nói thật ưng ý nhất của bạn. AI sẽ học cách xưng hô, nhịp câu và cách chuyển ý tự nhiên.

### 2.3. Insight, Kho chuyện thật & Kể chuyện sâu

29. **7 ống kính Insight khách hàng:** Mô tả chi phí ngăn khách bắt đầu, nỗi đau hằng ngày và khát vọng thầm kín. Nêu thêm trải nghiệm chung, cộng đồng họ sinh hoạt và ngôn ngữ đời thường họ dùng.
30. **Kho chuyện thật:** Kể ngắn chuyện thật của bạn theo khung "Đầu tiên, Tuyệt nhất, Gần nhất, Tệ nhất". Kèm thêm 2–3 bước ngoặt thành công, thất bại hoặc xung đột đáng nhớ.
31. **5 câu hỏi chốt mỗi câu chuyện sâu:** Trả lời 5 ý cho từng câu chuyện. Kể để làm gì, muốn khách làm gì, bối cảnh cũ, điều bị đe dọa. Nêu thêm chi tiết cần cắt và bản tóm tắt 5 phút.

### 2.4. Chiến dịch, Nhịp xuất bản & Đo lường

32. **Chân dung từng chiến dịch:** Chiến dịch tới giải quyết việc gì, từ khóa nỗi đau nào, loại trừ ai và đối thủ là ai? Chọn đúng 1 lời kêu gọi hành động (\`CTA\`) chính.
33. **Nhịp xuất bản (\`Heartbeat\` vs \`Spike\`):** Nhịp nền hằng tuần chạy ra sao theo chuẩn? Chuẩn gồm 60% Mở lời, 30% Chạm cảm xúc, 10% Chuyên sâu, 0% Bán hàng. Đợt mở bán \`Spike\` 7–14 ngày dùng \`Lead Magnet\` nào?
34. **Cổng kiểm soát sức khỏe thương hiệu:** Kiểm 4 ngưỡng sức khỏe mỗi quý. Tệp sở hữu riêng trên Tệp đi thuê đạt từ 60%, không kênh nào vượt 40%. Chênh lệch giá \`Premium Delta\` so với mức trung bình thị trường và tỷ lệ \`Zero-CAC\` là bao nhiêu?

---

## Bước 0 bổ sung (\`FRAMESTORM\`, 7 bước tái định khung vấn đề)

Trước Câu 1, nếu chưa chắc vấn đề mình định giải có phải nguyên nhân gốc, hãy hỏi nhanh:

> *"Điều gì khiến ta tin đây thực sự là vấn đề gốc, và nếu giả định này sai thì sao?"*`
  },
  {
    id: "IDENTITY.md",
    role: "Thẻ bản sắc, khách hàng mục tiêu & điều cấm thương hiệu",
    content: `# Thẻ Bản Sắc & Điều Cấm Thương Hiệu (\`IDENTITY.md\`)

> Thay thế phần trong dấu \`<...>\` bằng công việc thực tế của bạn trong 5 phút trước khi giao việc cho AI.

## 1. Tôi là ai & Tôi giúp ai
- **Chủ doanh nghiệp:** \`<Tên của bạn — ví dụ: HLV Yoga phục hồi / Chủ cộng đồng / Chuyên gia Dinh dưỡng>\`
- **Khách hàng mục tiêu:** \`<Nhóm người bạn phục vụ tốt nhất — ví dụ: dân văn phòng đau vai gáy, người làm tự do, khách cần xây thói quen ăn uống lành mạnh>\`
- **Định vị trong 1 câu:** \`<Tôi giúp ai giải quyết vấn đề gì bằng phương pháp nào mà không cần đánh đổi điều gì?>\`

## 2. Giọng nói & Chuẩn mực thương hiệu
- **Ngôn ngữ & xưng hô:** \`<Ví dụ: Tiếng Việt gần gũi, xưng Tôi/Mình và gọi học viên/khách hàng, tránh từ ngữ sáo rỗng>\`
- **Nhịp điệu trình bày:** \`<Ví dụ: Câu ngắn gọn dưới 22 chữ, đi từ ví dụ đời thực trước rồi mới rút ra hướng dẫn>\`
- **3–5 mốc tham chiếu đáng tin cậy (tác giả, chuyên gia hoặc thương hiệu bạn lấy làm chuẩn):**
  1. \`<Mốc 1 — điểm bạn muốn giữ ngang chuẩn về độ tin cậy hoặc cách giải thích>\`
  2. \`<Mốc 2 — điểm cụ thể về cách chăm sóc khách hàng>\`
  3. \`<Mốc 3 — điểm cụ thể về sự tinh gọn và rõ ràng>\`

## 3. Ba niềm tin cốt lõi
1. \`<Niềm tin 1 — ví dụ: Tập bền vững và đúng kỹ thuật quan trọng hơn ép thành tích nhanh>\`
2. \`<Niềm tin 2 — ví dụ: Sự tử tế và minh bạch giữ chân khách hàng lâu hơn lời quảng cáo mạnh>\`
3. \`<Niềm tin 3 — ví dụ: Hệ thống chuẩn giúp người làm nghề một mình giữ trọn năng lượng cho khách>\`

## 4. Danh sách điều cấm (Anti-Slop & Ranh giới an toàn)
- **Cấm lời hứa quá đà:** \`<Cấm hứa chữa khỏi bệnh lý, cấm cam kết giảm cân cấp tốc hay thay thế tư vấn bác sĩ>\`
- **Cấm giọng bán hàng thúc ép:** \`<Cấm tạo khan hiếm giả, cấm dùng câu từ gây sợ hãi để ép chốt gói>\`
- **Cấm ngôn ngữ sáo rỗng:** \`<Cấm mở bài kiểu "Trong thế giới hiện đại...", "Bí mật đột phá", hoặc bịa số liệu khách hàng chưa có thật>\``
  },
  {
    id: "ROLES.md",
    role: "Phân vai Chủ doanh nghiệp — Trợ lý AI làm — Khâu rà soát",
    content: `# Hợp Đồng Phân Vai Tối Thiểu (\`ROLES.md\`)

> Giai đoạn đầu chỉ cần đúng 3 vai này để vừa nhanh vừa không đánh mất chất riêng hay lọt lỗi tới khách hàng.

## 1. Chủ doanh nghiệp (Bạn — Người giữ chuẩn)
- **Việc bạn làm:**
  - Chốt định vị, bảng giá, phạm vi gói dịch vụ và ranh giới an toàn trong \`IDENTITY.md\`.
  - Nêu rõ đầu ra mong muốn cho từng việc (viết cho ai, mục tiêu gì, dài bao nhiêu).
  - Duyệt nguyên văn mọi thông điệp bán hàng, tư vấn chuyên môn, báo giá hoặc tin nhắn trước khi gửi khách hàng.
- **Việc bạn dừng làm tay:** Không ngồi tự gõ nháp từ đầu các bài lặp lại, không tự phân loại từng tin nhắn vụn, không sửa vặt từng chữ trong khung chat rời rạc.

## 2. Trợ lý soạn thảo (Maker — Phiên AI thực thi)
- **Việc AI làm:**
  - Đọc \`IDENTITY.md\` và \`COORDINATION.md\` trước khi bắt đầu.
  - Soạn bản nháp bài viết, kịch bản video, thư chào mừng, phân loại câu hỏi học viên hoặc tóm tắt nhật ký tuần của khách.
- **Điều bị cấm:**
  - Không được tự chấm bản nháp của chính mình là "đạt chuẩn".
  - Không được tự ý đăng bài công khai, gửi tin nhắn hàng loạt, chốt giá hay đưa lời khuyên sức khỏe trực tiếp cho khách.

## 3. Khâu rà soát độc lập (Checker — Phiên kiểm tra tách biệt)
- **Việc rà soát làm:** Mở một phiên mới hoàn toàn (hoặc tự rà theo bảng kiểm) để đối chiếu bản nháp cuối cùng trước khi dùng:
  - **Kiểm giọng văn:** Đã khớp \`IDENTITY.md\` và sạch từ sáo rỗng chưa?
  - **Kiểm quyền riêng tư:** Đã xóa tên thật, ảnh và chi tiết cá nhân của học viên/thành viên chưa?
  - **Kiểm an toàn chuyên môn:** Có vô tình gợi ý tư thế nặng, kê đơn hay hứa giảm cân cấp tốc không?
  - **Bằng chứng hiển thị:** Chụp hoặc xem lại đúng màn hình hiển thị cuối cùng trước khi xuất bản.
- **Điều bị cấm:** Không tự sửa đè rồi cho qua luôn; nếu thấy lỗi phải trả về phần soạn thảo sửa xong mới rà lại từ đầu.`
  },
  {
    id: "COORDINATION.md",
    role: "Vòng vận hành, duyệt rủi ro chạm khách & sổ rút kinh nghiệm",
    content: `# Vòng Vận Hành & Kiểm Soát Rủi Ro (\`COORDINATION.md\`)

## 1. Vòng vận hành 5 bước cho mọi đầu việc
\`Đặt chuẩn (IDENTITY.md) -> Lên tiêu chí đầu ra -> AI soạn bản nháp -> Rà soát độc lập -> Chủ doanh nghiệp duyệt & lưu kinh nghiệm\`

## 2. Tự chủ 3 mức theo rủi ro chạm khách
| Mức độ | Quyền tự chạy | Ví dụ trong kinh doanh một người |
|---|---|---|
| **Nội bộ tự chạy** | AI soạn sẵn bản nháp và phân loại | Nháp bài chia sẻ, lên khung lịch tuần, phân loại câu hỏi khách hàng, tóm tắt nhật ký bữa ăn |
| **Thay đổi lớn** | Cần rà ít nhất 2 góc nhìn trước khi chốt | Đổi bảng giá, đổi cấu trúc gói dịch vụ, đổi định vị thương hiệu |
| **Chạm khách hàng thật** | **Dừng lại, BẮT BUỘC duyệt nguyên văn trước khi gửi** | Gửi email/Zalo hàng loạt, đăng bài công khai, gửi thực đơn hoặc phản hồi tình trạng sức khỏe |

## 3. Cổng kiểm tra trước khi gửi & Chống gửi trùng
- **Kiểm tra đúng bản gửi khách:** Không chỉ đọc bản nháp trong khung chat; luôn kiểm tra đúng nội dung và định dạng sẽ hiển thị trước mắt khách hàng để loại sạch ký tự thừa, thông tin riêng tư và câu từ bị cấm.
- **Chờ trước khi thử lại:** Nếu công cụ gửi bị chậm phản hồi hoặc treo thao tác, **tuyệt đối không bấm gửi lại ngay**. Hãy đợi một nhịp, mở trực tiếp hộp thư hoặc trang đích kiểm tra chắc chắn khách chưa nhận được rồi mới gửi lại để tránh gửi trùng tin nhắn.

## 4. Sổ rút kinh nghiệm
Mỗi lần phải sửa tay lỗi lặp từ 2 lần trở lên hoặc gặp sự cố chạm khách, ghi ngay 1 dòng để khóa thành luật kiểm tra mới:

| Thời điểm | Vấn đề vừa gặp | Luật mới thêm vào | Đã kiểm tra chặn được chưa? |
|---|---|---|---|
| \`<Tuần 1>\` | \`<Ví dụ: AI gợi ý tư thế gập sâu cho học viên đau lưng>\` | \`<Cấm gợi ý tư thế nặng khi chưa có xác nhận tình trạng cơ thể từ HLV>\` | \`<Đã kiểm>\` |
| \`<Tuần 2>\` | \`<Ví dụ: Bài tóm tắt cộng đồng còn sót tên thành viên>\` | \`<Bắt buộc ẩn tên thật và dữ liệu riêng tư trong khâu rà soát trước khi đăng>\` | \`<Đã kiểm>\` |`
  }
];

export const SLIDES = [
  {
    num: "01",
    chapter: "MỞ ĐẦU",
    title: "Từ chat AI cảm tính đến hệ điều hành kinh doanh một người.",
    type: "title",
    body: {
      subtitle: "Chuyển từ thói quen tự làm mọi khâu và gõ chat rời rạc sang hệ thống vận hành rõ ràng cho công việc kinh doanh độc lập.",
      meta: ["Kinh doanh", "Marketing", "Vận hành"]
    },
    takeaway: "AI không thiếu thông minh; thứ người làm kinh doanh một mình thiếu là hệ thống giữ chuẩn khi lượng khách tăng lên.",
    script: "Chào mừng bạn đến với buổi chia sẻ về vận hành kinh doanh một người cùng AI. Thay vì coi AI như một ô chat hỏi-đáp cảm tính, hôm nay chúng ta đóng gói toàn bộ quy trình Kinh doanh, Marketing và Vận hành thành một hệ điều hành gọn nhẹ trên 3 tệp văn bản."
  },
  {
    num: "02",
    chapter: "TẠI SAO CẦN",
    title: "Soi gương nhanh: Bạn đang làm thuê cho AI hay vận hành OPC?",
    type: "table",
    body: {
      headers: ["Tình huống quen thuộc", "Chat AI rời rạc", "Hệ điều hành OPC"],
      rows: [
        ["Soạn bài đăng & bản tin mới", "Lần nào cũng giải thích lại giọng văn, khách hàng mục tiêu và điều cấm", "AI tự đọc sẵn thẻ IDENTITY.md để giữ nguyên chất riêng của bạn"],
        ["Trả lời tin nhắn tư vấn khách", "Đọc lướt bản nháp rồi tự sửa tay từng câu trước khi bấm gửi", "AI phân loại và soạn theo chuẩn; khâu rà soát kiểm xong bạn chỉ duyệt chốt"],
        ["Gặp lỗi lặp lần 3 trong tuần", "Nhắc lại bằng lời trong khung chat rồi hy vọng AI tự nhớ", "Ghi vào sổ rút kinh nghiệm và khóa thành luật kiểm tra cố định"]
      ]
    },
    takeaway: "Khác biệt nằm ở chỗ quy tắc sống trên tài liệu cố định và có khâu kiểm độc lập, không nằm ở câu lệnh dài.",
    script: "Hãy soi nhanh 3 tình huống này vào tuần làm việc vừa qua của bạn. Nếu bạn vẫn phải dặn đi dặn lại cùng một kiểu viết, hoặc tự mình sửa tay mọi câu trả lời cho khách, bạn đang mất công làm thuê cho công cụ."
  },
  {
    num: "03",
    chapter: "TẠI SAO CẦN",
    title: "Bốn điểm gãy khi làm kinh doanh một mình bằng AI rời rạc",
    type: "cards",
    body: {
      items: [
        { label: "01 · Nút thắt chủ doanh nghiệp", title: "Việc gì cũng qua tay bạn", desc: "Chủ doanh nghiệp tự ngồi gõ từng lệnh nhỏ và sửa từng dòng nội dung khiến lịch dạy, tư vấn và chăm khách đều bị nghẽn." },
        { label: "02 · Loãng chất thương hiệu", title: "Mất giọng khi đổi phiên chat", desc: "Mở cuộc trò chuyện mới là rơi sạch giọng nói riêng, biến bài chia sẻ thành văn mẫu sáo rỗng giống hệt ngoài kia." },
        { label: "03 · Tự viết tự duyệt", title: "Lọt lỗi rủi ro tới khách", desc: "Cùng một phiên vừa soạn vừa tự khen đạt rất dễ bỏ sót lời hứa quá đà, tư vấn sai ranh giới an toàn hoặc lộ thông tin riêng tư." },
        { label: "04 · Lặp lỗi mù", title: "Sự cố cũ tái diễn tuần sau", desc: "Chỉ góp ý miệng trong đoạn chat khiến tuần kế tiếp bạn vẫn mất công sửa lại đúng lỗi từng gặp." }
      ]
    },
    takeaway: "Bốn điểm gãy này khiến bạn càng dùng AI nhiều lại càng bận sửa tay và lo rủi ro mất uy tín với khách.",
    script: "Khi làm một mình, uy tín cá nhân là tài sản lớn nhất. Chỉ một bài viết sáo rỗng hay một câu tư vấn vượt ranh giới an toàn cũng làm khách hàng mất niềm tin ngay lập tức."
  },
  {
    num: "04",
    chapter: "TẠI SAO CẦN",
    title: "Chat AI rời rạc vs Hệ điều hành OPC",
    type: "table",
    body: {
      headers: ["Trục so sánh", "Chat AI rời rạc", "Hệ điều hành OPC"],
      rows: [
        ["Vai trò chủ doanh nghiệp", "Tự làm mọi khâu nhỏ và tự sửa tay từng dòng", "System Architect: đặt chuẩn, chốt đầu ra, duyệt điểm chạm khách"],
        ["Bản sắc & chuyên môn", "Trôi tuột theo từng đoạn hội thoại ngắn hạn", "Khóa cố định trên 3 tệp Markdown dùng cho mọi công cụ AI"],
        ["Kiểm soát rủi ro với khách", "Tự soạn rồi tự duyệt, dễ lọt lỗi chuyên môn", "Tách Người làm khác Người kiểm cùng cổng cấm rõ ràng"],
        ["Mở rộng kinh doanh", "Thêm khách là quá tải thời gian và kiệt sức", "Nhân bản quy trình tuyển sinh, nội dung và chăm khách gọn nhẹ"]
      ]
    },
    takeaway: "Chuyển sang OPC là chuyển từ trí nhớ ngắn hạn của ô chat sang quy trình vận hành ổn định trên tài liệu.",
    script: "Bảng đối chiếu 4 dòng này cho thấy toàn bộ sự chuyển dịch. Bạn không cần học thêm công cụ phức tạp, chỉ cần chuyển bộ luật từ trong đầu và khung chat ra đúng 3 tệp tài liệu."
  },
  {
    num: "05",
    chapter: "LỐI TƯ DUY",
    title: "Vai trò System Architect — Chủ doanh nghiệp chỉ giữ đúng 3 việc",
    type: "bullets",
    body: {
      items: [
        { lead: "1. Định vị & ranh giới an toàn", text: "Xác định rõ khách hàng mục tiêu, giọng nói thương hiệu, 3–5 mốc tham chiếu tin cậy và những điều tuyệt đối cấm." },
        { lead: "2. Chốt tiêu chí đầu ra rõ ràng", text: "Trước khi giao AI làm bất cứ việc gì, nêu rõ mục tiêu kinh doanh, định dạng cần có và ranh giới không được vượt qua." },
        { lead: "3. Duyệt các điểm chạm trực tiếp tới khách hàng", text: "Chỉ bạn mới bấm gửi email hàng loạt, xuất bản bài công khai, chốt giá gói hoặc gửi hướng dẫn sức khỏe tới từng người." }
      ]
    },
    takeaway: "Chủ doanh nghiệp càng giữ chặt 3 quyền này, bạn càng rảnh tay khỏi việc vặt để tập trung vào chuyên môn.",
    script: "Dù bạn là HLV Yoga, người dẫn cộng đồng hay chuyên gia dinh dưỡng, giá trị cao nhất của bạn nằm ở chuyên môn và sự kết nối thật với con người. Hãy giữ đúng 3 việc kiến trúc này và giao phần chuẩn bị cho hệ thống."
  },
  {
    num: "06",
    chapter: "LỐI TƯ DUY",
    title: "Tháp nguyên tắc 4 tầng & thẻ IDENTITY.md (chỉ siết chặt, cấm nới lỏng)",
    type: "cards",
    body: {
      items: [
        { label: "Tầng 1 · Thương hiệu", title: "Bản sắc & ranh giới gốc", desc: "Giọng nói, khách hàng mục tiêu, niềm tin cốt lõi và danh sách điều cấm chung trong IDENTITY.md." },
        { label: "Tầng 2 · Kênh & Sản phẩm", title: "Quy chuẩn từng gói & kênh", desc: "Bảng giá, lộ trình lớp học, định dạng bài viết hoặc tiêu chuẩn riêng của từng dịch vụ bạn bán." },
        { label: "Tầng 3 · Phân vai", title: "Hợp đồng 3 vai rõ ràng", desc: "Ranh giới việc gì AI tự nháp, việc gì phải rà soát độc lập và việc gì bắt buộc chờ bạn duyệt." },
        { label: "Tầng 4 · Đầu việc cụ thể", title: "Nhiệm vụ trong ngày", desc: "Đầu việc bên dưới chỉ được bổ sung yêu cầu chặt hơn, tuyệt đối cấm nới lỏng luật an toàn ở tầng trên." }
      ]
    },
    takeaway: "Tầng dưới chỉ được siết chặt thêm tiêu chuẩn, không bao giờ được bỏ qua điều cấm của thương hiệu.",
    script: "Tháp 4 tầng giúp bạn mở rộng nhiều kênh và nhiều gói dịch vụ mà không bao giờ bị lệch chuẩn. Ví dụ khi chạy chiến dịch tuyển sinh gấp, bạn vẫn không được phép dùng lời hứa giảm cân cấp tốc đã cấm ở tầng Thương hiệu."
  },
  {
    num: "07",
    chapter: "LỐI TƯ DUY",
    title: "Người làm khác Người kiểm & Tự chủ 3 mức theo rủi ro",
    type: "bullets",
    body: {
      items: [
        { lead: "Maker != Checker", text: "Phiên AI soạn bản nháp bị cấm tự nhận đạt. Phải có một phiên rà soát độc lập kiểm lại giọng văn, quyền riêng tư và an toàn chuyên môn." },
        { lead: "Việc nội bộ", text: "Lên dàn ý bài viết, phân loại câu hỏi học viên, tóm tắt nhật ký tuần: AI tự chạy để tạo sẵn bản nháp cho bạn." },
        { lead: "Việc đổi cấu trúc gói", text: "Điều chỉnh bảng giá, thay đổi nội dung lộ trình hoặc đổi thông điệp chính: cần rà soát từ ít nhất 2 góc nhìn trước khi chốt." },
        { lead: "Việc chạm khách hàng thật", text: "Xuất bản bài viết, gửi tin nhắn hàng loạt, gửi thực đơn hoặc phản hồi tình trạng cơ thể: dừng hoàn toàn chờ bạn duyệt nguyên văn." }
      ]
    },
    takeaway: "Việc nội bộ cho chạy tối đa để tiết kiệm thời gian; việc chạm khách hàng thật khóa cổng duyệt 100%.",
    script: "Đây là công thức giúp bạn vừa nhanh vừa an toàn. AI tự làm mọi khâu nháp bên trong, nhưng hễ tin nhắn hay thực đơn sắp bước ra trước mắt khách hàng thì bắt buộc qua khâu rà soát và chữ duyệt của bạn."
  },
  {
    num: "08",
    chapter: "LỐI TƯ DUY",
    title: "Vòng vận hành 5 bước trên tài liệu",
    type: "flow",
    body: {
      steps: [
        { num: "01", title: "Đặt chuẩn", desc: "Mở IDENTITY.md giữ đúng giọng nói và điều cấm." },
        { num: "02", title: "Lên tiêu chí", desc: "Chốt rõ đối tượng nhận và yêu cầu đầu ra." },
        { num: "03", title: "AI soạn nháp", desc: "Tạo bản nháp nội dung hoặc tóm tắt dữ liệu." },
        { num: "04", title: "Rà soát độc lập", desc: "Kiểm giọng văn, riêng tư và an toàn chuyên môn." },
        { num: "05", title: "Bạn duyệt & lưu", desc: "Duyệt bản gửi khách và ghi lại bài học mới." }
      ]
    },
    takeaway: "Khung chat chỉ là nơi truyền tài liệu và quyết định; mọi chuẩn mực ổn định đều nằm trên 3 tệp Markdown.",
    script: "Chỉ cần đi đúng 5 bước này cho một đầu việc, bạn có thể đổi từ công cụ AI này sang công cụ khác mà vẫn giữ nguyên phong độ và không sợ sót lỗi."
  },
  {
    num: "09",
    chapter: "ỨNG DỤNG NGÀNH",
    title: "Ứng dụng 1 · Yoga Business",
    type: "cards",
    body: {
      items: [
        { label: "Kinh doanh", title: "Phễu lớp thử -> gói tháng -> kèm 1-1", desc: "AI phân loại học viên thử theo mục tiêu đau vai gáy hay ngủ sâu và chuẩn bị tin nhắn mời gói phù hợp." },
        { label: "Marketing", title: "1 buổi dạy thành nhiều định dạng", desc: "Tách ghi chú lớp học thành bài chia sẻ ngắn, kịch bản video 45 giây và thư cuối tuần đúng giọng HLV." },
        { label: "Vận hành", title: "Đón học viên & nhắc lịch đều đặn", desc: "Chuẩn bị sẵn tin nhắn chào mừng, nhắc giờ lên thảm và danh sách học viên sắp hết gói mỗi sáng." },
        { label: "Cổng an toàn tư thế", title: "Chặn tư vấn vượt ranh giới cơ thể", desc: "Cấm tuyệt đối gợi ý tư thế nặng cho người đau lưng hoặc mang thai; mọi phản hồi sức khỏe chờ HLV duyệt." }
      ]
    },
    takeaway: "HLV tập trung đứng lớp và quan sát học viên trên thảm; hệ thống file gánh trọn khâu chuẩn bị và nhắc lịch.",
    script: "Với một HLV Yoga dạy một mình, năng lượng đứng lớp là quan trọng nhất. Khi tách được khâu soạn nội dung, nhắc lịch tập và khóa cổng an toàn tư thế, bạn không còn kiệt sức vì trực tin nhắn tối muộn."
  },
  {
    num: "10",
    chapter: "ỨNG DỤNG NGÀNH",
    title: "Ứng dụng 2 & 3 · Xây cộng đồng & Nutritionist",
    type: "table",
    body: {
      headers: ["Ngành nghề", "Kinh doanh & Marketing", "Vận hành hằng tuần", "Cổng kiểm rủi ro bắt buộc"],
      rows: [
        ["Xây cộng đồng", "Gom câu hỏi lặp thành workshop nhỏ; chuyển thảo luận thành bản tin hút người mới", "Lộ trình 7 ngày chào thành viên mới, khung câu hỏi tuần và biên bản giao lưu", "Ẩn toàn bộ tên thật, ảnh và chi tiết cá nhân trước khi đưa chia sẻ ra công khai"],
        ["Nutritionist", "Khảo sát đầu vào cho lộ trình 4–12 tuần; viết chuỗi bài gỡ ngộ nhận dinh dưỡng", "Tóm tắt nhật ký bữa ăn cả tuần thành bảng 3 điểm gọn trước buổi hẹn 15 phút", "Cấm AI tự kê đơn, chẩn bệnh hay hứa giảm cân cấp tốc; chuyên gia duyệt mọi thực đơn"]
      ]
    },
    takeaway: "Ngành nào cũng cần tách khâu tổng hợp thông tin khỏi cổng kiểm tra an toàn trước khi chạm khách hàng.",
    script: "Cả người xây cộng đồng lẫn chuyên gia dinh dưỡng đều xử lý rất nhiều dữ liệu nhạy cảm của con người. Nhờ đặt rõ cổng kiểm riêng tư và cổng an toàn sức khỏe, bạn mở rộng quy mô phục vụ mà vẫn giữ trọn uy tín."
  },
  {
    num: "11",
    chapter: "THỰC HÀNH",
    title: "Thực hành 15 phút tại chỗ: Chốt bộ 3 tệp của chính công việc bạn",
    type: "bullets",
    body: {
      items: [
        { lead: "Bước 1 · Phỏng vấn qua INTERVIEW.md", text: "Dán tệp INTERVIEW.md vào AI trả lời từng câu để tạo ngay bộ 3 tệp IDENTITY.md, ROLES.md, COORDINATION.md." },
        { lead: "Bước 2 · Khóa ROLES.md", text: "Chốt 3 việc bạn dừng tự làm tay và đặt quy tắc tách khâu rà soát độc lập trước khi xuất bản." },
        { lead: "Bước 3 · Áp dụng COORDINATION.md", text: "Chọn một quy trình chạm khách (như gửi thư mời học thử hay thực đơn) để khóa bước duyệt nguyên văn." },
        { lead: "Bước 4 · Chạy thử ngay 1 đầu việc", text: "Tải bộ 3 tệp vừa tạo về, đưa cho công cụ AI bạn đang dùng và yêu cầu chạy đủ vòng 5 bước cho việc ngày mai." }
      ]
    },
    takeaway: "Bắt đầu bằng INTERVIEW.md giúp bạn chốt trọn bộ 3 tệp Markdown chuẩn xác chỉ trong một phiên trò chuyện.",
    script: "Ngay bây giờ bạn hãy mở mục Starter Kit trên trang này, sao chép INTERVIEW.md dán vào AI trả lời từng câu để tạo ngay bộ 3 tệp IDENTITY.md, ROLES.md và COORDINATION.md cho công việc của mình."
  },
  {
    num: "12",
    chapter: "THỰC HÀNH",
    title: "Lộ trình 3 chặng áp dụng sau buổi học",
    type: "cards",
    body: {
      items: [
        { label: "Tuần 1", title: "Chạy gọn 3 tệp trên 1 quy trình", desc: "Áp dụng cho một luồng chính (tuyển sinh, bản tin tuần hoặc chăm học viên) và giữ kỷ luật rà soát trước khi gửi." },
        { label: "Tháng 1", title: "Khóa lỗi lặp vào sổ kinh nghiệm", desc: "Mỗi lỗi phải sửa tay từ 2 lần đều biến thành một dòng điều cấm hoặc mục kiểm tra cố định trước khi xuất." },
        { label: "Khi tăng khách", title: "Mở rộng từ dữ liệu thực tế", desc: "Chỉ tách thêm trợ lý hay đầu việc chuyên trách khi lượng khách tăng rõ rệt, giữ bộ máy luôn gọn nhẹ." }
      ]
    },
    takeaway: "Bắt đầu gọn với 1 quy trình tuần này, khóa chặt lỗi lặp trong tháng đầu và chỉ mở rộng khi thật sự cần.",
    script: "Đừng cố tự động hóa tất cả cùng một lúc. Tuần đầu chạy trơn 1 quy trình trên 3 tệp, tháng đầu khóa hết lỗi hay gặp vào sổ rút kinh nghiệm, và chỉ mở rộng khi lượng khách tăng lên thực sự."
  }
];
