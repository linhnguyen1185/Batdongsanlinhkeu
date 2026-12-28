# Quy trình 01 — Tạo Video Du Lịch Tỉnh Thành Mới (Tập 1/4)

Quy trình đóng gói sản xuất **video dọc 9:16 (1080×1920, 75–85 giây)** chuyên đề **Du lịch – Danh thắng – Cung đường trải nghiệm** cho 34 tỉnh, thành Việt Nam sau sáp nhập 2025.

> **Nguyên tắc chung chuỗi 4 tập:** Bỏ hoàn toàn các cảnh địa lý cơ bản (*tọa độ, diện tích, độ cao, giáp ranh*). Kích hoạt **`"hook_manh": true`** để đồng bộ **Hook 3 lớp trong 3–5 giây đầu** (*Hook âm thanh + Hook hình ảnh + Hook audio*).

---

## 1. Cấu trúc Hook 3 lớp trong 3–5 giây đầu (`hook_manh: true`)

- **Hook Âm thanh (`am.py`):** `0.00–0.55s` riser + whoosh lao vào → `0.50s` sub-bass impact + tiếng khóa mục tiêu + chuông kim loại → nhịp xung radar `0.45s` → cú vút chuyển sang Cảnh 2.
- **Hook Hình ảnh (`canh.js`):** Cú lao vệ tinh `3,4×` từ trên cao đâm thẳng xuống danh thắng đẹp nhất (`can_canh`), chớp sáng nhẹ + 2 vòng radar xoay ngược chiều + 4 góc khung HUD khóa mục tiêu + tiêu đề nhảy 2 nhịp + con số/nhãn lớn (`6 TỌA ĐỘ VÀNG`).
- **Hook Audio (Lời đọc `< 4,8 giây`, 16–22 âm tiết):** Chia 2 nhịp ngắn, tạo tò mò tức thì:
  - *Kiểu 3 miền cảnh sắc:* `"Một chuyến đi qua ba miền cảnh sắc. Đây là sáu tọa độ du lịch đẹp nhất [Tỉnh] mới."`
  - *Kiểu hành trình 1 ngày:* `"Sáng chèo thuyền [A], trưa sang [B], chiều ngắm biển [C]. Tất cả nay chung một tỉnh."`
  - *Kiểu số lượng cực đại:* `"Một tỉnh mà gom trọn bốn vịnh biển đẹp bậc nhất Việt Nam. Đây là bản đồ du lịch [Tỉnh] mới."`

---

## 2. Công thức 13 cảnh chuẩn (315–350 âm tiết · ~75–84 giây)

| Cảnh | Kiểu `hinh` | Nội dung & Vai trò |
|---|---|---|
| **1** | `can_canh` | **Hook 3 lớp** lao thẳng vào thắng cảnh biểu tượng nhất (`tieu_de` 2 nhịp + `so` nổi bật) |
| **2** | `vi_tri` | **Bản đồ 3 cực du lịch** từ bắc xuống nam / từ núi ra biển (`ghim` 3 điểm tách thoáng, không đọc diện tích) |
| **3** | `bo_bien` *(nếu có biển)* | Không gian biển đảo / rừng ngập mặn / cung đường ven biển nổi bật |
| **4** | `giao_thong` | **Di chuyển thuận tiện:** Cao tốc, quốc lộ, đường sắt nối các điểm du lịch |
| **5** | `gop` | **Bối cảnh sáp nhập 2025:** Các tỉnh cũ gộp lại tạo cung đường du lịch liên hoàn |
| **6–11** | `lop` × 6 | **6 chặng du lịch tiêu biểu** trải đều qua các tỉnh cũ (mỗi cảnh 1 `gan` bay sát 12–18 km: di sản UNESCO, vườn quốc gia, vịnh/đảo, hồ lớn, bãi biển, đặc khu) |
| **12** | `tong_ket` | Tóm gọn bức tranh cảnh sắc trong 1 câu đọng lại |
| **13** | `keu_goi` | Câu hỏi check-in kéo bình luận (`"Bạn đã đi mấy trên 6?"` hoặc `"Bạn chọn A hay B?"`) và dẫn sang **Tập 2 (Đặc sản)** |

---

## 3. Lưu ý kiểm chứng & dựng hình

- **Ảnh vệ tinh 2016:** Ưu tiên chọn danh thắng thiên nhiên rõ nét từ vệ tinh (vịnh, đảo, núi đá vôi, hồ lớn, rừng quốc gia, đồi cát, cửa sông). Nếu có công trình mới xây sau 2016 (như chùa Tam Chúc), ghi rõ vào `can_doi_chieu` và mô tả cảnh quan tự nhiên (hồ, núi).
- **Di sản & danh hiệu ("đầu tiên", "duy nhất", UNESCO, Ramsar):** Bắt buộc có nguồn trong `nguon`.
- **Tọa độ mặt nước/vịnh/đảo ngoài ranh giới đất liền:** Thêm `"ngoai": true` (đảo xa như Trường Sa, Hoàng Sa, Phú Quý thêm `"xa": true`).

---

## 4. Kịch bản mẫu & lệnh chạy nhanh

- Mẫu đã kiểm thử: [`kich-ban/15-ninh-binh-01-du-lich.json`](kich-ban/15-ninh-binh-01-du-lich.json) · [`kich-ban/23-khanh-hoa-01-du-lich.json`](kich-ban/23-khanh-hoa-01-du-lich.json)

```bash
python3 dung-video-bat-dong-san/scripts/kiem.py kich-ban/15-ninh-binh-01-du-lich.json
python3 dung-video-bat-dong-san/scripts/chuan_bi.py kich-ban/15-ninh-binh-01-du-lich.json dung/15-ninh-binh-01-du-lich
python3 dung-video-bat-dong-san/scripts/giong.py kich-ban/15-ninh-binh-01-du-lich.json dung/15-ninh-binh-01-du-lich
python3 dung-video-bat-dong-san/scripts/xuat.py anh kich-ban/15-ninh-binh-01-du-lich.json dung/15-ninh-binh-01-du-lich dung/15-ninh-binh-01-du-lich/anh
python3 dung-video-bat-dong-san/scripts/dung.py kich-ban/15-ninh-binh-01-du-lich.json dung/15-ninh-binh-01-du-lich ninh-binh-01-du-lich.mp4
```
