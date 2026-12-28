# Batdongsanlinhkeu — Bộ Quy Trình Chuỗi 4 Video Chuyên Đề Tỉnh Thành (Bản Đồ Vệ Tinh + Hook 3 Lớp)

Bộ quy trình và mã nguồn dựng **chuỗi 4 video dọc 9:16 (1080×1920, 75–85 giây/tập)** cho **34 tỉnh, thành Việt Nam sau sáp nhập 2025** — loại bỏ hoàn toàn phần địa lý cơ bản (*tọa độ, diện tích, độ cao, giáp ranh*) và tích hợp **Hook 3 lớp trong 3–5 giây đầu (`hook_manh: true`)**:
1. **Hook âm thanh (`am.py`):** Riser lao tốc độ cao → Sub-bass impact + tiếng khóa mục tiêu → nhịp xung radar `0.45s`.
2. **Hook hình ảnh (`canh.js`):** Cú lao vệ tinh `3,4×` → chớp sáng nhẹ + 2 vòng radar xoay ngược chiều & khung ngắm HUD 4 góc → tiêu đề nhảy 2 nhịp + con số bùng sáng.
3. **Hook audio (JSON):** Lời mở đầu 2 nhịp ngắn dưới 5 giây tạo tò mò tức thì.

## 4 tệp quy trình `.md` cho 4 chủ đề

| Tập | Tệp quy trình `.md` | Chủ đề |
|---|---|---|
| **Tập 1/4** | [`QUY-TRINH-01-DU-LICH.md`](QUY-TRINH-01-DU-LICH.md) | **Du lịch** — Danh thắng, vịnh/núi/đảo, cung đường trải nghiệm |
| **Tập 2/4** | [`QUY-TRINH-02-DAC-SAN.md`](QUY-TRINH-02-DAC-SAN.md) | **Đặc sản vùng miền** — Vùng nguyên liệu, ẩm thực, làng nghề |
| **Tập 3/4** | [`QUY-TRINH-03-BAT-DONG-SAN.md`](QUY-TRINH-03-BAT-DONG-SAN.md) | **Bất động sản** — Các cực giá trị dòng tiền cao & đô thị hóa lớn |
| **Tập 4/4** | [`QUY-TRINH-04-VAN-HOA.md`](QUY-TRINH-04-VAN-HOA.md) | **Văn hóa** — Di sản UNESCO, đền tháp, cố đô, lễ hội, làng nghề |

## Kịch bản mẫu đã dựng thử thành công (`kich-ban/`)

### Ninh Bình mới (đủ 4/4 tập có `hook_manh: true`)
- [`15-ninh-binh-01-du-lich.json`](kich-ban/15-ninh-binh-01-du-lich.json) · [`15-ninh-binh-02-dac-san.json`](kich-ban/15-ninh-binh-02-dac-san.json) · [`15-ninh-binh-03-bat-dong-san.json`](kich-ban/15-ninh-binh-03-bat-dong-san.json) · [`15-ninh-binh-04-van-hoa.json`](kich-ban/15-ninh-binh-04-van-hoa.json)

### Khánh Hòa mới (đủ 4/4 tập)
- [`23-khanh-hoa-01-du-lich.json`](kich-ban/23-khanh-hoa-01-du-lich.json) · [`23-khanh-hoa-02-dac-san.json`](kich-ban/23-khanh-hoa-02-dac-san.json) · [`23-khanh-hoa-03-bat-dong-san.json`](kich-ban/23-khanh-hoa-03-bat-dong-san.json) · [`23-khanh-hoa-04-van-hoa.json`](kich-ban/23-khanh-hoa-04-van-hoa.json)

## Cấu trúc mã nguồn & cài đặt nhanh

- Skill cho trợ lý AI: [`dung-video-bat-dong-san/SKILL.md`](dung-video-bat-dong-san/SKILL.md)
- Mã dựng video & dữ liệu 34 tỉnh, thành: `dung-video-bat-dong-san/scripts/`, `dung-video-bat-dong-san/assets/du-lieu/`, `dung-video-bat-dong-san/references/`

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/playwright install chromium

python3 -m venv .venv-giong
.venv-giong/bin/pip install vieneu soundfile
```

Chép `dung-video-bat-dong-san/duong-dan.mau.json` thành `dung-video-bat-dong-san/duong-dan.json` và khai đường dẫn `PY_VIENEU` / `DOC_GIONG` và `PY_WHISPER`.

## Ghi công nguồn dữ liệu

> Ảnh vệ tinh: Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0. Đường sá: © OpenStreetMap contributors (ODbL). Độ cao: Terrain Tiles (AWS Open Data). Ranh giới: ThangLeQuoc/vietnamese-provinces-database (MIT). Giọng đọc: giọng máy VieNeu, Hải Đăng.
