/** Ghi một giao dịch kho; loại giao dịch chỉ NHAP hoặc XUAT. */
function ghiGiaoDichKho(maHang, loai, soLuong, ghiChu) {
  const sh = SpreadsheetApp.getActive().getSheetByName('GiaoDichKho');
  if (!sh) throw new Error('Chưa có tab GiaoDichKho.');
  const loaiChuan = String(loai).trim().toUpperCase();
  const so = Number(soLuong);
  if (!maHang || !['NHAP', 'XUAT'].includes(loaiChuan)) throw new Error('Mã hàng hoặc loại không hợp lệ.');
  if (!Number.isFinite(so) || so <= 0) throw new Error('Số lượng phải là số dương.');
  sh.appendRow([new Date(), String(maHang).trim(), loaiChuan, so, ghiChu || '']);
}
