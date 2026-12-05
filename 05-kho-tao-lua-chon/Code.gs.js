/** Áp dụng xác thực dữ liệu để hạn chế nhập sai mã và loại giao dịch. */
function apDungDanhSachKho() {
  const ss = SpreadsheetApp.getActive();
  const dm = ss.getSheetByName('MatHang');
  const gd = ss.getSheetByName('GiaoDichKho');
  if (!dm || !gd) throw new Error('Thiếu tab danh mục hoặc giao dịch kho.');
  const n = Math.max(dm.getLastRow() - 1, 1);
  const maHang = dm.getRange(2, 1, n, 1);
  const ruleMa = SpreadsheetApp.newDataValidation().requireValueInRange(maHang, true).setAllowInvalid(false).build();
  const ruleLoai = SpreadsheetApp.newDataValidation().requireValueInList(['NHAP','XUAT'], true).setAllowInvalid(false).build();
  gd.getRange('B2:B500').setDataValidation(ruleMa);
  gd.getRange('C2:C500').setDataValidation(ruleLoai);
}
