/**
 * utils/matcher.js
 * Thư viện chuẩn hóa tiếng Việt và so khớp tên, mã học sinh, STT linh hoạt
 * Tương thích hoàn toàn với danh sách học sinh vnEdu cấp THCS
 */

const Matcher = {
  removeVietnameseDiacritics(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  },

  cleanString(str) {
    if (!str || typeof str !== 'string') return '';
    return str.replace(/\s+/g, ' ').trim();
  },

  splitName(fullName) {
    const clean = this.cleanString(fullName).toLowerCase();
    const parts = clean.split(' ');
    if (parts.length <= 1) {
      return { lastName: '', firstName: clean };
    }
    const firstName = parts.pop();
    const lastName = parts.join(' ');
    return { lastName, firstName };
  },

  isNameMatched(sourceName, targetName) {
    if (!sourceName || !targetName) return false;

    const sClean = this.cleanString(sourceName).toLowerCase();
    const tClean = this.cleanString(targetName).toLowerCase();

    // 1. Khớp chính xác có dấu
    if (sClean === tClean) return true;

    // 2. Khớp không dấu
    const sNoMark = this.removeVietnameseDiacritics(sClean);
    const tNoMark = this.removeVietnameseDiacritics(tClean);
    if (sNoMark === tNoMark) return true;

    // 3. Khớp khi một chuỗi chứa chuỗi kia
    if (sClean.includes(tClean) || tClean.includes(sClean)) return true;
    if (sNoMark.includes(tNoMark) || tNoMark.includes(sNoMark)) return true;

    // 4. Khớp theo phần họ và tên
    const sParts = this.splitName(sClean);
    const tParts = this.splitName(tClean);

    // Cùng tên gọi
    if (sParts.firstName && tParts.firstName) {
      const sFirstNo = this.removeVietnameseDiacritics(sParts.firstName);
      const tFirstNo = this.removeVietnameseDiacritics(tParts.firstName);
      if (sFirstNo === tFirstNo) {
        // Nếu tên giống nhau và họ lót có phần khớp
        if (sParts.lastName && tParts.lastName) {
          const sLastNo = this.removeVietnameseDiacritics(sParts.lastName);
          const tLastNo = this.removeVietnameseDiacritics(tParts.lastName);
          return sLastNo.includes(tLastNo) || tLastNo.includes(sLastNo);
        }
        return true;
      }
    }

    return false;
  },

  isIdMatched(sourceId, targetId) {
    if (!sourceId || !targetId) return false;
    const s = this.cleanString(sourceId).toLowerCase();
    const t = this.cleanString(targetId).toLowerCase();
    return s === t || s.includes(t) || t.includes(s);
  },

  isSttMatched(sourceStt, targetStt) {
    if (sourceStt === undefined || targetStt === undefined || sourceStt === null || targetStt === null) return false;
    const s = parseInt(sourceStt, 10);
    const t = parseInt(targetStt, 10);
    return !isNaN(s) && !isNaN(t) && s === t;
  },

  match(domStudent, targetStudent, options = {}) {
    if (!domStudent || !targetStudent) return false;

    // 1. Ưu tiên khớp theo Mã học sinh (nếu cả 2 bên đều có)
    if (domStudent.id && targetStudent.id) {
      if (this.isIdMatched(domStudent.id, targetStudent.id)) {
        return true;
      }
    }

    // 2. Khớp theo Tên học sinh
    if (domStudent.name && targetStudent.name) {
      if (this.isNameMatched(domStudent.name, targetStudent.name)) {
        return true;
      }
    }

    // 3. Khớp theo STT (nếu cho phép và không khớp được theo tên)
    if (options.fallbackToStt && domStudent.stt !== undefined && targetStudent.stt !== undefined) {
      if (this.isSttMatched(domStudent.stt, targetStudent.stt)) {
        return true;
      }
    }

    return false;
  }
};

// Export cho môi trường Browser và Extension Content Script
if (typeof window !== 'undefined') {
  window.Matcher = Matcher;
}
