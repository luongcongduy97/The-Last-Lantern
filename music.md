# The Last Lantern: Nhạc và âm thanh

> Trạng thái: **bản v2, đã có toàn bộ trong `index.html`**. Mười hai bản nhạc, tiếng nền của tám nơi và toàn bộ hiệu ứng đều được làm lại. Tất cả do mã trong file tự tính ra, không dùng file thu sẵn. Giai điệu đều viết mới.

## 1. Ý tưởng chính: một câu nhạc chưa hết

Cả game xoay quanh một câu nói bị bỏ dở, nên nhạc cũng vậy. Chủ đề **"Lành"** luôn dừng trước nốt cuối. Nốt đó chỉ vang lên một lần, khi hai mép giấy khít nhau và câu nói bị cắt đôi thành trọn vẹn.

Thang ngũ cung Rê (D F G A C), nhịp 4/4, 66 BPM:

```
| D4  F4  G4  A4 | C5  A4  G4  -  | F4  G4  A4  G4 | F4  -  (D4) - |
                                                          ^ để trống cho tới lúc ghép trang
```

**Luật khi sửa nhạc:** trước lúc ghép trang, không giai điệu nào được kết ở nốt Rê. Những bài phải giữ luật này có dấu `open:1` trong `SCORE`.

Giai điệu là ngũ cung, còn hòa âm đi rộng hơn (Dm7, Bb, Gm7, C, F). Nhờ vậy câu nhạc nghe Việt mà nền vẫn ấm và có chỗ dâng lên.

## 2. Nhạc cụ

Mỗi nốt được tính theo cách vật thật rung, rồi giữ sẵn trong bộ nhớ.

| Nhạc cụ | Gợi âm sắc | Cách tạo |
|---|---|---|
| Đàn tranh | Dây thép, sáng, ngân dài | Tới 70 bồi âm, mỗi bồi âm là hai dao động lệch nhau rất nhẹ, một tắt nhanh một ngân lâu. Gảy ở khoảng 1/5 dây, có tiếng móng và thân gỗ |
| Đàn nguyệt | Dây tơ, tròn, giữ nhịp trầm | Cùng cách trên, dây mềm, tắt nhanh |
| Đàn bầu | Một dây, luyến và rung | Bồi âm thưa, ngân dài; cao độ uốn theo từng nốt lúc phát |
| Sáo trúc, tiêu | Hơi, mềm | Hơi vào trước tiếng, cao độ nhô từ dưới lên, rung đến muộn và không đều |
| Piano nỉ | Praha, ký ức của Hạnh | Ba dây mỗi nốt, búa bọc nỉ, nghe cả hơi nỉ chạm dây |
| Dàn dây, giọng ngân | Nền ấm | PADsynth: mỗi bồi âm trải thành một dải hẹp, ra vòng lặp dày, liền mạch |
| Đàn tre | Bàn làm đèn | Thanh tre có ống cộng hưởng, dùi bọc cao su |
| Chuông, trống lân, phách | Điểm nhấn | Mode dao động của kim loại, mặt da, gỗ |

Đàn tranh, đàn bầu có **nhấn, rung, láy, song thanh**; láy và nhấn luôn chạm nốt kề trong thang ngũ cung. Cuối mỗi câu nhạc chậm lại một chút, như người chơi lấy hơi.

Đây là âm thanh tổng hợp gợi lại nhạc cụ thật, không phải bản thu. Màn About ghi đúng như vậy.

## 3. Nhạc từng cảnh

| Cảnh | Tên | BPM | Phối | Cảm giác |
|---|---|---|---|---|
| Menu chính, đò, quán mì | *Lành* | 66 | Đàn tranh, đàn nguyệt, dàn dây; sáo và đàn bầu đáp lời | Mời gọi, bỏ ngỏ |
| Mở đầu | *Closing Time* | 58 | Dàn dây, vài nốt đàn tranh rời, piano nỉ nhắc lại chủ đề thật chậm | Trống trải |
| Chương 1 | *The Boatman* | 67, nhịp 6/8 | Đàn tranh rải như mái chèo, sáo và đàn tranh thay nhau giữ giai điệu; một đoạn sáo ngân dài kiểu câu hò | Đung đưa, hóm hỉnh |
| Chương 2 | *Afters* | 94 | Đàn nguyệt nhịp 3+3+2, phách, trống con; đoạn giữa chùng xuống | Bồn chồn, trẻ |
| Chương 3 | *Red Lining* | 82, nhịp 3/4 | Piano nỉ theo lối vũ khúc chậm Trung Âu, đàn bầu vào sau | Lạnh rồi ấm |
| Làm đèn | *Bamboo and Silk* | 72 | Đàn tre trước, rồi mở dần theo khung, lụa, lời ước | Tập trung, dễ chịu |
| Đọc sổ | *Not Collected* | 50 | Đàn bầu | Riêng tư |
| Lá thư | *The Rest of the Sentence* | 52 | Piano nỉ một ngón, gần như im lặng | Nín lại |
| Ghép trang | (nối tiếp) | 65 | **Nốt D4 cuối vang lên khi hai mép giấy khít nhau**, đủ mọi nhạc cụ, rồi im hẳn tới lúc bật đèn | Khép lại |
| Kết 1 | *Downstream* | 62 | Sáo trên nền đàn tranh chảy như nước | Buông |
| Kết 2 | *Carried* | 62 | Piano nỉ giữ "Lành", **đàn tranh đuổi theo, muộn hơn hai phách**: đến muộn thì vẫn là đến | Hai nơi thành một |
| Kết 3 | *The Door Stays Open* | 74 | Đủ bè, hòa âm sáng | Trở về |
| Credits | *Lành (whole)* | 66 | Chủ đề trọn vẹn, đủ nốt cuối | Yên |

**Chống nhàm.** Mỗi bài dài 55–134 giây, gồm nhiều đoạn, trong đó có đoạn gần như nghỉ. Vài bè trang trí gảy theo xác suất, nên vòng sau khác vòng trước. Bài đang nghe dở mà quay lại thì vào tiếp ở đoạn sau, không phát lại từ đầu.

**Nhạc phản ứng theo người chơi:** mỗi lần nghe được manh mối rõ, bài của chương thêm một bè. Đèn thật lòng giữ bè đó sang đoạn trao đèn.

## 4. Tiếng nền

Mỗi nơi gồm vài vòng lặp chồng lên nhau, âm lượng trôi chậm và không đều, cộng những tiếng lẻ đến ngẫu nhiên.

| Nơi | Thành phần |
|---|---|
| Phố hội | Rì rầm nhiều giọng nói có thanh điệu, không nghe ra lời; đội trống lân xa (tùng, cắc), chuông xe đạp thưa |
| Ven sông | Nước vỗ thành từng đợt, làm từ hàng trăm bọt nước nhỏ; mái chèo, dế, phố ở xa |
| Trong tiệm | Phố nghe qua vách, quạt trần, đèn khẽ chạm nhau |
| Quán cao lầu | Nồi nước sôi lục bục, chén bát, khách, trống xa |
| Phố khuya | Dế thưa, tắc kè, một tiếng chuông chùa rất xa |
| Gác xép | Gần như im; lâu lâu thạch sùng chắt lưỡi |
| Rạng sáng Hội An | Chim, gà gáy xa, chuông chùa, chổi quét |
| Praha mùa đông (kết 2) | Gió, tàu điện xa |

**Nối với hình:** luồng gió trong cảnh thổi thì nghe tiếng gió đi từ bên này sang bên kia. Giọt nước rơi hay người chơi chạm mặt sông thì có tiếng giọt. Chạm đèn thì nghe lụa và hạt ở tua. Mỗi nơi có độ vang riêng (phòng gỗ, ngoài phố, sông, gác xép), nên cùng một tiếng gõ mà trong tiệm nghe khác ngoài đường.

## 5. Hiệu ứng

Tiếng nghe nhiều thì nhỏ và trầm. Những tiếng hay lặp có 3–12 biến thể, cộng thay đổi nhẹ về cao độ và âm lượng.

| Sự kiện | Âm thanh |
|---|---|
| Đọc tiếp | Đầu ngón tay chạm giấy, rất nhẹ, tắt được riêng |
| Chọn câu trả lời | Mõ tre nhỏ |
| Manh mối rõ | Hai nốt đàn tranh đi lên, thêm một chấm chuông |
| Thẻ chương | Một tiếng chuông chùa xa, dây ngân lên |
| Lật sổ | Sợi giấy lách tách, rồi trang nằm xuống |
| Bung khung | 12 nan tre tách nhanh, cao dần, từ trái sang phải |
| Căng lụa | Vải trượt, kết bằng một tiếng "phập" mềm |
| Viết lời ước | Bút lông trên giấy |
| Châm đèn | Que diêm cọ, lửa bùng mềm, cháy lép bép, một nốt chuông trầm |
| Đèn thật lòng | Chuông mở ra, dàn dây và giọng ngân dâng lên |
| Đèn trước cửa tắt | Nhạc đã im từ trước, chỉ còn tiếng phố khuya |
| Chú Thành tắt bếp, chạy theo Vy | Bếp ga tắt; dép nhựa đập trên đá, xa dần tới góc phố |
| Cuối chương 3 | Ván gác xép kêu |
| Gọi cho mẹ | Chuông chờ. Không có tiếng máy may, và đó là một manh mối |
| Dãy đèn trên gác sáng | Công tắc, rồi mỗi năm một nốt đàn tranh đi lên từ 1988. **Đến 2007 là một nhịp lặng** |
| Chiếc 2007 về móc (kết 3) | Đúng nốt đã thiếu |
| Vali | Tiếng nan gãy lách cách: mở đầu, chương 2, và khi Mai thấy móc trống |
| Trống lân ở cuộc gọi 1 | Nghe qua điện thoại trước (hẹp, cao), ngoài phố sau 0,62 giây (trầm, xa) |
| Chổi quét | Nghe hai lần, lệch nhau 0,17 giây: một ở đầu dây bên kia, một ngoài phố |
| Ghế ở bàn số bốn đổ | Nhựa rỗng va đá, nảy nhỏ dần |
| Praha | Tàu điện đi qua, chuông tàu |
| Lưu xong | Con dấu đóng xuống giấy |

**Tiếng vali, trống lân, chổi quét, chuông chờ và nhịp lặng 2007 là manh mối của truyện.** Sửa âm sắc thì được, đừng đổi thứ tự và khoảng cách.

## 6. Kỹ thuật

Trong `index.html`, tìm ba nhãn:

| Nhãn | Nội dung |
|---|---|
| `[ÂM 1/3]` | `AUDSP`: xưởng tính nhạc cụ, tiếng nền, hiệu ứng, độ vang |
| `[ÂM 2/3]` | `SCORE`: mười hai bản nhạc và cách ghi nốt |
| `[ÂM 3/3]` | `AU`: phát nhạc, tiếng nền, hiệu ứng |

- **Tính trước trong Web Worker**, bắt đầu ngay ở màn chờ. Trình duyệt không cho Worker thì làm từng việc nhỏ trên trang. Bài nào chưa đủ nhạc cụ thì đợi đủ mới vào.
- **Xếp nhạc trước 1,1 giây** theo đồng hồ âm thanh, nên hình có giật thì nhịp vẫn đều.
- **Ba thanh âm lượng** riêng cho nhạc, hiệu ứng, tiếng nền; bộ hãm đỉnh ở cuối. Khi có lời thoại, nhạc giảm khoảng 2,6 dB.
- **Kiểm tra:** `await TLL.AU.render('lanh', 30)` vẽ một bài ra bộ đệm để đo. Dùng được cho hiệu ứng (`'page'`), tiếng nền (`'amb:river'`) và đoạn ghép trang (`'resolve'`).

### Số đo

Đo bằng máy, ở âm lượng mặc định. "Độ chói" tính theo mô hình Zwicker, số càng thấp càng dịu.

| | Bản cũ | Bản v2 |
|---|---|---|
| Độ lớn các bản nhạc | −21 đến −17 LUFS | −22 đến −18,6 LUFS, riêng lá thư −25 |
| Đỉnh cao nhất | −5,1 dBTP | −4,4 dBTP, ở nốt cuối khi ghép trang |
| Độ chói các bản có đàn tranh | 1,3–1,5 | khoảng 1,0–1,1 |
| Độ rộng trái phải của nhạc | 0,10–0,14 | 0,56–0,99 |

Cao độ các nhạc cụ lệch không quá 4 cent. Không có tiếng "cạch" ở chỗ nối vòng lặp hay lúc tắt nốt.

**Chưa kiểm tra:** chưa có người thật nghe đánh giá, chưa thử trên Edge, Firefox, Safari và loa điện thoại.

## 7. Tư liệu đã tham khảo

- Dây gảy: [Extended Karplus-Strong, J. O. Smith](https://ccrma.stanford.edu/~jos/pasp/Extended_Karplus_Strong_Algorithm.html), về vị trí gảy và tắt dần theo tần số.
- Độ lớn: [Mastering a Game with Wwise](https://audiokinetic.com/en/mastering-a-game-with-wwise-part1): −24 LUFS cho máy console, −18 cho thiết bị cầm tay. Game này nằm giữa hai mức.
- Cảm giác khó chịu: [Schell-Majoor và cộng sự](https://journals.publisso.de/en/journals/zaud/volume7/zaud000073): sau độ lớn, độ chói góp phần nhiều nhất.
- Chống nhàm: [Winifred Phillips, GDC 2021](https://www.gamedeveloper.com/game-platforms/pure-vertical-layering-for-game-music-composers-from-spyder-to-sackboy-gdc-2021-), về xếp lớp và khoảng lặng.
- Kỹ thuật tay trái của đàn tranh: [Transparent Language](https://blogs.transparent.com/vietnamese/?p=693).
- Âm sắc đàn tranh và sáo được so với hai bản thu CC0 trên archive.org ([đàn tranh](https://archive.org/details/badgamesounds-a54b974728a14874aa5b), [sáo](https://archive.org/details/linhhuong-prior-art-sao-truc-72jrej-klck)). Chỉ dùng để đo, không có trong game.
