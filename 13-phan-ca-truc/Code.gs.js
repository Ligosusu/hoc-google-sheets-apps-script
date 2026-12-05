/** Tạo cấu trúc ca và kiểm tra trường bắt buộc, giờ kết thúc sau bắt đầu. */
function khoiTaoMauCaTruc() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('CaTruc');
  if (!sh) sh = ss.insertSheet('CaTruc');
  if (sh.getLastRow() === 0) sh.appendRow(['Ngay','MaNhanVien','GioBatDau','GioKetThuc','ViTri','TrangThai','GhiChuKiemTra']);
  sh.setFrozenRows(1);
}
function kiemTraCaTruc() {
  const sh = SpreadsheetApp.getActive().getSheetByName('CaTruc');
  if (!sh || sh.getLastRow() < 2) return;
  const rows = sh.getRange(2,1,sh.getLastRow()-1,6).getValues();
  const out = rows.map(r => {
    const loi = [];
    if (!(r[0] instanceof Date)) loi.push('Thiếu ngày');
    if (!r[1]) loi.push('Thiếu mã nhân viên');
    if (!(r[2] instanceof Date) || !(r[3] instanceof Date)) loi.push('Giờ phải là kiểu thời gian');
    else if (r[3] <= r[2]) loi.push('Giờ kết thúc cần sau bắt đầu; ca qua ngày cần quy ước riêng');
    return [loi.join('; ') || 'OK'];
  });
  sh.getRange(1,7).setValue('GhiChuKiemTra');
  sh.getRange(2,7,out.length,1).setValues(out);
}
