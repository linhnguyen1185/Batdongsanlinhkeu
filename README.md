# Batdongsanlinhkeu — Quy trình Dựng Video Bất Động Sản Tỉnh Thành Từ Bản Đồ Vệ Tinh

Bộ quy trình và mã nguồn dựng **video dọc 9:16 (1080×1920, 75–85 giây)** chuyên đề **Bất động sản tỉnh, thành Việt Nam sau sáp nhập 2025** — tập trung vào các **cực có giá trị dòng tiền cao, đô thị hóa lớn và trục hạ tầng liên kết**, loại bỏ hoàn toàn các phần địa lý cơ bản (*tọa độ, diện tích, độ cao, giáp ranh*).

## Tài liệu & cấu trúc kho

| Đường dẫn | Nội dung |
|---|---|
| [`QUY-TRINH-VIDEO-BAT-DONG-SAN.md`](QUY-TRINH-VIDEO-BAT-DONG-SAN.md) | **Tài liệu quy trình đầy đủ từ A–Z** (kiến trúc chuỗi 4 tập/tỉnh, công thức 12–14 cảnh BĐS, chọn cực dòng tiền, hook, mẹo tránh lỗi, lệnh chạy 6 bước) |
| [`dung-video-bat-dong-san/SKILL.md`](dung-video-bat-dong-san/SKILL.md) | Tệp Skill chuẩn để kích hoạt nhanh với trợ lý AI (Antigravity, Claude Code…) |
| [`dung-video-bat-dong-san/scripts/`](dung-video-bat-dong-san/scripts/) | Toàn bộ mã Python/JS tải ảnh vệ tinh, đường OSM, thu giọng VieNeu, khớp phụ đề Whisper và dựng MP4 |
| [`dung-video-bat-dong-san/assets/du-lieu/`](dung-video-bat-dong-san/assets/du-lieu/) | Dữ liệu ranh giới 34 tỉnh, thành sau sáp nhập 2025 và bảng dân số/tỉnh cũ |
| [`dung-video-bat-dong-san/references/`](dung-video-bat-dong-san/references/) | Tham chiếu khóa JSON, nguồn dữ liệu và xử lý lỗi |
| [`kich-ban/23-khanh-hoa-01-du-lich.json`](kich-ban/23-khanh-hoa-01-du-lich.json) | **Mẫu Tập 1/4 — Du lịch** Khánh Hòa (13 cảnh, ~79 giây: *Nha Trang, Bãi Dài, Vân Phong – Mũi Đôi, Vĩnh Hy, Núi Chúa, Trường Sa*) |
| [`kich-ban/23-khanh-hoa-02-dac-san.json`](kich-ban/23-khanh-hoa-02-dac-san.json) | **Mẫu Tập 2/4 — Đặc sản vùng miền** Khánh Hòa (13 cảnh, ~84 giây: *Yến sào Hòn Nội, Tôm hùm Bình Ba, Xoài Cam Lâm, Nho Ninh Phước, Muối Đầm Vua, Mắm Cà Ná & Cừu*) |
| [`kich-ban/23-khanh-hoa-03-bat-dong-san.json`](kich-ban/23-khanh-hoa-03-bat-dong-san.json) | **Mẫu Tập 3/4 — Bất động sản** Khánh Hòa (13 cảnh, ~82 giây: 4 cực dòng tiền & đô thị hóa *Nha Trang, Cam Lâm – Bãi Dài, Vân Phong, Phan Rang – Ninh Chữ*) |
| [`kich-ban/23-khanh-hoa-04-van-hoa.json`](kich-ban/23-khanh-hoa-04-van-hoa.json) | **Mẫu Tập 4/4 — Văn hóa** Khánh Hòa (13 cảnh, ~86 giây: *Tháp Bà Ponagar, Thành cổ Diên Khánh, Po Klong Garai, Katê & Po Rome, Gốm Bàu Trúc UNESCO, Dệt Mỹ Nghiệp & Raglai*) |

## Cài đặt nhanh

Yêu cầu Python 3 (khuyên dùng Python 3.13 để tương thích tốt `openai-whisper`), `ffmpeg` và kết nối mạng.

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/playwright install chromium

python3 -m venv .venv-giong
.venv-giong/bin/pip install vieneu soundfile
```

Chép `dung-video-bat-dong-san/duong-dan.mau.json` thành `dung-video-bat-dong-san/duong-dan.json` và điền đường dẫn thực tế trên máy:

```json
{
  "PY_VIENEU": "/duong/dan/.venv-giong/bin/python",
  "PY_WHISPER": "/duong/dan/.venv/bin/python"
}
```

## Chạy thử kịch bản mẫu Khánh Hòa

```bash
# 1. Soát lỗi kịch bản
.venv/bin/python dung-video-bat-dong-san/scripts/kiem.py kich-ban/23-khanh-hoa-03-bat-dong-san.json

# 2. Tải ảnh vệ tinh, ranh giới tỉnh cũ và tuyến đường
.venv/bin/python dung-video-bat-dong-san/scripts/chuan_bi.py kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san

# 3. Thu giọng (thêm --uoc nếu chỉ muốn xem ảnh thử trước)
.venv/bin/python dung-video-bat-dong-san/scripts/giong.py kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san

# 4. Xuất bảng ảnh thử để duyệt nhãn & bố cục (mở dung/.../anh/bang.jpg)
.venv/bin/python dung-video-bat-dong-san/scripts/xuat.py anh kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san dung/23-khanh-hoa-03-bat-dong-san/anh

# 5. Dựng video MP4 hoàn chỉnh
.venv/bin/python dung-video-bat-dong-san/scripts/dung.py kich-ban/23-khanh-hoa-03-bat-dong-san.json dung/23-khanh-hoa-03-bat-dong-san khanh-hoa-03-bat-dong-san.mp4
```

Chi tiết toàn bộ quy trình biên tập, chọn cực dòng tiền, viết hook và kiểm duyệt xem tại [`QUY-TRINH-VIDEO-BAT-DONG-SAN.md`](QUY-TRINH-VIDEO-BAT-DONG-SAN.md).

## Ghi công nguồn dữ liệu

> Ảnh vệ tinh: Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0. Đường sá: © OpenStreetMap contributors (ODbL). Độ cao: Terrain Tiles (AWS Open Data). Ranh giới: ThangLeQuoc/vietnamese-provinces-database (MIT). Giọng đọc: giọng máy VieNeu, Hải Đăng.
