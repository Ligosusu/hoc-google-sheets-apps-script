/** Thêm một bản ghi CRM tối thiểu; không ghi thông tin không cần thiết. */
function themKhachHang(ma, tenGoi, kenh, ngayHen, trangThai, ghiChu) {
  const sh = SpreadsheetApp.getActive().getSheetByName('KhachHang');
  if (!sh) throw new Error('Chưa có tab KhachHang.');
  if (!ma || !tenGoi) throw new Error('Cần mã và tên gọi/mã khách đã được phép lưu.');
  const ids = sh.getLastRow() > 1 ? sh.getRange(2,1,sh.getLastRow()-1,1).getValues().flat().map(String) : [];
  if (ids.includes(String(ma))) throw new Error('Mã khách đã tồn tại.');
  sh.appendRow([String(ma), String(tenGoi), kenh || '', new Date(), ngayHen || '', trangThai || 'Mới', ghiChu || '']);
}
