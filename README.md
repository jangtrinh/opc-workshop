# OPC Workshop — Vận Hành One-Person Company

Bộ tài liệu và ứng dụng web tương tác của Jang Trịnh giúp chuyển từ chat AI rời rạc sang vận hành One-Person Company (`OPC`).

- **Trang web & Slide trực tiếp:** [https://jangtrinh.github.io/opc-workshop/](https://jangtrinh.github.io/opc-workshop/)
- **Phiên bản trang web rút gọn:** `3` chặng cốt lõi, `12` slide giảng dạy, `3` case thực tế và `3` tệp Starter Kit.
- **Giấy phép:** `PolyForm Shield License 1.0.0` (miễn phí, mã nguồn cung cấp kèm điều khoản chống bán lại; xem [LICENSE](LICENSE)).

---

## Đối chiếu nhanh: Chợ chat hỏi-đáp vs. Hệ điều hành OPC

| Tiêu chí | Chợ chat hỏi-đáp | Hệ điều hành OPC |
|---|---|---|
| Vai trò Founder | Tự gõ lệnh vặt và tự sửa tay | System Architect: đặt hướng và duyệt điểm chốt |
| Nơi lưu quy tắc | Trôi theo từng khung chat | Lưu cố định trong `3` tệp Markdown |
| Kiểm tra đầu ra | Cùng một phiên AI tự khen đạt | Tách bạch Maker != Checker kèm bằng chứng thật |
| Chạm thế giới thật | Dễ gửi nhầm hoặc chạy lặp | Chờ duyệt nguyên văn và khóa chống trùng |

---

## Ba chặng nội dung trên trang web

1. **Chặng 1: Vì sao cần OPC.** Điểm qua `4` lỗi cấu trúc khi dùng AI rời rạc. Nút thắt Founder đốt `75%` hạn mức bot tuần, tự chấm tự qua, trượt ngữ cảnh và lặp lỗi mù.
2. **Chặng 2: Lối tư duy System Architect.** Founder giữ đúng `3` việc kiến trúc và tách ranh giới Maker != Checker. Hệ thống áp dụng tháp `4` tầng và tự chủ `3` mức theo rủi ro đảo ngược.
3. **Chặng 3: Case thật & Starter Kit 3 tệp.** Học viên xem `3` case từ `design:os OPC`: `34` thread Figma với `29` tin nhắn PO, lộ thẻ `30/10`. Sau đó là sự cố đăng trùng Threads `#15` ngày `03/11` và `3` tệp Markdown chuẩn để chạy thực tế.

---

## Cấu trúc kho lưu trữ

| Đường dẫn | Mục đích |
|---|---|
| [index.html](index.html) & `assets/` | Ứng dụng web tĩnh gồm `3` chặng, `12` slide trình chiếu, `3` case thật và `3` tệp Starter Kit |
| [materials/slides-and-script.md](materials/slides-and-script.md) | Kho lưu trữ giáo án đầy đủ bản `180p/90p` với `24` slide và lời giảng chi tiết |
| [materials/facilitator-guide.md](materials/facilitator-guide.md) | Tài liệu dành cho giảng viên bản `180p/90p` kèm kịch bản từng phút và đáp án |
| [materials/learner-workbook.md](materials/learner-workbook.md) | Phiếu thực hành sạch dành cho học viên trong lớp `180p/90p` |
| [materials/starter-kit/](materials/starter-kit/HOW-TO-RUN.md) | Thư mục gốc gồm `6` tệp (`PHILOSOPHY.md`, `PRINCIPLES.md`, `IDENTITY.md`, `ROLES.md`, `COORDINATION.md`, `HOW-TO-RUN.md`) |

---

## Chạy cục bộ

Mở máy chủ tĩnh từ thư mục gốc của kho lưu trữ:

```bash
python3 -m http.server 4365 --bind 127.0.0.1
```

Sau đó truy cập `http://127.0.0.1:4365/`.
