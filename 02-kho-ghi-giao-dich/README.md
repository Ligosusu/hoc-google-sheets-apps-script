# Ghi giao dịch nhập xuất kho

## Mục tiêu

Ghi nhận từng lần nhập/xuất thành một dòng để lưu vết; không ghi đè số tồn bằng tay.

## Chuẩn bị

Chuẩn bị tab `GiaoDichKho` có cột ThoiGian, MaHang, Loai, SoLuong, GhiChu. Mã loại chỉ nhận `NHAP` hoặc `XUAT`.

## Thực hiện từng bước

1. Mở bảng tính thử nghiệm, không dùng bản dữ liệu sản xuất ở lần chạy đầu.
2. Mở **Tiện ích mở rộng → Apps Script**, tạo hoặc mở `Code.gs`.
3. Sao chép toàn bộ nội dung trong [`Code.gs.js`](./Code.gs.js) vào trình soạn Apps Script và lưu dự án.
4. Kiểm tra tên tab, hàng tiêu đề và quyền truy cập trước khi chạy.
5. Chạy hàm nêu dưới đây hoặc trong bước cụ thể; khi được hỏi, đọc phạm vi quyền rồi chỉ cấp nếu hiểu và chấp nhận.
6. Quay lại bảng tính, đối chiếu kết quả với dữ liệu giả trước khi áp dụng cho dữ liệu thật.

Dán mã, lưu và chạy thử `ghiGiaoDichKho("SP01","NHAP",12,"Nhap thu")`. Kiểm tra một dòng mới; chạy xuất 2 đơn vị. Thay dữ liệu thử bằng dữ liệu thực sau khi xác nhận.

## Kết quả mong đợi

Mỗi lần chạy hợp lệ thêm một dòng có dấu thời gian; số lượng phải là số dương.

## An toàn, quyền và khôi phục

- Tạo bản sao của bảng tính trước khi thay đổi dữ liệu. Bài mẫu không xóa dữ liệu nguồn; một số hàm làm mới tab báo cáo đích được nêu rõ trong code.
- Apps Script chạy theo quyền của người cấp quyền. Chỉ cấp quyền tối thiểu cần thiết; không chia sẻ bảng tính chứa dữ liệu khách/nhân viên công khai.
- Dùng mã khách/mã nhân viên thay thông tin nhận diện khi không cần thiết. Hạn chế người được quyền xem và sửa.
- Đặt múi giờ của Spreadsheet phù hợp với hoạt động (thường là `Asia/Ho_Chi_Minh`) và kiểm tra định dạng ngày/giờ.
- Mã mẫu là nền tảng học tập: xác minh cột, quy trình, phân quyền và yêu cầu pháp lý của đơn vị trước khi dùng thật.

## Tệp mã

- [`Code.gs.js`](./Code.gs.js) — mã Google Apps Script có chú thích tiếng Việt.
