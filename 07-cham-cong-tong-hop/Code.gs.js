/** Tổng hợp số lượt, không tự suy diễn thời lượng làm hoặc tiền lương. */
function tongHopChamCongTheoNgay() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('ChamCong');
  if (!sh || sh.getLastRow() < 2) throw new Error('Không có dữ liệu chấm công.');
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues();
  const tz = ss.getSpreadsheetTimeZone();
  const map = new Map();
  rows.forEach(([time, ma, loai]) => {
    if (!(time instanceof Date) || !ma) return;
    const ngay = Utilities.formatDate(time, tz, 'yyyy-MM-dd');
    const key = `${ngay}|${ma}`;
    const item = map.get(key) || {ngay, ma: String(ma), vao: 0, ra: 0};
    if (String(loai).toUpperCase() === 'VAO') item.vao++;
    if (String(loai).toUpperCase() === 'RA') item.ra++;
    map.set(key, item);
  });
  let out = ss.getSheetByName('TongHopChamCong');
  if (!out) out = ss.insertSheet('TongHopChamCong');
  out.clearContents();
  const result = [['Ngay','MaNhanVien','SoLuotVao','SoLuotRa'], ...[...map.values()].map(x => [x.ngay,x.ma,x.vao,x.ra])];
  out.getRange(1,1,result.length,4).setValues(result);
}
