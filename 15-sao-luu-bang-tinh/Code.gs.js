/** Tạo bản sao thủ công; người chạy chịu trách nhiệm chọn thư mục được phép. */
function taoBanSaoDuPhong() {
  const ss = SpreadsheetApp.getActive();
  const file = DriveApp.getFileById(ss.getId());
  const tz = ss.getSpreadsheetTimeZone();
  const stamp = Utilities.formatDate(new Date(), tz, 'yyyyMMdd-HHmm');
  const ten = `${ss.getName()}-sao-luu-${stamp}`;
  const folderId = ''; // Điền ID thư mục doanh nghiệp đã cấp quyền, hoặc để trống.
  if (folderId) {
    file.makeCopy(ten, DriveApp.getFolderById(folderId));
  } else {
    file.makeCopy(ten);
  }
  Logger.log(`Đã tạo bản sao: ${ten}`);
}
