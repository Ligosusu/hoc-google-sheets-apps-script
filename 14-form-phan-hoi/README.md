# Xử lý phản hồi Google Form theo trigger

## Mục tiêu

Tách phản hồi form vào tab đích bằng trigger cài đặt, giữ nguyên thời điểm gửi.

## Chuẩn bị

Tạo tab `DonHangForm` có NgayNhan, MaDon, Kenh, GhiChu. Trong Apps Script, tạo trigger cài đặt cho `xuLyFormGui`: nguồn sự kiện From spreadsheet, loại On form submit.

## Thực hiện từng bước

1. Mở bảng tính thử nghiệm, không dùng bản dữ liệu sản xuất ở lần chạy đầu.
2. Mở **Tiện ích mở rộng → Apps Script**, tạo hoặc mở `Code.gs`.
3. Sao chép toàn bộ nội dung trong [`Code.gs.js`](./Code.gs.js) vào trình soạn Apps Script và lưu dự án.
4. Kiểm tra tên tab, hàng tiêu đề và quyền truy cập trước khi chạy.
5. Chạy hàm nêu dưới đây hoặc trong bước cụ thể; khi được hỏi, đọc phạm vi quyền rồi chỉ cấp nếu hiểu và chấp nhận.
6. Quay lại bảng tính, đối chiếu kết quả với dữ liệu giả trước khi áp dụng cho dữ liệu thật.

Thêm trigger theo hướng dẫn trong README; gửi một phản hồi thử bằng dữ liệu giả; xác nhận dòng vào tab đích. Xóa trigger thử nếu không còn dùng.

## Kết quả mong đợi

Mỗi lần form gửi, hàm đọc namedValues theo tiêu đề câu hỏi; trường không có sẽ để trống. Trigger chạy với quyền người cài đặt.

## An toàn, quyền và khôi phục

- Tạo bản sao của bảng tính trước khi thay đổi dữ liệu. Bài mẫu không xóa dữ liệu nguồn; một số hàm làm mới tab báo cáo đích được nêu rõ trong code.
- Apps Script chạy theo quyền của người cấp quyền. Chỉ cấp quyền tối thiểu cần thiết; không chia sẻ bảng tính chứa dữ liệu khách/nhân viên công khai.
- Dùng mã khách/mã nhân viên thay thông tin nhận diện khi không cần thiết. Hạn chế người được quyền xem và sửa.
- Đặt múi giờ của Spreadsheet phù hợp với hoạt động (thường là `Asia/Ho_Chi_Minh`) và kiểm tra định dạng ngày/giờ.
- Mã mẫu là nền tảng học tập: xác minh cột, quy trình, phân quyền và yêu cầu pháp lý của đơn vị trước khi dùng thật.

## Tệp mã

- [`Code.gs.js`](./Code.gs.js) — mã Google Apps Script có chú thích tiếng Việt.
