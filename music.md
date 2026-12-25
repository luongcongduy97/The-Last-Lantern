# The Last Lantern: Nhạc và âm thanh

> Trạng thái: **đã duyệt**. Đã có trong `index.html`: *Lành*, *Closing Time*, *The Boatman*, *Afters*, *Red Lining*, *Bamboo and Silk*, *Not Collected*, *The Rest of the Sentence*, nhạc ba kết, *Lành (whole)*, và toàn bộ tiếng nền, hiệu ứng. Toàn bộ âm thanh tạo bằng Web Audio trong `index.html`, không dùng file thu sẵn. Giai điệu đều viết mới.

## 1. Ý tưởng chính: một câu nhạc chưa hết

Cả game xoay quanh một câu nói bị bỏ dở, nên nhạc cũng vậy. Chủ đề **"Lành"** luôn dừng trước nốt cuối. Nốt đó chỉ vang lên một lần, khi Mai đọc đến phần còn lại của câu nói trong lá thư.

Thang ngũ cung Rê (D F G A C), nhịp 4/4, 66 BPM:

```
| D4  F4  G4  A4 | C5  A4  G4  -  | F4  G4  A4  G4 | F4  -  (D4) - |
                                                          ^ để trống cho tới lá thư
```

## 2. Nhạc cụ

| Nhạc cụ | Gợi âm sắc | Cách tạo |
|---|---|---|
| Đàn tranh | Dây gảy, sáng, ngân ngắn | Karplus-Strong: xung nhiễu ngắn chạy trong vòng trễ có lọc thấp, tính sẵn vào `AudioBuffer` cho từng nốt |
| Đàn bầu | Một dây, luyến và rung | Sóng sin cùng bồi âm nhẹ, trượt cao độ bằng `exponentialRampToValueAtTime`, rung 5–6 Hz |
| Sáo trúc | Hơi, mềm | Sóng tam giác cộng nhiễu lọc băng thông quanh cao độ nốt |
| Piano nỉ | Praha, ký ức của Hạnh | Ba sóng sin tắt dần, lọc thấp 1,8 kHz |
| Trống lân | Phố hội, ngoài xa | Sóng sin tụt cao độ nhanh cộng tiếng nhiễu ngắn |
| Nền ấm | Lấp khoảng lặng | Hai sóng tam giác lệch tông nhẹ, lọc thấp quét chậm |

Đây là âm thanh tổng hợp gợi lại nhạc cụ thật, không phải bản thu. About sẽ ghi đúng như vậy.

## 3. Nhạc từng cảnh

| Cảnh | Tên | BPM | Phối | Cảm giác |
|---|---|---|---|---|
| Menu chính | *Lành* | 66 | Đàn tranh, nền ấm | Mời gọi, bỏ ngỏ |
| Mở đầu | *Closing Time* | 60 | Nền ấm, vài nốt đàn tranh rời | Trống trải |
| Chương 1 | *The Boatman* | 68, nhịp 6/8 | Đàn tranh rải như mái chèo, sáo trúc | Đung đưa, hóm hỉnh |
| Chương 2 | *Afters* | 96 | Đàn tranh gảy gấp, trống lân xa | Bồn chồn, trẻ |
| Chương 3 | *Red Lining* | 56 | Piano nỉ, đàn bầu vào sau | Lạnh rồi ấm |
| Làm đèn | *Bamboo and Silk* | 66 | Ba bè mở dần theo khung, lụa, lời ước | Tập trung, dễ chịu |
| Đọc sổ | *Not Collected* | 50 | Đàn bầu độc tấu | Riêng tư |
| Lá thư | *The Rest of the Sentence* | 54 | Bắt đầu gần như im lặng, **nốt D4 cuối vang lên** | Khép lại |
| Kết 1 | *Downstream* | 62 | Đàn tranh, sáo, tiếng phố | Buông |
| Kết 2 | *Carried* | 62 | Piano nỉ và đàn tranh cùng chơi "Lành" | Hai nơi thành một |
| Kết 3 | *The Door Stays Open* | 72 | Đủ bè | Trở về |
| Credits | *Lành (whole)* | 66 | Chủ đề trọn vẹn, đủ nốt cuối | Yên |

Mỗi bài là vòng lặp 16–32 ô nhịp. Chuyển cảnh bằng cách mờ chéo 2 giây tại đầu ô nhịp.

**Nhạc phản ứng theo người chơi:** mỗi lần nghe được manh mối rõ, bài của chương thêm một bè mỏng. Đèn thật lòng giữ bè đó sang đoạn trao đèn.

## 4. Tiếng nền

| Nơi | Thành phần |
|---|---|
| Phố hội | Rì rầm đám đông (nhiễu nâu lọc 300–900 Hz, dao động chậm), trống lân xa, chuông xe đạp thưa |
| Ven sông | Nước vỗ (nhiễu nâu, lọc 260 Hz, lên xuống chậm), mái chèo, dế |
| Trong tiệm | Phố nghe qua vách (lọc thấp 500 Hz), quạt trần, gỗ cọt kẹt thưa |
| Quán cao lầu | Nồi nước sôi, tiếng khách, trống xa |
| Phố khuya | Gần như im, dế thưa |
| Gác xép | Gần như im |
| Rạng sáng Hội An | Chim hót, chổi quét |
| Praha mùa đông (kết 2) | Gió khẽ, tàu điện xa |

## 5. Hiệu ứng

| Sự kiện | Âm thanh |
|---|---|
| Đọc tiếp | Tiếng giấy rất nhẹ, tắt được riêng |
| Chọn câu trả lời | Gõ mõ nhỏ |
| Manh mối rõ | Hai nốt đàn tranh đi lên |
| Lật sổ | Giấy lật (nhiễu lọc quét) |
| Bung khung | 12 tiếng tre tách nhanh, cao dần |
| Căng lụa | Vải trượt, kết bằng một tiếng căng |
| Viết lời ước | Bút lông trên giấy |
| Châm đèn | Diêm quẹt, lửa bén, một nốt chuông trầm |
| Đèn thật lòng | Hợp âm chuông ba nốt, ngân dài |
| Đèn trước cửa tắt | Tắt mọi tiếng nền trong 1,5 giây |
| Chú Thành tắt bếp, chạy theo Vy | Bếp ga tắt; dép nhựa đập trên đá, nhỏ dần |
| Cuối chương 3 | Ván gác xép kêu |
| Gọi về Praha | Chuông chờ; máy may chậm dần rồi dừng |
| 38 chiếc đèn sáng | Công tắc, rồi 38 nốt đàn tranh đi lên theo từng năm |
| Praha | Chuông tàu điện |
| Lưu xong | Con dấu đóng xuống giấy |

## 6. Kỹ thuật

**Dùng lại từ file công nghệ của bạn** (*Relaxing 3D Aquarium*):

- Chuỗi tổng: gain → compressor (ngưỡng −9 dB, tỉ lệ 5) → loa, để nền nhẹ không bị đẩy thành tiếng rít.
- `audNoise`: nhiễu nâu và hồng có điểm lặp không nghe tiếng "cạch".
- `audBell`, `noiseBurst`, `audEnd`: chuông, nhiễu ngắn, và tự ngắt kết nối khi hết tiếng để không tích tụ.
- Chỉ mở âm thanh sau cú bấm đầu tiên, tạm dừng khi tab bị ẩn, nhớ âm lượng.

**Viết mới:**

- Bộ xếp nhạc: hẹn giờ nốt trước 0,2 giây bằng đồng hồ của `AudioContext`, không trôi nhịp khi hình bị giật.
- Karplus-Strong tính sẵn lúc tải, khoảng 12 nốt.
- Vang bằng `ConvolverNode`, dùng một xung tự sinh dài 2,2 giây.
- Ba bus riêng cho nhạc, hiệu ứng, tiếng nền, nối với ba thanh âm lượng.

**Giới hạn:** đỉnh không vượt −1 dBFS. Khi có lời thoại, nhạc giảm 3 dB. Đã đo: mười hai bản nhạc có đỉnh không quá −5,8 dB, độ lớn từ −23 đến −19,5 dB RMS. Riêng nhạc lá thư cố ý nhỏ (−29 dB).
