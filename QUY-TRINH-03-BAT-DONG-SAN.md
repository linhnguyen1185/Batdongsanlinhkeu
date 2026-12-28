# Quy trình 03 — Tạo Video Bất Động Sản Tỉnh Thành Mới (Tập 3/4)

Quy trình đóng gói sản xuất **video dọc 9:16 (1080×1920, 75–85 giây)** phân tích **bất động sản giá trị dòng tiền cao và các cực đô thị hóa lớn** của 34 tỉnh, thành Việt Nam sau sáp nhập 2025.

> **Nguyên tắc chung chuỗi 4 tập:** Bỏ hoàn toàn *tọa độ, diện tích, độ cao, giáp ranh*. Bật **`"hook_manh": true`** cho **Hook 3 lớp trong 3–5 giây đầu** (*Âm thanh + Hình ảnh + Audio*). Không nói đất trống/tin đồn, không bịa giá hay lợi suất, không khuyến nghị mua/bán.

---

## 1. Cấu trúc Hook 3 lớp trong 3–5 giây đầu (`hook_manh: true`)

- **Hook Âm thanh (`am.py`):** `0.00–0.55s` riser + whoosh lao vào → `0.50s` sub-bass impact + tiếng khóa mục tiêu + chuông sáng → nhịp xung radar `0.45s` → cú vút mạnh chuyển sang Cảnh 2.
- **Hook Hình ảnh (`canh.js`):** Cú lao vệ tinh `3,4×` đâm thẳng xuống lõi đô thị trung tâm (`can_canh`) → chớp sáng nhẹ + 2 vòng radar xoay ngược chiều + 4 góc khung HUD khóa mục tiêu → tiêu đề 2 nhịp (`BA TỈNH GỘP MỘT` → `CHỈ ĐÚNG 3 CỰC NÀY`) + số lớn `3 CỰC HÚT TIỀN`.
- **Hook Audio (`< 4,8 giây`, 16–20 âm tiết):**
  - *Kiểu sáp nhập – lọc cực thật:* `"Ba tỉnh gộp một. Nhưng dòng tiền thật ở [Tỉnh] mới chỉ tụ về đúng ba cực này."`
  - *Kiểu cảnh báo ngược đám đông:* `"Rất nhiều người vẫn nhìn nhầm [Tỉnh] mới. Dòng tiền thật chỉ khóa ở ba tọa độ này."`
  - *Kiểu con số dân số thực:* `"Hơn [X] triệu dân về chung một tỉnh. Tiền đổ về đâu ở [Tỉnh] mới?"`
  - *Kiểu đối đầu 3 cực đô thị:* `"[Đô thị A], [Đô thị B] hay [Đô thị C]? Đâu mới là cực giữ dòng tiền mạnh nhất [Tỉnh] mới?"`

---

## 2. Tiêu chí chọn 3–4 cực bất động sản dòng tiền & đô thị hóa lớn

Chỉ chọn các khu vực có **nhu cầu ở thực, kinh doanh hoặc hạ tầng lớn đã xác lập**:
1. **Lõi đô thị trung tâm hành chính mới & hướng giãn dân ở thực** (mật độ dịch vụ, thương mại, cho thuê ổn định).
2. **Cực công nghiệp / cửa ngõ sát đại đô thị** (chuỗi KCN lớn hút chuyên gia, kỹ sư, công nhân ở thực).
3. **Cực đô thị sân bay / du lịch quốc tế** (dòng khách lưu trú quanh năm, dịch vụ thương mại mật độ cao).
4. **Cực khu kinh tế ven biển / cảng biển / đô thị trung tâm tỉnh cũ** hưởng lợi trực tiếp từ cao tốc Bắc – Nam và hành lang kinh tế mới.

---

## 3. Công thức 13 cảnh chuẩn (315–350 âm tiết · ~78–84 giây)

| Cảnh | Kiểu `hinh` | Nội dung & Vai trò |
|---|---|---|
| **1** | `can_canh` | **Hook 3 lớp** lao vào lõi đô thị trung tâm (`tieu_de` 2 nhịp + `so` cực dòng tiền) |
| **2** | `vi_tri` | **Bản đồ tam giác/tứ giác tăng trưởng:** Ghim 3–4 cực đô thị lớn (không đọc diện tích) |
| **3** | `bo_bien` *(nếu có biển)* | Tài nguyên mặt biển / cửa ngõ cảng biển & kinh tế biển |
| **4** | `giao_thong` | **Xương sống hạ tầng:** Vẽ chạy nét cao tốc, quốc lộ, đường sắt nối các cực đô thị |
| **5** | `gop` | **Bối cảnh sáp nhập 2025:** Liên kết không gian đô thị – công nghiệp – dịch vụ liền mạch |
| **6–11** | `lop` × 6 | **Phân tích sâu 3–4 cực dòng tiền & đô thị hóa** (mỗi cực 1–2 cảnh: lõi hiện hữu + cực mở rộng/hạ tầng động lực) |
| **12** | `tong_ket` | Tóm gọn vai trò riêng của từng cực trong 1 câu |
| **13** | `keu_goi` | Câu hỏi lựa chọn giữa 3 cực lớn (`"Xét về dòng tiền và đô thị hóa, bạn chọn A, B hay C?"`) |

---

## 4. Nguyên tắc kiểm chứng & miễn trừ

- Mọi quyết định thành lập khu kinh tế, quy hoạch chung đô thị, chiều dài bờ biển, tuyến cao tốc phải ghi rõ nguồn trong `nguon` và lưu ý cập nhật quy hoạch sau sáp nhập 2025 trong `can_doi_chieu`.
- Luôn ghi chú trong `can_doi_chieu`: *"Nội dung mang tính phân tích không gian đô thị và hạ tầng, không phải khuyến nghị đầu tư hay cam kết sinh lời."*

---

## 5. Kịch bản mẫu & lệnh chạy nhanh

- Mẫu đã kiểm thử: [`kich-ban/15-ninh-binh-03-bat-dong-san.json`](kich-ban/15-ninh-binh-03-bat-dong-san.json) · [`kich-ban/23-khanh-hoa-03-bat-dong-san.json`](kich-ban/23-khanh-hoa-03-bat-dong-san.json)

```bash
python3 dung-video-bat-dong-san/scripts/kiem.py kich-ban/15-ninh-binh-03-bat-dong-san.json
python3 dung-video-bat-dong-san/scripts/chuan_bi.py kich-ban/15-ninh-binh-03-bat-dong-san.json dung/15-ninh-binh-03-bat-dong-san
python3 dung-video-bat-dong-san/scripts/giong.py kich-ban/15-ninh-binh-03-bat-dong-san.json dung/15-ninh-binh-03-bat-dong-san
python3 dung-video-bat-dong-san/scripts/xuat.py anh kich-ban/15-ninh-binh-03-bat-dong-san.json dung/15-ninh-binh-03-bat-dong-san dung/15-ninh-binh-03-bat-dong-san/anh
python3 dung-video-bat-dong-san/scripts/dung.py kich-ban/15-ninh-binh-03-bat-dong-san.json dung/15-ninh-binh-03-bat-dong-san ninh-binh-03-bat-dong-san.mp4
```
