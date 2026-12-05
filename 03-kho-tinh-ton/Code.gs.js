/** Tính tồn hiện tại = tồn đầu + nhập - xuất và ghi vào cột F. */
function capNhatCotTon() {
  const ss = SpreadsheetApp.getActive();
  const hang = ss.getSheetByName('MatHang');
  const gd = ss.getSheetByName('GiaoDichKho');
  if (!hang || !gd) throw new Error('Cần có tab MatHang và GiaoDichKho.');
  const danhMuc = hang.getDataRange().getValues();
  const giaoDich = gd.getDataRange().getValues();
  if (danhMuc.length < 2) return;
  const cotTon = 6;
  if (hang.getRange(1, cotTon).getValue() !== 'TonHienTai') hang.getRange(1, cotTon).setValue('TonHienTai');
  const tong = new Map();
  giaoDich.slice(1).forEach(r => {
    const ma = String(r[1] || '').trim();
    const loai = String(r[2] || '').toUpperCase();
    const so = Number(r[3]);
    if (!ma || !Number.isFinite(so) || so <= 0) return;
    tong.set(ma, (tong.get(ma) || 0) + (loai === 'NHAP' ? so : loai === 'XUAT' ? -so : 0));
  });
  const ketQua = danhMuc.slice(1).map(r => {
    const dau = Number(r[2]) || 0;
    return [dau + (tong.get(String(r[0]).trim()) || 0)];
  });
  hang.getRange(2, cotTon, ketQua.length, 1).setValues(ketQua);
}
