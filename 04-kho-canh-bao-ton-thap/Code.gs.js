/** Tạo danh sách tham khảo; phải kiểm đếm thực tế trước khi mua hàng. */
function taoDanhSachCanNhap() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('MatHang');
  if (!sh) throw new Error('Thiếu tab MatHang.');
  const rows = sh.getDataRange().getValues().slice(1);
  const can = rows.filter(r => r[0] && Number(r[5]) <= Number(r[3]))
    .map(r => [r[0], r[1], Number(r[5]) || 0, Number(r[3]) || 0, Math.max(0, (Number(r[3]) || 0) - (Number(r[5]) || 0))]);
  let out = ss.getSheetByName('CanNhap');
  if (!out) out = ss.insertSheet('CanNhap');
  out.clearContents();
  out.getRange(1, 1, 1, 5).setValues([['MaHang','TenHang','TonHienTai','TonToiThieu','SoLuongThieu']]);
  if (can.length) out.getRange(2, 1, can.length, 5).setValues(can);
  out.setFrozenRows(1);
}
