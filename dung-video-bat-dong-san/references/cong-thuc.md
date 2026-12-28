# Công thức nội dung

## Thứ tự cảnh

13–16 cảnh, khoảng 75–96 giây, một lần bay liền mạch.

| Phần | `hinh` | Người xem nhận được |
|---|---|---|
| Hook | `mo_dau` hoặc `can_canh` | Một điều lạ, thấy được ngay trên hình |
| Vị trí, diện tích | `vi_tri` | Tỉnh nào, to cỡ nào |
| Tọa độ | `toa_do` | Cảm giác dữ liệu thật |
| Giáp ranh | `giap` | Đủ mọi láng giềng, cả nước bạn và biển |
| Cao thấp | `do_cao` | Hình thế núi, đồng bằng |
| Tỉ lệ độ cao | `do_cao` có `thanh` | Ba con số |
| Bờ biển | `bo_bien` | Bỏ nếu tỉnh không giáp biển |
| Đường đi qua | `giao_thong` | 2–4 tuyến, nối với đâu |
| Sáp nhập | `gop` | Gồm tỉnh nào, trước kia từng chung tên gì |
| Ba lớp | `lop` × 3–5 | Mỗi tỉnh cũ hoặc mỗi thế mạnh một lớp, bay sát một nơi thật |
| Ghép lại | `tong_ket` | Tóm một câu, dân số |
| Câu hỏi | `keu_goi` | Một câu dễ trả lời, một nút |

Tỉnh không sáp nhập: thay `gop` bằng `vi_tri`, tiêu đề "Không sáp nhập", nói thêm một điều riêng.

## Viết hook

Mở đầu bằng thứ **chỉ tỉnh này có**. Nếu đổi tên tỉnh mà câu vẫn đúng thì hook đó yếu. Viết ba câu khác kiểu nhau, chọn một, để hai câu còn lại vào `hook_khac`.

| Kiểu | Cách làm | Ví dụ |
|---|---|---|
| Lật quan niệm | Nói điều trái với hình dung quen thuộc | Đà Nẵng bây giờ có biên giới với nước Lào. |
| Con số | Con số quy về đời thường | Cứ khoảng tám người Việt thì có một người sống ở đây. |
| Đố | Câu hỏi mà bản đồ sẽ trả lời | Nhà nào đông hàng xóm nhất Việt Nam? |
| Bí mật | Có thứ nằm dưới hình đang thấy | Dưới lòng con sông này từng cắm đầy cọc gỗ. |
| Vắng mặt | Thứ đáng lẽ phải có mà không có | Tìm giúp mình một ngọn núi trên bản đồ này. |
| Trước và sau | Ảnh cũ và hiện tại | Trong tấm ảnh vệ tinh năm 2016 này… Rồi một sân bay mọc lên. |
| Đối lập | Hai thứ xa nhau trong một tỉnh | Đất đỏ trồng cà phê. Đá đen xếp bên biển. |

- Câu đầu dưới 18 âm tiết. Cả hook dưới 6 giây.
- Hook nhắc một nơi cụ thể thì dùng `can_canh` để hình mở ngay tại đó.
- Hứa gì thì trả lời trong video. Không giật tít bằng điều chưa chắc.
- Trong loạt nhiều tỉnh, không dùng lại một kiểu hook ở hai video đăng liền nhau.

## Viết lời

- Câu ngắn, nói như kể cho bạn nghe. Mỗi câu tối đa 28 âm tiết, mỗi cảnh tối đa 44.
- Cả bài 300–440 âm tiết. Giọng Hải Đăng ở tốc độ 0.92 đọc khoảng 4 âm tiết mỗi giây.
- Số viết bằng chữ số trong `loi`; máy tự đọc thành chữ. Làm tròn: "gần 3.943", "hơn bốn triệu".
- "Nhất", "đầu tiên", "duy nhất" phải có nguồn. Nguồn nói khác nhau thì nói mềm: "thuộc nhóm lớn nhất", "khoảng".
- Tọa độ của tỉnh có đảo xa thì nói "phần đất liền".
- Kết bằng một câu hỏi có hai, ba lựa chọn, không hỏi chung chung.
