/**
 * utils/excel.js
 * Thư viện đọc và chuẩn hóa dữ liệu từ file Excel (.xlsx, .xls) và .csv cho cấp THCS
 * Hỗ trợ tự động gộp cột "Họ đệm" và "Tên", nhận diện cột Điểm số, Đánh giá, Rèn luyện và Lời nhận xét
 */

const ExcelHelper = {
  COLUMN_PATTERNS: {
    stt: ['stt', 'số thứ tự', 'thứ tự', 'no', 'order'],
    id: ['mã học sinh', 'mã hs', 'ma hs', 'mahs', 'mã số', 'mã định danh', 'student id', 'code'],
    // Cột Họ đệm riêng
    lastName: ['họ và tên đệm', 'họ đệm', 'họ lót', 'họ và đệm', 'họ'],
    // Cột Tên riêng
    firstName: ['tên', 'tên hs', 'tên học sinh'],
    // Cột Họ và tên gộp chung
    fullName: ['họ và tên', 'họ tên', 'họ và tên học sinh', 'hoten', 'ho va ten', 'full name'],
    dob: ['ngày sinh', 'ngaysinh', 'sinh ngày', 'dob', 'birthday'],
    
    // Cột Điểm số THCS
    score: ['điểm', 'điểm tb', 'đtbm', 'đđggk', 'đđgck', 'điểm số', 'dtb', 'diem'],
    
    // Cột Xếp loại / Mức đạt THCS
    rating: ['xếp loại', 'xl', 'mức đạt được', 'đánh giá', 'mức đạt', 'mức', 'kq đánh giá'],
    
    // Cột Nhận xét của Giáo viên Bộ môn / Mục 1 Nhận xét tháng
    commentSubject: [
      'nhận xét', 'nhận xét môn học', 'lời nhận xét', 'ý kiến của gvbm', 'ý kiến gvbm',
      'nhận xét giữa kỳ', 'nhận xét cuối kỳ', 'nhan xet', 'nhan xet mon hoc', 'nhan xet gvbm',
      'môn học và hoạt động giáo dục', 'môn học & hđgd', 'kiến thức, kĩ năng', 'mon hoc va hoat dong giao duc'
    ],

    // Cột Năng lực (Nhận xét tháng)
    commentCompetence: [
      'năng lực', 'nhận xét năng lực', 'nang luc', 'nhan xet nang luc'
    ],

    // Cột Phẩm chất (Nhận xét tháng)
    commentQuality: [
      'phẩm chất', 'nhận xét phẩm chất', 'pham chat', 'nhan xet pham chat'
    ]
  },

  readFileAsync(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (err) => reject(err);
      reader.readAsArrayBuffer(file);
    });
  },

  normalizeHeader(text) {
    if (!text) return '';
    return text.toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  },

  detectField(headerText) {
    const norm = this.normalizeHeader(headerText);
    if (!norm) return null;

    // 1. Kiểm tra chính xác các cột Họ đệm, Tên trước
    for (const p of this.COLUMN_PATTERNS.lastName) {
      if (norm === this.normalizeHeader(p)) return 'lastName';
    }
    for (const p of this.COLUMN_PATTERNS.firstName) {
      if (norm === this.normalizeHeader(p)) return 'firstName';
    }
    for (const p of this.COLUMN_PATTERNS.stt) {
      if (norm === this.normalizeHeader(p)) return 'stt';
    }
    for (const p of this.COLUMN_PATTERNS.id) {
      if (norm === this.normalizeHeader(p)) return 'id';
    }
    for (const p of this.COLUMN_PATTERNS.commentCompetence) {
      if (norm === this.normalizeHeader(p) || norm.includes('nang luc')) return 'commentCompetence';
    }
    for (const p of this.COLUMN_PATTERNS.commentQuality) {
      if (norm === this.normalizeHeader(p) || norm.includes('pham chat')) return 'commentQuality';
    }
    for (const p of this.COLUMN_PATTERNS.score) {
      if (norm === this.normalizeHeader(p) || norm.startsWith('diem') || norm.startsWith('dtb')) return 'score';
    }
    for (const p of this.COLUMN_PATTERNS.rating) {
      if (norm === this.normalizeHeader(p) || norm.startsWith('xl') || norm.includes('xep loai') || norm.includes('muc dat')) return 'rating';
    }
    for (const p of this.COLUMN_PATTERNS.commentSubject) {
      if (norm === this.normalizeHeader(p) || norm.includes('mon hoc') || norm.includes('kien thuc') || norm.includes('nhan xet')) return 'commentSubject';
    }
    for (const p of this.COLUMN_PATTERNS.fullName) {
      if (norm === this.normalizeHeader(p)) return 'fullName';
    }

    return null;
  },

  parseExcel(data, mode = 'subject') {
    if (!window.XLSX) {
      throw new Error('Thư viện SheetJS (XLSX) chưa được tải!');
    }

    const workbook = window.XLSX.read(data, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];

    // Chuyển sheet sang dạng mảng 2 chiều
    const rows = window.XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
    if (!rows || rows.length < 2) {
      throw new Error('File Excel rỗng hoặc không có đủ dữ liệu!');
    }

    // Tìm dòng tiêu đề (header)
    let headerRowIndex = -1;
    let fieldMapping = {};

    for (let r = 0; r < Math.min(rows.length, 15); r++) {
      const row = rows[r];
      let matchedCount = 0;
      const currentMapping = {};

      row.forEach((cellValue, colIndex) => {
        const field = this.detectField(cellValue);
        if (field && !currentMapping[field]) {
          currentMapping[field] = colIndex;
          matchedCount++;
        }
      });

      // Nếu tìm thấy cột họ tên hoặc (họ đệm + tên) và ít nhất 1 cột thông tin khác
      const hasName = currentMapping.fullName !== undefined || (currentMapping.lastName !== undefined && currentMapping.firstName !== undefined);
      if (hasName && matchedCount >= 2) {
        headerRowIndex = r;
        fieldMapping = currentMapping;
        break;
      }
    }

    if (headerRowIndex === -1) {
      throw new Error('Không thể tự động nhận diện tiêu đề các cột (Họ tên, Mã HS, Nhận xét...) trong file Excel!');
    }

    // Đọc danh sách học sinh
    const students = [];
    for (let r = headerRowIndex + 1; r < rows.length; r++) {
      const row = rows[r];
      if (!row || row.length === 0) continue;

      let name = '';
      if (fieldMapping.fullName !== undefined) {
        name = (row[fieldMapping.fullName] || '').toString().trim();
      } else if (fieldMapping.lastName !== undefined && fieldMapping.firstName !== undefined) {
        const last = (row[fieldMapping.lastName] || '').toString().trim();
        const first = (row[fieldMapping.firstName] || '').toString().trim();
        name = `${last} ${first}`.trim();
      }

      // Nếu không có tên thì bỏ qua dòng trống này
      if (!name) continue;

      const id = fieldMapping.id !== undefined ? (row[fieldMapping.id] || '').toString().trim() : '';
      const stt = fieldMapping.stt !== undefined ? row[fieldMapping.stt] : (students.length + 1);
      const score = fieldMapping.score !== undefined ? (row[fieldMapping.score] || '').toString().trim() : '';
      const rating = fieldMapping.rating !== undefined ? (row[fieldMapping.rating] || '').toString().trim() : '';
      const commentSubject = fieldMapping.commentSubject !== undefined ? (row[fieldMapping.commentSubject] || '').toString().trim() : '';
      const commentCompetence = fieldMapping.commentCompetence !== undefined ? (row[fieldMapping.commentCompetence] || '').toString().trim() : '';
      const commentQuality = fieldMapping.commentQuality !== undefined ? (row[fieldMapping.commentQuality] || '').toString().trim() : '';

      students.push({
        stt: stt || (students.length + 1),
        id: id,
        name: name,
        score: score,
        rating: rating,
        commentSubject: commentSubject,
        commentCompetence: commentCompetence,
        commentQuality: commentQuality
      });
    }

    return {
      total: students.length,
      fieldMapping: fieldMapping,
      students: students
    };
  }
};

if (typeof window !== 'undefined') {
  window.ExcelHelper = ExcelHelper;
}
