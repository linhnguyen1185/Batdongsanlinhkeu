# Các khóa trong tệp kịch bản

```json
{ "ma": 21, "ten": "Đà Nẵng", "kieu_hook": "Lật quan niệm",
  "giong": "Hải Đăng", "toc_do": 0.92, "doc": {"APEC": "ây péc"},
  "hook_khac": ["…", "…"], "can_doi_chieu": ["…"], "nguon": ["https://…"],
  "canh": [ { "hinh": "mo_dau", "loi": "…" } ] }
```

`ma` là mã trong `34-tinh-thanh.csv`. `doc` sửa cách đọc của từng từ, phụ đề vẫn giữ chữ gốc.

## Khóa của mỗi cảnh

| Khóa | Dạng | Ghi chú |
|---|---|---|
| `loi` | chuỗi | Lời đọc, cũng là phụ đề |
| `hinh` | một trong 12 kiểu ở `cong-thuc.md` | Quyết định máy quay và lớp hình |
| `tieu_de` | `[{khi?, nho, dong:[…], mau?}]` | Bỏ trống thì có tiêu đề mặc định |
| `ghim` | `[{khi, ten, phu?, lon, lat, xa?, ngoai?}]` | Nhãn trên bản đồ tỉnh |
| `gan` | `[{khi?, ten, phu?, lon, lat, span, an?}]` | Bay sát. `span` là bề ngang khung, tính bằng km (11–45). Trên 45 thì dùng ảnh vùng |
| `giap` | `[{khi, ma, phu?}]`, `[{khi, ten:"Lào", lon, lat}]`, `[{khi, ten:"Biển Đông", bien:true, lon, lat}]` | Tọa độ là chỗ đặt chữ |
| `duong` | `[{khi, nhan, ref:["QL.1","QL1"]}]` hoặc `sat:true` hoặc `ten_osm:"Hồ Chí Minh"` | Mã theo OpenStreetMap |
| `so` | `[{khi?, nho, gt}]` | Số lớn, tối đa 2, không đi cùng `thanh` |
| `thanh` | `[{khi?, nhan, gt}]` | Ba thanh phần trăm |
| `mui_ten` | `{khi, tu:[lon,lat], den:[lon,lat]}` | Chỉ hướng dốc |
| `vung` | tên tỉnh cũ, đúng như trong `xa.json` | Tô màu tỉnh cũ (`lop`) |
| `lop` | "L1", "L2", "L3" | Các cảnh cùng nhãn được tính là một lớp |
| `may` | `[lon, lat, span, nghieng, xoay]` | Chỉ dùng khi máy quay tự động không ổn |
| `anh` | `[{khi, tep, ten, nguon, commons}]` | Ảnh Wikimedia Commons, phải ghi tác giả và giấy phép |
| `nut` | chuỗi ngắn | Chữ trên nút ở cảnh cuối |

`khi` là cụm từ **có trong lời của cảnh đó**; hình hiện đúng lúc cụm từ được đọc.

`ngoai: true` cho phép ghim ngoài đường ranh giới tỉnh (đảo xa, mặt nước). `xa: true` để ghim không kéo máy quay ra xa.

## Tọa độ

Tra từng nơi, đừng ước bằng mắt. Tra tên trên OpenStreetMap rồi đối chiếu, vì có nhiều nơi trùng tên: chùa Keo ở Hưng Yên và chùa Keo Hành Thiện nằm gần nhau, hai bên sông. `kiem.py` chỉ báo khi điểm nằm ngoài tỉnh.
