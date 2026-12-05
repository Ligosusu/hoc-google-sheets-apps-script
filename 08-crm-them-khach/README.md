# Thêm khách hàng vào CRM tối giản

## Mục tiêu

Ghi khách hàng tiềm năng cùng kênh tiếp cận và bước tiếp theo; dùng mã thay dữ liệu nhạy cảm.

## Chuẩn bị

Tạo tab `KhachHang`: MaKH, TenGoi, Kenh, NgayLienHe, NgayHenTiep, TrangThai, GhiChu. Chỉ dùng thông tin khách được phép lưu.

## Thực hiện từng bước

1. Mở bảng tính thử nghiệm, không dùng bản dữ liệu sản xuất ở lần chạy đầu.
2. Mở **Tiện ích mở rộng → Apps Script**, tạo hoặc mở `Code.gs`.
3. Sao chép toàn bộ nội dung trong [`Code.gs.js`](./Code.gs.js) vào trình soạn Apps Script và lưu dự án.
4. Kiểm tra tên tab, hàng tiêu đề và quyền truy cập trước khi chạy.
5. Chạy hàm nêu dưới đây hoặc trong bước cụ thể; khi được hỏi, đọc phạm vi quyền rồi chỉ cấp nếu hiểu và chấp nhận.
6. Quay lại bảng tính, đối chiếu kết quả với dữ liệu giả trước khi áp dụng cho dữ liệu thật.

Dán code; chạy `themKhachHang("KH001","Khách cửa hàng","Giới thiệu",new Date(),"Mới","Hẹn gọi lại")`. Chỉnh ngày hẹn thật; không điền số điện thoại vào ghi chú chia sẻ rộng.

## Kết quả mong đợi

Một dòng CRM mới với trạng thái Mới và ngày liên hệ hiện tại.

## An toàn, quyền và khôi phục

- Tạo bản sao của bảng tính trước khi thay đổi dữ liệu. Bài mẫu không xóa dữ liệu nguồn; một số hàm làm mới tab báo cáo đích được nêu rõ trong code.
- Apps Script chạy theo quyền của người cấp quyền. Chỉ cấp quyền tối thiểu cần thiết; không chia sẻ bảng tính chứa dữ liệu khách/nhân viên công khai.
- Dùng mã khách/mã nhân viên thay thông tin nhận diện khi không cần thiết. Hạn chế người được quyền xem và sửa.
- Đặt múi giờ của Spreadsheet phù hợp với hoạt động (thường là `Asia/Ho_Chi_Minh`) và kiểm tra định dạng ngày/giờ.
- Mã mẫu là nền tảng học tập: xác minh cột, quy trình, phân quyền và yêu cầu pháp lý của đơn vị trước khi dùng thật.

## Tệp mã

- [`Code.gs.js`](./Code.gs.js) — mã Google Apps Script có chú thích tiếng Việt.
