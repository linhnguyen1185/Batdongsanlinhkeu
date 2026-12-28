# Quy trình 04 — Tạo Video Di Sản Văn Hóa Tỉnh Thành Mới (Tập 4/4)

Quy trình đóng gói sản xuất **video dọc 9:16 (1080×1920, 75–85 giây)** chuyên đề **Di sản văn hóa – Lịch sử – Kiến trúc cổ – Lễ hội & Làng nghề** cho 34 tỉnh, thành Việt Nam sau sáp nhập 2025.

> **Nguyên tắc chung chuỗi 4 tập:** Bỏ hoàn toàn *tọa độ, diện tích, độ cao, giáp ranh*. Bật **`"hook_manh": true`** cho **Hook 3 lớp trong 3–5 giây đầu** (*Âm thanh + Hình ảnh + Audio*). Khép lại trọn bộ 4 tập và kêu gọi người xem bình luận tên tỉnh tiếp theo.

---

## 1. Cấu trúc Hook 3 lớp trong 3–5 giây đầu (`hook_manh: true`)

- **Hook Âm thanh + Hình ảnh:** Cú lao vệ tinh `3,4×` thẳng vào di tích biểu tượng nhất (cố đô, cụm tháp cổ, di sản UNESCO) + impact sub-bass + khung ngắm HUD khóa mục tiêu + tiêu đề 2 nhịp (`ĐẤT KINH ĐÔ & DI SẢN` → `HỘI TỤ TẠI MỘT TỈNH`) + số lớn `6 DI SẢN NGHÌN NĂM`.
- **Hook Audio (`< 5,0 giây`, 18–22 âm tiết):**
  - *Kiểu hội tụ mạch sử (Ninh Bình):* `"Cố đô nghìn năm, đất phát tích nhà Trần và cái nôi tín ngưỡng thờ Mẫu. Tất cả nay ở Ninh Bình mới."`
  - *Kiểu hình ảnh di sản sống (Khánh Hòa):* `"Những ngọn tháp gạch đỏ nghìn năm vẫn sáng đèn lễ hội. Đây là bản đồ văn hóa Khánh Hòa mới."`
  - *Kiểu bí ẩn di sản:* `"Một làng gốm không dùng bàn xoay, nặn hoàn toàn bằng tay, được UNESCO ghi danh. Nó nằm ngay tại [Tỉnh] mới."`

---

## 2. Công thức 13 cảnh chuẩn (320–355 âm tiết · ~80–86 giây)

| Cảnh | Kiểu `hinh` | Nội dung & Vai trò |
|---|---|---|
| **1** | `can_canh` | **Hook 3 lớp** lao vào di tích/kinh đô biểu tượng nhất (`tieu_de` 2 nhịp + `so`) |
| **2** | `vi_tri` | **Trục di sản toàn tỉnh:** Ghim 3 cụm di sản tiêu biểu của các tỉnh cũ |
| **3** | `bo_bien` *(nếu có biển)* | Văn hóa vùng biển / tín ngưỡng ngư dân (Cầu Ngư, kiến trúc nhà thờ cổ, làng nghề ven biển) |
| **4** | `giao_thong` | **Hành trình di sản:** Cao tốc, quốc lộ nối liền chuỗi đền chùa, lễ hội và làng nghề |
| **5** | `gop` | **Bối cảnh sáp nhập 2025:** Liên kết mạch lịch sử – văn hóa giữa các vùng đất cũ |
| **6–11** | `lop` × 6 | **6 di sản văn hóa tiêu biểu** (cố đô, di tích quốc gia đặc biệt, di sản phi vật thể UNESCO, lễ hội lớn, kiến trúc cổ độc đáo, làng nghề truyền thống / văn hóa dân tộc thiểu số) |
| **12** | `tong_ket` | Đúc kết kho tàng di sản sống của tỉnh mới |
| **13** | `keu_goi` | Chốt trọn chuỗi 4 tập (`"Trong bốn tập [Tỉnh] mới, bạn thích nhất du lịch, đặc sản, bất động sản hay văn hóa? Bình luận tỉnh tiếp theo nhé."`) |

---

## 3. Lưu ý kiểm chứng & phiên âm tên riêng

- **Mốc năm & danh hiệu UNESCO / Di tích quốc gia đặc biệt:** Tra nguồn chính thức (`ich.unesco.org`, `dsvh.gov.vn`) và ghi vào `nguon`, `can_doi_chieu`.
- **Tên riêng dân tộc thiểu số / tiếng nước ngoài / năm 3 chữ số:** Khai báo phiên âm từng từ đơn trong `"doc"` của JSON (VD: `"Ponagar": "Pô-na-ga"`, `"Katê": "Ka-tê"`, `"Raglai": "Ra-glai"`, `"987": "chín trăm tám mươi bảy"`) để giọng máy đọc chuẩn, phụ đề vẫn giữ nguyên văn gốc.

---

## 4. Kịch bản mẫu & lệnh chạy nhanh

- Mẫu đã kiểm thử: [`kich-ban/15-ninh-binh-04-van-hoa.json`](kich-ban/15-ninh-binh-04-van-hoa.json) · [`kich-ban/23-khanh-hoa-04-van-hoa.json`](kich-ban/23-khanh-hoa-04-van-hoa.json)

```bash
python3 dung-video-bat-dong-san/scripts/kiem.py kich-ban/15-ninh-binh-04-van-hoa.json
python3 dung-video-bat-dong-san/scripts/chuan_bi.py kich-ban/15-ninh-binh-04-van-hoa.json dung/15-ninh-binh-04-van-hoa
python3 dung-video-bat-dong-san/scripts/giong.py kich-ban/15-ninh-binh-04-van-hoa.json dung/15-ninh-binh-04-van-hoa
python3 dung-video-bat-dong-san/scripts/xuat.py anh kich-ban/15-ninh-binh-04-van-hoa.json dung/15-ninh-binh-04-van-hoa dung/15-ninh-binh-04-van-hoa/anh
python3 dung-video-bat-dong-san/scripts/dung.py kich-ban/15-ninh-binh-04-van-hoa.json dung/15-ninh-binh-04-van-hoa ninh-binh-04-van-hoa.mp4
```
