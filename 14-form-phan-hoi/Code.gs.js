/** Trigger cài đặt khi biểu mẫu gắn với bảng tính được gửi. */
function xuLyFormGui(e) {
  if (!e || !e.namedValues) throw new Error('Hãy chạy qua trigger gửi biểu mẫu, không chạy trực tiếp.');
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('DonHangForm');
  if (!sh) {
    sh = ss.insertSheet('DonHangForm');
    sh.appendRow(['NgayNhan','MaDon','Kenh','GhiChu']);
  }
  const v = e.namedValues;
  const lay = ten => (v[ten] && v[ten][0]) ? v[ten][0] : '';
  sh.appendRow([new Date(), lay('Mã đơn'), lay('Kênh liên hệ'), lay('Ghi chú')]);
}
