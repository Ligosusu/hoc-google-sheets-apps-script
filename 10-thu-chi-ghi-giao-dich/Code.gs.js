/** Ghi nhật ký quản trị; việc hạch toán và thuế cần kế toán xác minh. */
function ghiThuChi(ngay, loai, nhom, soTien, dienGiai, nguoiNhap) {
  const sh = SpreadsheetApp.getActive().getSheetByName('ThuChi');
  if (!sh) throw new Error('Chưa có tab ThuChi.');
  const kieu = String(loai).trim().toUpperCase();
  const so = Number(soTien);
  if (!(ngay instanceof Date) || !['THU','CHI'].includes(kieu) || !Number.isFinite(so) || so <= 0) {
    throw new Error('Kiểm tra lại ngày, loại THU/CHI và số tiền dương.');
  }
  sh.appendRow([ngay, kieu, nhom || 'Chưa phân loại', so, dienGiai || '', nguoiNhap || '']);
}
