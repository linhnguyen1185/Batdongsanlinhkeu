---
name: dung-video-bat-dong-san
description: "Viết kịch bản và dựng video dọc 9:16 (75–85 giây) chuyên đề Bất động sản cho 34 tỉnh, thành Việt Nam sau sáp nhập 2025 trên bản đồ vệ tinh thật. Bỏ hoàn toàn tọa độ, diện tích, độ cao, giáp ranh; tập trung vào các cực có giá trị dòng tiền cao, đô thị hóa lớn và trục hạ tầng liên kết (Tập 3/4 trong chuỗi Du lịch – Đặc sản – Bất động sản – Văn hóa)."
---

# Dựng video Bất động sản tỉnh thành (Dòng tiền & Đô thị hóa)

Mỗi video là một tệp JSON lưu tại `kich-ban/NN-ten-tinh-03-bat-dong-san.json`. Máy tự tải ảnh vệ tinh, đường giao thông, ranh giới tỉnh cũ, đặt nhãn, thu giọng, khớp phụ đề và xuất MP4 `1080×1920`.

`S` là thư mục chứa tệp này (`dung-video-bat-dong-san`). Chạy lệnh từ thư mục gốc của kho.

## Quy tắc cốt lõi (khác với bản địa lý tổng quan)

1. **Bỏ hoàn toàn:** `toa_do`, `do_cao`, `giap` và không đọc diện tích trong `vi_tri`.
2. **Trọng tâm duy nhất:** 3–4 cực có **giá trị dòng tiền cao** và **đô thị hóa lớn** (lõi đô thị trung tâm & hướng mở rộng ở thực, đô thị sân bay/cảng biển, khu kinh tế/công nghiệp – logistics, đô thị trung tâm tỉnh cũ hưởng lợi từ cao tốc).
3. **Cấu trúc 12–14 cảnh (310–360 âm tiết, ~75–85 giây):**
   `can_canh` (hook lõi dòng tiền) → `vi_tri` (bản đồ 3–4 cực đô thị) → `bo_bien` *(nếu có biển)* → `giao_thong` (cao tốc, QL, đường sắt) → `gop` (liền mạch đô thị sau sáp nhập 2025) → `lop` × 4–6 cảnh (bay sát `gan` từng cực) → `tong_ket` → `keu_goi` (hỏi chọn giữa 2–3 cực).
4. **Dữ kiện trung thực:** Không bịa giá đất, lợi suất hay lời khuyên đầu tư. Tra tọa độ chính xác trên OpenStreetMap; quy hoạch & số liệu báo chí ghi vào `nguon` và `can_doi_chieu`. Ảnh vệ tinh nền chụp năm 2016.

## Quy trình 6 bước

1. **Viết kịch bản JSON:** Tham khảo `QUY-TRINH-VIDEO-BAT-DONG-SAN.md`, `references/lenh-json.md` và mẫu `kich-ban/23-khanh-hoa-03-bat-dong-san.json`. Tra mã tỉnh ở `assets/du-lieu/34-tinh-thanh.csv` và tên tỉnh cũ ở `assets/du-lieu/xa.json`. Luôn chuẩn bị 3 hook thay thế trong `hook_khac`.
2. **Soát lỗi:** `python3 S/scripts/kiem.py kich-ban/NN-ten-03-bat-dong-san.json` — sửa hết `LỖI`. (Điểm trên vịnh/mặt nước thêm `"ngoai": true`.)
3. **Tải dữ liệu bản đồ:** `python3 S/scripts/chuan_bi.py kich-ban/NN-ten-03-bat-dong-san.json dung/NN-ten-03-bat-dong-san` — kiểm tra không có tuyến đường `0 đoạn`.
4. **Thu giọng & duyệt ảnh thử:**
   - `python3 S/scripts/giong.py kich-ban/NN-ten-03-bat-dong-san.json dung/NN-ten-03-bat-dong-san` (kiểm mục `CẦN XEM LẠI`, dùng `--lai` nếu thiếu/thừa chữ).
   - `python3 S/scripts/xuat.py anh kich-ban/NN-ten-03-bat-dong-san.json dung/NN-ten-03-bat-dong-san dung/NN-ten-03-bat-dong-san/anh` — mở `anh/bang.jpg` xem kỹ nhãn đè (chỉnh bằng `dx`, `dy`) và kiểm tra không có `ĐỊA DANH HIỆN TRỄ`.
5. **Dựng MP4:** `python3 S/scripts/dung.py kich-ban/NN-ten-03-bat-dong-san.json dung/NN-ten-03-bat-dong-san ten-video.mp4` (chạy riêng từng tỉnh, không chạy song song với `giong.py`).
6. **Kiểm & giao:** Trích vài khung từ MP4 kiểm tra; bàn giao rõ hook đang dùng + 3 `hook_khac`, mục `can_doi_chieu`, dòng ghi công (`references/nguon-va-loi.md`), và nhắc người dùng tự nghe lại tên riêng.

## Cấu hình máy

Cần `ffmpeg`, Python có `playwright` (kèm Chromium), `numpy`, `scipy`, `Pillow`, `openai-whisper`, và bộ giọng `vieneu` (hoặc tệp âm thanh sẵn qua `--co-san`). Chép `S/duong-dan.mau.json` thành `S/duong-dan.json` để khai đường dẫn thực tế trên máy (`PY_VIENEU` / `DOC_GIONG`, `PY_WHISPER`).
