# Quy trình Tạo Video Bất Động Sản Tỉnh Thành (Dòng Tiền & Đô Thị Hóa)

Tài liệu này đóng gói trọn vẹn quy trình sản xuất **video dọc 9:16 (1080×1920, dài 75–85 giây)** phân tích **bất động sản dòng tiền cao và các cực đô thị hóa lớn** của 34 tỉnh, thành Việt Nam sau sáp nhập 2025, dựng trên bản đồ vệ tinh thật, có giọng đọc tiếng Việt, phụ đề khớp từng từ và nhạc nền tự tạo.

> **Điểm khác biệt cốt lõi:** Bỏ hoàn toàn các phần địa lý cơ bản đã có ở video tổng quan tỉnh mới (*khung tọa độ, diện tích, bản đồ độ cao, tỉnh giáp ranh*). Toàn bộ thời lượng tập trung phân tích **không gian đô thị, hạ tầng liên kết và các cực giữ dòng tiền thật**.

---

## 1. Vị trí trong chuỗi 4 video riêng của từng tỉnh

Mỗi tỉnh, thành mới được triển khai thành **4 tập độc lập**, dùng chung quy ước đặt tên tệp trong thư mục `kich-ban/`:

| Tập | Chủ đề | Tên tệp JSON | Trọng tâm |
|---|---|---|---|
| **Tập 1/4** | Du lịch | `NN-tinh-01-du-lich.json` | Danh thắng, vịnh/núi/đảo, cung đường trải nghiệm |
| **Tập 2/4** | Đặc sản vùng miền | `NN-tinh-02-dac-san.json` | Vùng nguyên liệu, hải sản, nông sản, làng nghề |
| **Tập 3/4** | **Bất động sản** *(tài liệu này)* | `NN-tinh-03-bat-dong-san.json` | **Các cực giá trị dòng tiền cao & đô thị hóa lớn** |
| **Tập 4/4** | Văn hóa | `NN-tinh-04-van-hoa.json` | Di sản, kiến trúc cổ, lễ hội, bản sắc địa phương |

---

## 2. Nguyên tắc chọn nội dung Bất động sản

### Tập trung 4 nhóm cực tăng trưởng thật
Không nói về đất trống, đất tin đồn hay dự án nhỏ lẻ. Mỗi tỉnh chọn **3 đến 4 cực đô thị hóa / dòng tiền nổi bật nhất** thuộc các nhóm sau:

1. **Cực lõi đô thị hiện hữu & vùng mở rộng ở thực:** Trung tâm hành chính – thương mại – dịch vụ có mật độ dân cư dày, lưu trú/cho thuê ổn định quanh năm, và hướng giãn dân kế cận khi lõi đã chật.
2. **Cực đô thị sân bay / cửa ngõ quốc tế:** Trục kết nối cảng hàng không quốc tế, khu nghỉ dưỡng – dịch vụ quy mô lớn đón dòng khách thường xuyên.
3. **Cực khu kinh tế / cảng biển / công nghiệp – logistics:** Nơi hút dòng vốn sản xuất, chuyên gia, lao động và dịch vụ hậu cần dài hạn.
4. **Cực đô thị trung tâm của tỉnh cũ sau sáp nhập:** Đô thị vệ tinh hưởng lợi trực tiếp từ cao tốc, đường sắt, quốc lộ kết nối về trung tâm mới của tỉnh.

### Nguyên tắc kiểm chứng & miễn trừ
- **Chỉ dùng dữ kiện có nguồn:** Quy hoạch chung tỉnh, hạ tầng đã/đang triển khai (cao tốc, quốc lộ, đường sắt, sân bay, cảng biển, khu kinh tế). Không tự bịa giá đất, lợi suất cho thuê hay tỉ lệ tăng giá.
- **Mọi quy hoạch đang cập nhật sau sáp nhập 2025** phải ghi rõ vào mục `can_doi_chieu`.
- **Giọng điệu trung lập, phân tích không gian:** Không hô hào mua/bán, không cam kết sinh lời.
- **Lưu ý ảnh nền 2016:** Ảnh vệ tinh Sentinel-2 chụp năm 2016; không mô tả những khu đô thị mới xây sau 2016 như thể nhìn thấy rõ từng tòa nhà trên ảnh, thay vào đó tập trung vào vị trí địa lý, trục kết nối, mật độ lõi đô thị và địa hình ven biển/sông/vịnh.

---

## 3. Công thức kịch bản chuẩn (12–14 cảnh · 310–360 âm tiết · ~75–85 giây)

Bộ dựng video hỗ trợ bỏ hoàn toàn `toa_do`, `do_cao`, `giap` và không hiển thị diện tích ở `vi_tri` mà vẫn giữ đủ **7–8 kiểu hình** (`>= 6` theo chuẩn `kiem.py`):

| Thứ tự | Kiểu `hinh` | Vai trò trong video BĐS | Gợi ý hiển thị |
|---|---|---|---|
| **1** | `can_canh` | **Hook dòng tiền:** Bay cận cảnh ngay vào lõi đô thị đắt giá nhất của tỉnh | `gan` (`span: 14–16`), `tieu_de` ghi rõ tên tỉnh & chủ đề BĐS |
| **2** | `vi_tri` | **Bản đồ cực đô thị:** Định vị toàn tỉnh & ghim 3–4 cực tăng trưởng chính (không đọc diện tích) | `ghim` các cực (cách nhau thoáng, dùng `ngoai: true` nếu ghim trên vịnh/mặt nước) |
| **3** | `bo_bien` *(nếu có biển)* | **Tài nguyên lõi:** Chuỗi đô thị mặt biển / quỹ đất ven biển hút dòng tiền thương mại – lưu trú | Có thể kèm `so` (VD: chiều dài bờ biển có nguồn) |
| **4** | `giao_thong` | **Xương sống hạ tầng:** Vẽ chạy nét các tuyến cao tốc, quốc lộ, đường sắt nối các cực đô thị | `duong` với cả hai dạng mã OSM (`["CT.01", "CT01"]`, `["QL.1", "QL1"]`, `sat: true`) |
| **5** | `gop` | **Bối cảnh sáp nhập 2025:** Giải thích sự liền mạch không gian đô thị khi các tỉnh cũ gộp lại | Tự động tô màu các tỉnh cũ kèm chữ `"cũ"` |
| **6–11** | `lop` × 4–6 | **Phân tích từng cực dòng tiền & đô thị hóa:** Mỗi cực 1–2 cảnh (`L1`, `L2`, `L3`) | Dùng `vung` (tên tỉnh cũ), `gan` bay sát từng cực đô thị hoặc `ghim` hướng mở rộng đô thị |
| **12** | `tong_ket` | **Bức tranh tổng thể:** Tóm gọn vai trò riêng của từng cực trong 1 câu đọng lại | Hiển thị toàn tỉnh và ranh giới cũ |
| **13** | `keu_goi` | **Câu hỏi tương tác & dẫn tập tiếp theo:** Hỏi lựa chọn giữa 2–3 cực lớn | `nut` ngắn gọn (VD: `"Nha Trang, Cam Lâm hay Phan Rang?"`) |

> **Lưu ý cho tỉnh không giáp biển:** Bỏ cảnh `bo_bien`, giữ `vi_tri` + `giao_thong` (cao tốc, vành đai, đường sắt, sông lớn) + `gop` + `lop` × 5–6 cảnh để đủ 75–85 giây.

---

## 4. Các kiểu Hook hiệu quả cho chủ đề Bất động sản

Viết **3 phương án hook khác kiểu nhau**, dùng 1 cho cảnh 1 và lưu 2–3 câu còn lại vào `hook_khac` để dễ đổi hook thử nghiệm. Câu mở đầu giữ **dưới 18 âm tiết**, cả cảnh 1 **dưới 6 giây**.

| Kiểu Hook | Công thức | Ví dụ (Khánh Hòa) |
|---|---|---|
| **Phản trực giác / Cảnh báo** | Phủ định cách nhìn cũ → chỉ thẳng cực dòng tiền thật | *"Muốn tìm dòng tiền thật ở Khánh Hòa mới, đừng nhìn đất trống. Hãy nhìn đúng bốn cực đô thị này."* |
| **Tương phản quy mô** | Tài nguyên rộng lớn nhưng dòng tiền chỉ tụ ở vài điểm | *"Khánh Hòa mới có gần 490 cây số bờ biển. Nhưng dòng tiền bất động sản chỉ tập trung vào đúng bốn điểm này."* |
| **Tam giác hạ tầng** | Nêu 3 hạ tầng lớn hội tụ → đặt câu hỏi cực mạnh nhất | *"Sân bay quốc tế, cảng nước sâu và cao tốc Bắc Nam cùng đi qua một tỉnh. Đâu là cực đô thị hóa mạnh nhất?"* |
| **Soi vệ tinh thực tế** | Gắn trực tiếp với thứ nhìn thấy trên bản đồ vệ tinh | *"Đừng mua đất theo tin đồn sau sáp nhập. Nhìn từ vệ tinh, bốn cực đô thị này mới là nơi giữ dòng tiền thật."* |

---

## 5. Luật viết lời & mẹo tránh lỗi dựng

1. **Độ dài lời:**
   - Tổng bài: **310–360 âm tiết** (~75–85 giây với tốc độ giọng `0.92`).
   - Mỗi câu tối đa **28 âm tiết**, mỗi cảnh tối đa **44 âm tiết**.
2. **Tọa độ chính xác:**
   - Tra từng cực đô thị, sân bay, vịnh, bãi biển trên OpenStreetMap; không ước bằng mắt.
   - Nếu điểm ghim nằm trên mặt nước/vịnh/đảo ngoài ranh giới đất liền (VD: Vịnh Vân Phong), thêm `"ngoai": true`.
3. **Tránh địa danh hiện trễ:**
   - Đặt `khi` ở cụm từ đầu hoặc giữa câu để `gan` còn ít nhất **1,9 giây** và `ghim` còn ít nhất **0,9 giây** trước khi hết cảnh.
4. **Tránh chồng nhãn ghim:**
   - Khi hai điểm nằm gần nhau (VD: `Trung tâm Nha Trang` và `Bắc Nha Trang`), luôn thêm `dx`, `dy` (điểm ảnh) để tách nhãn rõ ràng.
5. **Tránh cụm từ giọng máy dễ nuốt:**
   - Các cụm có 2 nguyên âm mở sát nhau (như *"cư ở"*) dễ bị dính âm; đổi sang cụm rành mạch hơn (VD: *"dân sinh sống"*).
   - Tên riêng ngoại lai hoặc dễ đọc lệch thêm vào khóa `"doc": { "Từ": "Cách đọc" }` (chỉ khớp theo từng từ đơn tách bởi khoảng trắng).
6. **Phân biệt tỉnh mới – tỉnh cũ:**
   - Khi tỉnh mới trùng tên với một tỉnh cũ, luôn thêm chữ **"cũ"** trong lời đọc (VD: *"Khánh Hòa cũ và Ninh Thuận cũ"*).

---

## 6. Quy trình vận hành 6 bước (từ kịch bản tới MP4)

Ví dụ chạy với kịch bản mẫu [kich-ban/23-khanh-hoa-03-bat-dong-san.json](kich-ban/23-khanh-hoa-03-bat-dong-san.json) từ thư mục gốc của kho:

### Bước 1. Viết hoặc nhân bản kịch bản JSON
- Chép `kich-ban/23-khanh-hoa-03-bat-dong-san.json` thành `kich-ban/NN-ten-tinh-03-bat-dong-san.json`.
- Kiểm tra mã tỉnh (`ma`) trong `dung-video-bat-dong-san/assets/du-lieu/34-tinh-thanh.csv` và tên chính xác các tỉnh cũ (`vung`) trong `xa.json`.

### Bước 2. Soát lỗi tự động
```bash
python3 dung-video-bat-dong-san/scripts/kiem.py kich-ban/23-khanh-hoa-03-bat-dong-san.json
```
Sửa sạch toàn bộ dòng `LỖI`. Kiểm tra cảnh báo `nhắc` về độ dài câu/cảnh và địa danh hiện trễ.

### Bước 3. Tải dữ liệu bản đồ, ranh giới tỉnh cũ & tuyến đường (1–2 phút, cần mạng)
```bash
python3 dung-video-bat-dong-san/scripts/chuan_bi.py kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san
```
Kiểm tra log:
- Không tuyến đường nào báo `0 đoạn` (nếu có, bổ sung cả 2 kiểu mã OSM như `CT.01` và `CT01` trong `ref`).
- Diện tích các tỉnh cũ đo được khớp thực tế.

### Bước 4. Thu giọng & xuất bảng ảnh thử duyệt bố cục
```bash
python3 dung-video-bat-dong-san/scripts/giong.py kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san
python3 dung-video-bat-dong-san/scripts/xuat.py anh kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san dung/23-khanh-hoa-03-bat-dong-san/anh
```
- Đọc mục **CẦN XEM LẠI** sau khi chạy `giong.py`. Nếu có câu nuốt/thừa chữ, chạy lại riêng câu đó với `--lai SỐ_CÂU` hoặc viết lại câu cho dễ đọc.
- Mở `dung/.../anh/bang.jpg` để kiểm tra từng cảnh: không đè nhãn, không lệch ghim, không tràn chữ, không báo `ĐỊA DANH HIỆN TRỄ`.
- *(Mẹo xem hình nhanh trước khi thu giọng: thêm `--uoc` ở lệnh `giong.py`.)*

### Bước 5. Dựng video MP4 hoàn chỉnh
```bash
python3 dung-video-bat-dong-san/scripts/dung.py kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san khanh-hoa-03-bat-dong-san.mp4
```
- Chỉ chạy **1 tỉnh mỗi lần** (tránh tốn RAM), không chạy đồng thời với `giong.py`.
- Kiểm tra log đạt chuẩn âm lượng khoảng `-14 LUFS` và `Không có đoạn đen hay đứng hình`.

### Bước 6. Kiểm tra thành phẩm & bàn giao
- Trích vài khung trực tiếp từ tệp `.mp4` (cảnh mở đầu, giữa video, cảnh kết) để kiểm tra lần cuối.
- Nghe lại toàn bộ audio, đặc biệt là **tên riêng địa danh và tuyến đường**.
- Đính kèm dòng ghi công bản quyền dưới đây vào phần mô tả khi đăng tải.

---

## 7. Câu lệnh mẫu để giao việc cho trợ lý AI

> Đọc `QUY-TRINH-VIDEO-BAT-DONG-SAN.md` và `dung-video-bat-dong-san/SKILL.md`. Viết kịch bản và dựng video Bất động sản (Tập 3/4) cho tỉnh **[Tên tỉnh]**: bỏ hoàn toàn tọa độ, diện tích, độ cao, giáp ranh; tập trung 3–4 cực có giá trị dòng tiền cao và đô thị hóa lớn gắn với hạ tầng. Không bịa giá hay lợi suất; nội dung quy hoạch ghi rõ vào `can_doi_chieu`. Xuất bảng ảnh thử `anh/bang.jpg` để kiểm duyệt trước khi dựng MP4.

---

## 8. Dòng ghi công bắt buộc khi đăng video

> Ảnh vệ tinh: Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0. Đường sá: © OpenStreetMap contributors (ODbL). Độ cao: Terrain Tiles (AWS Open Data). Ranh giới: ThangLeQuoc/vietnamese-provinces-database (MIT). Giọng đọc: giọng máy VieNeu, Hải Đăng.
