export const REAL_CASES = [
  {
    id: "case-1",
    tab: "Case 1 · 34 Thread Figma",
    tag: "23–29/10/2026 · Quản lý theo đợt",
    headline: "1 PO điều phối AI Design Agent xử lý 34 thread Figma trong 1 ngày với 29 tin nhắn ngắn",
    metrics: [
      { value: "34", label: "Thread Figma hoàn thành trong 1 ngày" },
      { value: "29", label: "Tin nhắn điều phối từ PO" },
      { value: "42", label: "Câu trắc nghiệm có sẵn đề xuất gửi PO" },
      { value: "24", label: "Lần giao subagent xử lý độc lập" }
    ],
    flow: [
      "PO không tự sửa từng khung hình trong Figma; chỉ giao đặc tả đầu vào và tiêu chí đạt cho từng đợt.",
      "Maker xử lý trọn gói trên không gian làm việc riêng rồi trả bằng chứng ảnh chụp từng trạng thái.",
      "Checker chạy độc lập 12/12 bài kiểm tra sau lần sửa cuối và bắt được 2 trường hợp Maker tự báo đạt nhầm.",
      "Mọi lỗi lặp lại đều được chuyển ngay thành quy tắc mới trước khi mở đợt làm việc tiếp theo."
    ],
    lesson: "Sức mạnh của OPC nằm ở điều phối theo đợt và cổng Checker độc lập, không phải ở việc Founder ngồi gõ hàng trăm lệnh chat nối đuôi."
  },
  {
    id: "case-2",
    tab: "Case 2 · Lộ mã Facebook (30/10)",
    tag: "30/10/2026 · Kiểm tra tệp xuất cuối",
    headline: "Kiểm tra bản nháp Markdown thay vì tệp .txt xuất cuối khiến chuỗi {role=diagram...} lọt lên bài đăng Facebook",
    metrics: [
      { value: "30/10", label: "Ngày xảy ra sự cố lộ thẻ cấu hình thô" },
      { value: "SHA-256", label: "Mã đối chiếu đúng tệp xuất cuối" },
      { value: "0", label: "Ký tự thẻ nội bộ được phép lọt sau khi đặt cổng" },
      { value: "100%", label: "Bắt buộc kiểm tra trên đúng tệp gửi ra ngoài" }
    ],
    flow: [
      "Hệ thống chỉ quét lỗi trên tệp Markdown nháp, bỏ qua bước chuyển đổi sang tệp .txt chuẩn bị đăng.",
      "Khi xuất bản thật, chuỗi đánh dấu {role=diagram...} còn sót lại hiển thị nguyên văn trước người đọc.",
      "Khắc phục vĩnh viễn: khóa SHA-256 và chạy bộ quét từ cấm trực tiếp trên đúng tệp .txt xuất cuối."
    ],
    lesson: "Không bao giờ nghiệm thu bản nháp rồi tin kết quả cuối. Cổng kiểm tra phải chạy trên chính tệp chạm mắt người dùng."
  },
  {
    id: "case-3",
    tab: "Case 3 · Đăng trùng Threads #15 (03/11)",
    tag: "03/11/2026 · Chống gửi trùng sau Timeout",
    headline: "Bình luận #15 bị đăng trùng hai lần trên Threads vì bấm chạy lại ngay sau lỗi timeout mạng",
    metrics: [
      { value: "2x", label: "Số lần bình luận #15 xuất hiện công khai" },
      { value: ">= 60s", label: "Thời gian chờ bắt buộc trước khi kiểm tra lại" },
      { value: "1", label: "Lần xác minh đích thực tế trước khi gửi lại" },
      { value: "<= 5p", label: "Tuổi tối đa của ảnh kiểm tra trang đích" }
    ],
    flow: [
      "Yêu cầu đăng bình luận đã tới máy chủ Threads nhưng phản hồi trả về bị ngắt do hết thời gian chờ.",
      "Cơ chế tự thử lại lập tức bắn thêm một lượt nữa, tạo ra hai bình luận giống hệt nhau ở mục #15.",
      "Quy tắc mới: hễ lệnh ra ngoài gặp timeout phải đợi tối thiểu 60 giây, mở đích kiểm tra xác nhận chưa có mới chạy lại."
    ],
    lesson: "Timeout không đồng nghĩa với thất bại. Mọi thao tác chạm thế giới thật phải có khóa chống gửi trùng và bước xác minh đích."
  }
];

export const STARTER_KIT_FILES = [
  {
    id: "IDENTITY.md",
    role: "Thẻ bản sắc, chuẩn tham chiếu thẩm mỹ & danh sách điều cấm",
    content: `# Thẻ Bản Sắc & Hàng Rào Chất Lượng (\`IDENTITY.md\`)

> Điền thay thế phần trong dấu \`<...>\` bằng thực tế của chính bạn trước khi chạy dự án. Đây là thước đo cho \`Authenticity Gate\`.

## 1. Tôi là ai & Tôi xây gì
- **Chủ dự án:** \`<Tên của bạn — vai trò chính>\`
- **Bài toán gốc đang giải (1 câu):** \`<Sản phẩm hoặc hệ thống tôi đang dựng là gì, và nó giải quyết đúng nỗi đau nào chính tôi tự trải qua?>\`

## 2. Giọng nói & Phong cách
- **Ngôn ngữ chính:** \`<Ví dụ: Tiếng Việt ngắn gọn, giữ nguyên thuật ngữ kỹ thuật phổ biến>\`
- **Nhịp câu & ngôi xưng:** \`<Ví dụ: Ngôi thứ nhất "Tôi", câu ngắn dưới 22 chữ, đi thẳng vào ví dụ trước rồi mới rút ra quy tắc>\`
- **Chuẩn tham chiếu (3–5 sản phẩm/tác giả bạn lấy làm mốc so kè):**
  1. \`<Mốc 1 — điểm cụ thể đạt chuẩn để so sánh>\`
  2. \`<Mốc 2 — điểm cụ thể đạt chuẩn để so sánh>\`
  3. \`<Mốc 3 — điểm cụ thể đạt chuẩn để so sánh>\`
- **Câu hỏi cổng thẩm mỹ (\`Taste Gate\`):** \`<Đặt đầu ra cạnh 3–5 mốc trên: vì sao bản này chưa đạt 10/10?>\`

## 3. Niềm tin cốt lõi (3 câu)
1. \`<Niềm tin 1: Ví dụ — Chất lượng giao diện do chính người dùng nhìn thấy quan trọng hơn số lượng tính năng>\`
2. \`<Niềm tin 2>\`
3. \`<Niềm tin 3>\`

## 4. Điều tuyệt đối CẤM (Anti-Slop List — tối thiểu 3 mục cụ thể)
- **Từ ngữ & kiểu mở bài bị cấm:** \`<Ví dụ: "Trong kỷ nguyên AI bùng nổ...", "Không chỉ X mà còn Y", khẩu hiệu sáo rỗng thiếu số liệu>\`
- **Lỗi trình bày bị cấm:** \`<Ví dụ: Dùng màu tím mặc định, chữ chú thích dài dòng, chưa kiểm tra trên màn hình di động 375px>\`
- **Hành vi bị cấm:** \`<Ví dụ: Bịa số liệu chưa kiểm chứng, hứa hẹn kết quả không có nguồn chứng minh>\``
  },
  {
    id: "ROLES.md",
    role: "Hợp đồng 3 vai tối thiểu: Founder, Maker và Checker tách biệt",
    content: `# Hợp Đồng 3 Vai Tối Thiểu (\`ROLES.md\`)

> Chặng 1 chỉ cần đúng 3 vai này. Chừng nào khối lượng công việc lặp lại đủ lớn mới tách thêm vai chuyên trách.

## 1. Founder (Bạn — System Architect)
- **Nhiệm vụ:** Đặt hướng đi, giữ tiêu chuẩn trong \`IDENTITY.md\`, trả lời câu hỏi thiết kế, và phê duyệt các hành động không thể đảo ngược.
- **Không làm:** Không tự ngồi sửa từng lỗi vặt trong chat, không tự chấm bài theo cảm tính, không viết nháp thủ công những việc có thể giao cho Maker.

## 2. Maker (Phiên AI hoặc người thực thi)
- **Nhiệm vụ:** Đọc \`IDENTITY.md\`, \`PRINCIPLES.md\` và bản đặc tả trước khi làm; tạo bản nháp, mã nguồn, thiết kế hoặc nội dung trên vùng làm việc riêng.
- **Bị cấm làm:**
  - Không được tự chấm bài của chính mình là "đạt".
  - Không được tự ý đăng bài, gửi email, gộp nhánh chính, xóa dữ liệu gốc hoặc chi tiền.
  - Không được bỏ qua bước kiểm tra nếu thấy một công cụ báo lỗi.

## 3. Checker (Phiên AI tách biệt hoàn toàn hoặc người kiểm chứng)
- **Nhiệm vụ:** Chạy kiểm tra độc lập sau lần chỉnh sửa cuối cùng của Maker; đối chiếu với \`IDENTITY.md\` và tiêu chí nghiệm thu; thu bằng chứng thật (ảnh chụp, kết quả chạy test, log đối chiếu).
- **Bị cấm làm:**
  - Không được tự sửa sản phẩm mình vừa chấm (phát hiện lỗi thì trả lại Maker sửa, rồi Checker chạy lại từ đầu).
  - Không được chấp nhận câu "Maker đã xác nhận đạt" thay cho bằng chứng thật.`
  },
  {
    id: "COORDINATION.md",
    role: "Vòng chạy chuẩn, ma trận tự chủ 3 mức & cổng chống lặp lỗi",
    content: `# Quy Tắc Điều Phối & Vòng Học Hỏi (\`COORDINATION.md\`)

## 1. Vòng chạy chuẩn cho 1 đầu việc
\`Nhận việc (FRAME) -> Tiêu chí đạt (ACCEPTANCE) -> Giao Maker làm -> Checker kiểm tra độc lập -> Bằng chứng (VISUAL PROOF) -> Founder duyệt nếu chạm bên ngoài\`

## 2. Tự chủ theo rủi ro
| Mức độ | Quyền tự chạy | Ví dụ |
|---|---|---|
| **Nội bộ, đảo ngược được** | Maker tự chạy rồi báo kết quả | Đọc tài liệu, lên đặc tả, sửa file nháp, chạy test cục bộ |
| **Thay đổi lớn, khó quay đầu** | Cần góp ý từ ít nhất 2 góc nhìn / vai khác | Đổi cấu trúc thư mục gốc, đổi thông điệp định vị chính |
| **Chạm thế giới thật** | **Dừng lại, chờ chữ duyệt nguyên văn đúng đối tượng từ Founder** | Đăng bài, gửi email hàng loạt, gộp nhánh chính \`PR #N\`, xóa dữ liệu, chi tiền |

## 3. Cổng kiểm tra trước khi xuất & Quy tắc chạy lại
- **Kiểm tra file xuất cuối:** Không kiểm tra trên bản nháp rồi tin luôn; phải kiểm tra đúng tệp văn bản/sản phẩm sẽ gửi ra ngoài để loại sạch ký tự thừa, thẻ đánh dấu và từ cấm trong \`IDENTITY.md\`.
- **Chống gửi trùng (\`Idempotency\`):** Nếu lệnh gửi ra ngoài báo lỗi mạng hoặc \`timeout\`, **cấm bấm chạy lại ngay**. Phải đợi tối thiểu 60 giây, mở đích kiểm tra xác nhận chắc chắn chưa xuất hiện mới được gửi lại.

## 4. Tiêu chuẩn bằng chứng & Trạng thái báo cáo
Mọi báo cáo gửi Founder phải dùng đúng 1 trong 4 nhãn:
- \`DONE\`: Đã kiểm chứng sau lần sửa cuối kèm ảnh/log thật.
- \`DONE_WITH_CONCERNS\`: Đã kiểm chứng nhưng còn rủi ro liệt kê rõ.
- \`BLOCKED\`: Dừng sau tối đa 3 lần thử không qua cổng; nêu rõ thứ cần gỡ.
- \`NEEDS_CONTEXT\`: Thiếu dữ kiện từ Founder; hỏi kèm 1 phương án đề xuất sẵn.

## 5. Vòng học hỏi (\`Learning Log\`)
Mỗi lần Founder bác bỏ kết quả hoặc phải sửa tay từ 2 lần trở lên, ghi 1 dòng vào bảng dưới đây và biến nó thành một quy tắc kiểm tra mới:

| Ngày | Lỗi thực tế vừa gặp | Quy tắc mới / Cổng chặn thêm vào | Đã kiểm chứng chặn được chưa? |
|---|---|---|---|
| \`<YYYY-MM-DD>\` | \`<Ví dụ: AI viết mở bài sáo rỗng>\` | \`<Ví dụ: Thêm 3 cụm từ cấm vào IDENTITY.md>\` | \`<Chưa / Đã kiểm>\` |`
  }
];

export const SLIDES = [
  {
    num: "01",
    chapter: "MỞ ĐẦU",
    title: "Từ chat AI cảm tính đến hệ điều hành một người.",
    type: "title",
    body: {
      subtitle: "Chuyển từ thói quen gõ nhắc việc rời rạc sang vận hành One-Person Company có cấu trúc, bằng chứng và cổng kiểm soát rõ ràng.",
      meta: ["3 chặng cốt lõi", "12 slide giảng dạy", "Starter Kit 3 tệp Markdown"]
    },
    takeaway: "AI không thiếu thông minh; thứ thiếu là hệ điều hành giữ chuẩn khi quy mô việc tăng lên.",
    script: "Mở đầu thẳng vào câu hỏi: bạn đang tự tay gõ từng câu nhắc cho AI hay đang vận hành một dây chuyền có luật rõ ràng? Trong buổi này, chúng ta đi qua đúng 3 chặng: vì sao cách chat cũ gãy, lối tư duy System Architect và bộ Starter Kit 3 tệp mang về chạy ngay."
  },
  {
    num: "02",
    chapter: "TẠI SAO CẦN",
    title: "Soi gương nhanh: Bạn đang dùng AI hay vận hành OPC?",
    type: "table",
    body: {
      headers: ["Tình huống quen thuộc", "Dùng AI rời rạc", "Hệ điều hành OPC"],
      rows: [
        ["Mở một phiên làm việc mới", "Gõ lại bối cảnh, giọng văn và điều cấm từ đầu", "AI tự đọc sẵn IDENTITY.md và ROLES.md"],
        ["Nghiệm thu kết quả trả về", "Đọc lướt rồi tin lời AI tự nhận xét đạt chuẩn", "Checker tách biệt kiểm chứng bằng ảnh và log thật"],
        ["Gặp lại lỗi cũ từng sửa", "Nhắc lại bằng lời trong khung chat rồi hy vọng nhớ", "Đóng gói thành cổng kiểm tra cố định trên tệp"]
      ]
    },
    takeaway: "Khác biệt nằm ở chỗ quy tắc sống trên tệp và có người kiểm độc lập, không nằm ở độ dài câu lệnh.",
    script: "Hãy tự đối chiếu nhanh 3 dòng này. Nếu mỗi tuần bạn vẫn phải gõ lại cùng một lời dặn, hoặc chính bạn là người sửa tay phần AI viết dở, bạn mới đang dùng AI làm trợ lý vặt chứ chưa có hệ điều hành OPC."
  },
  {
    num: "03",
    chapter: "TẠI SAO CẦN",
    title: "Bốn điểm gãy khi dùng AI rời rạc",
    type: "cards",
    body: {
      items: [
        { label: "01 · Nút thắt Founder", title: "Đốt 75% hạn mức bot tuần", desc: "Founder tự gõ lệnh vặt và tự sửa tay từng lỗi nhỏ khiến chi phí bot tăng vọt mà đầu ra vẫn chậm." },
        { label: "02 · Tự chấm tự qua", title: "Ảo giác đạt chuẩn", desc: "Cùng một phiên vừa làm vừa tự khen đạt khiến sai sót cấu trúc và lỗi trình bày lọt thẳng ra ngoài." },
        { label: "03 · Trượt ngữ cảnh", title: "Mất gu khi đổi phiên", desc: "Cuộc trò chuyện dài hoặc đổi công cụ mới làm rơi sạch chuẩn thẩm mỹ và danh sách từ cấm ban đầu." },
        { label: "04 · Lặp lỗi mù", title: "Sự cố cũ tái diễn", desc: "Chỉ nhắc miệng trong chat thay vì khóa thành luật kiểm tra nên tuần sau lại vấp đúng vết xe cũ." }
      ]
    },
    takeaway: "Khi việc lặp lại đủ nhiều, bốn điểm gãy này biến Founder thành người làm thuê cho chính công cụ AI.",
    script: "Con số 75% hạn mức bot hằng tuần đến từ nhật ký vận hành thật khi Founder sa đà điều chỉnh từng chi tiết nhỏ trong chat. Càng chat nhiều, ngữ cảnh càng loãng và lỗi càng dễ lặp lại."
  },
  {
    num: "04",
    chapter: "TẠI SAO CẦN",
    title: "Chợ chat hỏi-đáp vs Hệ điều hành OPC",
    type: "table",
    body: {
      headers: ["Trục so sánh", "Chợ chat hỏi-đáp", "Hệ điều hành OPC"],
      rows: [
        ["Vai trò của Founder", "Thợ gõ nhắc việc và tự sửa tay", "System Architect đặt hướng & duyệt điểm chốt"],
        ["Nơi lưu quy tắc", "Trôi tuột theo từng đoạn hội thoại", "Nằm cố định trên tệp Markdown thuần"],
        ["Cơ chế kiểm soát", "Một phiên AI tự viết rồi tự khen", "Tách bạch Maker != Checker kèm bằng chứng"],
        ["Thao tác chạm bên ngoài", "Dễ gửi nhầm hoặc bắn trùng khi lag", "Duyệt nguyên văn & khóa chống gửi trùng"]
      ]
    },
    takeaway: "Chuyển từ hỏi-đáp sang OPC là chuyển từ trí nhớ ngắn hạn của chat sang luật cố định trên tệp.",
    script: "Bảng đối chiếu 4 dòng này là xương sống của toàn bộ phương pháp. Chỉ cần đổi nơi lưu luật từ khung chat sang tệp Markdown và tách riêng người kiểm tra, chất lượng đầu ra ổn định lên trông thấy."
  },
  {
    num: "05",
    chapter: "LỐI TƯ DUY",
    title: "Vai trò System Architect — Founder chỉ giữ đúng 3 việc",
    type: "bullets",
    body: {
      items: [
        { lead: "1. Đặt bản sắc & giới hạn chất lượng", text: "Xác định rõ bạn là ai, bài toán gốc, 3–5 mốc thẩm mỹ và những điều tuyệt đối cấm trong IDENTITY.md." },
        { lead: "2. Chốt tiêu chí đạt trước khi giao việc", text: "Định nghĩa rõ đầu ra phải chạy được thế nào và vượt qua cổng kiểm tra nào thay vì mô tả mơ hồ." },
        { lead: "3. Duyệt các điểm chạm thế giới thật", text: "Chỉ Founder mới được bấm duyệt những hành động không thể đảo ngược như đăng bài, gửi thư hay gộp mã." }
      ]
    },
    takeaway: "Founder càng ít sửa tay lỗi vặt, hệ thống càng buộc phải tự hoàn thiện quy tắc kiểm tra.",
    script: "Nhiều người ngại giao việc cho AI vì sợ chất lượng kém, nên cuối cùng lại tự ngồi viết lại. Cách đúng là giữ đúng 3 việc kiến trúc này và đẩy toàn bộ khâu thực thi sang Maker."
  },
  {
    num: "06",
    chapter: "LỐI TƯ DUY",
    title: "Tháp nguyên tắc 4 tầng & IDENTITY.md (chỉ siết chặt, cấm nới lỏng)",
    type: "cards",
    body: {
      items: [
        { label: "Tầng 1 · Company", title: "Bản sắc & ranh giới gốc", desc: "Giọng nói, chuẩn thẩm mỹ tham chiếu và danh sách từ cấm áp dụng xuyên suốt mọi dự án." },
        { label: "Tầng 2 · Project", title: "Ràng buộc từng sản phẩm", desc: "Bảng màu, phông chữ, tiêu chí kiểm tra tự động và quy ước riêng của sản phẩm đang làm." },
        { label: "Tầng 3 · Role", title: "Hợp đồng quyền hạn", desc: "Ranh giới rõ ràng việc gì Maker được tự chạy, việc gì Checker kiểm và việc gì chờ Founder." },
        { label: "Tầng 4 · Task", title: "Đầu việc cụ thể", desc: "Tầng dưới chỉ được phép bổ sung ràng buộc chặt hơn, tuyệt đối cấm nới lỏng quy tắc tầng trên." }
      ]
    },
    takeaway: "Tầng dưới chỉ được siết chặt thêm tiêu chuẩn, không bao giờ được xin miễn luật của tầng trên.",
    script: "Nguyên tắc một chiều giúp hệ thống không bị mục từ bên trong. Nếu một đầu việc vội đòi bỏ qua bước kiểm tra di động hoặc dùng màu cấm trong IDENTITY.md, hệ thống tự động từ chối ngay."
  },
  {
    num: "07",
    chapter: "LỐI TƯ DUY",
    title: "Tách Maker != Checker & Tự chủ 3 mức theo rủi ro đảo ngược",
    type: "bullets",
    body: {
      items: [
        { lead: "Tách bạch Maker != Checker", text: "Phiên làm ra sản phẩm bị cấm tự chấm đạt. Checker chỉ kiểm tra độc lập, phát hiện lỗi thì trả về cho Maker sửa lại." },
        { lead: "Mức 1 · Nội bộ, đảo ngược được", text: "Đọc tài liệu, viết nháp, chỉnh mã nguồn hoặc chạy test cục bộ: Maker tự chạy rồi báo cáo kèm bằng chứng." },
        { lead: "Mức 2 · Khó quay đầu", text: "Đổi cấu trúc thư mục gốc hoặc thông điệp chính: cần đối chiếu tối thiểu 2 góc nhìn trước khi quyết." },
        { lead: "Mức 3 · Chạm thế giới thật", text: "Đăng bài công khai, gửi email hàng loạt, gộp nhánh chính hoặc chi tiền: dừng hoàn toàn chờ Founder duyệt nguyên văn." }
      ]
    },
    takeaway: "Quyền tự chủ tỷ lệ nghịch với chi phí sửa sai: càng khó đảo ngược, cổng duyệt càng phải khóa chặt.",
    script: "Đây là ranh giới an toàn quan trọng nhất. Chúng ta không cấm AI tự chạy ở việc nội bộ vì càng tự chạy nhiều càng nhanh, nhưng hễ chạm ra thế giới thật thì khóa cứng chờ chữ duyệt nguyên văn."
  },
  {
    num: "08",
    chapter: "LỐI TƯ DUY",
    title: "Vòng chạy chuẩn trên tệp Markdown (chat chỉ gửi đường dẫn)",
    type: "flow",
    body: {
      steps: [
        { num: "01", title: "Nhận việc", desc: "Đọc IDENTITY.md và chốt đúng phạm vi đầu việc." },
        { num: "02", title: "Tiêu chí", desc: "Liệt kê sẵn cổng kiểm tra trước khi viết hoặc sửa." },
        { num: "03", title: "Maker làm", desc: "Thực thi trên vùng riêng, không tự chấm bài." },
        { num: "04", title: "Checker đo", desc: "Phiên độc lập chạy kiểm sau lần sửa cuối cùng." },
        { num: "05", title: "Duyệt & học", desc: "Xem bằng chứng, duyệt ra ngoài và ghi bài học." }
      ]
    },
    takeaway: "Khung chat chỉ truyền đường dẫn tệp và quyết định; toàn bộ trạng thái thật nằm trên đĩa.",
    script: "Khi mọi thứ đều nằm trong tệp Markdown, bạn có thể đóng phiên ChatGPT để mở sang Claude hay công cụ dòng lệnh mà không rơi một chữ quy tắc nào."
  },
  {
    num: "09",
    chapter: "VÍ DỤ THẬT",
    title: "Case 1 · 34 Thread Figma trong 1 ngày với 29 tin nhắn PO",
    type: "cards",
    body: {
      items: [
        { label: "Sản lượng", title: "34 Thread Figma / 1 ngày", desc: "Điều phối theo từng đợt thay vì ngồi sửa tay từng màn hình rời rạc." },
        { label: "Nhịp PO", title: "Chỉ 29 tin nhắn ngắn", desc: "PO chỉ đặt tiêu chí và nghiệm thu bằng chứng ảnh chụp thay vì gõ lệnh dài dòng." },
        { label: "Kiểm chứng", title: "12/12 Cổng chạy độc lập", desc: "Checker chạy lại toàn bộ bài kiểm tra sau lần chỉnh sửa cuối cùng." },
        { label: "Giá trị thật", title: "Bắt 2 ca báo đạt nhầm", desc: "Hai lỗi tưởng đã xong bị Checker chặn lại kịp thời trước khi bàn giao." }
      ]
    },
    takeaway: "Năng suất tăng gấp nhiều lần không phải nhờ AI nhanh hơn, mà nhờ tách được khâu làm và khâu kiểm.",
    script: "Nhìn vào Case 1 trong tuần 23–29/10/2026: chỉ với 29 tin nhắn điều phối, toàn bộ 34 thread Figma hoàn tất trong 1 ngày và chặn được 2 ca báo đạt nhầm nhờ Checker chạy đủ 12/12 cổng."
  },
  {
    num: "10",
    chapter: "VÍ DỤ THẬT",
    title: "Case 2 & 3 · Biến sẹo thật thành cổng kiểm tra tự động (30/10 & 03/11)",
    type: "table",
    body: {
      headers: ["Sự cố thực tế", "Nguyên nhân gốc", "Cổng kiểm mới thêm vào"],
      rows: [
        ["30/10 · Lộ {role=diagram...} lên Facebook", "Kiểm tra bản nháp Markdown thay vì đúng tệp .txt xuất cuối", "Khóa SHA-256 và quét từ cấm trực tiếp trên tệp xuất cuối"],
        ["03/11 · Đăng trùng Threads mục #15", "Bấm thử lại ngay sau lỗi timeout mạng mà không kiểm đích", "Đợi tối thiểu 60 giây và xác nhận chưa có ở đích mới gửi lại"]
      ]
    },
    takeaway: "Mỗi lỗi chạm thế giới thật chỉ được phép xảy ra đúng một lần rồi phải hóa thành luật vĩnh viễn.",
    script: "Hai sự cố ngày 30/10 và 03/11 là minh chứng rõ nhất cho vòng học hỏi. Chúng tôi không rút kinh nghiệm suông; mỗi vết sẹo đều biến ngay thành một cổng chặn bằng số hoặc lệnh kiểm tự động."
  },
  {
    num: "11",
    chapter: "THỰC HÀNH",
    title: "Thực hành 15 phút tại chỗ: Chốt Starter Kit 3 tệp của riêng bạn",
    type: "bullets",
    body: {
      items: [
        { lead: "Bước 1 · Điền IDENTITY.md", text: "Thay hết dấu khung bằng bài toán gốc của bạn, 3 mốc so kè chất lượng và ít nhất 3 điều cấm cụ thể." },
        { lead: "Bước 2 · Khóa ROLES.md", text: "Ghi rõ 3 việc Founder dừng làm tay và cấm tuyệt đối Maker tự đánh giá đạt." },
        { lead: "Bước 3 · Dán COORDINATION.md", text: "Chọn một đầu việc có bước chạm ra ngoài để đặt sẵn quy tắc duyệt nguyên văn và chờ 60 giây khi timeout." },
        { lead: "Bước 4 · Chạy thử 1 vòng chuẩn", text: "Gửi đường dẫn 3 tệp vào công cụ AI bạn đang dùng và yêu cầu thực hiện đủ 5 bước." }
      ]
    },
    takeaway: "Chỉ cần 3 tệp Markdown gọn gàng là đủ chạy hệ điều hành OPC trên mọi công cụ AI hiện có.",
    script: "Bây giờ chuyển sang phần thực hành 15 phút. Bạn sao chép ngay 3 tệp từ mục Starter Kit trên trang web này, điền phần chữ trong ngoặc nhọn bằng chính công việc ngày mai của bạn."
  },
  {
    num: "12",
    chapter: "THỰC HÀNH",
    title: "Lộ trình 3 chặng áp dụng sau buổi học",
    type: "cards",
    body: {
      items: [
        { label: "Chặng 1 · Tuần 1", title: "Chạy 3 tệp trên 1 dự án thật", desc: "Giữ kỷ luật tách Checker cho mọi đầu việc quan trọng và ghi lại mọi lỗi bạn phải sửa tay từ 2 lần." },
        { label: "Chặng 2 · Tháng 1", title: "Khóa lỗi lặp thành cổng kiểm", desc: "Chuyển các lỗi hay gặp trong sổ học hỏi thành danh sách kiểm tự động trước khi xuất bản." },
        { label: "Chặng 3 · Khi quá tải", title: "Tách vai từ dữ liệu thật", desc: "Chỉ tách thêm vai chuyên trách khi khối lượng lặp lại đủ lớn, không dựng thêm tầng quản lý rỗng." }
      ]
    },
    takeaway: "Bắt đầu gọn với 3 tệp hôm nay, đo bằng kết quả thật tuần này, rồi mới mở rộng khi hệ thống đòi hỏi.",
    script: "Đừng ôm đồm xây cả bộ máy đồ sộ ngay ngày đầu. Tuần 1 chạy thật với đúng 3 tệp, tháng 1 khóa hết lỗi lặp thành cổng chặn, và chỉ mở rộng vai mới khi công việc thực sự quá tải."
  }
];
