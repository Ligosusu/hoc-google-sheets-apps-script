/** Ghi lượt chấm công thủ công theo mã nhân viên nội bộ. */
function ghiChamCong(maNhanVien, loai, ghiChu) {
  const sh = SpreadsheetApp.getActive().getSheetByName('ChamCong');
  if (!sh) throw new Error('Chưa có tab ChamCong.');
  const ma = String(maNhanVien || '').trim();
  const kieu = String(loai || '').trim().toUpperCase();
  if (!ma || !['VAO','RA'].includes(kieu)) throw new Error('Cần mã nhân viên và loại VAO/RA.');
  sh.appendRow([new Date(), ma, kieu, ghiChu || '']);
}
