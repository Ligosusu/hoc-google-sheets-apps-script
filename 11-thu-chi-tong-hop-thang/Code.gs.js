/** Tổng hợp dòng tiền ghi nhận; không đồng nghĩa lợi nhuận kế toán. */
function tongHopThuChiThang() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('ThuChi');
  if (!sh) throw new Error('Chưa có tab ThuChi.');
  const tz = ss.getSpreadsheetTimeZone();
  const map = new Map();
  sh.getDataRange().getValues().slice(1).forEach(r => {
    const [ngay, loai, , soTien] = r;
    if (!(ngay instanceof Date) || !Number.isFinite(Number(soTien))) return;
    const thang = Utilities.formatDate(ngay, tz, 'yyyy-MM');
    const x = map.get(thang) || {thu:0, chi:0};
    if (String(loai).toUpperCase() === 'THU') x.thu += Number(soTien);
    if (String(loai).toUpperCase() === 'CHI') x.chi += Number(soTien);
    map.set(thang, x);
  });
  let out = ss.getSheetByName('TongHopThuChi');
  if (!out) out = ss.insertSheet('TongHopThuChi');
  out.clearContents();
  const data = [['Thang','TongThu','TongChi','ChenhLech'], ...[...map.entries()].sort().map(([m,x]) => [m,x.thu,x.chi,x.thu-x.chi])];
  out.getRange(1,1,data.length,4).setValues(data);
  if (data.length > 1) out.getRange(2,2,data.length-1,3).setNumberFormat('#,##0');
}
