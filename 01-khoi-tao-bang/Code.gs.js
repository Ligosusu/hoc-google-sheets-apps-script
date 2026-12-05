/** Tạo bộ tab quản trị mẫu, không xóa dữ liệu đã có. */
function khoiTaoBoBang() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mau = {
    MatHang: ['MaHang', 'TenHang', 'TonDau', 'TonToiThieu', 'DonVi'],
    GiaoDichKho: ['ThoiGian', 'MaHang', 'Loai', 'SoLuong', 'GhiChu'],
    ChamCong: ['ThoiGian', 'MaNhanVien', 'Loai', 'GhiChu'],
    KhachHang: ['MaKH', 'TenGoi', 'Kenh', 'NgayLienHe', 'NgayHenTiep', 'TrangThai', 'GhiChu'],
    ThuChi: ['Ngay', 'Loai', 'Nhom', 'SoTien', 'DienGiai', 'NguoiNhap']
  };
  Object.entries(mau).forEach(([ten, cot]) => {
    let sh = ss.getSheetByName(ten);
    if (!sh) sh = ss.insertSheet(ten);
    if (sh.getLastRow() === 0) sh.appendRow(cot);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, cot.length).setFontWeight('bold');
  });
}
