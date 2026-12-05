# Tạo bảng KPI vận hành gọn

## Mục tiêu

Đếm đơn giản số giao dịch và tổng thu chi trong một khoảng ngày để theo dõi nội bộ.

## Chuẩn bị

Tab `ThuChi` như bài 10. Chọn ngày bắt đầu và kết thúc rõ ràng; không coi chỉ số này là báo cáo tài chính chính thức.

## Thực hiện từng bước

1. Mở bảng tính thử nghiệm, không dùng bản dữ liệu sản xuất ở lần chạy đầu.
2. Mở **Tiện ích mở rộng → Apps Script**, tạo hoặc mở `Code.gs`.
3. Sao chép toàn bộ nội dung trong [`Code.gs.js`](./Code.gs.js) vào trình soạn Apps Script và lưu dự án.
4. Kiểm tra tên tab, hàng tiêu đề và quyền truy cập trước khi chạy.
5. Chạy hàm nêu dưới đây hoặc trong bước cụ thể; khi được hỏi, đọc phạm vi quyền rồi chỉ cấp nếu hiểu và chấp nhận.
6. Quay lại bảng tính, đối chiếu kết quả với dữ liệu giả trước khi áp dụng cho dữ liệu thật.

Sửa hai ngày trong hàm `taoBaoCaoKy()` hoặc truyền ngày hợp lệ; chạy hàm. Mở `BaoCaoKy` và đối chiếu tổng số dòng nguồn.

## Kết quả mong đợi

Bảng gồm ngày bắt đầu, ngày kết thúc, số khoản thu, tổng thu, số khoản chi, tổng chi và chênh lệch.

## An toàn, quyền và khôi phục

- Tạo bản sao của bảng tính trước khi thay đổi dữ liệu. Bài mẫu không xóa dữ liệu nguồn; một số hàm làm mới tab báo cáo đích được nêu rõ trong code.
- Apps Script chạy theo quyền của người cấp quyền. Chỉ cấp quyền tối thiểu cần thiết; không chia sẻ bảng tính chứa dữ liệu khách/nhân viên công khai.
- Dùng mã khách/mã nhân viên thay thông tin nhận diện khi không cần thiết. Hạn chế người được quyền xem và sửa.
- Đặt múi giờ của Spreadsheet phù hợp với hoạt động (thường là `Asia/Ho_Chi_Minh`) và kiểm tra định dạng ngày/giờ.
- Mã mẫu là nền tảng học tập: xác minh cột, quy trình, phân quyền và yêu cầu pháp lý của đơn vị trước khi dùng thật.

## Tệp mã

- [`Code.gs.js`](./Code.gs.js) — mã Google Apps Script có chú thích tiếng Việt.
