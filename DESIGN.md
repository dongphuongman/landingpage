# DESIGN.md: Landing page Orgo

> Trạng thái: **đã được người dùng duyệt ngày 30/12/2026**. Mô tả trang trong repo.
> Orgo chưa có bộ nhận diện. Tên "Orgo" viết bằng chữ; chưa có logo.

## 1. Tính cách
Ấm, rõ ràng, điềm tĩnh. Nói với chủ doanh nghiệp không rành kỹ thuật: chữ to, nền giấy ấm, một màu xanh đậm cho hành động, không hiệu ứng phô trương.

## 2. Màu
| Biến | Mã | Dùng ở |
|---|---|---|
| `--bg` | #FBF7F0 | nền trang, đầu trang |
| `--surface` | #FFFFFF | thẻ, khung minh họa, ô nhập |
| `--band` | #F3ECDF | nền phần Ba bước, Ví dụ theo ngành, Biểu mẫu |
| `--soft` | #E3F0EA | phần Quyền quyết định, nền mục "Từ ý tưởng đến phần mềm chạy thật", tin của trợ lý, dòng lưu ý, nhãn, hover nút viền |
| `--ink` | #1D2A26 | chữ chính |
| `--muted` | #4B5A54 | đoạn phụ, chú thích |
| `--line` | #E2D9C8 | viền trang trí |
| `--field` | #7D877F | viền ô nhập, nút menu, nút phụ trong hình |
| `--primary` | #0F5C4D | nút chính, liên kết, số bước, icon |
| `--primary-dark` | #0A4338 | hover, active nút chính |
| `--on-primary` | #FFFFFF | chữ trên primary |
| `--accent` | #E9A23B | chỉ trong minh họa đầu trang, không dùng cho chữ |
| `--focus` | #B45309 (chân trang #FFD166) | viền focus |
| `--foot` | #12332C | chân trang; chữ #FFFFFF, #EEF1F0, dòng cuối #C5CDCA |

Gợi ý trong ô: #626B73. Lỗi: viền #B3261E, chữ #A1201A.
Trạng thái việc (nền / chữ): Đã xong #DCF1E3 / #14592F; Chờ duyệt #FDECC4 / #6D4300; Chờ việc trước, Phiên bản #E8EAED / #3D4550. Luôn có chữ, không chỉ dùng màu.
Góp ý trên tài liệu: nền #FFF3D1, chữ #3D2C00, vạch trái 4px #B7791F.

## 3. Chữ
Be Vietnam Pro 400, 600, 700 (bộ ký tự latin và vietnamese), file trong `fonts/`. Giấy phép SIL OFL 1.1, © 2021 The Be Vietnam Pro Project Authors; nguồn: gói `@fontsource/be-vietnam-pro`.

| Vai trò | Dưới 960px | Từ 960px | Đậm |
|---|---|---|---|
| H1 | 32px | 52px | 700 |
| H2 | 28px | 36px | 700 |
| H3 | 20px (tính năng 24px) | như trái | 700 |
| Thân bài | 17px | 18px | 400 |
| Trong khung minh họa, chú thích, nhãn | 16px | 16px | 400/600 |
| Nút, ô nhập | 17px (nút trên menu 16px) | như trái | 600 / 400 |
| Tên "Orgo" | 28px | 28px | 700 |

Dãn dòng 1.6 (tiêu đề 1.2). Không có chữ dưới 16px. Tiêu đề dùng `text-wrap: balance`. Chữ dài tự xuống dòng.

## 4. Khoảng cách
Thang: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80, 96px.
Lề trang 20px (từ 960px: 40px). Đệm phần 64px (96px). Tiêu đề phần cách nội dung 32px (48px). Lưới thẻ 16px (24px).

## 5. Bo góc, viền, bóng
Nút, ô nhập, dòng lưu ý 12px. Thẻ, khung, câu hỏi 16px. Tin nhắn 16px, góc đuôi 4px. Nhãn trạng thái 999px. Viền 1px `--line`. Bóng duy nhất: `0 8px 24px rgba(29,42,38,.07)`.

## 6. Nút và liên kết
| Loại | Mặc định | Hover | Active | Focus |
|---|---|---|---|---|
| Nút chính (cao từ 52px, đệm 12×24) | nền primary, chữ trắng | nền primary-dark, nhích lên 1px | nền primary-dark, không nhích | viền 3px `--focus`, cách 3px |
| Nút viền (menu; cao từ 44px máy tính, 52px điện thoại) | viền 2px primary | nền soft | như hover | như trên |
| Liên kết phụ (cao từ 44px) | primary 600, gạch chân 1px | gạch 2px | | như trên |
| Liên kết menu | ink, không gạch chân | primary, gạch chân | | như trên |

Mỗi màn hình một nút chính; nút trên menu dùng kiểu viền. Biểu mẫu kiểm và báo kết quả ngay (không gọi mạng) nên nút gửi không có trạng thái đang tải. Khi nối nơi nhận thật phải thiết kế thêm trạng thái đang gửi và gửi lỗi.

## 7. Thẻ, khung minh họa, câu hỏi
- Thẻ: nền surface, viền, bóng, đệm 24px; icon 32px nét 1.8, tiêu đề, đoạn muted. Không bấm được nên không có hover.
- Thẻ ví dụ theo ngành: dùng kiểu Thẻ (icon 32px, H3 tên ngành, đoạn muted), khác thẻ ở phần Ví dụ là không có nhãn.
- Thẻ quy trình: thẻ surface, đệm 20px (từ 720px: 24px), cách nhau 24px, nối bằng nét đứt 2px `--primary`. Ô số 48×48, viền 2px `--primary`, bo 12px. Vai trò gồm icon 24px trong vòng tròn `--soft` 48px, nhãn "Phụ trách" `--muted` 16px và tên 600.
- Khung minh họa: đệm 16px (máy tính 24px), đầu khung 600 có vạch dưới, chú thích giữa bên dưới. Nút trong hình là chữ có viền, không focus được.
- Bảng việc: mỗi việc xếp dọc (việc, người làm, nhãn trạng thái); dòng cột "Việc · Người làm · Trạng thái" ở trên. Vẫn là `table` cho trình đọc màn hình.
- Câu hỏi: `details/summary`, cao từ 56px, mũi tên xoay khi mở, hover chữ primary, mặc định đóng.

## 8. Ô nhập và biểu mẫu
- Nhãn 600 đặt trên ô, cách 8px; các ô cách 20px. Ô cao từ 52px, đệm 12×16, ô nhu cầu 4 dòng, kéo dọc được.
- Mặc định viền 1px `--field`; hover viền ink; focus viền 3px `--focus`; lỗi viền 2px #B3261E, chữ lỗi 600 ngay dưới ô, `aria-invalid` và `aria-describedby`.
- Kiểm khi bấm gửi; focus nhảy vào ô lỗi đầu tiên; ô đang lỗi được kiểm lại khi gõ.
- Số điện thoại: bỏ khoảng trắng và `. - ( )`, rồi `+84|84|0` cộng 9–10 chữ số. Email: `a@b.cd`, tên miền không có hai dấu chấm liền nhau.
- Dòng lưu ý (nền soft) luôn ngay trên nút gửi.
- Gửi thành công: biểu mẫu được thay bằng dấu tick 56px, "Cảm ơn bạn" (nhận focus) và một đoạn.
- Không có `action`, không có `name` trên ô, không lưu gì.

## 9. Màn hình, luồng, bố cục
Một trang cuộn: Đầu trang → Màn hình đầu → Vấn đề → Ba bước → Tính năng → Quyền quyết định → Ví dụ → Ví dụ theo ngành → Từ ý tưởng đến phần mềm chạy thật → Hỏi đáp → Biểu mẫu → Chân trang.
Mọi nút "Đặt lịch xem demo" → Biểu mẫu → (lỗi tại ô) → Cảm ơn. "Xem cách dùng" → Ba bước.
Trang tĩnh nên không có trạng thái đang tải hay trống; lỗi và thành công chỉ có ở biểu mẫu.

Nội dung rộng tối đa 1160px (Hỏi đáp 880px). Đầu trang dính, cao 64px (72px).

| | Dưới 720px | 720–959px | Từ 960px |
|---|---|---|---|
| Menu | nút 48×48, danh sách mở xuống | như trái | ngang, kèm nút viền |
| Màn hình đầu | 1 cột, nút rộng hết, hình bên dưới | 1 cột, nút và liên kết ngang | 2 cột 1.1 : 0.9 |
| Lưới thẻ | 1 cột | 2 cột | 3 cột |
| Ba bước | 1 cột | 1 cột | 3 cột |
| Thẻ quy trình | thẻ xếp một cột | thẻ chia 3 cột (48px, nội dung, 248px) | như 720–959px |
| Chữ cạnh hình | chữ trên, hình dưới | như trái | 2 cột, đổi bên ở hàng 2 |
| Biểu mẫu | 1 cột | 1 cột | tiêu đề trái, ô phải |
| Chân trang | liên kết xếp dọc | xếp ngang | xếp ngang |

## 10. Ảnh, icon, chuyển động, tiếp cận
- Hình đầu trang và icon là SVG tự vẽ cho bản mẫu này, không có chữ, `aria-hidden`. Không ảnh chụp.
- Chuyển động: cuộn mượt và nút nhích 0.15s, chỉ khi `prefers-reduced-motion: no-preference`.
- Nhãn chỉ cho trình đọc màn hình: "Mở menu" / "Đóng menu", "Menu chính", "Menu cuối trang".
- Dưới 960px, nút menu hiện dấu × khi menu đang mở; menu cao hơn màn hình thì cuộn bên trong. Tắt JavaScript: không có nút menu, menu hiện sẵn và đầu trang không dính.
- Menu đóng khi chọn mục hoặc bấm Esc. Vùng bấm từ 44px. Tương phản chữ từ 4.5:1.

## 11. Không làm
Không thêm khách hàng, lời chứng thực, số liệu, giá, logo đối tác. Không chữ dưới 16px. Không màu hành động thứ hai. Không tải tài nguyên ngoài. Không coi tên viết chữ là logo chính thức.
