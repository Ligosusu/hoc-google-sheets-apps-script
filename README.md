# Học Google Sheets và Apps Script qua bài toán SME

Tài liệu thực hành tiếng Việt nguyên bản, đi từ chuẩn hóa bảng đến quản lý tồn kho, chấm công, CRM, thu chi, phân ca, Google Forms và sao lưu. Mỗi bài là một thư mục gồm hướng dẫn thao tác từng bước và file mã `.js` để sao chép vào Apps Script.

## Mục lục

- [Bắt đầu nhanh](#bắt-đầu-nhanh)
- [Danh sách bài học](#danh-sách-bài-học)
- [Quy ước cấu trúc dữ liệu](#quy-ước-cấu-trúc-dữ-liệu)
- [Quyền và an toàn dữ liệu](#quyền-và-an-toàn-dữ-liệu)
- [Khắc phục sự cố](#khắc-phục-sự-cố)
- [Đóng góp](#đóng-góp)

## Bắt đầu nhanh

1. Tạo một Google Spreadsheet thử nghiệm và đổi múi giờ trong cài đặt bảng tính sang múi giờ doanh nghiệp.
2. Mở **Tiện ích mở rộng → Apps Script**, sao chép mã từ bài muốn học vào `Code.gs`, lưu và đọc kỹ các tên tab/cột.
3. Chạy hàm khởi tạo tương ứng. Chỉ cấp quyền Google khi phạm vi hiển thị phù hợp với việc đang làm.
4. Thử với dữ liệu giả, so sánh kết quả thủ công, rồi mới tạo bản sao để thử trên dữ liệu thật.
5. Với trigger, tạo trigger cài đặt đúng loại sự kiện; không bấm Run trực tiếp hàm nhận đối tượng sự kiện.

## Danh sách bài học

- [Khởi tạo bộ bảng SME](./01-khoi-tao-bang/README.md) — Tạo các tab mẫu với tiêu đề cột nhất quán để dùng cho kho, chấm công, CRM và thu chi.
- [Ghi giao dịch nhập xuất kho](./02-kho-ghi-giao-dich/README.md) — Ghi nhận từng lần nhập/xuất thành một dòng để lưu vết; không ghi đè số tồn bằng tay.
- [Tính tồn kho từ sổ giao dịch](./03-kho-tinh-ton/README.md) — Đối chiếu tồn theo công thức nhập trừ xuất, giúp tránh lệch số do sửa ô tồn thủ công.
- [Lập danh sách tồn dưới ngưỡng](./04-kho-canh-bao-ton-thap/README.md) — Tìm mặt hàng có tồn hiện tại bằng hoặc thấp hơn mức tối thiểu đã khai báo.
- [Tạo danh sách chọn mã hàng và loại giao dịch](./05-kho-tao-lua-chon/README.md) — Giảm lỗi gõ mã bằng xác thực dữ liệu và danh sách chọn trên bảng nhập giao dịch.
- [Ghi nhận một lượt chấm công](./06-cham-cong-ghi-nhan/README.md) — Thêm một sự kiện vào bảng chấm công có dấu thời gian, mã nhân viên và loại lượt.
- [Tổng hợp lượt chấm công theo ngày](./07-cham-cong-tong-hop/README.md) — Tạo báo cáo số lượt vào/ra theo nhân viên và ngày để kiểm tra thiếu lượt.
- [Thêm khách hàng vào CRM tối giản](./08-crm-them-khach/README.md) — Ghi khách hàng tiềm năng cùng kênh tiếp cận và bước tiếp theo; dùng mã thay dữ liệu nhạy cảm.
- [Tạo danh sách khách cần follow-up](./09-crm-viec-can-theo-doi/README.md) — Lọc các khách có ngày hẹn hôm nay hoặc đã quá hạn, không tự gửi tin nhắn.
- [Ghi khoản thu hoặc chi](./10-thu-chi-ghi-giao-dich/README.md) — Chuẩn hóa nhật ký tiền vào/ra cho quản trị nội bộ; không tự phân loại thuế hoặc bút toán chính thức.
- [Tổng hợp thu chi theo tháng](./11-thu-chi-tong-hop-thang/README.md) — Tạo bảng thu, chi và chênh lệch tiền mặt theo tháng trên dữ liệu đã nhập.
- [Tạo bảng KPI vận hành gọn](./12-bao-cao-dashboard/README.md) — Đếm đơn giản số giao dịch và tổng thu chi trong một khoảng ngày để theo dõi nội bộ.
- [Tạo bảng ca trực và kiểm tra dữ liệu cơ bản](./13-phan-ca-truc/README.md) — Chuẩn hóa thông tin ca trực và phát hiện ca có giờ kết thúc trước giờ bắt đầu.
- [Xử lý phản hồi Google Form theo trigger](./14-form-phan-hoi/README.md) — Tách phản hồi form vào tab đích bằng trigger cài đặt, giữ nguyên thời điểm gửi.
- [Tạo bản sao lưu thủ công trên Drive](./15-sao-luu-bang-tinh/README.md) — Tạo một bản sao Google Sheets có ngày giờ trong tên để có thể khôi phục khi cần.

## Quy ước cấu trúc dữ liệu

Các ví dụ dùng hàng 1 làm tiêu đề, thường cố định hàng đầu và ghi mỗi giao dịch trên một dòng. Tên tab/cột trong code phân biệt theo đúng chính tả. Định dạng ngày cần là giá trị ngày trong Sheets, không phải chuỗi tự do. Các bài có thể độc lập; bài kho và CRM nêu rõ bài phụ thuộc trong phần chuẩn bị.

## Quyền và an toàn dữ liệu

Không dùng dữ liệu khách, hồ sơ nhân sự, thông tin ngân hàng hoặc dữ liệu bí mật để thử nghiệm. Hạn chế chia sẻ theo nguyên tắc cần biết, sao lưu trước thao tác ghi/xóa và kiểm tra log/quyền trigger định kỳ. Các báo cáo quản trị trong kho này không thay thế sổ sách kế toán, quy định lao động, tư vấn thuế hoặc quy trình phê duyệt của doanh nghiệp. Không đưa credential vào mã hoặc sheet.

## Khắc phục sự cố

- **Không tìm thấy tab:** so khớp tên tab và dấu tiếng Việt/không dấu chính xác với code.
- **Lỗi quyền:** đọc thông báo phạm vi, kiểm tra tài khoản đang chạy và chỉ tiếp tục nếu phù hợp.
- **Ngày bị lệch:** đặt timezone của Apps Script và bảng tính cho cùng múi giờ; kiểm tra định dạng ô.
- **Trigger không chạy:** kiểm tra trigger cài đặt và lịch sử thực thi; hàm có tham số sự kiện không chạy trực tiếp từ nút Run.
- **Lỗi cột:** xác nhận thứ tự/tiêu đề cột; thử lại trên bản sao sạch.

## Đóng góp

Mỗi bài mới nên có thư mục riêng, `README.md` từng bước, mã `.js` có chú thích tiếng Việt, dữ liệu giả để thử, và lưu ý quyền/an toàn. Không gửi tệp trả phí, nội dung sao chép hoặc dữ liệu nhận diện cá nhân.
