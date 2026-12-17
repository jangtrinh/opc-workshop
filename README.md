# OPC Workshop — Hệ Điều Hành Kinh Doanh Một Người

Ứng dụng web tương tác của Jang Trịnh hướng dẫn chuyển từ chat AI cảm tính sang hệ điều hành kinh doanh một người (`OPC`).

- **Trang web & Slide trực tiếp:** [https://jangtrinh.github.io/opc-workshop/](https://jangtrinh.github.io/opc-workshop/)
- **Cấu trúc trang web:** `3` chặng cốt lõi, `12` slide giảng dạy, `3` ứng dụng ngành và Starter Kit `4` tệp Markdown (gồm `INTERVIEW.md`).
- **Giấy phép:** `PolyForm Shield License 1.0.0` (miễn phí, có điều khoản chống bán lại trong [LICENSE](LICENSE)).

---

## Đối chiếu nhanh: Chat AI rời rạc vs. Hệ điều hành OPC

| Khía cạnh | Chat AI rời rạc | Hệ điều hành OPC |
|---|---|---|
| Vai trò chủ doanh nghiệp | Tự làm mọi khâu nhỏ và tự sửa tay | System Architect: đặt chuẩn và duyệt điểm chạm khách |
| Bản sắc & chuyên môn | Trôi theo từng đoạn chat ngắn hạn | Lưu cố định trong `3` tệp Markdown chuẩn |
| Kiểm soát rủi ro | AI tự viết rồi tự nhận đạt chuẩn | Tách Người làm khác Người kiểm cùng cổng cấm rõ ràng |
| Chạm khách hàng thật | Dễ lọt lỗi chuyên môn hoặc gửi trùng | Duyệt nguyên văn và kiểm tra đúng bản gửi khách |

---

## Ba chặng nội dung trên trang web

1. **Chặng 1: Vì sao cần OPC.** Chỉ ra `4` điểm gãy khi làm một mình bằng AI rời rạc. Đó là nghẽn ở chủ doanh nghiệp, loãng chất thương hiệu, tự viết tự duyệt và lặp lỗi mù.
2. **Chặng 2: Lối tư duy System Architect.** Chủ doanh nghiệp giữ đúng `3` việc kiến trúc và tách khâu soạn nháp khỏi khâu rà soát. Hệ thống khóa tháp `4` tầng một chiều và tự chủ `3` mức theo rủi ro chạm khách.
3. **Chặng 3: Ứng dụng ngành & Starter Kit 4 tệp Markdown.** Trình bày `3` ứng dụng **Yoga Business**, **Xây cộng đồng** và **Nutritionist** theo `4` góc nhìn. Kèm `INTERVIEW.md` (34 câu hỏi phỏng vấn Owner × AI có `Câu 0` hỏi nghề nghiệp trước, mục `Hiểu đơn giản` và `Ví dụ` sát ngành) cùng `3` tệp vận hành dùng trong `15` phút.

---

## Kết nối Tầng 2 nâng cao: Kho tri thức có trích nguồn

- **Tầng 1 (dùng ngay hằng tuần):** Bạn tự sửa `3` tệp `IDENTITY.md`, `ROLES.md` và `COORDINATION.md` mỗi tuần cho các quy trình chính.
- **Tầng 2 (`design-os-knowledge-builder`):** Khi cần kho kiến thức chuyên ngành chuẩn xác để AI không bịa số liệu, đưa `3` tệp OPC làm la bàn. Hệ thống [design-os-knowledge-builder](https://github.com/jangtrinh/design-os-knowledge-builder) sẽ đọc và đề xuất gói tri thức cần đóng băng nguồn. Nguồn này nuôi ngược cho khâu làm lẫn khâu kiểm duyệt.

---

## Cấu trúc kho lưu trữ

| Đường dẫn | Mục đích |
|---|---|
| [index.html](index.html) & `assets/` | Trang web tĩnh gồm `3` chặng, `12` slide trình chiếu, `3` ứng dụng ngành, Starter Kit `4` tệp Markdown và phần nối Tầng 2 |
| [materials/](materials/slides-and-script.md) | Kho lưu trữ giáo án gốc mở rộng gồm bộ slide đầy đủ, tài liệu giảng viên, phiếu học viên và bộ `7` tệp trong `starter-kit/` |

---

## Chạy cục bộ

Mở máy chủ tĩnh từ thư mục gốc của dự án:

```bash
python3 -m http.server 4365 --bind 127.0.0.1
```

Sau đó mở địa chỉ `http://127.0.0.1:4365/` trên trình duyệt.