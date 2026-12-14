# Farming · Thung lũng Sông Lam

[Chơi trên trình duyệt](https://dexmangasite.github.io/farming/) · [Trạng thái máy chủ](https://songlam-farming.onrender.com/)

## Vào thế giới chung

Chọn **Chơi online · Sông Lam**, chọn đúng tên Player đến Player 4 và nhập mật khẩu riêng. Mỗi người giữ một tài khoản. Mở cùng tài khoản trên máy khác sẽ ngắt phiên trước. Năm nhà cùng nằm trên một bản đồ. Dùng **M → Hẹn ở chợ** để gặp nhóm ngay. Máy chủ miễn phí có thể cần thời gian khởi động sau khi nghỉ.

Máy chủ chạy tại Singapore, cập nhật thế giới ở 60 bước mỗi giây và chuyển dữ liệu qua WebSocket 20 lần mỗi giây. Khi có người chơi, máy chủ tự lưu thế giới lên Neon mỗi 5 giây và lưu khi người chơi rời game. Thế giới tạm dừng khi không còn ai. Mở túi hoặc bảng tùy chọn khi online vẫn có thể bị quái đánh.

## Điều khiển

- WASD hoặc phím mũi tên để đi. Nhấn Shift để né, Space để nhảy. Đi chéo nhanh bằng √2 lần đi thẳng. Điện thoại có joystick, nút Dùng, Né và nút tương tác theo vị trí.
- **E** để tương tác, **I** mở túi, **U** dùng vật phẩm, **F** đổi tay phụ và **Q** thả vật phẩm. Chọn ô bằng 1–9 hoặc con lăn. Giữ chạm 0,4 giây hoặc nhấp phải để chia đồ. Nhấn Shift khi bấm để chuyển nhanh.
- **B** đổi bộ làm nông và chiến đấu. Chọn công cụ rồi kéo qua ô ruộng. Hạ Slime và nhặt nhớt bón cho cây non để cây lớn nhanh gấp đôi. Bán nông sản trong **Túi → Chợ**.
- **J** ném boomerang, **K** dùng Hỏa cầu, **Shift + 1–6** dùng chiêu đã gán. **C** xem nhân vật, **L** kỹ năng, **N** nhiệm vụ, **T** thành tựu, **P** tùy chỉnh.
- **M** mở bản đồ. Đến tháp để dịch chuyển. Vào nhà, tìm tủ sách và thang xuống hầm. Tới Núi Ba Vì để leo đồi, đến Hang Đá để đào quặng. Cầm cuốc chim và giữ E hoặc nút đào. Đặt đuốc vào tay phụ để tăng ánh sáng.
- Mở **Chat → Rương** để gửi hoặc lấy đồ. Chọn ô túi rồi chọn ô rương còn trống. Dùng nút mặt cười để gửi biểu cảm.

## Hình ảnh và dữ liệu

Dùng trình duyệt hỗ trợ WebGL 2. Đồ họa HD‑2D dùng sprite pixel trong không gian 3D, bóng thời gian thực, ánh sáng ACES và hiệu ứng lấy nét theo chiều sâu. **Tùy chỉnh → Đồ họa** cho phép ưu tiên FPS. Ở chế độ tự động, game giảm độ phân giải, làm mờ và bóng theo tải máy.

Chế độ luyện tập giữ bản lưu riêng trên trình duyệt. Dùng **Bản lưu · Neon** để xuất tệp hoặc sao lưu chế độ này bằng tài khoản email riêng. Tiến độ online được lưu tự động theo nhà. Tệp tải từ bảng online là bản dự phòng cá nhân, không dùng để ghi đè thế giới chung.

## Tài nguyên

- Three.js r180 theo [giấy phép MIT](THREE-LICENSE.txt).
- [Livestock](https://opengameart.org/content/livestock-0) của brooss, hình bò điều chỉnh tư thế, hướng và tỉ lệ theo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- [Cat sprites](https://opengameart.org/content/cat-sprites) của Shepardskin, CC0, tách sáu khung hình và bỏ nền.
- Cây trồng, đá và thực vật từ các bộ CraftPix 200380, 974061 và 141354. Các hình minh họa, nhân vật, Slime xanh và chiêu thức được tích hợp từ tài nguyên của dự án.
- [Neon JS](https://github.com/neondatabase/neon-js) cho đăng nhập và lưu dữ liệu.
