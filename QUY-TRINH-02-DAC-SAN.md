# Quy trình 02 — Tạo Video Đặc Sản Vùng Miền Tỉnh Thành Mới (Tập 2/4)

Quy trình đóng gói sản xuất **video dọc 9:16 (1080×1920, 75–85 giây)** chuyên đề **Đặc sản vùng miền – Vùng nguyên liệu – Ẩm thực truyền thống** cho 34 tỉnh, thành Việt Nam sau sáp nhập 2025.

> **Nguyên tắc chung chuỗi 4 tập:** Bỏ hoàn toàn *tọa độ, diện tích, độ cao, giáp ranh*. Bật **`"hook_manh": true`** cho **Hook 3 lớp trong 3–5 giây đầu** (*Âm thanh + Hình ảnh + Audio*).

---

## 1. Cấu trúc Hook 3 lớp trong 3–5 giây đầu (`hook_manh: true`)

- **Hook Âm thanh + Hình ảnh:** Cú lao vệ tinh `3,4×` thẳng vào vùng nguyên liệu nổi bật nhất (đồng muối sáng trắng, làng nghề ven sông, đảo yến, vùng chè/cà phê/nho) + impact sub-bass + khung ngắm HUD + tiêu đề 2 nhịp (`BA MÓN HUYỀN THOẠI` → `NAY CHUNG MỘT TỈNH`) + số lớn `6 ĐẶC SẢN TRỨ DANH`.
- **Hook Audio (`< 4,8 giây`, 16–22 âm tiết):** Gọi thẳng tên **3 món ăn/đặc sản nổi tiếng nhất** của các tỉnh cũ nay đã về chung một tỉnh:
  - *Ví dụ Ninh Bình:* `"Cá kho làng Vũ Đại, phở bò Nam Định và thịt dê núi đá. Giờ cả ba ở chung một tỉnh."`
  - *Ví dụ Khánh Hòa:* `"Yến sào ngoài đảo, tôm hùm trong vịnh, lại thêm thủ phủ nho và muối trắng. Đây là bản đồ đặc sản Khánh Hòa mới."`
  - *Kiểu thực đơn 1 ngày:* `"Sáng ăn [Món A], trưa thưởng thức [Món B], chiều mua đặc sản [Món C]. Tất cả nay trong một tỉnh."`

---

## 2. Công thức 13 cảnh chuẩn (320–350 âm tiết · ~78–84 giây)

| Cảnh | Kiểu `hinh` | Nội dung & Vai trò |
|---|---|---|
| **1** | `can_canh` | **Hook 3 lớp** lao vào vùng nguyên liệu/làng nghề ẩm thực biểu tượng (`tieu_de` 2 nhịp + `so`) |
| **2** | `vi_tri` | **Bản đồ ẩm thực toàn tỉnh:** Ghim 3 vùng đặc sản đại diện của các tỉnh cũ |
| **3** | `bo_bien` *(nếu có biển)* | Lợi thế tự nhiên tạo nên đặc sản (vịnh sâu, nước mặn, bãi bồi, phù sa, khí hậu nắng gió) |
| **4** | `giao_thong` | **Kết nối tiêu thụ:** Cao tốc, quốc lộ, đường sắt đưa nông – hải sản đi khắp cả nước |
| **5** | `gop` | **Bối cảnh sáp nhập 2025:** Hai/ba kho đặc sản hội tụ vào một bản đồ ẩm thực mới |
| **6–11** | `lop` × 6 | **6 đặc sản trứ danh** chia đều cho các tỉnh cũ — mỗi cảnh gắn với **tọa độ địa danh thật** trên OpenStreetMap (đảo yến, vịnh tôm hùm, làng cá kho, vùng nho, đồng muối, phố phở cổ…) |
| **12** | `tong_ket` | Điểm danh nhanh cả 5–6 món ngon trong 1 câu trọn vị |
| **13** | `keu_goi` | Câu hỏi chọn món kéo bình luận mạnh (`"Nếu chỉ được chọn một món: A, B hay C?"`) |

---

## 3. Lưu ý kiểm chứng & giọng đọc

- **Gắn món ăn với không gian địa lý thật:** Vì nền video là ảnh vệ tinh, mỗi đặc sản cần `gan` vào đúng vùng nguyên liệu, làng nghề, vịnh nuôi trồng hoặc trung tâm địa phương (có thể kết hợp thêm khóa `"anh"` từ Wikimedia Commons có ghi nguồn nếu cần cận cảnh món ăn).
- **Tránh tuyên bố "lớn nhất/ngon nhất" không có nguồn:** Chỉ dùng khi có nguồn báo chí/bộ ngành rõ ràng (VD: *thủ phủ nho lớn nhất cả nước*), còn lại dùng cách nói mềm (*trứ danh, nổi tiếng, lâu đời*).
- **Kiểm tra từ địa phương trên giọng máy:** Nghe kỹ các tên món khó đọc (VD: *xíu páo, sìu châu, thịt cừu, nem nắm*); thêm phiên âm vào `doc` nếu cần.

---

## 4. Kịch bản mẫu & lệnh chạy nhanh

- Mẫu đã kiểm thử: [`kich-ban/15-ninh-binh-02-dac-san.json`](kich-ban/15-ninh-binh-02-dac-san.json) · [`kich-ban/23-khanh-hoa-02-dac-san.json`](kich-ban/23-khanh-hoa-02-dac-san.json)

```bash
python3 dung-video-bat-dong-san/scripts/kiem.py kich-ban/15-ninh-binh-02-dac-san.json
python3 dung-video-bat-dong-san/scripts/chuan_bi.py kich-ban/15-ninh-binh-02-dac-san.json dung/15-ninh-binh-02-dac-san
python3 dung-video-bat-dong-san/scripts/giong.py kich-ban/15-ninh-binh-02-dac-san.json dung/15-ninh-binh-02-dac-san
python3 dung-video-bat-dong-san/scripts/xuat.py anh kich-ban/15-ninh-binh-02-dac-san.json dung/15-ninh-binh-02-dac-san dung/15-ninh-binh-02-dac-san/anh
python3 dung-video-bat-dong-san/scripts/dung.py kich-ban/15-ninh-binh-02-dac-san.json dung/15-ninh-binh-02-dac-san ninh-binh-02-dac-san.mp4
```
