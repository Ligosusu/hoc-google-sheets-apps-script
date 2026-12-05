/** Xuất việc cần theo dõi ra tab riêng; không liên hệ khách tự động. */
function lapDanhSachTheoDoi() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('KhachHang');
  if (!sh) throw new Error('Chưa có tab KhachHang.');
  const tz = ss.getSpreadsheetTimeZone();
  const homNay = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const rows = sh.getDataRange().getValues().slice(1).filter(r => {
    if (!(r[4] instanceof Date)) return false;
    const ngay = Utilities.formatDate(r[4], tz, 'yyyy-MM-dd');
    return ngay <= homNay && !['Đã đóng','Không liên hệ'].includes(String(r[5]));
  }).map(r => [r[0], r[1], r[2], r[4], r[5], r[6]]);
  let out = ss.getSheetByName('CanTheoDoi');
  if (!out) out = ss.insertSheet('CanTheoDoi');
  out.clearContents();
  const all = [['MaKH','TenGoi','Kenh','NgayHenTiep','TrangThai','GhiChu'], ...rows];
  out.getRange(1,1,all.length,6).setValues(all);
}
