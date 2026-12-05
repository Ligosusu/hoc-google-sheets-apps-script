/** Tạo KPI theo khoảng ngày; ngày kết thúc được tính bao gồm cả ngày đó. */
function taoBaoCaoKy() {
  const tuNgay = new Date('2026-01-01T00:00:00'); // Sửa theo kỳ cần xem.
  const denNgay = new Date('2026-01-31T23:59:59');
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('ThuChi');
  if (!sh) throw new Error('Chưa có tab ThuChi.');
  let thu = 0, chi = 0, soThu = 0, soChi = 0;
  sh.getDataRange().getValues().slice(1).forEach(r => {
    const ngay = r[0], loai = String(r[1]).toUpperCase(), so = Number(r[3]);
    if (!(ngay instanceof Date) || ngay < tuNgay || ngay > denNgay || !Number.isFinite(so)) return;
    if (loai === 'THU') { thu += so; soThu++; }
    if (loai === 'CHI') { chi += so; soChi++; }
  });
  let out = ss.getSheetByName('BaoCaoKy');
  if (!out) out = ss.insertSheet('BaoCaoKy');
  out.clearContents();
  out.getRange(1,1,7,2).setValues([
    ['ChiSo','GiaTri'],['TuNgay',tuNgay],['DenNgay',denNgay],['SoKhoanThu',soThu],
    ['TongThu',thu],['SoKhoanChi',soChi],['TongChi',chi]
  ]);
  out.getRange(8,1,1,2).setValues([['ChenhLech',thu-chi]]);
}
