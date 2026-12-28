# Nguồn dữ liệu, ghi công và xử lý lỗi

## Dòng ghi công để dán vào mô tả video

> Ảnh vệ tinh: Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0. Đường sá: © OpenStreetMap contributors (ODbL). Độ cao: Terrain Tiles (AWS Open Data). Ranh giới: ThangLeQuoc/vietnamese-provinces-database (MIT). Giọng đọc: giọng máy VieNeu, Hải Đăng.

Dùng ảnh Commons thì thêm tên tác giả và giấy phép của từng ảnh.

## Giới hạn của dữ liệu

- Ảnh nền năm 2016. EOX có ảnh mới hơn nhưng giấy phép không cho dùng thương mại, nên đừng tự đổi.
- Thổ Châu và Bạch Long Vĩ không có ảnh vệ tinh trong bộ này; máy tự tô màu đảo.
- Đường bờ biển tự nhận diện chỉ để vẽ. Chiều dài bờ biển phải tra nguồn.
- Ranh giới đã giản lược, khi bay sát có thể lệch vài trăm mét so với ảnh.
- Diện tích, dân số là bảng 2025; đơn vị nào thay đổi sau đó thì tra lại.

## Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| "Lời trong kịch bản khác lời đã thu" | Chạy lại `giong.py`; chỉ câu đã đổi được thu lại |
| Tuyến đường 0 đoạn | OSM viết `QL.1`, `CT.01`, `ĐT.468`; vài đoạn viết `QL10`. Ghi cả hai dạng trong `ref` |
| "nạp lại ở …" khi dựng | Card đồ họa mất ngữ cảnh, máy tự nạp lại và vẽ tiếp đúng khung đó |
| Máy chủ OSM bận | Chờ vài phút rồi chạy lại; phần đã tải được giữ |
| Giọng nuốt chữ | Xem mục CẦN XEM LẠI, chạy `giong.py … --lai SỐ_CÂU`; vẫn sai thì viết lại câu |
| Đọc sai tên riêng | Thêm vào `doc`, ví dụ `"UNESCO": "u nét cô"` |
| Không thấy bộ giọng | Sửa `duong-dan.json`, hoặc dùng `--co-san` với tệp tiếng có sẵn |
| Giọng nuốt chữ "Hồ" trong "Thành phố Hồ Chí Minh" | Đã tự xử lý trong `giong.py` bằng dấu phẩy ngầm. Tên khác bị nuốt thì thử thêm dấu phẩy qua `doc` |
