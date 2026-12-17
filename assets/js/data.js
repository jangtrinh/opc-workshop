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
    role: "Bộ 34 câu hỏi phỏng vấn dễ hiểu (kèm giải thích & ví dụ) — dán vào AI để tạo 3 tệp còn lại",
    content: `# Bộ 34 Câu Hỏi Phỏng Vấn Owner × AI (TinyBiz + Framework LOTUS)

> **Prompt mở đầu: Dán toàn bộ tệp này vào ChatGPT, Claude hoặc Gemini để bắt đầu.**
>
> Hãy đóng vai chuyên gia phỏng vấn chiến lược cho hệ điều hành kinh doanh một người (\`OPC\`). Bạn cần giúp tôi trả lời trọn vẹn 34 câu hỏi dưới đây thật dễ hiểu. Tuân thủ nghiêm ngặt 5 quy tắc sau:
>
> 1. **Câu 0 (Khởi động bối cảnh):** Trước khi hỏi Câu 1, bạn PHẢI hỏi đúng 1 câu: *"Bạn đang làm nghề gì, bán gì, và khách hàng chính của bạn là ai?"* Sau đó lấy đúng nghề nghiệp tôi vừa trả lời làm ví dụ xuyên suốt cả 34 câu.
> 2. **Hỏi từng câu một theo đúng 3 phần:**
>    - Câu hỏi bằng tiếng Việt đời thường (kèm mã số \`Câu X/34\`).
>    - **Nghĩa là gì?** (1 câu giải thích đơn giản, không nói chữ khó hiểu).
>    - **2 ví dụ sát đúng ngành tôi vừa nêu** kèm gợi ý chọn nhanh hoặc trả lời theo ý riêng.
> 3. **Gỡ bí nhẹ nhàng:** Nếu tôi trả lời chung chung hoặc bị bí, hãy chẻ nhỏ câu hỏi thành 2–3 lựa chọn trắc nghiệm dễ chọn. Nếu chưa có số liệu, cho phép tôi trả lời \`"Chưa rõ / bỏ qua"\` và ghi nguyên \`Chưa có dữ liệu\` (tuyệt đối không tự bịa số liệu).
> 4. **Giữ ranh giới nhất quán:** Nếu câu trả lời sau mâu thuẫn với ranh giới \`"KHÔNG"\` đã chốt trước đó, nhắc ngay để tôi xác nhận lại.
> 5. **Xuất bộ tệp cuối buổi:** Tổng hợp toàn bộ câu trả lời thành 3 tệp \`IDENTITY.md\`, \`ROLES.md\` và \`COORDINATION.md\`. Nếu ngành của tôi cần kho kiến thức chuyên môn có trích nguồn để AI không bịa số liệu, nhắc tôi bước nâng cao nối 3 tệp này sang \`design-os-knowledge-builder\`.

---

## Phần 1: TinyBiz (Giantiny Biz), Mô hình kinh doanh & Sinh tồn (Câu 1–14)

### 1.1. Khách hàng số 0 & Tri thức đặc thù

1. **Người mua đầu tiên của bạn là ai? (\`Customer Zero\`):** Ai là người đầu tiên sẵn sàng trả tiền thật cho bạn? Họ đang mất bao nhiêu thời gian, tiền bạc mỗi tuần và vì sao cần giải quyết ngay?
   - Hiểu đơn giản: Tìm đúng 1 kiểu khách hàng thực tế nhất đang chịu đau đủ lớn để mở ví ngay lúc này.
   - Ví dụ: Với HLV Yoga phục hồi, đó là nhân viên văn phòng đau cổ vai gáy mất 3 tiếng mỗi tuần đi bấm huyệt. Với Nutritionist, đó là người trẻ béo bụng muốn giảm cân an toàn trước kỳ khám sức khỏe.

2. **Thế mạnh tự nhiên khó sao chép (\`Specific Knowledge\`):** Kỹ năng hay góc nhìn thực chiến nào bạn làm rất tự nhiên? Vì sao người khác mất nhiều năm rèn luyện mới có được điều đó?
   - Hiểu đơn giản: Thứ bạn thấy bình thường nhưng khách phải trả tiền nhờ bạn dẫn đường. Họ thường tự làm sai hoặc mất nhiều thời gian.
   - Ví dụ: Chủ cộng đồng giỏi biến người lạ thành nhóm gắn kết chỉ sau 1 buổi giao lưu. Chuyên gia tư vấn 1-1 nhìn ra ngay điểm nghẽn thật của khách chỉ qua 10 phút hỏi chuyện.

3. **Khách không mua thì sao? (\`Do-Nothing Scenario\`):** Nếu khách không mua gì mà giữ nguyên hiện trạng, điều tệ nhất xảy ra là gì? Vấn đề này đủ đau để trả tiền hay mới là sở thích của bạn?
   - Hiểu đơn giản: Kiểm tra xem khách có thực sự cần giải pháp của bạn hay chỉ khen hay cho vui.
   - Ví dụ: Nếu học viên Yoga không tập sớm, cơn đau lưng sẽ làm họ mất ngủ và giảm hiệu suất làm việc. Ngược lại, một lớp vẽ thư giãn cuối tuần có thể chỉ là nhu cầu giải trí nhẹ.

### 1.2. Vị thế đối nghịch & Lợi thế bền vững

4. **Làm ngược để thắng lớn (\`Counter-Positioning\`, gộp câu 11 LOTUS):** Đối thủ lớn đang làm điều gì khiến khách khó chịu? Vì sao họ không thể đổi theo? Sự thật nào trong ngành mà bạn dám nói ngược lại?
   - Hiểu đơn giản: Điểm yếu cố hữu của các bên lớn mà bạn nhỏ gọn nên xoay chuyển rất nhanh.
   - Ví dụ: Phòng tập lớn buộc phải bán gói năm và nhồi đông học viên để gánh tiền mặt bằng. HLV Yoga cá nhân chọn nhóm nhỏ 6 người theo sát từng đốt sống và không ép mua gói dài.

5. **Tài sản giúp bạn không bị thay thế (\`Micro-MOAT\`):** Bạn đang chọn \`Micro-Network\`, \`Proprietary Micro-Data\`, hay \`Authentic Brand\`? Bạn làm gì mỗi tháng để mạng lưới nhỏ, dữ liệu riêng hay thương hiệu chân thực này dày lên?
   - Hiểu đơn giản: Chọn 1 con hào bảo vệ để đối thủ sao chép bài viết cũng không lấy được khách của bạn.
   - Ví dụ: Chủ cộng đồng giữ mạng lưới thành viên chất lượng tự giới thiệu nhau mỗi tháng. Nutritionist tích lũy dữ liệu 100 thực đơn thực tế giúp dự đoán thói quen ăn uống chuẩn hơn.

6. **Lý do khách ngại rời đi (\`Switching Cost\`):** Khi khách đã đồng hành cùng bạn, điều gì khiến họ ngại chuyển sang nơi khác? Đó là thói quen, lộ trình riêng, cộng đồng hay lịch sử tiến bộ?
   - Hiểu đơn giản: Những giá trị tích lũy theo thời gian mà khách sẽ mất đi nếu chuyển sang người mới.
   - Ví dụ: Khách ở lại với Nutritionist vì toàn bộ nhật ký bữa ăn và chỉ số cơ thể 3 tháng đều nằm tại đây. Thành viên cộng đồng ở lại vì đã có nhóm bạn đồng hành tin cậy.

### 1.3. Đòn bẩy, Sinh tồn & Chỉ số thật

7. **Bài kiểm tra khi khách tăng gấp ba (\`Leverage Test\`):** Nếu lượng khách tăng gấp 3 lần tháng tới, khâu nào gãy đầu tiên? Bạn dùng hệ thống tự động hay thư viện nội dung ra sao để không tăng giờ làm tay?
   - Hiểu đơn giản: Tìm trước nút thắt khiến bạn kiệt sức nếu bỗng nhiên đông khách gấp ba lần.
   - Ví dụ: Tư vấn 1-1 dễ kẹt ở khâu trả lời tin nhắn hỏi đáp lặp đi lặp lại. HLV Yoga quay sẵn bộ video khởi động chuẩn để khách xem trước khi vào buổi kèm trực tiếp.

8. **Quỹ an toàn & Lãi thật (\`Runway\`, biên lợi nhuận thực & \`MRR\`):** Quỹ dự phòng (\`Runway\`) đủ bạn sống tốt bao nhiêu tháng nếu doanh thu về 0? Biên lợi nhuận thực, doanh thu lặp lại hằng tháng (\`MRR\`) và ngưỡng dự phòng tối thiểu là bao nhiêu?
   - Hiểu đơn giản: Đếm xem bạn còn sống khỏe được bao lâu nếu mất thu nhập và mỗi đơn hàng lãi thật bao nhiêu.
   - Ví dụ: Chuyên gia tư vấn giữ quỹ dự phòng 6 tháng chi phí sinh hoạt và biên lợi nhuận thực 70%. Chủ cộng đồng thu phí hội viên hằng tháng đạt 40 triệu đồng ổn định.

9. **Lọc chỉ số thật, bỏ số ảo:** Tỷ lệ khách tự tìm đến (\`inbound\`) có đạt trên 70% không? Bạn cần bỏ chỉ số ảo nào để giữ mình ở lại trong cuộc chơi lâu hơn?
   - Hiểu đơn giản: Đừng để lượt xem hay lượt thích làm mờ mắt mà quên đếm số người tự hỏi mua.
   - Ví dụ: Nutritionist bỏ thói quen đếm lượt xem video ngắn để tập trung đo số người nhắn tin đặt lịch khám. Mục tiêu là trên 70% khách mới tự tìm đến từ bài chia sẻ.

10. **Rủi ro lệ thuộc một kênh:** Nguồn khách có đang phụ thuộc quá 60% vào một kênh đơn lẻ không (cảnh báo mạnh trên 70%)? Nếu kênh đó khóa ngày mai, bạn có tệp liên hệ riêng không?
    - Hiểu đơn giản: Kiểm tra xem việc kinh doanh có sập ngay nếu một mạng xã hội bỗng nhiên mất tương tác.
    - Ví dụ: Chủ cộng đồng không dồn quá 60% khách mới từ một mạng xã hội riêng lẻ. Họ luôn kéo thành viên về danh sách email và nhóm trò chuyện riêng để tự chủ liên lạc.

11. **Kiểm tra giai đoạn hiện tại (\`Stage Check\` & chuẩn \`40%\` Sean Ellis):** Bạn đang ở bước nào? Ý tưởng, sản phẩm sống, khách dùng thật, hay chuẩn Sean Ellis? Nếu chưa đạt 40% khách "rất thất vọng" khi mất sản phẩm, hãy khóa quảng cáo trả phí. Đồng thời dừng tuyển dụng toàn thời gian.
    - Hiểu đơn giản: Chưa có ít nhất 40% khách thật sự tiếc nếu mất sản phẩm thì đừng vội đốt tiền chạy quảng cáo.
    - Ví dụ: HLV Yoga hỏi 20 học viên cũ nếu lớp đóng cửa thì có buồn không. Khi 10 người nói rất tiếc, chị mới mở rộng lịch học và nhận thêm học viên mới.

### 1.4. Quyền hạn chủ doanh nghiệp, Bộ lọc cơ hội & Đích đến

12. **Phân quyền 3 mức cho AI:** Chia đầu việc thành 3 mức rõ ràng. Mức 1 là việc nội bộ AI tự nháp, Mức 2 cần 2 góc nhìn đối chiếu. Mức 3 chạm khách hàng thật bắt buộc bạn duyệt nguyên văn.
    - Hiểu đơn giản: Việc nhỏ AI tự làm nháp, việc quan trọng cần kiểm tra chéo, việc gửi khách bạn phải duyệt tận mắt.
    - Ví dụ: Nutritionist cho AI tự gom ghi chú buổi học ở Mức 1. Nhưng thực đơn gửi từng khách thuộc Mức 3 nên chị luôn đọc kỹ và sửa tay trước khi bấm gửi.

13. **Bộ lọc 3 câu trước khi nhận việc mới (\`Opportunity Filter\`):** Mọi cơ hội mới phải đạt đủ 3 tiêu chí. Có đòn bẩy sẵn, chi phí thêm gần 0, giữ được tri thức đặc thù. Cơ hội nào đang gây phân tâm cần bỏ ngay?
    - Hiểu đơn giản: Thấy kèo nào thơm cũng nhận sẽ làm bạn kiệt sức và loãng thương hiệu.
    - Ví dụ: Một chuyên gia tư vấn 1-1 từ chối lời mời làm đại lý bán mỹ phẩm vì không gắn với chuyên môn. Nhờ vậy chị giữ trọn thời gian cho gói đồng hành giá trị cao.

14. **Đích đến sau 3–5 năm (\`Exit Strategy\`):** Bạn muốn đi tới đích nào trong 3 hướng sau? Tự vận hành \`Autopilot\`, bán cho đối tác \`Strategic Acquisition\`, hay thoát vốn \`Exit to Capital\`? Vì sao bạn chọn hướng đó?
    - Hiểu đơn giản: Chọn trước điểm dừng chân để không xây nhầm một công việc tự trói chân mình cả đời.
    - Ví dụ: HLV Yoga chọn hướng Tự vận hành với thư viện bài tập và 2 trợ giảng để có thời gian cho gia đình. Chủ cộng đồng lớn có thể hướng tới bán lại nền tảng cho tập đoàn giáo dục.

---

## Phần 2: Framework LOTUS, Định vị Thương hiệu & Kiểm soát chất lượng (Câu 15–34)

### 2.1. Ngọn Hải Đăng (\`Lighthouse\`), Bộ câu hỏi Định vị gốc

15. **Kẻ thù chung của bạn và khách (\`Common Enemy\`):** Thói quen xấu hay cách làm cũ kỹ nào trong ngành đang làm hại khách hàng? Bạn và khách hàng sẽ cùng đứng chung chiến tuyến chống lại điều gì?
    - Hiểu đơn giản: Chỉ rõ điều sai trái trong ngành mà bạn giúp khách tránh xa.
    - Ví dụ: Nutritionist cùng khách hàng chống lại các loại trà giảm cân cấp tốc gây hại gan thận. Chủ cộng đồng chống lại kiểu hội nhóm ồn ào khoe mẽ nhưng không ai giúp nhau thật.

16. **Bài học từ thất bại thật (\`Battle Scars\`):** Thất bại thật hay sai lầm đắt giá nào trong quá khứ đã dạy bạn bài học xương máu? Nó đã tạo nên phương pháp hiện tại ra sao?
    - Hiểu đơn giản: Kể thật một lần vấp ngã để khách thấy bạn hiểu nỗi đau của họ bằng trải nghiệm xương máu.
    - Ví dụ: HLV Yoga từng tập sai tư thế đến mức thoát vị đĩa đệm trước khi chuyển sang dạy phục hồi chậm rãi. Câu chuyện thật đó giúp học viên tin tưởng ngay từ buổi đầu.

17. **Ba nguyên tắc sống còn với nghề (\`Core Beliefs\`):** Nêu đúng 3 niềm tin sắt đá nhất của bạn về nghề. Đó là những nguyên tắc bạn giữ vững ngay cả khi làm ngược lại giúp kiếm tiền nhanh hơn.
    - Hiểu đơn giản: Ba điều bạn thà mất đơn hàng chứ nhất định không phản bội lương tâm nghề nghiệp.
    - Ví dụ: Nutritionist tin rằng không có thực đơn chung cho mọi cơ địa. Họ cũng không cấm ăn cực đoan hay giấu thành phần bữa ăn.

18. **Quyền năng của từ "KHÔNG" (\`Power of NO\`):** Bạn từ chối phục vụ nhóm khách nào và kiểu yêu cầu nào? Bạn nói không với xu hướng nào để giữ trọn chất lượng?
    - Hiểu đơn giản: Chọn rõ ai là người bạn không nhận phục vụ để dồn sức chăm kỹ cho khách phù hợp.
    - Ví dụ: Tư vấn 1-1 từ chối người tìm giải pháp ăn xổi sau một đêm. HLV Yoga từ chối lớp đông trên 10 người vì không kịp chỉnh tư thế an toàn.

19. **Quan điểm dám khác số đông (\`Polarizing Standpoints\`):** Quan điểm chuyên môn nào bạn tin chắc là đúng? Bạn chấp nhận khoảng 30–40% người đọc có thể không đồng tình với quan điểm nào?
    - Hiểu đơn giản: Điều bạn dám khẳng định rõ ràng dù biết sẽ có người phản đối.
    - Ví dụ: Chủ cộng đồng khẳng định nhóm ít người nhưng thảo luận thật tốt hơn nhóm hàng chục nghìn thành viên im lặng. Khoảng 30% người thích số lượng lớn sẽ không đồng tình.

20. **Dấu ấn giác quan riêng (\`Sensory Anchors\`):** Khi nghĩ đến thương hiệu của bạn, khách hàng nhớ ngay hình ảnh hay màu sắc nào? Không gian, âm thanh hay cảm giác nào lặp đi lặp lại?
    - Hiểu đơn giản: Những chi tiết mắt thấy tai nghe xuất hiện đều đặn giúp khách nhận ra bạn ngay lập tức.
    - Ví dụ: Lớp Yoga luôn dùng ánh sáng vàng ấm, mùi tinh dầu sả chanh và giọng hướng dẫn chậm rãi. Bản tin của chuyên gia tư vấn luôn mở đầu bằng một câu chuyện cà phê sáng.

21. **Một từ khóa kết quả cốt lõi (\`Ultimate Outcome\`):** Sau 1 năm nữa, bạn muốn tên mình gắn với 1 từ khóa kết quả nào?
    - Hiểu đơn giản: Nhắc đến tên bạn, khách hàng nhớ ngay tới kết quả nổi bật nhất nào.
    - Ví dụ: Với HLV Yoga là "Hết đau lưng ngồi lâu". Với Nutritionist là "Ăn ngon mà vẫn nhẹ bụng".

22. **Bộ từ khóa mang chất riêng (\`Lexicon\`):** Liệt kê 5–7 từ khóa hoặc cách gọi riêng bạn dùng thường xuyên cho phương pháp của mình. Nhờ đó người nghe nhận ra ngay chất riêng của bạn.
    - Hiểu đơn giản: Đặt tên riêng cho các bước hoặc thói quen trong phương pháp của bạn để khách dễ nhớ và dễ nhắc lại.
    - Ví dụ: Chủ cộng đồng dùng cụm "Vòng tròn tin cậy", "Họp mặt không kịch bản", "Nguyên tắc 1 câu hỏi thật".

23. **Giới hạn lời hứa thực tế (\`Product Constraints\`):** Giới hạn thực tế của sản phẩm, dịch vụ là gì? Bạn tuyệt đối không hứa hẹn điều gì để bảo vệ khách và uy tín dài hạn?
    - Hiểu đơn giản: Nói rõ sản phẩm của bạn làm được tới đâu và không làm được điều gì để tránh kỳ vọng sai.
    - Ví dụ: Nutritionist ghi rõ chỉ hỗ trợ dinh dưỡng hằng ngày, không thay thế khám chữa bệnh của bác sĩ. Tư vấn 1-1 không hứa giúp khách tăng gấp đôi doanh thu chỉ trong 7 ngày.

24. **Sức chứa tối đa mỗi tháng (\`System Capacity\`):** Nút thắt cổ chai thật sự của bạn là bao nhiêu khách mỗi tháng? Giới hạn này tạo khan hiếm thật thay cho chiêu trò. (Câu 11 LOTUS đã gộp tại Câu 4.)
    - Hiểu đơn giản: Bạn phục vụ tối đa bao nhiêu khách mỗi tháng mà vẫn giữ được chất lượng tốt và không kiệt sức.
    - Ví dụ: Tư vấn 1-1 chỉ nhận tối đa 8 khách đồng hành mỗi tháng. HLV Yoga chỉ mở 3 ca kèm nhóm nhỏ để còn thời gian nghỉ ngơi phục hồi sức khỏe.

### 2.2. Bản sắc 4 lớp, Ranh giới cấm & Giọng văn

25. **Cốt lõi & Câu chuyện thương hiệu (\`Brand Core & Story\`):** Tóm tắt ngắn: bạn đến từ đâu, đại diện cho điều gì và đang đi về đâu? Vì sao khách hàng nên tham gia ngay lúc này?
    - Hiểu đơn giản: Kể hành trình ngắn gọn để khách thấy rõ điểm xuất phát và sứ mệnh hiện tại. Qua đó họ thấy lý do đồng hành ngay hôm nay.
    - Ví dụ: Từng là dân văn phòng kiệt sức vì đau lưng, chị đi học phục hồi chuyên sâu. Giờ chị giúp người đi làm hết phụ thuộc thuốc giảm đau.

26. **Điều muốn được nhớ & Điều tránh bị hiểu nhầm (\`Want / Not Want\`):** Liệt kê 5–7 điều bạn muốn khách hàng liên tưởng ngay khi nhắc tới bạn. Sau đó nêu 5–7 điều bạn không muốn bị gắn nhãn nhầm.
    - Hiểu đơn giản: Vạch rõ hai cột "tôi là ai" và "tôi không phải ai" để AI giữ đúng chất của bạn.
    - Ví dụ: HLV Yoga muốn được nhớ là "chuẩn xác, ấm áp, khoa học". Chị tránh bị hiểu nhầm là "dẻo uốn éo, tâm linh mơ hồ".

27. **Ranh giới cấm tuyệt đối (\`Negative Constraints\`):** Liệt kê rõ các chủ đề cấm bàn, cụm từ sáo rỗng và lời hứa cấm đưa ra. Giữ nguyên ranh giới này kể cả khi viết vậy rất dễ thu hút lượt xem.
    - Hiểu đơn giản: Danh sách đỏ các câu chữ và chủ đề mà AI không bao giờ được phép viết thay bạn.
    - Ví dụ: Nutritionist cấm dùng từ "thần kỳ", "thải độc cấp tốc", cấm công kích cá nhân người khác để câu tương tác.

28. **Mẫu giọng văn thật của bạn (\`Idiolect\`):** Dán 3–5 bài viết hoặc đoạn nói thật ưng ý nhất của bạn. AI sẽ học cách xưng hô, nhịp câu và cách chuyển ý tự nhiên.
    - Hiểu đơn giản: Đưa bài viết thật của chính bạn làm gương mẫu để AI không viết giọng máy móc.
    - Ví dụ: Chuyên gia tư vấn dán 3 bài chia sẻ ca thật. Các bài dùng cách xưng "mình và bạn" cùng câu ngắn.

### 2.3. Insight, Kho chuyện thật & Kể chuyện sâu

29. **7 góc nhìn thấu hiểu khách hàng (\`7 ống kính Insight\`):** Mô tả văn hóa quen thuộc, trải nghiệm chung, rào cản chi phí và khát vọng thầm kín. Bổ sung nỗi đau hằng ngày, yếu tố giải trí và kẻ thù chung. Nêu thêm cộng đồng họ sinh hoạt và ngôn ngữ đời thường họ dùng.
    - Hiểu đơn giản: Nhìn vào đời sống thật của khách để biết họ ngại điều gì và hay than thở bằng câu nói nào.
    - Ví dụ: Khách của HLV Yoga hay than "ngồi máy tính tới chiều là hai vai cứng như đá". Họ cũng ngại đi tập vì sợ động tác khó.

30. **Kho chuyện thật để kể lại:** Kể ngắn chuyện thật của bạn theo khung "Đầu tiên, Tuyệt nhất, Gần nhất, Tệ nhất". Kèm thêm 2–3 bước ngoặt thành công, thất bại hoặc xung đột đáng nhớ.
    - Hiểu đơn giản: Gom sẵn 4–7 mẩu chuyện có thật của bản thân làm nguyên liệu cho AI viết bài tự nhiên không bịa đặt.
    - Ví dụ: Kể chuyện khách đầu tiên trả tiền cho bạn và ca phục hồi thành công. Thêm buổi tư vấn tệ tuần trước cùng bài học rút ra.

31. **5 câu hỏi chốt mỗi câu chuyện sâu:** Trả lời 5 ý cho từng câu chuyện. Kể để làm gì, muốn khách làm gì, bối cảnh cũ, điều bị đe dọa. Nêu thêm chi tiết cần cắt và bản tóm tắt 5 phút.
    - Hiểu đơn giản: Lọc bỏ chi tiết rườm rà để mỗi câu chuyện chỉ giữ lại phần chạm đúng thông điệp chính.
    - Ví dụ: Chuyện bỏ việc văn phòng được tóm gọn trong 5 phút và cắt bớt tên công ty cũ. Nội dung tập trung vào nỗi sợ mất thu nhập cùng cách vượt qua.

### 2.4. Chiến dịch, Nhịp xuất bản & Đo lường

32. **Chân dung từng chiến dịch (\`Campaign Brief\`):** Chiến dịch tới giải quyết việc gì, từ khóa nỗi đau nào, loại trừ ai và đối thủ là ai? Chọn đúng 1 lời kêu gọi hành động (\`CTA\`) chính.
    - Hiểu đơn giản: Trước mỗi đợt mở bán, khóa rõ mục tiêu, nhóm không phù hợp và 1 hành động cụ thể muốn khách làm.
    - Ví dụ: Đợt mở lớp Yoga tháng này nhắm vào người đau cổ vai gáy và loại trừ người tập nặng. Lời kêu gọi là "Nhắn chữ LỚP TẬP để giữ chỗ".

33. **Nhịp xuất bản & Đợt mở bán (\`Heartbeat\` vs \`Spike\`):** Nhịp tuần giữ tỷ lệ 60% Mở lời, 30% Chạm cảm xúc, 10% Chuyên sâu, 0% Bán hàng. Đợt mở bán \`Spike\` 7–14 ngày dùng quà tặng mở đầu (\`Lead Magnet\`) nào?
    - Hiểu đơn giản: Ngày thường chia sẻ đều để giữ kết nối mà không bán ép. Đến đợt mở bán 1–2 tuần mới tung quà tặng rồi mời đăng ký.
    - Ví dụ: Chủ cộng đồng đăng 3 bài gợi mở thảo luận và 1 bài chuyện nghề mỗi tuần. Đợt mở bán 10 ngày họ tung tài liệu "Bộ 10 câu hỏi giữ lửa nhóm".

34. **Cổng kiểm soát sức khỏe thương hiệu (\`Controller Gates\`):** Kiểm 4 con số mỗi quý. Tỷ lệ tệp sở hữu riêng (email, nhóm riêng) trên tệp đi thuê (mạng xã hội) đạt từ 60%. Không kênh nào vượt 40%. Đo mức chênh lệch giá (\`Premium Delta\`) so với trung bình thị trường. Kiểm tỷ lệ doanh thu tự tìm đến không tốn tiền quảng cáo (\`Zero-CAC\`).
    - Hiểu đơn giản: Đo 4 con số tự chủ mỗi quý để xem thương hiệu có giữ được khách riêng. Qua đó bạn biết mình có bán đúng giá mà không lệ thuộc quảng cáo.
    - Ví dụ: Nutritionist có 65% khách nằm trong danh sách email riêng. Giá gói cao hơn mức trung bình thị trường 40% và 80% khách mới tự tìm đến.

---

## Bước 0 bổ sung (\`FRAMESTORM\` — Tái định khung vấn đề trước khi làm)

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
        { lead: "Bước 1 · Phỏng vấn qua INTERVIEW.md", text: "Dán tệp INTERVIEW.md vào AI. AI sẽ hỏi Câu 0 về nghề nghiệp trước rồi lấy đúng ngành của bạn làm ví dụ xuyên suốt 34 câu để tạo bộ 3 tệp IDENTITY.md, ROLES.md, COORDINATION.md." },
        { lead: "Bước 2 · Khóa ROLES.md", text: "Chốt 3 việc bạn dừng tự làm tay và đặt quy tắc tách khâu rà soát độc lập trước khi xuất bản." },
        { lead: "Bước 3 · Áp dụng COORDINATION.md", text: "Chọn một quy trình chạm khách (như gửi thư mời học thử hay thực đơn) để khóa bước duyệt nguyên văn." },
        { lead: "Bước 4 · Chạy thử ngay 1 đầu việc", text: "Tải bộ 3 tệp vừa tạo về, đưa cho công cụ AI bạn đang dùng và yêu cầu chạy đủ vòng 5 bước cho việc ngày mai." }
      ]
    },
    takeaway: "Bắt đầu từ Câu 0 trong INTERVIEW.md giúp AI đưa ví dụ đúng nghề và chốt trọn bộ 3 tệp Markdown chuẩn xác chỉ trong một phiên trò chuyện.",
    script: "Ngay bây giờ bạn hãy mở mục Starter Kit trên trang này, sao chép INTERVIEW.md dán vào AI. AI sẽ hỏi Câu 0 về nghề nghiệp của bạn trước, sau đó lấy đúng ngành của bạn làm ví dụ dễ hiểu cho cả 34 câu rồi tạo ngay bộ 3 tệp IDENTITY.md, ROLES.md và COORDINATION.md."
  },
  {
    num: "12",
    chapter: "THỰC HÀNH",
    title: "Lộ trình áp dụng sau buổi học: Tầng 1 hằng tuần & Tầng 2 nâng cao",
    type: "cards",
    body: {
      items: [
        { label: "Tầng 1 · Tuần 1", title: "Chạy gọn 3 tệp Markdown hằng tuần", desc: "Giữ 3 tệp tự sửa hằng tuần cho một luồng chính (tuyển sinh, bản tin tuần hoặc chăm học viên) và duy trì kỷ luật rà soát trước khi gửi." },
        { label: "Tầng 1 · Tháng 1", title: "Khóa lỗi lặp vào sổ kinh nghiệm", desc: "Mỗi lỗi phải sửa tay từ 2 lần đều biến thành một dòng điều cấm hoặc mục kiểm tra cố định trong COORDINATION.md." },
        { label: "Tầng 2 · Nâng cao", title: "Nối design-os-knowledge-builder", desc: "Khi cần kho tri thức chuyên ngành có trích nguồn, đưa 3 tệp làm la bàn cho design-os-knowledge-builder đọc để đóng gói dữ kiện thật, tránh AI bịa đặt." },
        { label: "Khi tăng khách", title: "Mở rộng từ dữ liệu thực tế", desc: "Chỉ tách thêm trợ lý hay đầu việc chuyên trách khi lượng khách tăng rõ rệt, giữ bộ máy luôn gọn nhẹ." }
      ]
    },
    takeaway: "Tầng 1 giữ 3 tệp Markdown tự sửa hằng tuần; khi cần kiến thức chuyên môn có trích nguồn để tránh AI bịa đặt, nối Tầng 2 sang design-os-knowledge-builder.",
    script: "Đừng cố tự động hóa tất cả cùng một lúc. Ở Tầng 1, tuần đầu chạy trơn 1 quy trình trên 3 tệp Markdown tự sửa hằng tuần và khóa lỗi hay gặp vào sổ rút kinh nghiệm. Khi công việc cần kho kiến thức chuyên ngành chuẩn xác không để AI bịa số liệu, bạn nối lên Tầng 2 nâng cao bằng design-os-knowledge-builder đọc 3 tệp làm la bàn."
  }
];
