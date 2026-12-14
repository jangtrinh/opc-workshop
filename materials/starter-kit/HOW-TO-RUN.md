# Hướng Dẫn Cài Đặt Trong 3 Phút (`HOW-TO-RUN.md`)

Bộ `starter-kit/` gồm 2 file nền tham chiếu (`PHILOSOPHY.md`, `PRINCIPLES.md`) và 3 file bạn tự chỉnh sửa theo dự án của mình (`IDENTITY.md`, `ROLES.md`, `COORDINATION.md`). Toàn bộ là Markdown thuần, không khóa vào ứng dụng nào. Chọn đúng công cụ bạn đang dùng:

## 1. Claude Code
1. Chép 5 file (`PHILOSOPHY.md`, `PRINCIPLES.md`, `IDENTITY.md`, `ROLES.md`, `COORDINATION.md`) vào thư mục `.opc/` ở gốc dự án.
2. Thêm vào `CLAUDE.md` dòng tham chiếu:
   - `"Đọc .opc/PHILOSOPHY.md, .opc/PRINCIPLES.md, .opc/IDENTITY.md, .opc/ROLES.md, .opc/COORDINATION.md trước khi thực hiện việc dự án."`
3. Khi kiểm chứng: mở **một phiên mới hoàn toàn** hoặc gọi subagent tách biệt chỉ đóng vai `Checker` theo `ROLES.md`.

## 2. Cursor / Windsurf / Antigravity
1. Đặt 5 file vào thư mục `docs/opc/` (hoặc `.cursor/rules/`).
2. Trong file rule chính (`.cursor/rules/opc.mdc` hoặc `GEMINI.md` / `AGENTS.md`), ghi rõ: Maker phải áp dụng `IDENTITY.md` và dừng ở các hành động chạm thế giới thật trong `COORDINATION.md`.
3. Luôn tạo cuộc hội thoại mới khi đóng vai `Checker` để tránh giữ chung ngữ cảnh thiên vị với `Maker`.

## 3. Codex CLI / Grok CLI
1. Gộp hoặc liên kết nội dung rút gọn vào `AGENTS.md` ở thư mục gốc repo.
2. Giữ nguyên cổng duyệt của con người: mọi lệnh `push`, `merge`, `publish`, `delete` hay chi tiền chỉ chạy khi bạn gõ xác nhận đích danh.

## 4. Không dùng công cụ lập trình (chỉ dùng ChatGPT / Claude Web / Gemini Web)
1. Tạo một Project hoặc Gem mới và tải 5 file Markdown này vào mục **Project Knowledge / Instructions**.
2. Tạo **2 cuộc hội thoại cố định**: một cửa sổ đặt tên `Maker - Thực thi`, một cửa sổ đặt tên `Checker - Soi lỗi`.
3. Dán đầu ra của cửa sổ `Maker` sang cửa sổ `Checker` để đối chiếu với `IDENTITY.md` trước khi bạn duyệt gửi ra ngoài.
