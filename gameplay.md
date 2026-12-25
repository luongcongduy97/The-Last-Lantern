# The Last Lantern: Cách chơi

> Trạng thái: **đã duyệt**. Toàn bộ game đã có trong `index.html`, gồm bản tiếng Anh, tiếng Séc và tiếng Việt.

## 1. Vòng chơi

Mỗi chương gồm bốn bước:

1. **Nghe:** khách kể chuyện, người chơi bấm để đọc tiếp và chọn cách đáp lời.
2. **Làm đèn:** chọn khung, lụa, lời ước dựa trên điều đã nghe.
3. **Trao đèn:** xem khách nhận đèn.
4. **Đọc sổ:** một trang sổ của bà hé thêm chuyện gia đình.

Không có đồng hồ đếm ngược, không có điểm số trên màn hình, không có "game over".

## 2. Sơ đồ rẽ nhánh

```mermaid
flowchart TD
  P["Mở đầu<br/>học thao tác làm đèn"] --> C1["Chương 1: ông Tư"]
  C1 --> L1{"Làm đèn 1"}
  L1 -->|"đúng 2–3 phần"| T1["Đèn thật lòng"]
  L1 -->|"đúng 0–1 phần"| F1["Đèn đẹp"]
  T1 --> C2["Chương 2: Vy"]
  F1 --> C2
  C2 --> L2{"Làm đèn 2"}
  L2 -->|"đúng 2–3 phần"| T2["Đèn thật lòng"]
  L2 -->|"đúng 0–1 phần"| F2["Đèn đẹp"]
  T2 --> C3["Chương 3: Věra"]
  F2 --> C3
  C3 --> L3{"Làm đèn 3"}
  L3 -->|"đúng 2–3 phần"| T3["Věra tự trao thư"]
  L3 -->|"đúng 0–1 phần"| F3["Věra để thư lại"]
  T3 --> K["Cao trào: ghép lá thư, chiếc đèn 2007,<br/>chiếc đèn thứ 39"]
  F3 --> K
  K --> Q{"Số đèn thật lòng"}
  Q -->|"0–1"| E1["Kết 1: Downstream"]
  Q -->|"2–3"| D{"Chiếc chìa khóa 1988"}
  D -->|"Try it."| E2["Kết 2: Carried"]
  D -->|"There's a nail for it."| E3["Kết 3: The Door Stays Open"]
```

## 3. Lắng nghe

Mỗi cuộc trò chuyện có **ba khoảnh khắc lắng nghe**, mỗi khoảnh khắc gắn với một phần của chiếc đèn. Người chơi chọn một trong ba cách đáp:

| Kiểu đáp | Kết quả |
|---|---|
| Hỏi đúng chỗ, hoặc im lặng đúng lúc | Khách nói ra manh mối rõ |
| Đáp lịch sự | Khách chỉ gợi ý mờ |
| Đổi chủ đề hoặc pha trò | Khách lảng đi, manh mối mờ và có thêm bẫy |

- Chọn cách đáp nào thì **manh mối mờ vẫn luôn xuất hiện**, nên người chơi để ý vẫn có thể làm đúng. Đáp hay chỉ khiến việc đó dễ hơn.
- Vài câu lúc trao đèn thay đổi theo việc người chơi đã nghe được chuyện gì, nên khách không bao giờ nhắc tới điều chưa kể.
- **Sổ tay của Mai** tự ghi lại nguyên văn câu khách nói, không ghi đáp án. Mở được bất cứ lúc nào, kể cả khi đang làm đèn.
- **Manh mối về Hạnh không vào sổ tay.** Sổ tay chỉ giúp làm đèn; chuyện của Hạnh thì người chơi phải tự để ý (xem *Thang manh mối* trong `story.md`).
- "Im lặng" là một lựa chọn thật, hiển thị là *(Say nothing.)*, và đôi khi là lựa chọn tốt nhất.

## 4. Minigame làm đèn

Chiếc đèn 3D nằm giữa bàn, đổi ngay theo từng lựa chọn. Kéo chuột để xoay.

| Bước | Lựa chọn | Thao tác |
|---|---|---|
| **Khung** | Tròn · Củ tỏi · Kim cương · Ông sao | Chọn khung, 12 nan tre bung ra như chiếc ô (riêng ông sao ghép từ các thanh tre) |
| **Lụa** | Vermilion · Marigold · Teal · Lotus pink · Ivory · Indigo | Chọn lụa, kéo ngang để căng quanh khung |
| **Lời ước** | 4 câu, riêng cho từng khách | Chọn câu, chữ hiện dần trên dải giấy |
| **Thắp đèn** | Xác nhận hoặc quay lại sửa | Giữ để châm lửa |

**Quy tắc tính** (ẩn với người chơi):

- Mỗi phần đúng được 1 điểm, tối đa 3 điểm mỗi đèn.
- Từ 2 điểm là **đèn thật lòng**, dưới 2 điểm là **đèn đẹp**.
- Có 96 cách ghép mỗi đèn (4 × 6 × 4). Chọn bừa thì 12,5% ra đèn thật lòng.

Tên lụa trong game là tên trung tính (*Teal*, *Marigold*) chứ không phải "xanh nước sông" hay "vàng sợi mì", để không lộ đáp án.

**Phản hồi:** đèn thật lòng có ngọn lửa ấm hơn, nhạc thêm một bè và khách ngừng nói một nhịp. Không hiện chữ "đúng" hay "sai".

**Màu lụa không phải trang trí:** ba màu người chơi chọn sẽ được ghép thành chiếc đèn cuối cùng.

**Chiếc đèn thứ 39:** khung bánh ú và ba mảnh lụa đã có sẵn, người chơi căng lụa rồi chọn một trong bốn câu: ba câu đã viết cho ba vị khách, hoặc *The light is on.* Không có đáp án sai. Câu đã chọn được treo cùng chiếc đèn trong các cảnh kết, và Hạnh đáp lại một câu riêng cho từng lựa chọn.

**Ghép trang giấy:** ở cao trào, người chơi kéo lá thư lên cho mép trên khít với mép dưới của trang sổ 1988. Khi khít, câu bị cắt đôi thành trọn vẹn và nốt nhạc còn thiếu của cả game vang lên.

**Chạm vào cảnh:** rê chuột qua đèn, rèm lụa thì chúng đu theo; bấm gần chiếc đèn hay mặt sông thì đèn lắc, nước gợn, kèm tiếng lụa khẽ và tiếng giọt nước. Chỉ để vui mắt vui tai, không ảnh hưởng tới truyện và cú bấm vẫn đọc tiếp như thường.

**Không bắt buộc khéo tay:** thao tác kéo và giữ đều thay được bằng một cú bấm hoặc phím Enter.

### Đáp án

| Khách | Khung | Lụa | Lời ước |
|---|---|---|---|
| Ông Tư | Củ tỏi | Xanh nước sông | *Pleased to meet you.* |
| Vy | Ông sao | Vàng sợi mì | *Save me a bowl.* |
| Věra | Tròn | Đỏ son | *It came late. It came.* |

Ba câu còn lại của mỗi khách:

- Ông Tư: *Remember me.* / *Come home safely.* / *Fifty years of happiness.*
- Vy: *Wish me luck.* / *I'm sorry.* / *Don't wait for me.*
- Věra: *Forgive me.* / *Rest in peace.* / *Thank you for everything.*

## 5. Điều khiển

| Việc | Chuột | Bàn phím |
|---|---|---|
| Đọc tiếp, hiện hết câu | Bấm vào màn hình | Space, Enter |
| Chọn câu trả lời | Bấm | 1–4, hoặc mũi tên rồi Enter |
| Xem lại lời thoại | Lăn chuột lên | L |
| Sổ tay manh mối | Nút sổ | N |
| Tự chạy | Nút Auto | A |
| Tua lời đã đọc | Nút Skip | S (Ctrl để tua tạm) |
| Lưu nhanh, tải nhanh | Nút | F6, F9 |
| Ẩn khung thoại để ngắm cảnh | Chuột phải | H |
| Menu | Nút | Esc |

Tua chỉ chạy qua những câu đã đọc, và luôn dừng ở lựa chọn.

## 6. Lưu và tải

- **Tự lưu** sau mỗi câu thoại, thêm **6 ô lưu tay** có tên cảnh, giờ trong truyện và ngày lưu, và một ô lưu nhanh (F6, F9).
- Lưu bằng `localStorage` của trình duyệt. Đã thử với file mở bằng `file://` trên Chromium: đóng trình duyệt mở lại vẫn còn. Edge và Firefox sẽ thử ở bước 5.
- Nếu trình duyệt chặn lưu, game báo rõ và vẫn chơi được đến hết.
- Mỗi bản lưu có số phiên bản và được kiểm tra trước khi tải. Bản lưu hỏng bị bỏ qua, không làm treo game.
- Bản lưu ghi mã câu thoại thay vì nội dung chữ, nên đổi ngôn ngữ giữa chừng vẫn đúng chỗ.

**Bản lưu của truyện v1 không dùng được với v2**, vì số câu thoại đã khác. Game nhận ra bản lưu cũ, ghi *Unreadable save*, và xóa dấu "đã đọc" cùng danh sách kết đã xem của bản cũ.

**Chơi lại:** menu chính có phần *Chapters*, mở dần theo chương đã tới. Vào lại chương nào thì giữ nguyên các đèn đã làm trước chương đó. Mục này cũng liệt kê các kết đã xem, và gợi ý cách tới kết chưa xem. Ở màn kết 2 và 3 có nút *Go back to the door* để thử lựa chọn còn lại.

## 7. Ngôn ngữ

- Bản gốc tiếng Anh. **Đã có đủ bản tiếng Séc và tiếng Việt.**
- Bản dịch là bảng tra theo câu tiếng Anh trong `index.html` (tìm `[TIẾNG SÉC]` và `[TIẾNG VIỆT]`). Câu nào chưa dịch thì tự hiện tiếng Anh, nên **sửa câu tiếng Anh thì phải sửa cả khóa trong hai bảng**. Khóa dạng `HANH|câu` là bản dịch riêng khi đúng nhân vật đó nói.
- Nút đổi ngôn ngữ **English | Čeština | Tiếng Việt** nằm ở góc trên bên phải của màn hình mở đầu và menu chính, trong menu tạm dừng (Esc) và trong Settings. Đổi ngay, không cần tải lại, giữ nguyên chỗ đang đọc, kể cả khi đang chọn câu, đọc sổ hay làm đèn. Game nhớ lựa chọn cho lần sau.
- Lần đầu mở, trình duyệt tiếng Séc hoặc Slovak vào thẳng bản tiếng Séc, trình duyệt tiếng Việt vào bản tiếng Việt, các ngôn ngữ khác vào bản tiếng Anh.
- Tên riêng và từ Việt giữ nguyên dấu: Hội An, bà, cao lầu, Tết Trung Thu.
- Màn About ghi rõ hai bản dịch do AI làm. **Cần người bản ngữ rà lại trước khi nộp** (bản tiếng Việt bạn tự rà được), rồi sửa hoặc bỏ dòng đó.

**Quy ước của bản tiếng Séc** (sửa bản dịch thì giữ, vì cú lật dựa vào đây):

| Chỗ | Bản Séc | Lý do |
|---|---|---|
| *I'm at the shop.* | *Jsem v krámě.* | Tiệm đèn và tiệm may đều gọi là *krám*, nên Hạnh không nói dối câu nào |
| *Last customer. / What's she wearing?* | *Poslední zákazník. / Co má **ta paní** na sobě?* | Tiếng Séc bỏ đại từ. Không có *ta paní* thì mất manh mối: Mai chưa hề nói khách là nữ |
| *facing the wrong way* | *obráceně* | Dùng cùng một chữ cho Hạnh trên đò và Vy trên xe |
| *after / afters* (Vy) | *potom / ta potom* | Giữ trò chơi chữ |
| *Late is still a kind of arriving.* | *Pozdě je taky přijít.* | Cố ý hơi sai ngữ pháp: đó là thứ tiếng Séc của Hạnh |
| *if you go, / go warm.* | *když už jdeš, / obleč se teple.* | Câu bị cắt đôi vẫn khít, nửa sau bắt đầu bằng chữ thường |
| Xưng hô | Mai gọi *vy* với ông Tư và Věra, *ty* với mẹ và Vy. Ông Tư gọi Mai và Hạnh là *ty*, nhưng gọi bà Nhàn là *vy* khi tự giới thiệu. Věra và Hạnh gọi nhau *ty* | |

**Quy ước của bản tiếng Việt:**

| Chỗ | Bản Việt | Lý do |
|---|---|---|
| *I'm at the shop.* | *Mẹ đang ở tiệm.* | Đúng cho cả tiệm may lẫn tiệm đèn |
| *Last customer. / What's she wearing?* | *Khách cuối rồi ạ. / **Bà ấy** mặc gì?* | Mai không để lộ khách là nữ, vậy mà Hạnh biết |
| *Pleased to meet you. / How do you do.* | *Hân hạnh được làm quen. / Hân hạnh.* | Trong câu có sẵn chữ *Hạnh* |
| *Save me a bowl.* | *Để dành con một tô.* | Đúng năm chữ, vì lời kể nói tấm thẻ có năm chữ |
| *if you go, / go warm. / stay gone* | *nếu có đi, / thì mặc cho ấm. / đi thì đi luôn đi* | Nửa sau mở đầu bằng *thì* nên nghe là biết đang giữa câu |
| *facing the wrong way* | *ngồi ngược* | Dùng cho Hạnh trên đò, cả hai lần |
| *after / afters* (Vy) | *để sau / hết chữ sau* | Giữ trò chơi chữ |
| Câu Mai giải nghĩa tiếng Việt cho người nước ngoài | Viết lại, không dịch sát | *"Bà means grandmother"* vô lý với người Việt |
| Xưng hô | Mai: *con* với mẹ, bà và ông Tư, *chị* với Vy, *cháu* với Věra. Ông Tư: *ông* với Mai, *chú* với Hạnh, *tôi* với bà Nhàn. Věra gọi Mai là *cô*, Hạnh gọi Věra là *chị* | *Con* là lúc nói tiếng Việt, *cháu* là lúc nói tiếng Séc |
| Tên lụa | Đỏ son, vàng cúc, xanh cổ vịt, hồng sen, trắng ngà, chàm | Tên trung tính, không lộ đáp án |

## 8. Tùy chọn

- Tốc độ chữ, tốc độ tự chạy, cỡ chữ (3 mức).
- Âm lượng nhạc, hiệu ứng, tiếng nền.
- Chất lượng hình: Thấp, Vừa, Cao (tự chọn theo máy ở lần đầu; đã chọn tay thì game không tự đổi nữa). Từng mức có gì: xem mục 2 của `graphic.md`.
- Giảm chuyển động: tắt gió, đèn lắc, hạt bay, chuyển động của chân dung và giao diện, mặc định theo cài đặt của Windows.
- Màu lụa luôn kèm tên và họa tiết riêng, người mù màu vẫn chơi được.

## 9. Menu và màn About

**Menu chính:** Continue · New Game · Load · Chapters (sau khi có một kết) · Settings · Language · **About / Credits**

**About / Credits** gồm:

- Tác giả: **Kingvua009** (tên thật chỉ ghi trong email đăng ký)
- Dòng bắt buộc: *"Made for the Ren'Ai competition at Akicon 2027."* (sẽ sửa nếu ban tổ chức trả lời khác)
- Công cụ: three.js r188 (giấy phép MIT, kèm nguyên văn), Web Audio API
- Mã nền tảng đồ họa và âm thanh: của tác giả, phát triển từ dự án *Relaxing 3D Aquarium*
- Hình và nhạc: tạo bằng code trong file, không dùng tài nguyên bên ngoài
- Khai báo AI: đúng một dòng ghi cả dịch vụ lẫn mô hình, nằm ở `CREDIT.ai` trong `index.html`, hiện ở màn About và màn kết
- Bản tiếng Séc và tiếng Việt: dịch bằng AI, thêm tên người rà lại nếu có

## 10. Tiêu chí kiểm tra (bước 5)

- Chạy tự động mọi tổ hợp nhánh: 3 đèn × 2 kết quả × lựa chọn cuối. Cả ba kết đều tới được, không có câu thoại mồ côi.
- Mọi câu có đủ bản tiếng Anh, tiếng Séc và tiếng Việt.
- Lưu và tải ở mọi điểm, trong cả ba ngôn ngữ.
- Mở bằng `file://` khi ngắt mạng: không có yêu cầu mạng nào, không có lỗi trong console.
- Chơi trọn vẹn chỉ bằng chuột, rồi chỉ bằng bàn phím.
- Đo thời lượng một lượt chơi với người thật. Một lượt dài 7.000–7.600 từ, ước tính 35–40 phút tính cả bốn lần làm đèn.

**Đã chạy cho bản v2, trên Chromium:**

- Mô phỏng 12.288 lượt: đủ 512 tổ hợp kết quả ba chiếc đèn, nhân với lời ước cuối, lựa chọn cuối và cách đáp lời. Câu nào cũng tới được, cả ba kết đúng điều kiện.
- Chơi trọn bằng giao diện thật 5 lượt, tới cả ba kết: chỉ bằng chuột và chỉ bằng bàn phím, có WebGL2 và không có WebGL2. Không có yêu cầu mạng, không có lỗi console.
- Kéo ghép trang giấy bằng chuột và bằng phím; lưu nhanh, tải lại trang rồi chơi tiếp; quay lại lựa chọn cuối; từ chối bản lưu của v1.

**Đã chạy cho bản tiếng Séc và tiếng Việt, trên Chromium:**

- Chơi trọn 5 lượt bằng mỗi thứ tiếng, tới cả ba kết. Không câu nào rơi về tiếng Anh, không lỗi console.
- Đổi ngôn ngữ khi đang đọc, đang chọn câu, ở từng trang sổ, đang đọc thư, đang ghép giấy, đang làm đèn và ở màn kết: chữ đổi ngay, tiến độ giữ nguyên.
- Lưu bằng tiếng Anh rồi tải bằng tiếng Séc; bản lưu cũ từ trước khi có tiếng Séc vẫn tải được.

**Đã chạy cho bản nâng cấp hình ảnh, trên Chromium:**

- Chơi trọn bằng giao diện thật tới cả ba kết: tiếng Anh bằng chuột, tiếng Việt bằng phím, tiếng Séc trên trình duyệt không có WebGL. Không lỗi console, không có yêu cầu mạng.
- Đổi mức hình, đổi cỡ cửa sổ, bật *Giảm chuyển động*, và làm mất WebGL của chân dung giữa chừng: game chạy tiếp bình thường.

**Đã chạy cho bản nâng cấp âm thanh, trên Chromium:**

- Chơi trọn bằng giao diện thật tới cả ba kết, mỗi kết một thứ tiếng, trên trình duyệt không có WebGL: cảnh nào cũng đúng nhạc và tiếng nền, không lỗi console, không có yêu cầu mạng.
- Có WebGL: nhạc menu vào được, chạm mặt sông có tiếng giọt. Số đo độ lớn, độ chói, cao độ nằm ở mục 6 của `music.md`.

**Chưa chạy:** Edge, Firefox, máy Windows thật, và người chơi thật.
