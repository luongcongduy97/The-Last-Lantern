# The Last Lantern: Hình ảnh

> Trạng thái: **đã duyệt**. Toàn bộ hình ảnh đã có trong `index.html`.

## 1. Phong cách

**Sân khấu đèn giấy.** Bối cảnh 3D có chiều sâu và ánh sáng thật, người trong cảnh cũng là hình 3D. Chân dung lúc thoại là tranh SVG nhiều lớp: có khối sáng tối, từng lọn tóc, chất vải, viền sáng ấm phía có đèn.

- Nguồn sáng chính luôn là đèn lồng, màu ấm. Trăng và bóng tối màu lạnh.
- Mỗi cảnh có một điểm sáng để mắt tìm tới, phần còn lại lặng.
- Chuyển động chậm: đèn đung đưa, lửa chập chờn, nước lay, bụi sáng.

## 2. Công nghệ

Chỉ dùng **WebGL2**, theo yêu cầu của bạn.

| Lớp | Công nghệ | Dùng cho |
|---|---|---|
| Bối cảnh, đèn, nước | three.js r188, `WebGLRenderer`, shader GLSL | Phố, tiệm, sông, minigame |
| Nhân vật | SVG vẽ trong file, in thành ảnh rồi uốn trên lưới bằng WebGL2 | Chân dung biết thở, nghiêng đầu, mấp máy khi nói |
| Giao diện | HTML và CSS | Khung thoại, sổ, menu |

**Lấy từ file công nghệ của bạn:** cách bố trí ánh sáng theo tâm trạng (hoàng hôn, trăng) và hòa màu giữa hai trạng thái, chất liệu giấy phát sáng của chiếc đèn Zen, lửa chập chờn, hạt sáng instanced, các mức chất lượng tự chọn theo máy, màn chờ có thanh tiến độ. File gốc viết shader bằng TSL cho WebGPU, nên phần shader được viết lại bằng GLSL.

**Lấy thêm từ file *Relaxing 3D Aquarium* cho phần dựng model:**

| Kỹ thuật | Dùng cho |
|---|---|
| Lưới tham số `grid()`, thân nối tiết diện `loft()`, ống theo đường cong `limb()`, tiện tròn `lathe()` | Người, thuyền, gốm, đồ gỗ tiện, mái ngói |
| Nhiễu làm méo hình và tô màu từng đỉnh `tint()` | Nếp vải, rêu trên ngói, khe sậm, mép bạc màu |
| Hộp vát cạnh `box()` | Mọi đồ gỗ, đá: mép bắt sáng mà vẫn chỉ 24 đỉnh |
| Một shader cho mười chất liệu, ghi ở từng đỉnh (`PM`) | Men gốm, kim loại, vải, da, tóc, lá, mây tre, nhựa. Cả đống đồ chỉ tốn một lệnh vẽ |
| Viền sáng theo góc nhìn, phản chiếu giả | Người, kim loại, men |

Phần làm thêm cho game này: **trường che khuất** `bake()`. Lúc dựng cảnh, mọi khối tĩnh được rải vào một lưới ô rồi làm nhòe, nhờ đó gầm mái, khe kệ, chân cột đều có bóng tiếp xúc. Thêm cảnh mới thì gọi `bake()` sau khi `Kit.done()`.

**Lấy từ *Relaxing 3D Aquarium* cho hiệu ứng, vật lý và chuyển động** (viết lại bằng GLSL và JavaScript cho WebGL2):

| Kỹ thuật gốc | Trong game này | Tìm trong mã |
|---|---|---|
| Sóng nước, vòng gợn chồng nhau | Mặt sông giải phương trình sóng trong GPU, sóng dội lại từ bờ kè; chạm hay rê chuột trên nước là có gợn | `water()`, `river()` |
| Vật nổi, lò xo và lực cản | Thuyền gật gù theo sóng ở mũi và lái; hoa đăng trôi, dập dềnh, đụng nhau, tránh mạn thuyền | `lot`, `boat` |
| Cánh buồm vải (Verlet) | Hai rèm lụa ở bàn làm đèn, đổi màu theo lụa đang chọn | `drape()` |
| Kho hạt trong GPU | Tàn lửa, sao lấp lánh, khói, giọt nước, vụn giấy, vòng sáng: một lệnh vẽ cho mỗi cảnh | `pool()` |
| Tia sáng xuyên nước | Nắng sớm, trăng qua cửa gác, ánh đèn trần, đèn đường Praha | `beam()` |
| Ánh nước hắt | Vệt sáng lay trên bờ kè và mạn thuyền | `caus()` |
| Lò xo có tắt dần cho từng khớp | Đèn treo, biển hiệu, đầu người, đuôi mèo, máy quay, tóc và khăn trong chân dung | `Pend`, `hang()`, `hinge()`, `spring()` |

Phần làm thêm cho game này:

- **Gió** (`wind`): một nền gió nhẹ cộng từng luồng chạy ngang cảnh. Đèn, lá, mái bạt, cánh hoa, tuyết, vạt áo và chân dung đều đọc cùng một luồng gió, nên gió tới đâu mọi thứ lay tới đó. Rê chuột qua đèn cũng làm đèn đu.
- **Đèn treo:** thân là con lắc, tua là con lắc thứ hai trễ theo. Chiếc đèn chính có tua sáu đốt; xoay nhanh thì chùm chỉ xòe ra.
- **Cánh hoa giấy** (`petals`): rơi chao nghiêng, nằm lại trên đường, gió mạnh hoặc bước chân lướt qua thì trượt đi.
- **Hậu kỳ** (`POST`): vẽ ở dải sáng rộng, bloom sáu tầng, tông màu riêng từng cảnh (`LOOK`), hạt phim nhẹ. Có chân dung thì nền hơi nhòe; mở sổ hay thẻ chương thì nền tan thành đốm đèn. Đổi tâm trạng trong cùng một cảnh thì khung cũ tan dần vào khung mới.
- **Đường đá** (`sheen`): soi bóng thật, kéo vệt sáng của từng ngọn đèn; người đi đổ bóng dài ra xa ngọn đèn gần nhất.
- **Chân dung** (`PUP`): đặt điểm buộc của tóc, khăn, thước dây trong bảng `CF`. Sửa hình SVG thì không phải sửa gì ở đây, trừ khi dời mặt hoặc dời các phần đong đưa.

| Mức hình | Có gì |
|---|---|
| Cao | Tất cả. Đường và sông soi mọi thứ, khử răng cưa 4 mẫu |
| Vừa | Tất cả. Đường chỉ soi đèn, cửa sổ sáng và trời, khử răng cưa 2 mẫu |
| Thấp | Bỏ hậu kỳ, bỏ soi bóng trên đường và bóng đổ theo đèn. Vật lý, gió, hạt và chân dung chuyển động vẫn còn |

*Giảm chuyển động* tắt gió, con lắc, hạt, chuyển động của chân dung và hiệu ứng giao diện.

**Số đo hiện tại:**

| | |
|---|---|
| Đóng gói | Một file HTML, 1,40 MB gồm cả three.js và ba thứ tiếng |
| Lệnh vẽ mỗi khung, mức Vừa | 54 (trong tiệm) đến 107 (ven sông có thuyền, tính cả ảnh soi bóng dưới nước) |
| Lệnh vẽ mỗi khung, mức Thấp | 41 đến 95 |
| Mở bằng `file://`, ngắt mạng | Chạy, không có yêu cầu mạng nào |
| Tốc độ | **Chưa đo trên máy thật có card.** Đo bằng bộ vẽ phần mềm: so với bản trước, mức Thấp nặng hơn khoảng 10% (cảnh sông 30%), mức Vừa 30 đến 50%. Lần đầu mở, game tự đo và hạ mức nếu máy chậm |

**Giấy phép:** three.js dùng MIT, được phát hành miễn phí, chỉ cần giữ nguyên dòng bản quyền. Dòng này nằm trong mã và trong màn About.

**Khi máy không có WebGL2:** bối cảnh chuyển sang nền CSS tĩnh, minigame dùng hình SVG. Truyện vẫn chơi được đến hết.

**Mục tiêu:** 60 khung hình/giây trên laptop dùng card tích hợp ở 1080p mức Vừa, dưới 110 lệnh vẽ mỗi khung, `index.html` dưới 1,5 MB.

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

**Tông theo chương:** mở đầu tím hồng, chương 1 xanh sông và vàng, chương 2 vàng rực, chương 3 lam lạnh với một chấm đỏ, cao trào tối hẳn rồi dãy đèn trên gác lần lượt sáng, hắt hồng xuống phố.

## 4. Nhân vật

SVG nửa người, cao gần bằng màn hình, phần dưới nằm sau khung thoại. Viền sáng và bóng của từng lớp do bộ lọc SVG tự tạo. Mỗi người có một hình khối và một màu để nhận ra ngay. Công cụ vẽ chung: `Fc` (khối mặt), `St` (lọn tóc), `Fo` (nếp vải), `Bt` (cúc), cùng các họa tiết denim, len đan, dạ xương cá, vải khăn.

| Nhân vật | Hình khối | Trang phục, đạo cụ | Màu | Biểu cảm |
|---|---|---|---|---|
| **Mai** | Mảnh, tóc buộc vội, nơ đỏ | Áo khoác jean, tạp dề của bà quá khổ | Chàm, nâu đất | Thường, cười, bối rối, buồn, xúc động |
| **Ông Tư** | Vai rộng, lưng còng, nón lá sau lưng | Áo bà ba bạc màu, khăn vắt vai | Xanh sông | Hồ hởi, lảng tránh, lặng, cười thật, rưng rưng |
| **Vy** | Hơi nghiêng người, tóc đuôi ngựa cao | Áo thun in tô cao lầu có vết mì, ba lô đỏ thò tay áo | Vàng, đỏ | Láu lỉnh, nói dối, dịu, vỡ òa, cười |
| **Věra** | Khối thẳng như cánh cửa | Áo khoác xám cài kín, túi xách ôm trước ngực | Xám, **lót đỏ** | Nghiêm, ngạc nhiên, xấu hổ, ấm, rưng rưng |
| **Hạnh** | Gương mặt của Mai thêm ba mươi năm, lọn tóc bạc, búi thấp | Khăn len hồng, thước dây trên cổ | Hồng sen, tím mận | Khép, run, mở, cười |
| **Bà Lành** | Chỉ là bóng trên giấy dó | Búi tóc, đôi tay chẻ tre | Mực nâu | Không có mặt |

- Áo khoác của Věra là manh mối bằng hình: khi Věra cởi nút, lớp lót đỏ mới lộ ra.
- Động tác: thở, chớp mắt, nghiêng và quay nhẹ đầu, miệng mấp máy theo từng chữ hiện ra, tóc đuôi ngựa, khăn, nón lá, thước dây đu theo gió. Đổi biểu cảm bằng cách mờ chéo 170 ms.
- Màu da áo và viền sáng ngả theo ánh đèn của cảnh (bảng `TN`).
- Người đang nói sáng lên, người nghe hơi tối.

## 5. Bối cảnh

| # | Cảnh | Dùng ở | Điểm nhấn |
|---|---|---|---|
| 1 | **Mặt tiền tiệm** | Mở đầu, chuyển chương, kết 3 | Biển "Lành", chiếc đèn trước cửa |
| 2 | **Trong tiệm** | Ba chương | Quầy gỗ, đèn treo trần, vạch lụt sơn trên tường, cầu thang lên gác |
| 3 | **Bàn làm đèn** | Minigame | Cận cảnh, đèn 3D xoay được, ánh sáng đổi theo màu lụa |
| 4 | **Ven sông Hoài** | Menu, chương 1, kết 1 | Nước phản chiếu, hoa đăng, trăng, thuyền; bản rạng sáng với đèn hồng dọc bờ và Hạnh ngồi quay lưng trên đò |
| 5 | **Quán cao lầu** | Chương 2 | Mái bạt sọc, biển "& VY" sơn thêm bị nghiêng, nồi bốc hơi; bàn số bốn với hai tô, một tô úp đĩa |
| 6 | **Gác xép** | Cao trào, kết 3 | Dãy đèn gấp trong bóng tối, mỗi chiếc có thẻ năm, bung ra rồi sáng dần từ 1988. Móc 2007 trống, chỉ có thẻ; ở kết 3 chiếc 2007 về đúng chỗ |
| 7 | **Cửa sổ Praha** | Kết 2 | Tuyết rơi, khung cửa sổ đầy đèn, một người ở bến tàu điện phía bên này đường |
| 8 | **Từ cửa gác nhìn xuống** | Cao trào | Con phố vắng nhuốm hồng, Hạnh đứng bên chồng ghế nhựa, điện thoại áp tai |

Cả tám cảnh đã xong. Mặt tiền tiệm có thêm bản nửa đêm nhìn từ trên cao (Hạnh ngồi ở bàn số bốn giữa đường, đứng bên kia đường, hoặc không còn ai, tùy số đèn thật lòng), rạng sáng với đèn hồng, sáng sớm với bàn số bốn trước cửa, và buổi sáng đóng cửa. Trong tiệm có điện thoại, số *00 420* và hộp hẹn giờ nhấp nháy đèn xanh; đèn xanh tắt sau nửa đêm.

**Hạnh trong nền:** áo tím mận, khăn hồng, tóc búi. Bà đứng yên trên phố (18:57), ở bờ sông bên kia (19:00) và ngồi ở bàn số bốn (21:20). Đây là manh mối, không được xóa khi chỉnh cảnh. Sau 19:00 tiệm có tông riêng: đèn điện tắt, chỉ còn đèn lồng. 

**Người trong cảnh** là hình 3D có khớp (`human()`, danh sách ở `HM`): khách đi bộ, người giơ điện thoại, áo dài, gánh hàng rong, trẻ em rước đèn, và các nhân vật ông Tư, bà Nhàn, chú Thành, Vy, Věra, Hạnh, cô gái ở Praha. Tay chân tự đung đưa khi đi. Đổi dáng tay bằng cách đổi điểm đích của bàn tay (`L`, `R`).

**Chi tiết theo lời kể, đừng bỏ khi chỉnh cảnh:** chậu hoa sứt miệng trước tiệm (chìa khóa nằm dưới), hai tô ở bàn số bốn với một tô úp đĩa, ống tay áo thò ra khỏi ba lô của Vy, đèn ông sao năm cánh dài ngắn khác nhau, Hạnh ngồi ngược trên đò.

**Tranh** (SVG, hiện giữa màn hình): dãy đèn ông sao méo của Vy, Mai tám tuổi bên sông, đôi tay bà gói chiếc đèn vào giấy báo, vòng tròn trên cửa kính ký túc xá, lòng đèn với ba mẩu nến và một bóng đèn, chìa khóa trong lòng bàn tay.

**Vật chứng** (HTML và CSS): trang sổ, trang 1988 bị cắt bằng thước và nửa còn lại là lá thư, bảng tổng kết từng năm, danh sách việc nhà, băng giấy trên hộp hẹn giờ, phong bì máy bay với sáu con tem chưa đóng dấu, trang nhật ký của Věra. Chữ bà viết sau này luôn là **mực xanh**, để người chơi phân biệt được với mực cũ.

Các cảnh dùng chung một bộ phận: nhà, đèn, bàn gỗ, hạt sáng, trời. Nhờ vậy file nhẹ và đồng nhất.

### Đèn lồng

- Thân dựng từ đường viền xoay tròn, 12 nan dọc đúng như đèn Hội An thật, lụa căng hơi lõm giữa hai nan. Đầu đèn tiện gỗ nẹp đồng, tua có nút thắt và hạt. Riêng ông sao dựng từ khung năm cánh.
- Shader lụa: sợi dệt mảnh, sáng ở tâm và sậm ở mép, nan tre hắt bóng tối, lửa chập chờn nhẹ.
- Bung khung bằng một biến số 0→1, dùng chung cho minigame và cảnh gác xép. Nan bung so le chứ không đều tăm tắp; mép lụa đang căng thì phần phật.
- Lửa nằm đúng tâm đèn: đốm sáng trượt theo góc nhìn khi đèn đu, và khi thắp thì sáng lan từ tâm ra.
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
- **Lựa chọn:** thẻ giấy treo bằng hai sợi chỉ, đu nhẹ khi hiện ra; thẻ đang trỏ sáng lên như có đèn phía sau; thẻ được chọn cháy sáng rồi bay lên, các thẻ kia rơi xuống.
- **Chữ thoại:** từng chữ bừng màu lửa rồi dịu về màu trăng.
- **Thẻ chương, sổ, màn kết:** nền là chính cảnh 3D nhòe thành đốm đèn.
- **Sổ đặt hàng:** giấy dó, chữ mực nâu, con dấu son "Not collected".
- **Giờ trong truyện** ở góc trái trên, nhắc người chơi rằng trời sắp sáng.
- **Chữ:** dùng font có sẵn trên Windows, không nhúng font ngoài nên không vướng giấy phép. Lời thoại: Palatino Linotype hoặc Georgia. Nút bấm: Segoe UI. Các font này sẽ được thử với dấu tiếng Việt và tiếng Séc.
- **Bố cục:** thiết kế cho 16:9, tự co giãn. Đã xem ở 900×600, 1024×768, 1280×720, 1366×768 và 1720×720.

## 7. Ảnh quảng bá

PNG 1920×1080, chỉ làm ở bước đóng gói. Cảnh ven sông, Mai quay lưng cầm chiếc đèn vá ba màu, trăng tròn, tên game ở một phần ba phía trên. Chụp thẳng từ game nên khớp với sản phẩm.
