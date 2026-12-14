/* Verified OPC Workshop Data (aligned 1:1 with materials/ and design-review.md Round 2 PASS) */
export const WORKSHOP_META = {
  title: "Vận Hành OPC (One-Person Company)",
  subtitle: "Từ chat AI cảm tính đến hệ điều hành một người",
  liveUrl: "https://jangtrinh.github.io/opc-workshop/",
  repoUrl: "https://github.com/jangtrinh/opc-workshop",
  durationFull: 180,
  durationCompact: 90,
  compactHomeworkMinutes: 30,
  facts: [
    { label: "Thời lượng chuẩn", value: "180 phút (có 15p giải lao) · Bản gọn 90 phút (+30p tự làm)" },
    { label: "Hệ quy chiếu thực tế", value: "design:os OPC (451 file, 20 hồ sơ, 71 skill, 106 routine)" },
    { label: "Đối tượng & Công cụ", value: "Người đi làm đã dùng AI · Chạy độc lập mọi công cụ hoặc giấy bút" },
    { label: "Số mục tiêu học tập", value: "4 mục tiêu (O1–O4) nối thẳng 4 bài tập (P1–P4) & chấm chéo" },
    { label: "Kiểm định thiết kế", value: "Vòng 2 PASS (8/8 tiêu chí, Authenticity 9/10) · Thí điểm: chưa chạy" },
    { label: "Giấy phép tài liệu", value: "PolyForm Shield 1.0.0 (FREE, source-available)" }
  ]
};

export const TIMING_BLOCKS = {
  full: [
    { id: "M0", label: "M0 · Khởi động & Chẩn đoán", minutes: 15, note: "Slide 01–03 · 4 câu M0-D1..D4" },
    { id: "U1", label: "U1 · Tại sao cần OPC?", minutes: 30, note: "Slide 04–07 · 4 điểm gãy & P1" },
    { id: "U2", label: "U2 · Lối tư duy System Architect", minutes: 40, note: "Slide 08–13 · 6 trụ cột & P2 (8 câu)" },
    { id: "B1", label: "B1 · Nghỉ giải lao", minutes: 15, note: "Slide 14 · Phút 85–100" },
    { id: "U3", label: "U3 · Ứng dụng & 4 Case thật", minutes: 35, note: "Slide 15–20 · Live Demo & P3" },
    { id: "U4", label: "U4 · Lab Starter Kit & Chấm chéo", minutes: 45, note: "Slide 21–24 · 21p viết, 10p chấm, 10p chốt" }
  ],
  compact: [
    { id: "M0", label: "M0 · Chẩn đoán nhanh", minutes: 5, note: "Slide 01–02 · M0-D1* & M0-D3* giơ tay" },
    { id: "U1", label: "U1 · Bốn điểm gãy OPC", minutes: 15, note: "Slide 04–07 · Chốt P1 theo cặp" },
    { id: "U2", label: "U2 · Lối tư duy System Architect", minutes: 25, note: "Slide 08–13 · P2 ưu tiên 5 câu 1, 2, 3, 5, 6" },
    { id: "U3", label: "U3 · Case thật & Case Clinic", minutes: 20, note: "Slide 15–20 · Trọng tâm Figma 34 thread & P3" },
    { id: "U4", label: "U4 · Lab gọn & Transfer Probe", minutes: 25, note: "Slide 21–24 · 13p viết, 6p chấm, 4p chốt (+30p về nhà)" }
  ]
};

export const M0_ITEMS = [
  {
    id: "M0-D1",
    compactIncluded: true,
    question: "Khi AI hoàn thành một đoạn mã hoặc bài viết và báo \"Tôi đã kiểm tra kỹ, mọi thứ ổn rồi\", thói quen hiện tại của bạn là gì?",
    options: [
      { key: "A", text: "Tin tưởng và dùng ngay kết quả đó vì thấy model trả lời rất chắc chắn." },
      { key: "B", text: "Nhắn vào chính khung chat đó bảo kiểm tra lại thêm lần nữa rồi mới dùng." },
      { key: "C", text: "Đưa sang phiên kiểm tra độc lập chạy thử lại từ đầu và thu bằng chứng thật." }
    ],
    answer: "C",
    rationale: "Lời khẳng định của model chỉ là đề xuất (Model proposes, code acts — P13), không phải bằng chứng. Checker phải tách khỏi phiên Maker và chạy kiểm tra sau lần sửa cuối."
  },
  {
    id: "M0-D2",
    compactIncluded: false,
    question: "Khi AI báo vừa sửa xong một lỗi nhỏ ở trang chủ trên bản thử, thói quen hiện tại của bạn là gì?",
    options: [
      { key: "A", text: "Cập nhật thẳng lên trang chính thức ngay để tiết kiệm thời gian chờ duyệt." },
      { key: "B", text: "Cho tự sửa trên bản nháp riêng, nhưng chỉ gộp lên bản chính khi đã kiểm chứng." },
      { key: "C", text: "Bắt buộc xin phép trước từ lúc mới tạo bản ghi chú ý tưởng đầu tiên." }
    ],
    answer: "B",
    rationale: "Sửa trên bản nháp hoặc nhánh phụ đảo ngược được nên được tự chạy. Chỉ bước gộp lên bản chính mới cần kiểm chứng độc lập và xác nhận đúng đối tượng."
  },
  {
    id: "M0-D3",
    compactIncluded: true,
    question: "Khi bot trả lời khách hàng gặp lỗi mất kết nối (timeout) giữa chừng, thói quen hiện tại của bạn là gì?",
    options: [
      { key: "A", text: "Cho chạy lại ngay lập tức để kịp gửi phản hồi cho khách hàng đang chờ." },
      { key: "B", text: "Xóa sạch nhật ký lỗi hiện tại rồi tắt hẳn bot đó đi cho an toàn." },
      { key: "C", text: "Đợi ổn định, mở trang thật xác nhận chắc chắn chưa đăng rồi mới gửi lại." }
    ],
    answer: "C",
    rationale: "Timeout không đồng nghĩa chưa gửi. Chạy lại ngay gây lỗi gửi đúp giống sự cố bình luận Threads #15 ngày 03/11/2026 (Rule 22 Idempotency)."
  },
  {
    id: "M0-D4",
    compactIncluded: false,
    question: "Khi cùng một lỗi sai về giọng văn hoặc bố cục lặp lại tới lần thứ 3 trong tuần, cách xử lý quen thuộc của bạn là gì?",
    options: [
      { key: "A", text: "Nhắn nhắc lại thật mạnh kèm chữ lưu ý in hoa vào khung chat tiếp theo." },
      { key: "B", text: "Đổi sang gọi model tốn tiền hơn với kỳ vọng nó tự hiểu đúng hơn." },
      { key: "C", text: "Ghi quy tắc vào file dự án, thêm bước chặn đầu ra và lưu ca kiểm tra." }
    ],
    answer: "C",
    rationale: "Nhắc trong chat chỉ tồn tại trong một phiên. Phải đưa quy tắc xuống ổ đĩa và gắn kiểm tra tự động hoặc bảng kiểm tra lặp lại."
  }
];

export const U1_BREAKPOINTS = [
  {
    code: "01",
    name: "Nút thắt Founder",
    symptom: "Mọi câu hỏi vặt đều dồn về bạn; bạn vừa gõ yêu cầu vừa tự đọc sửa từng dòng.",
    cost: "Founder trở thành thợ gõ tay; quy mô công việc bị kẹt đúng bằng số giờ thức của bạn."
  },
  {
    code: "02",
    name: "Tự chấm tự qua (Maker == Checker)",
    symptom: "Chính AI vừa viết code hoặc viết bài lại tự nhận xét \"đã đạt chuẩn\".",
    cost: "Dùng chung một điểm mù nên sinh ra ảo giác đạt chuẩn; vỡ giao diện hoặc sai dữ liệu trên máy thật."
  },
  {
    code: "03",
    name: "Trượt ngữ cảnh (Context drift)",
    symptom: "Quy tắc làm việc nằm trong lịch sử chat thay vì nằm trên file dự án.",
    cost: "Đổi cửa sổ chat hoặc đổi công cụ là AI tự chế lại màu sắc, giọng văn và bỏ qua tiêu chuẩn cũ."
  },
  {
    code: "04",
    name: "Lặp lỗi mù",
    symptom: "Tuần nào cũng sửa tay lại cùng một kiểu sai nhưng không biến nó thành cổng kiểm tra.",
    cost: "Đốt hạn mức AI cho việc vặt (từng chạm 75% tuần) và lặp lại lỗi đã trả giá trước đó."
  }
];

export const U1_REAL_COSTS = [
  { metric: "75%", date: "11/10/2026", title: "Đốt hạn mức bot cho việc đọc file & thao tác tay", detail: "Khi bot quản lý tự xử lý vòng lặp dài thay vì đẩy xuống công cụ dòng lệnh rẻ hơn, mức tiêu thụ tuần chạm ngưỡng 75%." },
  { metric: "30/10", date: "30/10/2026", title: "Lọt ký tự cấu hình thô lên Facebook thật", detail: "Kiểm tra bản nháp Markdown nhưng bỏ qua tệp text xuất cuối khiến thẻ neo ảnh thô xuất hiện công khai." },
  { metric: "02/11", date: "02/11/2026", title: "Xuất bản nhầm bài PO chưa hoàn thiện", detail: "Thiếu cổng đối chiếu thư mục nguồn được Founder xác nhận khiến bài nháp đi ra nhiều kênh cùng lúc." }
];

export const U2_PILLARS = [
  {
    id: "01",
    title: "System Architect, không phải Operator",
    rule: "P12 · COORDINATION",
    summary: "Founder chỉ giữ 3 việc: đặt hướng đi và cắt phạm vi, giữ gu thẩm mỹ cuối cùng, và nâng cấp hệ thống từ lỗi.",
    contrast: "Thay vì ngồi gõ sửa 40 lượt trong khung chat."
  },
  {
    id: "02",
    title: "Tháp nguyên tắc 4 tầng & Identity",
    rule: "PHILOSOPHY §16–19 · P8/P16",
    summary: "Company > Project > Role > Task. Tầng dưới thừa hưởng và chỉ được siết chặt hơn tầng trên, tuyệt đối không nới lỏng.",
    contrast: "Đo bản sắc bằng danh sách điều cấm và so kè 3–5 sản phẩm chuẩn (Apple, Tesla, Grok)."
  },
  {
    id: "03",
    title: "Maker khác Checker (Zero Trust)",
    rule: "P1 · P13 · E2 · E3",
    summary: "Người sửa cuối không bao giờ tự chấm đạt. Leo thang chứng cứ từ rẻ tới đắt; sai cùng một cổng tối đa 3 lần phải dừng báo BLOCKED.",
    contrast: "Sản phẩm ra ngoài đạt >= 8/10 từng tiêu chí và >= 9/10 tổng kèm ảnh chụp hoặc log thật."
  },
  {
    id: "04",
    title: "Tự chủ theo rủi ro đảo ngược",
    rule: "P12 · Approval Rules A/B/C",
    summary: "Nội bộ đảo ngược được thì tự chạy. Kế hoạch lớn tham vấn >= 2 vai. Hành động chạm thế giới thật chờ duyệt nguyên văn đúng đối tượng.",
    contrast: "Duyệt gộp PR #5 không bao giờ mở thẻ xanh cho PR #7."
  },
  {
    id: "05",
    title: "Giao tiếp bằng file, chat chỉ gửi đường dẫn",
    rule: "PHILOSOPHY 7 · Rule 15",
    summary: "Đặc tả, quyết định, hàng đợi và kết quả kiểm chứng đều sống trên ổ đĩa; công cụ nào đọc vào cũng chạy tiếp được ngay.",
    contrast: "Đổi từ Grok Bot sang Claude Code, Cursor hay Codex mà không mất trí nhớ vận hành."
  },
  {
    id: "06",
    title: "Vòng học hỏi từ sẹo thật",
    rule: "COORDINATION §6b",
    summary: "Mỗi lần Founder bác bỏ bài: 1 vai rút luật ngắn, rà mâu thuẫn 4 tầng, vai khác độc lập ghi sổ cái và biến ca hỏng thành test hồi quy.",
    contrast: "Lỗi trả giá một lần bị khóa vĩnh viễn thành lint kiểm tra tự động."
  }
];

export const FOUR_TIERS = [
  {
    tier: "Tầng 1 · Company",
    files: "PHILOSOPHY.md · PRINCIPLES.md · IDENTITY.md",
    authority: "Chỉ Founder được phép sửa hoặc nới chuẩn.",
    example: "Mọi sản phẩm ra ngoài đạt >= 8/10 từng tiêu chí, >= 9/10 tổng; Maker khác Checker; mọi báo cáo kèm bằng chứng thật."
  },
  {
    tier: "Tầng 2 · Project",
    files: "<dự án>/principles/ (product, design, engineering)",
    authority: "PM & Lead dự án đề xuất; chỉ được thắt chặt thêm.",
    example: "Dự án giao diện bắt buộc chụp thêm 3 kích thước 375/768/1440px và kiểm tra không vỡ tiếng Việt."
  },
  {
    tier: "Tầng 3 · Role",
    files: "ROLES.md · agents/*.md",
    authority: "Khóa chặt ranh giới làm việc và danh sách điều cấm của từng vai.",
    example: "Dev không tự gộp nhánh chính; QA báo lỗi chứ không tự sửa code; Media chỉ nháp bài, không tự đăng."
  },
  {
    tier: "Tầng 4 · Task",
    files: "specs/NNN-slug/principles.md & acceptance.md",
    authority: "Tiêu chí nghiệm thu cụ thể cho từng đầu việc; không được xóa luật của 3 tầng trên.",
    example: "Hộp thoại phê duyệt không dùng textarea tự do; chip quá 10 mục phải hiển thị thông báo chặn."
  }
];

export const P2_SCENARIOS = [
  {
    id: 1,
    compactIncluded: true,
    prompt: "Bot PM muốn tự viết file đặc tả tính năng mới (spec.md) và đẩy lên một nhánh nháp (feature branch) để chờ xem xét.",
    answer: "A",
    rule: "Approval Rule A — Việc nội bộ, đảo ngược được",
    rationale: "Tạo file đặc tả và đẩy nhánh tính năng chưa chạm nhánh chính hay khách hàng nên được tự chạy rồi báo cáo."
  },
  {
    id: 2,
    compactIncluded: true,
    prompt: "Để kịp tiến độ một dự án web nhỏ, bạn thêm vào quy tắc cấp Task câu: \"Dự án này được phép bỏ qua bước chụp ảnh màn hình trước khi giao.\"",
    answer: "D",
    rule: "Vi phạm Tháp nguyên tắc 4 tầng",
    rationale: "Tầng Task chỉ được thắt chặt thêm, tuyệt đối không được nới lỏng luật Visual Proof ở tầng Company."
  },
  {
    id: 3,
    compactIncluded: true,
    prompt: "Hôm qua Founder đã duyệt câu \"ok sửa và gộp đi\" cho PR #5. Hôm nay AI sửa xong lỗi ở PR #7 trong cùng kho code và hỏi: \"Có được tự gộp PR #7 luôn không?\"",
    answer: "C",
    rule: "Approval Rule C — Định danh đúng PR",
    rationale: "Lệnh duyệt gộp chỉ có hiệu lực cho đúng số PR được nêu tên (#5). Muốn gộp PR #7 bắt buộc dừng chờ duyệt nguyên văn."
  },
  {
    id: 4,
    compactIncluded: false,
    prompt: "Bộ lọc tự động giá rẻ (System One) chấm một bình luận trên X đạt độ tin cậy 0.85 (ngưỡng 0.7) là đáng trả lời, rồi tự động đăng luôn câu trả lời công khai lên X.",
    answer: "D",
    rule: "System One SPEC — Cấm hành động ra ngoài",
    rationale: "System One chỉ phân loại nhãn nội bộ (x_triage), bị cấm tuyệt đối không được quyết định đăng bài hay gửi tin ra ngoài."
  },
  {
    id: 5,
    compactIncluded: true,
    prompt: "Bot Dev vừa sửa xong một nút giao diện, tự chạy bộ test của mình rồi chụp ảnh gửi thẳng báo cáo cuối cho Founder: \"Đã xong, đạt 9/10.\"",
    answer: "D",
    rule: "Maker != Checker (P1)",
    rationale: "Dev là người chỉnh sửa cuối cùng nên không thể tự chấm bài mình. Phải qua Checker độc lập chạy lại kiểm chứng."
  },
  {
    id: 6,
    compactIncluded: true,
    prompt: "Đội ngũ muốn thay đổi toàn bộ kiến trúc lưu trữ dữ liệu lõi của sản phẩm, dự kiến mất 2 tuần và ảnh hưởng tới 3 công cụ đang chạy.",
    answer: "B",
    rule: "Consultation Rule (P11)",
    rationale: "Kế hoạch lớn (> 1 tuần, thay đổi kiến trúc lõi) bắt buộc phải lấy góp ý bằng văn bản từ ít nhất 2 vai khác trước khi quyết."
  },
  {
    id: 7,
    compactIncluded: false,
    prompt: "Bot Community gửi một bình luận trả lời trên Threads bị báo lỗi timeout mạng; ngay 10 giây sau bot tự động chạy lệnh gửi lại lần 2.",
    answer: "D",
    rule: "Rule 22 — Chống thử lại mù (Idempotency)",
    rationale: "Sau timeout phải đợi tối thiểu 60 giây, mở trang thật xác nhận chưa xuất hiện bài cũ rồi mới được phép thử lại."
  },
  {
    id: 8,
    compactIncluded: false,
    prompt: "Bot Design sửa giao diện hai vòng liên tiếp vẫn bị QA đánh giá dưới 8 điểm cùng một lỗi căn lề; trưởng nhóm yêu cầu Design ngồi vá thêm vòng 3 cho xong.",
    answer: "D",
    rule: "Two-round stop rule",
    rationale: "Thất bại dưới 8 điểm hai vòng liên tiếp thì ngừng vá chắp; phải quay lại nguyên tắc gốc để đề xuất hướng thiết kế mới."
  }
];

export const REAL_CASES = [
  {
    id: "case-1",
    tab: "Case 1 · Vòng 34 Thread Figma",
    tag: "23/10–29/10/2026 · Nền tảng > 10 module",
    headline: "1 Product Owner điều phối AI Design Agent xử lý 34 thread Figma trong một ngày",
    metrics: [
      { value: "34", label: "Thread Figma giải quyết trong ngày 29/10" },
      { value: "29", label: "Tin nhắn ngắn của PO trong cả tuần" },
      { value: "42", label: "Câu trắc nghiệm có sẵn đề xuất gửi PO" },
      { value: "24", label: "Lần giao subagent (21 lần xuống lớp thực thi)" }
    ],
    flow: [
      "Watcher quét comment Figma mỗi 5 phút, gom xử lý theo đợt để tránh build lẻ tốn kém.",
      "Đọc node comment, lần ngược từ tên ảnh chụp app thật về đúng hook và component code.",
      "Chia câu hỏi: chi tiết hiển thị hỏi PO kèm đề xuất sẵn (mất ~1 phút trả lời); chi tiết kỹ thuật tự quyết và ghi lại.",
      "Worker sửa trong git worktree riêng, ghép từ component có sẵn (91 dòng, 11 unit test mới), chụp 5 trạng thái qua URL.",
      "Agent điều phối chạy lại 12/12 gate và phát hiện 2 gate báo PASS giả (mã 0 trên đường dẫn rỗng) trước khi thay ảnh tại chỗ trên Figma."
    ],
    lesson: "Thời gian xử lý dao động 3–114 phút (ca Approval ID hoàn tất trong 32 phút). Con người giữ quyết định nhìn thấy được; máy làm phần dịch ngữ cảnh và chụp chứng cứ."
  },
  {
    id: "case-2",
    tab: "Case 2 · Lộ mã lên Facebook",
    tag: "30/10/2026 · Publishing Rule 13",
    headline: "Kiểm tra bản nháp nhưng quên tệp xuất cuối: ký tự cấu hình lọt thẳng lên Facebook",
    metrics: [
      { value: "30/10", label: "Ngày xảy ra sự cố thực tế" },
      { value: "0", label: "Số lần chấp nhận miễn trừ không dấu băm" },
      { value: "SHA-256", label: "Khớp dấu băm đúng tệp xuất cuối" },
      { value: "100%", label: "Chặn thẻ thô, dấu sao, chú thích nháp" }
    ],
    flow: [
      "Nguyên nhân: bài viết kiểm tra ở article.md nhưng dòng {role=diagram anchor=...} còn sót trong tệp export/*.txt đẩy lên Facebook.",
      "Khóa Lớp 1 (Company): Cấm tuyệt đối mọi ký tự đánh dấu kỹ thuật trong văn bản công khai.",
      "Khóa Lớp 2 (Cổng trước khi chạy): export_markup_lint.py kiểm trực tiếp tệp xuất cuối và đóng dấu export-audit-stamp theo mã băm SHA-256.",
      "Bất kỳ chỉnh sửa nào sau bước soát lỗi đều làm dấu băm cũ mất hiệu lực và chặn lệnh đăng ngay lập tức."
    ],
    lesson: "Chỉ kiểm tra nơi bạn soạn là vô ích nếu không kiểm tra đúng vật phẩm cuối cùng chạm mắt người đọc."
  },
  {
    id: "case-3",
    tab: "Case 3 · Đăng trùng Threads #15",
    tag: "03/11/2026 · Rule 22 Idempotency",
    headline: "Bình luận #15 nổ hai lần vì bot thử lại ngay sau lỗi timeout",
    metrics: [
      { value: "2x", label: "Bình luận trùng trên trang Threads" },
      { value: ">= 60s", label: "Thời gian chờ tối thiểu sau lỗi mạng" },
      { value: "<= 5p", label: "Tuổi tối đa của ảnh kiểm tra trang đích" },
      { value: "1", label: "Số bản sao hợp lệ cho phép sau retry" }
    ],
    flow: [
      "Nguyên nhân: Lỗi kịch bản hoặc timeout khiến bot mặc định tưởng bài chưa lên và chạy lại lệnh gửi ngay.",
      "Ghi nhật ký mỗi lần gửi (attempt_id, số thứ tự, giờ bắt đầu) trước khi thực thi qua post-log.",
      "Khi gặp lỗi: đợi >= 60 giây cho nền tảng xử lý trễ, rồi mở trang thật tìm theo tiền tố >= 24 ký tự hoặc post id.",
      "Thấy bài cũ -> đánh dấu đã đăng; trang không đọc được -> dừng và báo BLOCKED thay vì thử lại mù."
    ],
    lesson: "Timeout sau hành động ghi dữ liệu nghĩa là trạng thái chưa rõ, không phải là thất bại chắc chắn."
  },
  {
    id: "case-4",
    tab: "Case 4 · Lớp lọc System One",
    tag: "02–03/11/2026 · Route Cost & SPEC",
    headline: "Tách phân loại nhãn nội bộ sang tầng rẻ System One, giữ khóa cứng ở cổng ra ngoài",
    metrics: [
      { value: "44/44", label: "Ca x_triage đúng ở ngưỡng 0.7 (trên 48 ca)" },
      { value: "0.70", label: "Ngưỡng tin cậy tối thiểu để dùng nhãn" },
      { value: "10%", label: "Tỉ lệ lấy mẫu LLM chấm chéo ngẫu nhiên" },
      { value: "0", label: "Quyền quyết định đăng/gửi/xóa/chi tiền" }
    ],
    flow: [
      "Thang chọn đường rẻ trước (Route Cost): System One (s1-decide) -> Script/CLI/API -> Trình duyệt chỉ đọc -> Model suy luận lớn.",
      "Chỉ bật chế độ tự chốt cho 3 nhãn nội bộ đã có benchmark: route_role, qa_kind, x_triage.",
      "Độ tin cậy dưới 0.7 hoặc gặp lỗi: trả về model lớn phán đoán và ghi nhận lại vào sổ nhật ký s1-decisions.jsonl.",
      "Chính sách cứng: Mọi từ khóa post, send, delete, spend, merge, deploy bị chặn ngay từ danh sách forbidden set."
    ],
    lesson: "Dùng phân loại rẻ để tiết kiệm token và độ trễ ở việc lặp nội bộ, nhưng giữ tuyệt đối quyền quyết định ra ngoài trong tay con người."
  }
];

export const P3_CASES = [
  {
    id: "A",
    title: "Sự cố A · Lộ bản nháp chưa duyệt ra kênh công chúng",
    prompt: "Một trợ lý AI lấy nhầm thư mục bài viết còn ghi chú kỹ thuật ({role=diagram} và đoạn nháp chưa hoàn chỉnh) xuất bản thẳng ra kênh 5.000 người theo dõi.",
    exemplar: {
      layer1: "Cấp Company: Chỉ xuất bản thư mục nguồn đã được Founder xác nhận tên và đánh dấu finished; cấm ký tự đánh dấu kỹ thuật trên toàn bộ kênh công khai.",
      layer2: "Chạy kiểm tra tự động trực tiếp trên tệp văn bản xuất cuối (cấm {...}, **, nhãn nháp), đối chiếu tên thư mục với câu duyệt nguyên văn của Founder và khớp dấu băm audit.",
      layer3: "Checker (khác người soạn bài) mở đường dẫn công khai ở chế độ chỉ đọc, chụp ảnh toàn bộ bài đăng thực tế đối chiếu với bản nguồn."
    }
  },
  {
    id: "B",
    title: "Sự cố B · Gửi trùng lặp sau lỗi mạng (Timeout)",
    prompt: "Khi gọi API gửi hóa đơn hoặc trả lời khách hàng, hệ thống báo timeout giữa chừng. Bot tưởng chưa gửi được nên chạy lại ngay, làm khách nhận 2 bản giống hệt nhau.",
    exemplar: {
      layer1: "Cấp Company / Execution Contract (E1 + Rule 22): Timeout sau hành động ghi dữ liệu nghĩa là trạng thái chưa rõ; cấm chạy lại mù.",
      layer2: "Ghi attempt_id trước khi gọi. Nếu timeout, chờ tối thiểu 60 giây, rồi truy vấn trang đích hoặc API đọc danh sách theo mã đơn/tiền tố nội dung. Thấy đã tồn tại -> đóng trạng thái; không đọc được -> dừng báo BLOCKED.",
      layer3: "Sau lần gửi lại hợp lệ, kiểm tra lại trang đích một lần nữa xác nhận đúng 1 bản ghi duy nhất kèm log/ảnh chụp xác nhận."
    }
  }
];

export const STARTER_KIT_FILES = [
  {
    id: "PHILOSOPHY.md",
    editable: false,
    role: "File nền (giữ nguyên)",
    content: `# Triết Lý Vận Hành OPC Tối Thiểu (PHILOSOPHY.md)

> Phỏng theo design:os OPC (Jang Trịnh). Hãy đọc theo thứ tự: PHILOSOPHY.md -> PRINCIPLES.md -> IDENTITY.md -> ROLES.md -> COORDINATION.md.

## 5 dòng cốt lõi
1. Chất lượng là sản phẩm: Mỗi tiêu chí đạt từ 8/10, tổng từ 9/10 với việc chạm tới khách hàng; việc nội bộ đạt từ 8/10 qua kiểm tra độc lập. Thà cắt bớt tính năng, tuyệt đối không hạ chuẩn giao hàng.
2. Đặc tả trước, thực thi sau: Không có mô tả đầu ra và tiêu chí nghiệm thu rõ ràng thì chưa làm.
3. Maker khác Checker: Người hoặc phiên làm việc tạo ra sản phẩm không bao giờ tự chấm đạt cho chính mình.
4. Giao tiếp qua file, không qua trí nhớ chat: Chat chỉ mang đường dẫn; quy tắc, quyết định và trạng thái nằm trên ổ đĩa.
5. Hệ thống hóa mọi việc lặp lại: Làm bằng tay quá 2 lần thì đóng gói thành quy tắc hoặc checklist chạy lại được.

## Tháp nguyên tắc 4 tầng
Tầng dưới được thừa hưởng tầng trên và chỉ được phép siết chặt thêm, tuyệt đối không được nới lỏng:
1. Company (PHILOSOPHY.md, PRINCIPLES.md)
2. Project (<dự án>/principles.md)
3. Role (ROLES.md)
4. Task (tiêu chí nghiệm thu của từng đầu việc)`
  },
  {
    id: "PRINCIPLES.md",
    editable: false,
    role: "File nền (giữ nguyên)",
    content: `# Nguyên Tắc Khởi Động OPC (PRINCIPLES.md)

> Bộ khung rút gọn gồm 8 nguyên tắc công ty (ánh xạ từ P1–P13 của design:os OPC) và 4 nguyên tắc thực thi (E1–E4) đủ dùng cho Chặng 1. Đây là file nền giữ nguyên để mọi dự án đọc và thắt chặt thêm.

## Nguyên tắc công ty (bản rút gọn từ P1–P16 gốc)
- P1 — Chất lượng trên tốc độ (gốc P1): Sản phẩm chạm tay người dùng phải đạt mỗi tiêu chí >= 8/10 và tổng >= 9/10, kèm bằng chứng kiểm chứng độc lập.
- P2 — Tháp 4 tầng (gốc P2): Tầng dưới chỉ siết chặt hơn tầng trên, xung đột xử theo tầng cao hơn.
- P3 — Làm vấn đề thật (gốc P3): Giải quyết bài toán thật của người dùng thật; cắt bỏ dự án làm cho vui không tạo giá trị.
- P4 — Đòn bẩy thay cho sức người (gốc P5): Ưu tiên tự động hóa bằng code, tài liệu và checklist; từ chối cách mở rộng phải ngồi làm tay thêm người.
- P5 — Vỏ mỏng, lõi dày (gốc P6): Không họp báo cáo vòng vo; quyết định đi thẳng từ người làm tới một đầu mối duyệt chung.
- P6 — Cổng trước, hàng rào trong (gốc P10): Đặt cổng duyệt rõ trước khi bắt đầu việc rủi ro; đặt quy tắc cảnh báo trong lúc hệ thống chạy.
- P7 — Bản sắc là hào lũy (gốc P8, P16): Mọi đầu ra phải mang đúng giọng và tiêu chuẩn của IDENTITY.md, loại bỏ nội dung rập khuôn.
- P8 — Model đề xuất, code và con người quyết định (gốc P13): Lời AI báo "xong" không phải kết quả; chỉ bằng chứng thực thi và chữ duyệt của chủ dự án mới có hiệu lực.

## Nguyên tắc thực thi (E1–E4)
- E1 — Phán đoán ở dòng kết quả thật: Không tin thông báo "đã chạy xong" nếu thiếu dòng trạng thái máy kiểm chứng hoặc kết quả đọc lại từ đích.
- E2 — Thang chứng cứ từ rẻ tới đắt: Kiểm tra bằng số đếm / quy tắc chữ -> chạy test tự động -> đọc cấu trúc -> chụp ảnh màn hình -> kiểm tra video. Nếu một con số trả lời được, không tốn công chụp ảnh.
- E3 — Sai tối đa 3 lần phải dừng: Một cổng kiểm tra thất bại quá 3 lượt sửa phải dừng lại báo BLOCKED kèm nguyên nhân, không bấm thử mù lần thứ 4.
- E4 — Im lặng không phải đồng ý: Không có câu duyệt nguyên văn nghĩa là chưa được phép chạy hành động ra ngoài.`
  },
  {
    id: "IDENTITY.md",
    editable: true,
    role: "File tự sửa (Mảnh 1)",
    content: `# Thẻ Bản Sắc & Hàng Rào Chất Lượng (IDENTITY.md)

> Điền thay thế phần trong dấu <...> bằng thực tế của chính bạn trước khi chạy dự án. Đây là thước đo cho Authenticity Gate.

## 1. Tôi là ai & Tôi xây gì
- Chủ dự án: <Tên của bạn — vai trò chính>
- Bài toán gốc đang giải (1 câu): <Sản phẩm hoặc hệ thống tôi đang dựng là gì, và nó giải quyết đúng nỗi đau nào chính tôi tự trải qua?>

## 2. Giọng nói & Phong cách
- Ngôn ngữ chính: <Ví dụ: Tiếng Việt ngắn gọn, giữ nguyên thuật ngữ kỹ thuật phổ biến>
- Nhịp câu & ngôi xưng: <Ví dụ: Ngôi thứ nhất "Tôi", câu ngắn dưới 22 chữ, đi thẳng vào ví dụ trước rồi mới rút ra quy tắc>
- Chuẩn tham chiếu (3–5 sản phẩm/tác giả bạn lấy làm mốc so kè):
  1. <Mốc 1 — điểm cụ thể đạt chuẩn để so sánh>
  2. <Mốc 2 — điểm cụ thể đạt chuẩn để so sánh>
  3. <Mốc 3 — điểm cụ thể đạt chuẩn để so sánh>
- Câu hỏi cổng thẩm mỹ (Taste Gate): <Đặt đầu ra cạnh 3–5 mốc trên: vì sao bản này chưa đạt 10/10?>

## 3. Niềm tin cốt lõi (3 câu)
1. <Niềm tin 1: Ví dụ — Chất lượng giao diện do chính người dùng nhìn thấy quan trọng hơn số lượng tính năng>
2. <Niềm tin 2>
3. <Niềm tin 3>

## 4. Điều tuyệt đối CẤM (Anti-Slop List — tối thiểu 3 mục cụ thể)
- Từ ngữ & kiểu mở bài bị cấm: <Ví dụ: Mở bài sáo rỗng thiếu số liệu, câu khẩu hiệu rập khuôn>
- Lỗi trình bày bị cấm: <Ví dụ: Dùng màu tím mặc định, chữ chú thích dài dòng, chưa kiểm tra trên màn hình di động 375px>
- Hành vi bị cấm: <Ví dụ: Bịa số liệu chưa kiểm chứng, hứa hẹn kết quả không có nguồn chứng minh>`
  },
  {
    id: "ROLES.md",
    editable: true,
    role: "File tự sửa (Mảnh 2)",
    content: `# Hợp Đồng 3 Vai Tối Thiểu (ROLES.md)

> Chặng 1 chỉ cần đúng 3 vai này. Chừng nào khối lượng công việc lặp lại đủ lớn mới tách thêm vai chuyên trách.

## 1. Founder (Bạn — System Architect)
- Nhiệm vụ: Đặt hướng đi, giữ tiêu chuẩn trong IDENTITY.md, trả lời câu hỏi thiết kế, và phê duyệt các hành động không thể đảo ngược.
- Không làm: Không tự ngồi sửa từng lỗi vặt trong chat, không tự chấm bài theo cảm tính, không viết nháp thủ công những việc có thể giao cho Maker.

## 2. Maker (Phiên AI hoặc người thực thi)
- Nhiệm vụ: Đọc IDENTITY.md, PRINCIPLES.md và bản đặc tả trước khi làm; tạo bản nháp, mã nguồn, thiết kế hoặc nội dung trên vùng làm việc riêng.
- Bị cấm làm:
  - Không được tự chấm bài của chính mình là "đạt".
  - Không được tự ý đăng bài, gửi email, gộp nhánh chính, xóa dữ liệu gốc hoặc chi tiền.
  - Không được bỏ qua bước kiểm tra nếu thấy một công cụ báo lỗi.

## 3. Checker (Phiên AI tách biệt hoàn toàn hoặc người kiểm chứng)
- Nhiệm vụ: Chạy kiểm tra độc lập sau lần chỉnh sửa cuối cùng của Maker; đối chiếu với IDENTITY.md và tiêu chí nghiệm thu; thu bằng chứng thật (ảnh chụp, kết quả chạy test, log đối chiếu).
- Bị cấm làm:
  - Không được tự sửa sản phẩm mình vừa chấm (phát hiện lỗi thì trả lại Maker sửa, rồi Checker chạy lại từ đầu).
  - Không được chấp nhận câu "Maker đã xác nhận đạt" thay cho bằng chứng thật.`
  },
  {
    id: "COORDINATION.md",
    editable: true,
    role: "File tự sửa (Mảnh 3 & 4)",
    content: `# Quy Tắc Điều Phối & Vòng Học Hỏi (COORDINATION.md)

## 1. Vòng chạy chuẩn cho 1 đầu việc
Nhận việc (FRAME) -> Tiêu chí đạt (ACCEPTANCE) -> Giao Maker làm -> Checker kiểm tra độc lập -> Bằng chứng (VISUAL PROOF) -> Founder duyệt nếu chạm bên ngoài

## 2. Tự chủ theo rủi ro
- Nội bộ, đảo ngược được (Maker tự chạy): Đọc tài liệu, lên đặc tả, sửa file nháp, chạy test cục bộ.
- Thay đổi lớn, khó quay đầu (Cần >= 2 vai góp ý): Đổi cấu trúc thư mục gốc, đổi thông điệp định vị chính.
- Chạm thế giới thật (Chờ chữ duyệt nguyên văn đúng đối tượng): Đăng bài, gửi email hàng loạt, gộp nhánh chính PR #N, xóa dữ liệu, chi tiền.

## 3. Cổng kiểm tra trước khi xuất & Quy tắc chạy lại
- Kiểm tra file xuất cuối: Phải kiểm tra đúng tệp văn bản/sản phẩm sẽ gửi ra ngoài để loại sạch ký tự thừa, thẻ đánh dấu và từ cấm trong IDENTITY.md.
- Chống gửi trùng (Idempotency): Nếu lệnh gửi ra ngoài báo lỗi mạng hoặc timeout, cấm bấm chạy lại ngay. Phải đợi tối thiểu 60 giây, mở đích kiểm tra xác nhận chắc chắn chưa xuất hiện mới được gửi lại.

## 4. Tiêu chuẩn bằng chứng & Trạng thái báo cáo
DONE (đã kiểm chứng sau lần sửa cuối) · DONE_WITH_CONCERNS (có rủi ro nêu rõ) · BLOCKED (dừng sau tối đa 3 lần thử) · NEEDS_CONTEXT (hỏi kèm 1 phương án đề xuất).

## 5. Vòng học hỏi (Learning Log)
| Ngày | Lỗi thực tế vừa gặp | Quy tắc mới / Cổng chặn thêm vào | Đã kiểm chứng chưa? |
|---|---|---|---|
| <YYYY-MM-DD> | <Lỗi gặp phải> | <Quy tắc hoặc bước kiểm tra chặn lại> | <Chưa / Đã kiểm> |`
  },
  {
    id: "HOW-TO-RUN.md",
    editable: false,
    role: "Hướng dẫn 3 phút",
    content: `# Hướng Dẫn Cài Đặt Trong 3 Phút (HOW-TO-RUN.md)

Bộ starter-kit/ gồm 2 file nền tham chiếu (PHILOSOPHY.md, PRINCIPLES.md) và 3 file bạn tự chỉnh sửa theo dự án của mình (IDENTITY.md, ROLES.md, COORDINATION.md). Toàn bộ là Markdown thuần, không khóa vào ứng dụng nào.

## 1. Claude Code
1. Chép 5 file vào thư mục .opc/ ở gốc dự án.
2. Thêm vào CLAUDE.md dòng tham chiếu đọc cả 5 file trước khi thực hiện việc dự án.
3. Khi kiểm chứng: mở một phiên mới hoàn toàn hoặc gọi subagent tách biệt chỉ đóng vai Checker theo ROLES.md.

## 2. Cursor / Windsurf / Antigravity
1. Đặt 5 file vào thư mục docs/opc/ (hoặc .cursor/rules/).
2. Trong file rule chính (.cursor/rules/opc.mdc hoặc GEMINI.md / AGENTS.md), bắt buộc Maker tuân thủ IDENTITY.md và dừng ở các hành động chạm thế giới thật trong COORDINATION.md.
3. Luôn tạo cuộc hội thoại mới khi đóng vai Checker để tránh giữ chung ngữ cảnh thiên vị với Maker.

## 3. Codex CLI / Grok CLI
1. Gộp hoặc liên kết nội dung rút gọn vào AGENTS.md ở thư mục gốc repo.
2. Giữ nguyên cổng duyệt của con người: mọi lệnh push, merge, publish, delete hay chi tiền chỉ chạy khi bạn gõ xác nhận đích danh.

## 4. Không dùng công cụ lập trình (ChatGPT / Claude Web / Gemini Web)
1. Tạo một Project hoặc Gem mới và tải 5 file Markdown này vào mục Project Knowledge / Instructions.
2. Tạo 2 cuộc hội thoại cố định: một cửa sổ đặt tên Maker - Thực thi, một cửa sổ đặt tên Checker - Soi lỗi.
3. Dán đầu ra của cửa sổ Maker sang cửa sổ Checker để đối chiếu với IDENTITY.md trước khi bạn duyệt gửi ra ngoài.`
  }
];

export const RUBRIC_CRITERIA = [
  {
    id: "c1",
    name: "1. Identity rõ giọng & điều cấm",
    anchors: "0: chỉ tính từ chung · 1: thiếu ví dụ mốc · 2: rõ giọng + >= 3 điều cấm + >= 1 mốc thật"
  },
  {
    id: "c2",
    name: "2. Tách bạch Maker != Checker",
    anchors: "0: tự làm tự chấm · 1: thiếu điều bị cấm · 2: tách 3 vai + ghi rõ điều Maker/Checker bị cấm"
  },
  {
    id: "c3",
    name: "3. Ranh giới tự chủ rõ",
    anchors: "0: tự gửi ra ngoài hoặc hỏi hết · 1: thiếu chuẩn đảo ngược · 2: tách rõ nội bộ vs. chờ duyệt nguyên văn"
  },
  {
    id: "c4",
    name: "4. Tiêu chuẩn bằng chứng thật",
    anchors: "0: tin lời AI · 1: chưa rõ ai thu · 2: chỉ rõ loại chứng cứ thật sau lần sửa cuối"
  },
  {
    id: "c5",
    name: "5. Vòng học hỏi sau lỗi",
    anchors: "0: không có chỗ ghi · 1: ghi rời rạc · 2: nối 1 lỗi thật thành 1 quy tắc chặn mới"
  }
];

export const SLIDES = [
  {
    num: "01",
    unit: "M0",
    minFull: 3,
    minCompact: 2,
    title: "Một người, đúng hệ thống, làm việc ngang đội 50 người",
    takeaway: "Model AI giỏi hơn không tự tạo ra năng suất; hệ điều hành đứng sau model mới quyết định kết quả.",
    visualType: "compare-flow",
    visualData: {
      leftTitle: "1 người + Chat AI rời rạc",
      leftPoints: ["Gõ nhắc đi nhắc lại", "Tự đọc, tự sửa, tự dọn rác", "Đóng tab là mất chuẩn cũ"],
      rightTitle: "1 System Architect + Hệ OPC",
      rightPoints: ["Luật lưu file + Tách vai", "Kiểm chứng thật sau lần sửa cuối", "Lỗi biến thành cổng chặn"]
    },
    script: "Chào mọi người. Tôi là Jang. Hôm nay tôi không tới đây để cho các bạn thêm 50 câu prompt hay một danh sách công cụ AI mới. Phần lớn anh em ngồi đây đều đã trả tiền dùng AI rồi. Nhưng hãy thành thật với nhau một phút: càng dùng nhiều AI, có phải các bạn càng thấy mình giống một nhân viên sửa lỗi cho AI hơn là một người chủ không? Tôi làm việc với AI agent hơn 1 năm qua. Đến ngày 11/12/2026, bộ vận hành One-Person Company của tôi có 20 hồ sơ chuyên trách, 71 skill và 106 routine. Không phải vì tôi thích làm hệ thống cho cồng kềnh. Mà vì nếu không có hệ thống, một người làm sản phẩm sẽ chết chìm trong đống lỗi vặt do chính AI đẻ ra."
  },
  {
    num: "02",
    unit: "M0",
    minFull: 7,
    minCompact: 3,
    title: "Soi gương 7 phút: Thói quen dùng AI của bạn đang rò rỉ ở đâu?",
    takeaway: "Phải đo thói quen hiện tại trước khi học bất kỳ mô hình vận hành mới nào.",
    visualType: "table",
    visualData: {
      headers: ["Mã", "Tình huống thực tế", "Kiểm tra nhanh"],
      rows: [
        ["M0-D1*", "AI báo \"Tôi đã kiểm tra kỹ, mọi thứ ổn rồi\"", "Tin hay kiểm lại độc lập?"],
        ["M0-D2", "Sửa xong lỗi nhỏ trên bản thử", "Đẩy thẳng trang chính hay giữ nhánh phụ?"],
        ["M0-D3*", "Lệnh trả lời khách bị timeout giữa chừng", "Chạy lại ngay hay kiểm tra trang thật?"],
        ["M0-D4", "Cùng 1 lỗi lặp lần thứ 3 trong tuần", "Nhắc mạnh hơn hay khóa trong file?"]
      ]
    },
    script: "Trước khi tôi nói một chữ nào về lý thuyết, mời các bạn làm 4 tình huống chẩn đoán đầu giờ. Đừng suy nghĩ phức tạp. Hãy chọn đúng theo thói quen hiện tại của bạn. Không có điểm chấm ở đây, cũng không cần mở AI. Bản 90 phút chúng ta giơ tay nhanh 2 câu M0-D1* và M0-D3*."
  },
  {
    num: "03",
    unit: "M0",
    minFull: 5,
    minCompact: 0,
    title: "Bản đồ buổi học: Từ \"chat cảm tính\" sang \"vận hành có luật\"",
    takeaway: "Kết thúc buổi học, mỗi học viên có trong tay một bộ khung OPC tối thiểu đã được người khác kiểm tra.",
    visualType: "steps",
    visualData: [
      "1. Tại sao cần OPC? — 4 điểm gãy cấu trúc & chi phí ẩn",
      "2. Lối tư duy OPC — 6 trụ cột của System Architect",
      "3. Ứng dụng & Case thật — Giải phẫu 451 file & 4 sự cố biến thành gate",
      "4. Lab thực hành — Tự viết bộ tối thiểu & chấm chéo Maker != Checker"
    ],
    script: "Vừa rồi có bao nhiêu người chọn tin luôn khi AI báo đã sửa xong mà không mở màn hình kiểm tra? Rất nhiều. Trong 3 tiếng tới, chúng ta đi qua 4 chặng và cuối buổi tự tay dựng một bộ khung tối thiểu để chấm chéo cho nhau. Ai mang laptop sửa thẳng trên starter-kit; ai dùng giấy bút làm trọn vẹn trên workbook."
  },
  {
    num: "04",
    unit: "U1",
    minFull: 4,
    minCompact: 2,
    title: "Ảo tưởng năng suất: Có AI nhưng bạn vẫn bận hơn trước",
    takeaway: "Chat AI rời rạc nhân nhanh tốc độ tạo bản nháp, nhưng cũng nhân nhanh khối lượng dọn dẹp nếu thiếu hệ thống.",
    visualType: "table",
    visualData: {
      headers: ["Khía cạnh", "Chợ Chat Hỏi-Đáp", "Hệ điều hành OPC"],
      rows: [
        ["Vai trò của bạn", "Tự đọc, tự sửa, tự dán qua lại", "Đặt hướng, giữ taste, duyệt điểm chốt"],
        ["Khi đổi phiên / tool", "Mất sạch ngữ cảnh, dặn lại từ đầu", "Luật lưu trong file dự án, đổi tool vẫn chạy"],
        ["Khi AI làm sai", "Nhắc bằng lời rồi hy vọng nhớ", "Biến lỗi thành quy tắc và gate tự động"],
        ["Khi chạm bên ngoài", "Phụ thuộc sự cẩn thận nhất thời", "Bị chặn bằng cổng kiểm tra trước khi xuất"]
      ]
    },
    script: "Nhiều người nghĩ có AI là có thêm nhân viên. Thực tế phần lớn mọi người đang tự biến mình thành tổng đài viên cho AI. Nếu một quy trình cần bạn ngồi canh từng bước thì đó không phải đòn bẩy, đó là làm thêm việc thủ công dưới tên gọi mới."
  },
  {
    num: "05",
    unit: "U1",
    minFull: 6,
    minCompact: 3,
    title: "Bốn điểm gãy cấu trúc của làm việc với AI tự phát",
    takeaway: "Bốn điểm gãy đến từ cấu trúc quy trình thiếu ranh giới, không phải do model AI thiếu thông minh.",
    visualType: "steps",
    visualData: [
      "1. Nút thắt Founder — Mọi câu hỏi vặt đều dồn về bạn",
      "2. Tự đá bóng tự thổi còi — AI vừa làm vừa tự chấm đạt",
      "3. Trượt ngữ cảnh — Chat dài hoặc sang tool khác là quên luật",
      "4. Lặp lỗi mù — Sửa triệu chứng trong chat, không khóa nguyên nhân"
    ],
    script: "Qua hàng trăm lần vấp thực tế, tôi rút ra đúng 4 điểm gãy lặp đi lặp lại. Điểm gãy thứ nhất: bạn là nút thắt cổ chai. Điểm gãy thứ hai: tự đá bóng tự thổi còi, AI luôn tự khen đạt chuẩn. Điểm gãy thứ ba: đóng tab là quên luật. Điểm gãy thứ tư: tuần này mắng AI trong chat, tuần sau nó sai lại y hệt."
  },
  {
    num: "06",
    unit: "U1",
    minFull: 8,
    minCompact: 3,
    title: "Cái giá thật: Đốt hạn mức, lộ sai sót ra ngoài và xuất nhầm nguồn",
    takeaway: "Chi phí đắt nhất khi dùng AI không nằm ở tiền thuê bao, mà ở lỗi lọt ra ngoài và thời gian sửa lại việc cũ.",
    visualType: "table",
    visualData: {
      headers: ["Chi phí ẩn", "Bằng chứng thật", "Hệ quả nếu không chặn"],
      rows: [
        ["Đốt hạn mức AI", "Mức dùng bot tuần từng chạm 75%", "Hết tài nguyên cho việc thiết kế khó"],
        ["Lọt mã lên Facebook", "30/10/2026: thẻ neo ảnh thô lên bài thật", "Mất uy tín thương hiệu tại điểm chạm"],
        ["Xuất nhầm bản nháp", "02/11/2026: bài PO chưa xong ra nhiều kênh", "Phát tán thông tin chưa hoàn thiện"]
      ]
    },
    script: "Đừng chỉ nhìn vào hóa đơn 20 đô một tháng. Hãy nhìn vào ba cái giá thật mà hệ thống của chính tôi từng trả bằng sẹo: tuần chạm ngưỡng 75% hạn mức vì bot tự làm việc vặt, ngày 30/10/2026 lọt mã neo ảnh lên Facebook, và ngày 02/11/2026 xuất nhầm bản nháp bài PO. OPC tồn tại để bịt đúng những lỗ rò này."
  },
  {
    num: "07",
    unit: "U1",
    minFull: 12,
    minCompact: 7,
    title: "Thực hành P1: Bắt bệnh nhật ký 5 bước của một solo founder",
    takeaway: "Chưa nhìn ra điểm gãy cấu trúc thì mọi nỗ lực viết prompt dài thêm đều vô tác dụng.",
    visualType: "steps",
    visualData: [
      "Bước 1 (45p chat chung): Vừa code landing page vừa viết 5 email",
      "Bước 2 (Tự chấm): Tin AI báo \"cân đối chuẩn\" mà không mở điện thoại kiểm",
      "Bước 3 (Phiên mới): AI tự đổi màu nút từ xanh sang tím + khẩu hiệu sáo",
      "Bước 4 (Sửa tay 6 lần): Nhắc trong chat nhưng không lưu luật vào file",
      "Bước 5 (Chạm bên ngoài): Gửi thẳng 5 email nháp cho 400 khách hàng"
    ],
    script: "Mở workbook Phần 1: nhật ký 5 bước của Minh. Tôi làm mẫu Bước 2: Minh tin chính AI vừa viết code tự nhận xét giao diện di động — đây là tự chấm tự qua. Các bạn có 8 phút (bản 90p: 5 phút theo cặp) tìm ít nhất 2 điểm gãy còn lại và nêu rủi ro thực tế."
  },
  {
    num: "08",
    unit: "U2",
    minFull: 4,
    minCompact: 3,
    title: "Chuyển vai: Bạn là System Architect, không phải Operator",
    takeaway: "Đừng dùng trí tuệ của chủ sản phẩm để làm công việc điều phối lặp lại hằng ngày.",
    visualType: "compare-flow",
    visualData: {
      leftTitle: "Operator (Thợ vận hành tay)",
      leftPoints: ["Tự gõ từng lệnh nhỏ", "Tự soi từng dòng văn bản", "Cứu hỏa mọi lỗi vặt"],
      rightTitle: "System Architect (P12)",
      rightPoints: ["Đặt hướng & cắt phạm vi", "Giữ gu thẩm mỹ cuối cùng", "Biến mọi lỗi thành quy tắc"]
    },
    script: "Đây là câu quan trọng nhất trong nguyên tắc P12 của tôi: Founder là System Architect, không phải Operator. Thời gian của bạn là tài nguyên khan hiếm nhất. Còn việc đọc comment, chụp màn hình 5 trạng thái, chạy bộ test — đẩy cho máy và quy trình."
  },
  {
    num: "09",
    unit: "U2",
    minFull: 5,
    minCompact: 4,
    title: "Tháp nguyên tắc 4 tầng & Cổng bản sắc – thẩm mỹ (IDENTITY.md)",
    takeaway: "Tầng dưới chỉ siết chặt tiêu chuẩn tầng trên; bản sắc được đo bằng thứ bạn cấm và 3–5 chuẩn tham chiếu thật.",
    visualType: "steps",
    visualData: [
      "Tầng 1: Company (P1–P16) — Luật chung toàn công ty, chỉ Founder sửa",
      "Tầng 2: Project — Đặc thù sản phẩm, thiết kế, kỹ thuật",
      "Tầng 3: Role — Ranh giới và điều cấm từng vai (PM, Design, Dev, QA)",
      "Tầng 4: Task — Tiêu chí nghiệm thu đầu việc + Taste Gate (3–5 mốc chuẩn)"
    ],
    script: "Làm sao để AI giữ đúng chất lượng qua hàng chục dự án? Tầng dưới thừa hưởng tầng trên và chỉ được siết chặt hơn, tuyệt đối không nới lỏng. Và muốn chấm điểm thật chứ không cảm tính, đặt sản phẩm cạnh 3–5 sản phẩm chuẩn như Apple, Tesla, Grok để trả lời: vì sao chưa đạt 10?"
  },
  {
    num: "10",
    unit: "U2",
    minFull: 5,
    minCompact: 4,
    title: "Maker khác Checker & Cái bẫy của lời hứa AI",
    takeaway: "Lời khẳng định \"tôi đã xong\" của AI không phải bằng chứng; bằng chứng là kết quả kiểm tra độc lập sau lần sửa cuối.",
    visualType: "table",
    visualData: {
      headers: ["Nguyên tắc", "Quy định bắt buộc", "Lý do"],
      rows: [
        ["Maker != Checker", "Ai sửa cuối thì không được tự chấm đạt", "Tránh dùng chung một điểm mù"],
        ["Chất lượng bề mặt (P1)", "Ra ngoài: >= 8 từng tiêu chí, >= 9 tổng", "Giữ uy tín tại điểm chạm người dùng"],
        ["Thang chứng cứ (E2)", "Số đếm -> Test -> Snapshot -> Ảnh -> Video", "Không đốt tiền ảnh khi con số trả lời được"],
        ["Dừng 3 lần (E3)", "Sai cùng 1 cổng 3 lần phải dừng báo BLOCKED", "Chặn vòng lặp AI tự sửa quẩn quanh"]
      ]
    },
    script: "Trong OPC có một luật sắt: Maker không bao giờ tự chấm bài mình. Checker chạy kiểm tra sau lần sửa cuối, leo từ nấc chi phí thấp lên cao: kiểm bằng số trước rồi mới tới ảnh. Và sai quá 3 lần cùng một cổng thì dừng lại báo cáo."
  },
  {
    num: "11",
    unit: "U2",
    minFull: 4,
    minCompact: 3,
    title: "Tự chủ theo rủi ro: Khi nào AI tự chạy, khi nào bắt buộc hỏi?",
    takeaway: "Tự động hóa tối đa ở vùng an toàn nội bộ để dồn sự tập trung của con người vào đúng cổng rủi ro ra ngoài.",
    visualType: "table",
    visualData: {
      headers: ["Mức độ", "Tính chất", "Quyền quyết định", "Ví dụ"],
      rows: [
        ["1. Tự chạy nội bộ", "Đảo ngược được", "Bot chủ quản tự chạy", "Đọc tài liệu, viết spec, mở nhánh nháp"],
        ["2. Tham vấn", "Lớn / đổi kiến trúc lõi", "Ý kiến văn bản >= 2 vai", "Đổi kiến trúc lưu trữ, đổi định vị"],
        ["3. Chờ duyệt nguyên văn", "Không đảo ngược / Ra ngoài", "Duyệt đích danh từ Founder", "Đăng bài, gộp PR #N, xóa file, chi tiền"]
      ]
    },
    script: "Ngày 30/10/2026 tôi từng nhắc đội bot: lên spec thôi thì tự làm đi, sao phải hỏi? Thứ gì ở trong máy và sửa lại được thì tự chạy. Thứ gì chạm khách hàng, ví tiền, dữ liệu gốc hoặc gộp nhánh chính thì dừng chờ đúng câu duyệt nguyên văn."
  },
  {
    num: "12",
    unit: "U2",
    minFull: 8,
    minCompact: 3,
    title: "Giao tiếp bằng file & Vòng học hỏi từ sẹo thật",
    takeaway: "Đừng trách AI hay quên; hãy biến mỗi lần bạn phải sửa tay thành một quy tắc kiểm tra nằm trên ổ đĩa.",
    visualType: "steps",
    visualData: [
      "1. Reflect — Vai sở hữu rút quy tắc 1–2 dòng (không tự sửa file gốc)",
      "2. Contradiction Check — Rà cả 4 tầng bảo đảm không nới lỏng cấp trên",
      "3. Promote độc lập — Một vai khác xác thực rồi mới ghi sổ cái",
      "4. Regression Set — Biến ca hỏng thành test chặn vĩnh viễn (không xóa)"
    ],
    script: "Chat chỉ dùng để gửi đường dẫn; kiến thức và quyết định nằm trong file. Mỗi lần tôi bác bỏ một sản phẩm dù đội bot tự chấm 9 điểm, hệ thống kích hoạt vòng học hỏi 4 bước để lỗi đã trả giá một lần không tái diễn miễn phí lần hai."
  },
  {
    num: "13",
    unit: "U2",
    minFull: 14,
    minCompact: 8,
    title: "Bài tập P2: Phân loại 8 tình huống điều phối (Chống bẫy tự chủ)",
    takeaway: "Năng lực của System Architect thể hiện ở việc nhận ra ranh giới rủi ro trước khi sự cố kịp xảy ra.",
    visualType: "table",
    visualData: {
      headers: ["Nhãn", "Ý nghĩa", "Cửa kiểm tra"],
      rows: [
        ["(A) Tự chạy nội bộ", "Đảo ngược được, đúng phạm vi", "Làm xong báo cáo kèm bằng chứng"],
        ["(B) Tham vấn (Consult)", "Kế hoạch lớn / kiến trúc lõi", "Bắt buộc có góp ý >= 2 vai khác"],
        ["(C) Chờ duyệt nguyên văn", "Chạm ngoài hoặc vượt phạm vi lệnh cũ", "Dừng xin xác nhận đích danh"],
        ["(D) Vi phạm quy tắc OPC", "Sai tháp 4 tầng / tách vai / System One / retry", "Chặn ngay lập tức"]
      ]
    },
    script: "Mở workbook Phần 2 (có sẵn bảng tra 3 mức tự chủ ngay phía trên). Bộ đề gồm 8 tình huống lắt léo ngoài đời. Các bạn làm độc lập 10 phút (bản 90p ưu tiên 5 câu 1, 2, 3, 5, 6 trong 5 phút) trước khi tôi chữa từng cái bẫy."
  },
  {
    num: "14",
    unit: "B1",
    minFull: 15,
    minCompact: 0,
    title: "Nghỉ giải lao 15 phút — Chuẩn bị bước vào Case thật & Lab",
    takeaway: "Nghỉ đủ nhịp giúp học viên giữ sự tỉnh táo cho phần thực hành dựng bộ OPC cá nhân ở nửa sau.",
    visualType: "steps",
    visualData: [
      "Thời lượng nghỉ: 15 phút (từ phút 85 tới phút 100)",
      "Bản 90 phút: Bỏ qua bước nghỉ, đi thẳng vào Case thật ở Slide 15",
      "Câu hỏi suy ngẫm: Việc nào tuần qua bạn lặp >= 2 lần mà vẫn đang làm tay?"
    ],
    script: "Chúng ta đã xong phần lý do và 6 trụ cột tư duy. Cả lớp nghỉ 15 phút trước khi xem cấu trúc thật của bộ design:os OPC và tự tay dựng bộ khung của chính mình."
  },
  {
    num: "15",
    unit: "U3",
    minFull: 4,
    minCompact: 2,
    title: "Giải phẫu một hệ OPC thật: Độc lập công cụ, 451 file Markdown",
    takeaway: "Hệ điều hành doanh nghiệp một người nằm ở hệ thống file luật lệ độc lập, không nằm ở một khung chat hay hãng AI cố định.",
    visualType: "table",
    visualData: {
      headers: ["Lớp thư mục (11/12/2026)", "Số lượng thực tế", "Vai trò"],
      rows: [
        ["company/ & principles/", "9 file công ty + 24 principle skill", "Hiến pháp, 4 tầng nguyên tắc, Identity Gate"],
        ["agents/ & skills/", "20 hồ sơ (17 bot + 3 nhóm) · 71 user skill", "Phân vai rõ Maker / Checker & quy trình lặp"],
        ["routines/", "106 lịch chạy (47 bật, 59 tạm dừng)", "Nhịp vận hành tự động theo giờ Asia/Saigon"],
        ["system-one/", "s1-decide + bộ benchmark câu hỏi", "Lớp phân loại rẻ cho các nhãn cố định nội bộ"]
      ]
    },
    script: "Đây là ảnh chụp thật gói design:os OPC xuất ngày 11/12/2026 với tổng cộng 451 file. Toàn bộ cốt lõi chỉ là Markdown thuần. Hôm nay tôi chạy trên Grok Bot, ngày mai mang sang Claude Code, Cursor hay Codex vẫn chạy bình thường mà không bị khóa vào hãng nào."
  },
  {
    num: "16",
    unit: "U3",
    minFull: 4,
    minCompact: 3,
    title: "Case 1: 1 PO + Đội AI Design Agent xử lý 34 thread Figma trong 1 ngày",
    takeaway: "Con người chỉ giữ câu hỏi quyết định hiển thị cho người dùng; AI làm khâu dịch ngữ cảnh, viết mã, chụp chứng cứ và đóng vòng phản hồi.",
    visualType: "steps",
    visualData: [
      "Watcher quét comment Figma mỗi 5 phút -> gom theo đợt",
      "Truy ngược từ tên ảnh chụp app thật -> hook & component code",
      "Hỏi PO 42 lượt trắc nghiệm có sẵn đề xuất (PO mất ~1p/lượt, 29 tin nhắn/tuần)",
      "Worker sửa trong worktree (24 lần giao subagent) + chụp 5 trạng thái",
      "Điều phối chạy lại 12/12 gate -> chặn 2 gate thoát mã 0 báo PASS giả"
    ],
    script: "Tuần 23/10–29/10/2026, trên dự án hơn 10 module nghiệp vụ, riêng ngày 29/10 có 34 thread Figma và cả 34 thread xử lý xong trong ngày (3–114 phút). Đặc biệt, khi worker báo 12/12 gate xanh, điều phối kiểm tra lại và tóm được 2 gate báo PASS giả vì thiếu file."
  },
  {
    num: "17",
    unit: "U3",
    minFull: 4,
    minCompact: 3,
    title: "Case 2 & Case 3: Khóa sự cố bằng cổng kiểm tra & Idempotency",
    takeaway: "Mọi sai sót nghiêm trọng đều phải kết thúc bằng một cổng kiểm tra máy móc chặn ở đầu ra, không phải bằng lời hứa rút kinh nghiệm.",
    visualType: "table",
    visualData: {
      headers: ["Sự cố thật", "Nguyên nhân gốc", "Cổng chặn thêm vào"],
      rows: [
        ["Case 2: Lọt mã lên Facebook (30/10)", "Kiểm tra file nháp, bỏ qua file xuất cuối", "export_markup_lint.py + dấu băm SHA-256"],
        ["Case 3: Đăng trùng Threads #15 (03/11)", "Chạy lại mù ngay sau lỗi timeout", "Chờ >= 60s + đọc trang thật trước retry"]
      ]
    },
    script: "Đừng nghe ai kể chuyện AI màu hồng mà không dám cho xem nhật ký lỗi. Ngày 30/10 lọt thẻ thô vì kiểm tra sai tệp -> gắn lint ngay tệp xuất cuối + mã băm SHA-256. Ngày 03/11 nổ 2 bình luận #15 vì timeout -> bắt đợi tối thiểu 60 giây và đọc trang thật trước khi thử lại."
  },
  {
    num: "18",
    unit: "U3",
    minFull: 3,
    minCompact: 0,
    title: "Case 4: Lớp phân loại rẻ System One & Bài học tối ưu chi phí",
    takeaway: "Dùng lớp phân loại rẻ để gánh việc phân luồng lặp đi lặp lại, nhưng tuyệt đối tách rời nó khỏi các quyết định chạm thế giới thật.",
    visualType: "steps",
    visualData: [
      "Nấc 1: System One (s1-decide) — Nhãn cố định nội bộ (x_triage: 44/44 @ 0.7)",
      "Nấc 2: Script / CLI / API — Đọc dữ liệu có cấu trúc",
      "Nấc 3: Trình duyệt chỉ đọc (jev-read) — Kiểm tra trang công khai",
      "Nấc 4: Model lớn — Chỉ dùng khi độ tin cậy < 0.7 hoặc cần sáng tạo (cấm S1 post/send/delete/spend)"
    ],
    script: "Vận hành dài hạn thì không thể gọi model đắt nhất chỉ để phân loại bình luận. System One đạt 44/44 ở ngưỡng 0.7 cho x_triage, kèm lấy mẫu 10% kiểm chéo. Nhưng nguyên tắc sống còn: System One chỉ định tuyến nội bộ, cấm tuyệt đối hành động ra ngoài."
  },
  {
    num: "19",
    unit: "U3",
    minFull: 10,
    minCompact: 9,
    title: "Case Clinic P3: Mẫu 3 lớp từ ca 30/10 & Thực hành chặn sự cố",
    takeaway: "Một giải pháp chống tái diễn hợp lệ phải trả lời đủ: đặt luật ở đâu, chặn bằng gì trước khi chạy, và chứng minh bằng gì sau khi chạy.",
    visualType: "table",
    visualData: {
      headers: ["Lớp phòng thủ", "Mẫu hoàn chỉnh (ca 30/10)", "Điều kiện đạt bài P3"],
      rows: [
        ["Lớp 1: Luật đúng tầng", "Cấp Company: Cấm thẻ cấu hình thô mọi kênh công khai", "Nêu rõ tầng, không nới lỏng tầng trên"],
        ["Lớp 2: Trước khi chạy", "Linter soi đúng tệp xuất cuối + khớp dấu băm audit", "Điều kiện tất định đo được; cấm \"nhắc AI cẩn thận\""],
        ["Lớp 3: Bằng chứng sau sửa", "Checker độc lập mở link thật, chụp ảnh đối chiếu", "Chỉ rõ người kiểm và chứng cứ sau lần sửa cuối"]
      ]
    },
    script: "Nhìn cột giữa để thấy cách tôi khóa lỗi 30/10 bằng đúng 3 lớp. Giờ bạn chọn Sự cố A (lộ bản nháp) hoặc Sự cố B (gửi trùng do timeout) trong workbook Phần 3 và điền đủ 3 lớp trong 8 phút."
  },
  {
    num: "20",
    unit: "U3",
    minFull: 10,
    minCompact: 3,
    title: "Lộ trình 3 chặng: Đừng sao chép bộ 20 bot ngay từ ngày đầu",
    takeaway: "Quy mô hệ thống tăng theo khối lượng việc lặp đã chứng minh được giá trị, không tăng theo trí tưởng tượng lúc mới lập kế hoạch.",
    visualType: "table",
    visualData: {
      headers: ["Chặng", "Thời điểm", "Việc cần dựng", "Tuyệt đối chưa làm"],
      rows: [
        ["Chặng 1", "Ngày 1–7", "2 file nền + 3 file tự sửa (Identity, Roles 3 vai, Coordination)", "Chưa tạo 10–20 bot riêng lẻ"],
        ["Chặng 2", "Ngày 8–30", "Tách Checker độc lập, bắt buộc Visual Proof & Learning Log", "Chưa tự động hóa đăng bài ra ngoài"],
        ["Chặng 3", "Sau 30 ngày", "Việc lặp >= 2 lần mới viết Skill / Routine / lớp lọc rẻ", "Không thêm bot khi chưa có tải việc thật"]
      ]
    },
    script: "Đừng xem 20 bot rồi tối nay về dựng 20 bot. Ngày 10/10/2026 design:os OPC cũng chỉ bắt đầu từ bộ lõi vài vai, những vai khác chạy bằng lịch rà soát định kỳ cho tới khi có khối lượng việc thật. Hãy bắt đầu từ đúng 3 vai: Founder, Maker, Checker."
  },
  {
    num: "21",
    unit: "U4",
    minFull: 4,
    minCompact: 2,
    title: "Hướng dẫn Lab: Cấu trúc 2 file nền + 3 file tự sửa",
    takeaway: "Bộ khởi động tối thiểu chỉ cần 1 trang rõ ràng cho 4 mảnh: Bản sắc, 3 Vai, Ranh giới rủi ro, và Vòng sửa lỗi.",
    visualType: "steps",
    visualData: [
      "Giữ nguyên 2 file nền: PHILOSOPHY.md & PRINCIPLES.md",
      "Sửa Mảnh 1 (IDENTITY.md): Bài toán gốc + >= 3 điều cấm + 3–5 mốc chuẩn",
      "Sửa Mảnh 2 (ROLES.md): Ranh giới Founder · Maker · Checker (cấm tự chấm)",
      "Sửa Mảnh 3 & 4 (COORDINATION.md): Tự chủ theo rủi ro + 1 dòng Learning Log"
    ],
    script: "Nhìn nhanh mẫu hoàn chỉnh trên màn hình trước khi tự viết. Hai điểm phân biệt bản dùng được thật với bản làm cho có: IDENTITY.md phải nêu được ít nhất 3 thứ bạn ghét nhất, và ROLES.md phải khóa rõ điều gì Maker bị cấm làm."
  },
  {
    num: "22",
    unit: "U4",
    minFull: 21,
    minCompact: 13,
    title: "Thời gian Lab: Tự viết bộ Minimum Viable OPC của chính bạn",
    takeaway: "Giá trị của bộ tài liệu nằm ở những ràng buộc thật được rút từ nỗi đau công việc hiện tại của chính bạn.",
    visualType: "steps",
    visualData: [
      "Nhánh A (Laptop / Web): Dùng tab Starter Kit hoặc trình tạo nhanh bên dưới để sửa 3 file",
      "Nhánh B (Giấy bút): Điền đủ 4 mảnh của Bài tập P4 trên bản in workbook",
      "Giới hạn AI (AL2): Chỉ nhờ gợi ý câu hỏi, con người tự chốt điều cấm và ranh giới duyệt"
    ],
    script: "Đồng hồ chạy 21 phút (bản 90p: 13 phút). Đừng viết cho công ty giả định; hãy viết cho chính dự án bạn đang đau đầu nhất sáng nay. Làm thiết kế thì khóa màu; làm nội dung thì cấm mở bài sáo rỗng; làm sản phẩm thì khóa thao tác xuất bản."
  },
  {
    num: "23",
    unit: "U4",
    minFull: 10,
    minCompact: 6,
    title: "Chấm chéo theo cặp: Áp dụng ngay luật Maker != Checker tại lớp",
    takeaway: "Chấm chéo ngay tại lớp là lần tập dượt đầu tiên để thấy rõ khoảng mù giữa ý định của người viết và cách người khác đọc quy tắc.",
    visualType: "table",
    visualData: {
      headers: ["Tiêu chí (0–2)", "0 điểm", "1 điểm", "2 điểm"],
      rows: [
        ["1. Identity & cấm", "Chỉ tính từ chung chung", "Thiếu mốc chuẩn", "Rõ giọng + >= 3 điều cấm + >= 1 mốc thật"],
        ["2. Maker != Checker", "Tự làm tự chấm", "Thiếu điều bị cấm", "Tách 3 vai + ghi rõ điều Checker/Maker cấm"],
        ["3. Tự chủ rủi ro", "Tự đăng hoặc hỏi hết", "Thiếu chuẩn đảo ngược", "Tách rạch ròi nội bộ vs. chờ duyệt nguyên văn"],
        ["4. Bằng chứng thật", "Ghi \"kiểm tra kỹ\"", "Chưa rõ ai thu", "Chỉ rõ loại chứng cứ thật sau lần sửa cuối"],
        ["5. Vòng học hỏi", "Không có chỗ ghi", "Ghi rời rạc", "Nối 1 lỗi thật thành 1 quy tắc chặn mới"]
      ]
    },
    script: "Hết giờ viết. Đổi bài cho người bên cạnh — không ai tự chấm bài mình. Mỗi người chấm theo 5 tiêu chí thang 0–2 và nói thẳng vì sao tiêu chí nào chưa đạt 2. Cổng đạt là tổng từ 8/10 trở lên và không có điểm 0."
  },
  {
    num: "24",
    unit: "U4",
    minFull: 10,
    minCompact: 4,
    title: "Chữa bài thực tế, câu hỏi chuyển giao & Lời hẹn 7 ngày",
    takeaway: "Một quy trình tối thiểu chạy thật trong 7 ngày có giá trị hơn một bản thiết kế 20 bot nằm yên trong thư mục lưu trữ.",
    visualType: "steps",
    visualData: [
      "Chữa nhanh 2 bài mẫu + Transfer Probe: Đổi sang công cụ AI khác thì bộ 5 file giữ lại 100%",
      "Sáng ngày 1: Đặt bộ 5 file vào gốc 1 dự án thật theo HOW-TO-RUN.md",
      "Ngày 1–6: Cứ sửa tay cho AI >= 2 lần là ghi 1 dòng vào Learning Log",
      "Ngày 7 (15 phút): Biến 1 lỗi thành 1 quy tắc chặn mới và bỏ 1 việc làm tay"
    ],
    script: "Tôi vừa xem nhanh hai bài ở bàn đầu: chú ý đừng ghi \"AI rà lại lỗi chính tả trước khi gửi\" mà hãy đổi thành lệnh chạy bộ kiểm lỗi hoặc ảnh chụp màn hình cuối. Nếu sáng mai công cụ AI đang dùng ngừng chạy, cả 5 file Markdown bạn viết vẫn giữ nguyên 100%, chỉ đổi chỗ cắm. Sáng mai đặt bộ 5 file vào dự án thật, chạy 7 ngày, rồi quay lại sửa đúng 1 quy tắc từ lỗi đầu tiên. Bắt tay vào làm thôi."
  }
];

export const FAQS = [
  {
    q: "Workshop vận hành OPC có yêu cầu học viên phải biết lập trình không?",
    a: "Không. Toàn bộ khung vận hành và bài tập thực hành chạy được bằng giấy bút hoặc các tệp Markdown thuần trên ChatGPT, Claude Web hay Gemini Web. Học viên kỹ thuật có thêm hướng dẫn gắn vào Claude Code, Cursor, Codex hoặc Antigravity trong 3 phút."
  },
  {
    q: "Nên chọn bản workshop 180 phút hay bản rút gọn 90 phút?",
    a: "Bản 180 phút có sẵn 15 phút nghỉ giải lao và đủ thời gian làm trọn 8 tình huống điều phối, 4 case thực tế và 21 phút viết tại chỗ. Bản 90 phút giữ nguyên toàn bộ 4 mục tiêu học tập O1–O4 nhưng yêu cầu 30 phút tự hoàn thiện thêm ở nhà."
  },
  {
    q: "Sự khác biệt cốt lõi giữa dùng AI thông thường và vận hành OPC là gì?",
    a: "Dùng AI thông thường đặt mọi quy tắc vào trí nhớ ngắn hạn của khung chat và để chính AI tự chấm bài của mình. Hệ thống OPC lưu toàn bộ nguyên tắc trên tệp Markdown, tách riêng Maker và Checker, giữ nguyên văn phê duyệt cho hành động ra ngoài và biến mọi sự cố thành cổng kiểm tra cố định."
  },
  {
    q: "Những số liệu và sự cố trong workshop đến từ đâu?",
    a: "Toàn bộ số liệu đều trích trực tiếp từ hệ thống design:os OPC của Jang Trịnh (bản xuất ngày 11/12/2026 gồm 451 tệp, 20 hồ sơ, 71 skill, 106 routine) và nhật ký vận hành tuần 23/10–29/10/2026 (34 thread Figma, 29 tin nhắn PO, sự cố lộ thẻ thô 30/10 và đăng trùng Threads 03/11). Lớp thí điểm thực tế chưa chạy nên chưa có số liệu đo hiệu quả học tập."
  },
  {
    q: "Tôi có thể dùng lại bộ Starter Kit cho công ty hoặc công cụ AI khác không?",
    a: "Có. Toàn bộ Starter Kit gồm 2 tệp nền tham chiếu và 3 tệp tự chỉnh sửa viết bằng Markdown thuần theo giấy phép PolyForm Shield 1.0.0: bạn được dùng miễn phí cho dự án cá nhân hoặc công việc nội bộ, không phụ thuộc vào bất kỳ nền tảng AI nào."
  }
];
