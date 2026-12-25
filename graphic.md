# The Last Lantern: Hình ảnh

> Trạng thái: **đã duyệt**. Toàn bộ hình ảnh đã có trong `index.html`.

## 1. Phong cách

**Sân khấu đèn giấy.** Bối cảnh 3D có chiều sâu và ánh sáng thật. Nhân vật 2D vẽ kiểu cắt giấy, mảng màu phẳng, viền sáng ấm phía có đèn, như con rối bóng đứng trước đèn lồng.

- Nguồn sáng chính luôn là đèn lồng, màu ấm. Trăng và bóng tối màu lạnh.
- Mỗi cảnh có một điểm sáng để mắt tìm tới, phần còn lại lặng.
- Chuyển động chậm: đèn đung đưa, lửa chập chờn, nước lay, bụi sáng.

## 2. Công nghệ

Chỉ dùng **WebGL2**, theo yêu cầu của bạn.

| Lớp | Công nghệ | Dùng cho |
|---|---|---|
| Bối cảnh, đèn, nước | three.js r188, `WebGLRenderer`, shader GLSL | Phố, tiệm, sông, minigame |
| Nhân vật | SVG vẽ trong file | Chân dung, biểu cảm, bóng của bà |
| Giao diện | HTML và CSS | Khung thoại, sổ, menu |

**Lấy từ file công nghệ của bạn:** cách bố trí ánh sáng theo tâm trạng (hoàng hôn, trăng) và hòa màu giữa hai trạng thái, chất liệu giấy phát sáng của chiếc đèn Zen, lửa chập chờn, hạt sáng instanced, các mức chất lượng tự chọn theo máy, màn chờ có thanh tiến độ. File gốc viết shader bằng TSL cho WebGPU, nên phần shader được viết lại bằng GLSL.

**Số đo hiện tại:**

| | |
|---|---|
| Đóng gói | Một file HTML, 833 KB gồm cả three.js |
| Lệnh vẽ mỗi khung | 12 (bàn làm đèn) đến 50 (ven sông, tính cả phản chiếu) |
| Mở bằng `file://`, ngắt mạng | Chạy, không có yêu cầu mạng nào |
| Tốc độ | **Chưa đo trên máy Windows thật.** Lần đầu mở, game tự đo và hạ chất lượng nếu máy chậm |

**Giấy phép:** three.js dùng MIT, được phát hành miễn phí, chỉ cần giữ nguyên dòng bản quyền. Dòng này nằm trong mã và trong màn About.

**Khi máy không có WebGL2:** bối cảnh chuyển sang nền CSS tĩnh, minigame dùng hình SVG. Truyện vẫn chơi được đến hết.

**Mục tiêu:** 60 khung hình/giây trên laptop dùng card tích hợp ở 1080p mức Vừa, dưới 80 lệnh vẽ mỗi khung, `index.html` dưới 1,5 MB.

## 3. Bảng màu

| Tên | Mã | Dùng cho |
|---|---|---|
| Đêm chàm | `#1A1230` | Nền, khung thoại |
| Tím chạng vạng | `#4A3565` | Trời, sương |
| Vàng tường Hội An | `#D89A2C` | Nhà cổ |
| Lửa đèn | `#F2B544` | Điểm nhấn, lựa chọn đang trỏ |
| Trắng trăng | `#F7E9CC` | Chữ chính |
| Giấy dó | `#F3E3C0` | Trang sổ |
| Mực nâu | `#3A2414` | Chữ trên sổ |
| Son | `#A3261F` | Con dấu, nút chính |

Độ tương phản đã tính: chữ chính trên khung thoại 14,9:1, chữ mực trên giấy 11,5:1, chữ son trên giấy 5,8:1. Tất cả vượt chuẩn đọc 4,5:1.

**Sáu màu lụa**, mỗi màu có họa tiết riêng để không chỉ phân biệt bằng màu:

| Lụa | Mã | Họa tiết |
|---|---|---|
| Đỏ son | `#D8262C` | Trơn |
| Vàng sợi mì | `#F0A020` | Sọc mảnh |
| Xanh nước sông | `#2F9F98` | Vân sóng |
| Hồng sen | `#E07A9A` | Cánh sen |
| Trắng ngà | `#EFE6D2` | Vân gỗ mờ |
| Chàm | `#3B4A9C` | Chấm sao |

**Tông theo chương:** mở đầu tím hồng, chương 1 xanh sông và vàng, chương 2 vàng rực, chương 3 lam lạnh với một chấm đỏ, cao trào tối hẳn rồi 39 chiếc đèn lần lượt sáng.

## 4. Nhân vật

SVG nửa người, cao gần bằng màn hình, phần dưới nằm sau khung thoại. Viền sáng và bóng của từng lớp giấy do bộ lọc SVG tự tạo. Mỗi người có một hình khối và một màu để nhận ra ngay.

| Nhân vật | Hình khối | Trang phục, đạo cụ | Màu | Biểu cảm |
|---|---|---|---|---|
| **Mai** | Mảnh, tóc buộc vội, nơ đỏ | Áo khoác jean, tạp dề của bà quá khổ | Chàm, nâu đất | Thường, cười, bối rối, buồn, xúc động |
| **Ông Tư** | Vai rộng, lưng còng, nón lá sau lưng | Áo bà ba bạc màu, khăn vắt vai | Xanh sông | Hồ hởi, lảng tránh, lặng, cười thật, rưng rưng |
| **Vy** | Hơi nghiêng người, tóc đuôi ngựa cao | Áo thun in tô cao lầu có vết mì, ba lô đỏ thò tay áo | Vàng, đỏ | Láu lỉnh, nói dối, dịu, vỡ òa, cười |
| **Věra** | Khối thẳng như cánh cửa | Áo khoác xám cài kín, túi xách ôm trước ngực | Xám, **lót đỏ** | Nghiêm, ngạc nhiên, xấu hổ, ấm, rưng rưng |
| **Hạnh** | Gương mặt của Mai thêm ba mươi năm, lọn tóc bạc, búi thấp | Khăn len hồng, thước dây trên cổ | Hồng sen, tím mận | Khép, run, mở, cười |
| **Bà Lành** | Chỉ là bóng trên giấy dó | Búi tóc, đôi tay chẻ tre | Mực nâu | Không có mặt |

- Áo khoác của Věra là manh mối bằng hình: khi Věra cởi nút, lớp lót đỏ mới lộ ra.
- Động tác nhẹ: thở, chớp mắt, đổi biểu cảm bằng cách mờ chéo 150 ms.
- Người đang nói sáng lên, người nghe hơi tối.

## 5. Bối cảnh

| # | Cảnh | Dùng ở | Điểm nhấn |
|---|---|---|---|
| 1 | **Mặt tiền tiệm** | Mở đầu, chuyển chương, kết 3 | Biển "Lành", chiếc đèn trước cửa |
| 2 | **Trong tiệm** | Ba chương | Quầy gỗ, đèn treo trần, vạch lụt sơn trên tường, cầu thang lên gác |
| 3 | **Bàn làm đèn** | Minigame | Cận cảnh, đèn 3D xoay được, ánh sáng đổi theo màu lụa |
| 4 | **Ven sông Hoài** | Menu, chương 1, kết 1 | Nước phản chiếu, hoa đăng, trăng, thuyền |
| 5 | **Quán cao lầu** | Chương 2 | Mái bạt sọc, biển "& VY" sơn thêm bị nghiêng, nồi bốc hơi, ghế nhựa |
| 6 | **Gác xép** | Cao trào | 38 chiếc đèn gấp trong bóng tối, mỗi chiếc có thẻ năm, bung ra rồi sáng dần từ 1988 |
| 7 | **Cửa sổ Praha** | Kết 2 | Tuyết rơi, khung cửa sổ đầy đèn |

Cả bảy cảnh đã xong. Mặt tiền tiệm có thêm bản nửa đêm, rạng sáng với 38 chiếc đèn hồng, và buổi sáng đóng cửa. Sau 19:00 tiệm có tông riêng: đèn điện tắt, chỉ còn đèn lồng. Người ở xa (khách qua phố, ông Tư, bà Nhàn, chú Thành) là hình cắt giấy đặt trong cảnh 3D.

**Tranh hồi tưởng** (SVG, hiện giữa màn hình khi nhân vật kể): dãy đèn ông sao méo của Vy, Mai tám tuổi bên sông, vòng tròn trên cửa kính ký túc xá.

**Vật chứng** (HTML và CSS): trang sổ, phong bì máy bay đóng dấu 3.10.1990, trang nhật ký của Věra.

Các cảnh dùng chung một bộ phận: nhà, đèn, bàn gỗ, hạt sáng, trời. Nhờ vậy file nhẹ và đồng nhất.

### Đèn lồng

- Thân tạo bằng `LatheGeometry`, 12 nan dọc đúng như đèn Hội An thật. Riêng ông sao dựng từ khung năm cánh.
- Shader lụa: sợi dệt mảnh, sáng ở tâm và sậm ở mép, nan tre hắt bóng tối, lửa chập chờn nhẹ.
- Bung khung bằng một biến số 0→1, dùng chung cho minigame và cảnh gác xép.
- Đèn của H. luôn là kiểu **bánh ú**. Chiếc thứ 39 chia ba múi màu theo lựa chọn của người chơi, có đường khâu lộ ra.

## 6. Giao diện

```
┌──────────────────────────────────────────────────┐
│ 18:40                                   Log  ☰   │
│                                                  │
│                (bối cảnh 3D)                     │
│        ┌──────┐                                  │
│        │ nhân │                                  │
│        │ vật  │                                  │
│ ┌─ ÔNG TƯ ────────────────────────────────────┐  │
│ │ She asked if I had a boat.                  │  │
│ │                                          ▾  │  │
│ └─────────────────────────────────────────────┘  │
│                    Notes  Auto  Skip  Save  Load │
└──────────────────────────────────────────────────┘
```

- **Khung thoại:** nền chàm đục 88%, viền mảnh màu lửa đèn, bo góc như thanh tre. Tối đa ba dòng.
- **Lựa chọn:** dải giấy treo xếp dọc giữa màn hình, dải đang trỏ sáng lên như có đèn phía sau.
- **Sổ đặt hàng:** giấy dó, chữ mực nâu, con dấu son "Not collected".
- **Giờ trong truyện** ở góc trái trên, nhắc người chơi rằng trời sắp sáng.
- **Chữ:** dùng font có sẵn trên Windows, không nhúng font ngoài nên không vướng giấy phép. Lời thoại: Palatino Linotype hoặc Georgia. Nút bấm: Segoe UI. Các font này sẽ được thử với dấu tiếng Việt và tiếng Séc.
- **Bố cục:** thiết kế cho 16:9, tự co giãn. Đã xem ở 900×600, 1024×768, 1280×720, 1366×768 và 1720×720.

## 7. Ảnh quảng bá

PNG 1920×1080, chỉ làm ở bước đóng gói. Cảnh ven sông, Mai quay lưng cầm chiếc đèn vá ba màu, trăng tròn, tên game ở một phần ba phía trên. Chụp thẳng từ game nên khớp với sản phẩm.
