# Farming · Thung lũng Sông Lam

[Chơi trên trình duyệt](https://dexmangasite.github.io/farming/) · [Trạng thái máy chủ](https://songlam-farming.onrender.com/)

## Vào thế giới chung

Chỉ có một thế giới chung cho tối đa 5 người. Chọn tên từ Player đến Player 4, nhập mật khẩu riêng và bấm **Vào Sông Lam**. Bạn có thể vào trước, bạn bè tham gia sau. Mỗi người giữ một tài khoản. Mở cùng tài khoản trên máy khác sẽ ngắt phiên trước. Năm nhà cùng nằm trên một bản đồ. Dùng **M → Hẹn ở chợ** để gặp nhóm ngay. Máy chủ miễn phí có thể cần thời gian khởi động sau khi nghỉ.

Máy chủ chạy tại Singapore, cập nhật thế giới ở 60 bước mỗi giây và chuyển dữ liệu qua WebSocket 20 lần mỗi giây. Khi có người chơi, máy chủ tự lưu thế giới lên Neon mỗi 5 giây và lưu khi người chơi rời game. Thế giới tạm dừng khi không còn ai. Mở túi hoặc bảng tùy chọn khi online vẫn có thể bị quái đánh.

## Đồng cỏ Life Crystal

Chạm tên khu vực hoặc nhấn **M → Đồng cỏ Life Crystal**. Đi lên phía bắc, nhảy qua hàng rào và theo đường đất vào rừng. Ở nhiệm vụ 5/7, né vòng đỏ khi Hoàng tử Slime chuẩn bị tấn công. Thời tiết, giờ, quái và vị trí người chơi là trạng thái chung của máy chủ.

## Điều khiển

- **H** hoặc chạm chân dung để đổi giữa HUD gọn và đầy đủ. Dùng **B** để chuyển giữa trồng trọt và chiến đấu. Khi HUD gọn, phím số chọn công cụ đang hiển thị.

- WASD hoặc phím mũi tên để đi. Nhấn Shift để né, Space để nhảy. Đi chéo nhanh bằng 1,15 lần đi thẳng. Điện thoại có joystick, nút Dùng, Né và nút tương tác theo vị trí.
- **E** để tương tác, **I** mở túi, **U** dùng vật phẩm, **F** đổi tay phụ và **Q** thả vật phẩm. Ở giao diện đầy đủ, chọn ô bằng 1–9 hoặc con lăn. Giữ chạm 0,4 giây hoặc nhấp phải để chia đồ. Nhấn Shift khi bấm để chuyển nhanh.
- **B** đổi bộ làm nông và chiến đấu. Chọn công cụ rồi kéo qua ô ruộng. Hạ Slime và nhặt nhớt bón cho cây non để cây lớn nhanh gấp đôi. Bán nông sản trong **Túi → Chợ**.
- **J** ném boomerang, **K** dùng Hỏa cầu, **Shift + 1–6** dùng chiêu đã gán. **C** xem nhân vật, **L** kỹ năng, **N** nhiệm vụ, **T** thành tựu, **P** tùy chỉnh.
- **M** mở bản đồ. Đến tháp để dịch chuyển. Vào nhà, tìm tủ sách và thang xuống hầm. Tới Núi Ba Vì để leo đồi, đến Hang Đá để đào quặng. Cầm cuốc chim và giữ E hoặc nút đào. Đặt đuốc vào tay phụ để tăng ánh sáng.
- Mở **Chat → Rương** để gửi hoặc lấy đồ. Chọn ô túi rồi chọn ô rương còn trống. Dùng nút mặt cười để gửi biểu cảm.

## Hình ảnh và dữ liệu

Dùng trình duyệt hỗ trợ WebGL 2. Đồ họa HD‑2D dùng sprite pixel trong không gian 3D, bóng thời gian thực, ánh sáng ACES và hiệu ứng lấy nét theo chiều sâu. **Tùy chỉnh → Đồ họa** cho phép ưu tiên FPS. Ở chế độ tự động, game giảm độ phân giải, làm mờ và bóng theo tải máy.

Tiến độ tự lưu trên máy chủ theo từng nhà. Khi mất kết nối, game chờ kết nối lại vào cùng thế giới. Tải bản dự phòng cá nhân ở mục Tổ đội · Tài khoản. Tệp này chỉ dùng để lưu trữ.

## Hiệu ứng

Mở **✦ FX** cạnh số ngọc hoặc nhấn **G** để tìm và xem 244 hiệu ứng thuộc 21 nhóm. Bấm **Phát ngay** để bạn bè gần đó cùng thấy, hoặc gắn một hiệu ứng vào nhảy, né, dùng chiêu tốn mana, làm ruộng hay lên cấp. Máy chủ lưu lựa chọn theo từng nhân vật. Nút **Gỡ** bỏ hiệu ứng cá nhân. Mỗi nhân vật có thể phát tối đa một lần trong 1,6 giây. Trình duyệt tải thư viện khi mở bảng hoặc thấy hiệu ứng cá nhân ở gần.

16 hiệu ứng từ [PixelFX](https://github.com/patch-gg/pixelfx/tree/5294518ce7c72e48b6100a744596e0acf57f2826) của Patch được dựng thành 256 khung hình. Mỗi trình duyệt phát các lớp hiệu ứng dựa trên cùng trạng thái do máy chủ gửi. Chọn **B** để chuyển sang chiến đấu, dùng hai nguyên tố khác nhau trong 3 giây để ghép chiêu. Gieo hạt, tưới, bón nhớt, cây chín và thu hoạch có dấu hiệu riêng trên ô ruộng. [Giấy phép MIT](PIXELFX-LICENSE.txt) và [ghi công](PIXELFX-NOTICE.md).

## Tài nguyên

- Three.js r180 theo [giấy phép MIT](THREE-LICENSE.txt).
- [Livestock](https://opengameart.org/content/livestock-0) của brooss, hình bò điều chỉnh tư thế, hướng và tỉ lệ theo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- [Cat sprites](https://opengameart.org/content/cat-sprites) của Shepardskin, CC0, tách sáu khung hình và bỏ nền.
- Cây trồng, đá và thực vật từ các bộ CraftPix 200380, 974061 và 141354. Các hình minh họa, nhân vật, Slime xanh và chiêu thức được tích hợp từ tài nguyên của dự án.
- Máy chủ dùng Neon để lưu thế giới.
