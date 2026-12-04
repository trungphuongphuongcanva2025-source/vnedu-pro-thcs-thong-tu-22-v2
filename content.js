/**
 * content.js - Vnedu Pro THCS
 * Script chạy trực tiếp trên trang vnEdu THCS để quét giao diện và tự động điền nhận xét
 * Chuẩn Thông tư 22/2021/TT-BGDĐT
 */

let abortControllerFlag = false;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// =========================================================================
// 1. CẤU HÌNH BỘ CHỌN & TỪ ĐIỂN MÔN HỌC THCS
// =========================================================================

const VNEDU_THCS_SELECTORS = {
  commentInput: [
    'textarea.txt-nhanxet',
    'input.txt-nhanxet',
    'textarea[name*="nhanxet"]',
    'textarea[name*="nhan_xet"]',
    'input[name*="nhanxet"]',
    'input[name*="nhan_xet"]',
    'td[class*="nhanxet"] textarea',
    'td[class*="nhanxet"] input',
    'td[class*="nhan_xet"] textarea',
    'td[class*="nhan_xet"] input',
    'td[class*="comment"] textarea',
    'td[class*="comment"] input',
    'textarea'
  ],
  saveButton: [
    'button.btn-save',
    'button[id*="save"]',
    'button[id*="luu"]',
    'a.btn-save',
    'input[value*="Lưu"]',
    '.x-btn-text:contains("Lưu")',
    'button:contains("Lưu")'
  ]
};

const THCS_SUBJECT_MAP = [
  {
    key: 'khtn',
    name: 'Khoa học tự nhiên',
    aliases: ['khoa học tự nhiên', 'khoa hoc tu nhien', 'kh tự nhiên', 'khtn', 'vật lí', 'vat li', 'vật lý', 'vat ly', 'hóa học', 'hoa hoc', 'sinh học', 'sinh hoc'],
    strictAliases: ['khtn']
  },
  {
    key: 'lich_su_dia_ly',
    name: 'Lịch sử và Địa lí',
    aliases: ['lịch sử và địa lí', 'lịch sử và địa lý', 'lịch sử & địa lí', 'lịch sử & địa lý', 'lịch sử - địa lí', 'lịch sử - địa lý', 'lịch sử địa lí', 'lịch sử địa lý', 'lich su va dia ly', 'lich su dia ly', 'sử - địa', 'su - dia', 'sử địa', 'ls&đl', 'ls-đl', 'ls - đl', 'lsđl', 'lsdl', 'lịch sử', 'lich su', 'địa lí', 'địa lý', 'dia li', 'dia ly'],
    strictAliases: ['lsdl', 'lsđl', 'sử địa']
  },
  {
    key: 'hdtn_hn',
    name: 'HĐ trải nghiệm, hướng nghiệp',
    aliases: ['hoạt động trải nghiệm, hướng nghiệp', 'hoạt động trải nghiệm hướng nghiệp', 'hoạt động trải nghiệm', 'hoat dong trai nghiem', 'hđ trải nghiệm, hướng nghiệp', 'hđ trải nghiệm', 'trải nghiệm, hướng nghiệp', 'trải nghiệm hướng nghiệp', 'hđtn, hn', 'hđtn-hn', 'hđtn - hn', 'hdtn-hn', 'hdtn - hn', 'hđtn', 'hdtn'],
    strictAliases: ['hđtn', 'hdtn']
  },
  {
    key: 'gddp',
    name: 'Nội dung GD địa phương',
    aliases: ['nội dung giáo dục địa phương', 'nội dung gd địa phương', 'nội dung gd của địa phương', 'giáo dục địa phương', 'giao duc dia phuong', 'gd địa phương', 'gdđp', 'gddp'],
    strictAliases: ['gdđp', 'gddp']
  },
  {
    key: 'gdcd',
    name: 'Giáo dục công dân',
    aliases: ['giáo dục công dân', 'giao duc cong dan', 'gd công dân', 'gdcd'],
    strictAliases: ['gdcd']
  },
  {
    key: 'gdtc',
    name: 'Giáo dục thể chất',
    aliases: ['giáo dục thể chất', 'giao duc the chat', 'gd thể chất', 'thể chất', 'the chat', 'thể dục', 'the duc', 'gdtc'],
    strictAliases: ['gdtc']
  },
  {
    key: 'nghe_thuat_am_nhac',
    name: 'Nghệ thuật (Âm nhạc)',
    aliases: ['nghệ thuật (âm nhạc)', 'nghệ thuật - âm nhạc', 'nghệ thuật âm nhạc', 'nghe thuat am nhac', 'âm nhạc', 'am nhac'],
    strictAliases: ['âm nhạc', 'am nhac']
  },
  {
    key: 'nghe_thuat_my_thuat',
    name: 'Nghệ thuật (Mĩ thuật)',
    aliases: ['nghệ thuật (mĩ thuật)', 'nghệ thuật (mỹ thuật)', 'nghệ thuật - mĩ thuật', 'nghệ thuật - mỹ thuật', 'nghệ thuật mĩ thuật', 'nghệ thuật mỹ thuật', 'nghe thuat mi thuat', 'mĩ thuật', 'mỹ thuật', 'mi thuat', 'my thuat'],
    strictAliases: ['mĩ thuật', 'mỹ thuật', 'mi thuat', 'my thuat']
  },
  {
    key: 'ngu_van',
    name: 'Ngữ văn',
    aliases: ['ngữ văn', 'ngu van', 'môn ngữ văn', 'môn văn', 'mon van', 'văn học', 'van hoc'],
    strictAliases: ['văn', 'van']
  },
  {
    key: 'tieng_anh',
    name: 'Tiếng Anh',
    aliases: ['tiếng anh', 'tieng anh', 'ngoại ngữ 1', 'ngoai ngu 1', 'ngoại ngữ', 'ngoai ngu', 'english', 'anh văn', 'anh van'],
    strictAliases: ['anh', 'ta', 'nn1']
  },
  {
    key: 'toan',
    name: 'Toán học',
    aliases: ['toán học', 'toan hoc', 'môn toán', 'mon toan'],
    strictAliases: ['toán', 'toan']
  },
  {
    key: 'tin_hoc',
    name: 'Tin học',
    aliases: ['tin học', 'tin hoc', 'môn tin'],
    strictAliases: ['tin']
  },
  {
    key: 'cong_nghe',
    name: 'Công nghệ',
    aliases: ['công nghệ', 'cong nghe', 'kĩ thuật', 'ki thuat', 'kỹ thuật', 'ky thuat'],
    strictAliases: ['cn']
  }
];

// =========================================================================
// 2. DOM UTILS & TÌM KIẾM ĐA KHUNG (FRAMES / IFRAMES)
// =========================================================================

function normalizeText(str) {
  return (str || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

function isElementVisible(el) {
  if (!el) return false;
  try {
    const style = (el.ownerDocument.defaultView || window).getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  } catch (e) {
    return true;
  }
}

/**
 * Thu thập đệ quy tất cả document cùng origin (document chính + toàn bộ iframe/frame lồng nhau).
 */
function getAllAccessibleDocs(rootDoc = document) {
  const results = [];
  const visited = new Set();

  function walk(doc, visibleFromParent, depth) {
    if (!doc || !doc.body || visited.has(doc)) return;
    visited.add(doc);
    results.push({ doc, isVisible: visibleFromParent, depth });

    try {
      const frames = doc.querySelectorAll('iframe, frame');
      for (const fr of frames) {
        try {
          const childDoc = fr.contentDocument || (fr.contentWindow && fr.contentWindow.document);
          if (childDoc && childDoc.body) {
            walk(childDoc, visibleFromParent && isElementVisible(fr), depth + 1);
          }
        } catch (e) { }
      }
    } catch (e) { }
  }

  walk(rootDoc, true, 0);
  return results;
}

function queryFirst(selectors, parent = document) {
  if (!selectors || !parent) return null;
  const list = Array.isArray(selectors) ? selectors : [selectors];
  for (const sel of list) {
    try {
      if (sel.includes(':contains(')) {
        const match = sel.match(/^(.*?):contains\(["'](.*?)["']\)$/);
        if (match) {
          const tag = match[1] || '*';
          const text = match[2].toLowerCase();
          const elements = parent.querySelectorAll(tag);
          for (const el of elements) {
            if (el.textContent && el.textContent.toLowerCase().includes(text)) return el;
          }
        }
      } else {
        const found = parent.querySelector(sel);
        if (found) return found;
      }
    } catch (e) { }
  }
  return null;
}

function triggerClick(element, includeDblClick = false) {
  if (!element) return;
  const viewWin = element.ownerDocument.defaultView || window;
  try {
    element.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
  } catch (e) { }

  let clientX = 0;
  let clientY = 0;
  try {
    const rect = element.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      clientX = Math.round(rect.left + rect.width / 2);
      clientY = Math.round(rect.top + rect.height / 2);
    }
  } catch (e) { }

  const events = ['mouseenter', 'mouseover', 'mousedown', 'mouseup', 'click'];
  if (includeDblClick) events.push('dblclick');

  events.forEach(name => {
    element.dispatchEvent(new MouseEvent(name, {
      bubbles: true,
      cancelable: true,
      view: viewWin,
      button: 0,
      clientX,
      clientY
    }));
  });
}

function setInputValue(element, value) {
  if (!element) return false;
  const viewWin = element.ownerDocument.defaultView || window;
  try {
    element.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  } catch (e) { }
  element.focus();

  const proto = element.tagName === 'TEXTAREA'
    ? (viewWin.HTMLTextAreaElement || window.HTMLTextAreaElement).prototype
    : (viewWin.HTMLInputElement || window.HTMLInputElement).prototype;
  const nativeSetter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  if (nativeSetter) {
    nativeSetter.call(element, value);
  } else {
    element.value = value;
  }

  if (element.isContentEditable || element.getAttribute('contenteditable') === 'true') {
    element.innerText = value;
  }

  ['input', 'change', 'blur'].forEach(eventName => {
    element.dispatchEvent(new Event(eventName, { bubbles: true, cancelable: true }));
  });
  return true;
}

async function dismissModalIfPresent(targetDoc, maxAttempts = 5) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    await sleep(250);
    const dialogButtons = Array.from(targetDoc.querySelectorAll(
      '.x-window button, .x-message-box button, .x-window-dlg button, .x-window a.x-btn'
    ));
    let clicked = false;
    for (const btn of dialogButtons) {
      const txt = normalizeText(btn.textContent).toLowerCase();
      if (txt === 'ok' || txt === 'đồng ý' || txt === 'đóng' || txt === 'xác nhận') {
        triggerClick(btn.closest('button, .x-btn, a') || btn);
        clicked = true;
        await sleep(200);
        break;
      }
    }

    targetDoc.querySelectorAll('.x-window-mask').forEach(m => {
      try { m.style.display = 'none'; } catch (e) { }
    });

    if (clicked) return true;
  }
  return false;
}

// =========================================================================
// 3. PHÂN TÍCH DÒNG HỌC SINH ĐA NĂNG (LOCKING GRID / SINGLE GRID / HTML TABLE)
// =========================================================================

const ROW_BLACKLIST = [
  'họ và tên', 'họ tên', 'họ đệm', 'ngày sinh', 'mã hs', 'mã học sinh',
  'nhận xét', 'tổng số', 'tổng cộng', 'sĩ số', 'ghi chú', 'thông báo',
  'hướng dẫn', 'hỗ trợ', 'sổ điểm', 'chọn khối', 'chọn lớp', 'chọn môn',
  'giáo viên', 'học kỳ', 'môn học', 'điểm danh', 'thao tác', 'xếp loại',
  'đánh giá', 'kết quả', 'danh mục nhận xét', 'đđgtx', 'đđggk', 'đđgck', 'đtbmhk',
  'thời gian', 'nội dung', 'năng lực', 'phẩm chất', 'tháng thứ', 'bạn có quyền nhập',
  'sổ theo dõi', 'dm nhận xét'
];

const NON_NAME_CELL_WORDS = new Set([
  'nam', 'nữ', 'nu', 'tốt', 'tot', 'khá', 'kha', 'đạt', 'dat',
  'chưa đạt', 'chua dat', 'chưa', 't', 'k', 'đ', 'd', 'cđ', 'cd',
  'htt', 'ht', 'cht', 'stt', 'mã hs', 'mã', 'x', 'v', 'p', 'kết quả'
]);

function getDirectCells(row) {
  if (!row) return [];
  // Nếu là div.x-grid3-row chứa table.x-grid3-row-table
  if (row.tagName !== 'TR') {
    const innerTr = row.querySelector('table.x-grid3-row-table > tbody > tr, tbody > tr, tr');
    if (innerTr) {
      return Array.from(innerTr.children).filter(el => el.tagName === 'TD');
    }
  }
  const directTds = Array.from(row.children).filter(el => el.tagName === 'TD');
  if (directTds.length > 0) return directTds;
  return Array.from(row.querySelectorAll('td'));
}

function isScoreOrRatingText(txt) {
  if (!txt) return false;
  if (/^\d{1,2}([.,]\d{1,2})?$/.test(txt)) return true;
  return NON_NAME_CELL_WORDS.has(txt.toLowerCase());
}

/**
 * Bóc tách thông tin 1 học sinh từ hàng dữ liệu (hỗ trợ cả cột Họ tên gộp và tách 2 cột Họ đệm + Tên).
 */
function parseThcsStudentRow(primaryRow, secondaryRow, fallbackIndex) {
  const lCells = getDirectCells(primaryRow);
  const uCells = secondaryRow ? getDirectCells(secondaryRow) : [];
  const infoCells = lCells;

  let stt = '';
  let sttIndex = -1;
  let dob = '';
  let dobIndex = -1;
  let studentId = '';
  let idIndex = -1;

  // 1. Tìm Ngày sinh (dd/mm/yyyy)
  for (let c = 0; c < infoCells.length; c++) {
    const txt = normalizeText(infoCells[c].textContent);
    const m = txt.match(/\b(\d{1,2}\/\d{1,2}\/\d{4})\b/);
    if (m) {
      dob = m[1];
      dobIndex = c;
      break;
    }
  }

  // 2. Tìm STT (ưu tiên cell có class numberer/stt hoặc số 1..99 ở đầu hàng)
  for (let c = 0; c < infoCells.length; c++) {
    const td = infoCells[c];
    const cls = (td.className || '').toLowerCase();
    const txt = normalizeText(td.textContent);
    if (cls.includes('numberer') || cls.includes('stt')) {
      const m = txt.match(/^\d{1,3}$/);
      if (m) {
        const num = parseInt(m[0], 10);
        if (num >= 1 && num <= 120) {
          stt = String(num);
          sttIndex = c;
          break;
        }
      }
    }
  }

  if (!stt) {
    for (let c = 0; c < Math.min(infoCells.length, 3); c++) {
      const txt = normalizeText(infoCells[c].textContent);
      if (/^\d{1,3}$/.test(txt)) {
        const num = parseInt(txt, 10);
        if (num >= 1 && num <= 120) {
          stt = String(num);
          sttIndex = c;
          break;
        }
      }
    }
  }

  // 3. Tìm Mã HS (chuỗi số >= 5 chữ số hoặc cell có class mahs/code)
  for (let c = 0; c < infoCells.length; c++) {
    if (c === sttIndex || c === dobIndex) continue;
    const td = infoCells[c];
    const cls = (td.className || '').toLowerCase();
    const txt = normalizeText(td.textContent);
    if ((cls.includes('mahs') || cls.includes('code') || cls.includes('ma_hs')) && txt && !/\s/.test(txt)) {
      studentId = txt;
      idIndex = c;
      break;
    }
    if (/^\d{5,20}$/.test(txt) || /^[A-Z]{1,4}\d{5,15}$/i.test(txt)) {
      studentId = txt;
      idIndex = c;
      break;
    }
  }

  // 4. Bóc tách Họ và tên đầy đủ
  const nameParts = [];
  const startIdx = sttIndex !== -1 ? sttIndex + 1 : 0;
  const endIdx = dobIndex !== -1 ? dobIndex : infoCells.length;
  let lastNameCellIndex = startIdx - 1;

  for (let c = startIdx; c < endIdx; c++) {
    if (c === idIndex) continue;
    const td = infoCells[c];
    if (td.querySelector('input, textarea, select')) {
      if (nameParts.length > 0) break;
      continue;
    }

    const txt = normalizeText(td.textContent);
    if (!txt) {
      if (nameParts.length >= 2) break;
      continue;
    }

    if (/^\d+$/.test(txt) || /\d{1,2}\/\d{1,2}\/\d{4}/.test(txt)) {
      if (nameParts.length > 0) break;
      continue;
    }

    if (isScoreOrRatingText(txt)) {
      if (nameParts.length > 0) break;
      continue;
    }

    const lowerTxt = txt.toLowerCase();
    if (ROW_BLACKLIST.some(kw => lowerTxt === kw || lowerTxt.includes(kw))) {
      continue;
    }

    // Chấp nhận chữ cái Unicode tiếng Việt / Latin mở rộng (hỗ trợ cả tên nước ngoài như "Li Yuán")
    if (/\p{L}/u.test(txt) && txt.length <= 45) {
      nameParts.push(txt);
      lastNameCellIndex = c;
      // Nếu chưa có cột Ngày sinh, tối đa 2 ô (Họ đệm + Tên) hoặc 1 ô gộp >= 2 từ
      if (dobIndex === -1 && (nameParts.length >= 2 || txt.split(/\s+/).length >= 3)) {
        break;
      }
    }
  }

  const fullName = nameParts.join(' ').replace(/\s+/g, ' ').trim();

  // 5. Trích xuất điểm số / xếp loại từ các ô bên phải
  const rightStartIdx = Math.max(dobIndex, lastNameCellIndex) + 1;
  const allRightCells = uCells.length > 0 ? uCells : infoCells.slice(rightStartIdx);
  const cellTexts = allRightCells.map(td => normalizeText(td.textContent));

  let detectedScore = null;
  let detectedRating = '';
  let detectedConduct = '';

  const numericScores = [];
  for (let i = 0; i < allRightCells.length; i++) {
    const td = allRightCells[i];
    const cls = (td.className || '').toLowerCase();
    const inp = td.querySelector('input, select');
    const rawVal = inp
      ? normalizeText(inp.tagName === 'SELECT' ? (inp.selectedOptions?.[0]?.text || inp.value) : inp.value)
      : normalizeText(td.textContent);

    if (!rawVal) continue;
    const upper = rawVal.toUpperCase();

    // Kiểm tra mức Đ/CĐ hoặc Tốt/Khá/Đạt/Chưa đạt
    if (upper === 'TỐT' || upper === 'TOT') detectedConduct = 'Tốt';
    else if (upper === 'KHÁ' || upper === 'KHA') detectedConduct = 'Khá';
    else if (upper === 'CHƯA ĐẠT' || upper === 'CHUA DAT' || upper === 'CĐ' || upper === 'CD') {
      detectedRating = 'CD';
      if (!detectedConduct) detectedConduct = 'Chưa đạt';
    } else if (upper === 'ĐẠT' || upper === 'DAT' || upper === 'Đ') {
      detectedRating = 'D';
      if (!detectedConduct) detectedConduct = 'Đạt';
    }

    // Kiểm tra điểm số 0.0 - 10.0
    const normalizedNum = rawVal.replace(',', '.');
    if (/^(10([.,]0{1,2})?|[0-9]([.,]\d{1,2})?)$/.test(normalizedNum)) {
      const val = parseFloat(normalizedNum);
      if (!isNaN(val) && val >= 0 && val <= 10) {
        if (cls.includes('dtb') || cls.includes('tb')) {
          detectedScore = val;
        }
        numericScores.push(val);
      }
    }
  }

  if (detectedScore === null && numericScores.length > 0) {
    // Ưu tiên con điểm tổng/cuối ở phía phải (ĐTBmhk -> ĐĐGck -> ĐĐGgk -> trung bình TX)
    detectedScore = numericScores[numericScores.length - 1];
  }

  return {
    stt: stt ? parseInt(stt, 10) : (fallbackIndex + 1),
    hasExplicitStt: !!stt,
    id: studentId,
    name: fullName,
    dob: dob,
    score: detectedScore,
    rating: detectedRating,
    conduct: detectedConduct,
    cellTexts: cellTexts
  };
}

function isValidThcsStudentRow(rowData) {
  if (!rowData || !rowData.name) return false;
  const lowerName = rowData.name.toLowerCase();

  if (ROW_BLACKLIST.some(kw => lowerName === kw || lowerName.includes(kw))) {
    return false;
  }

  const words = rowData.name.split(/\s+/).filter(w => w.length > 0);
  // Phải có ít nhất 2 từ, hoặc có kèm Ngày sinh / Mã HS hợp lệ
  if (words.length < 2 && !rowData.dob && !rowData.id) {
    return false;
  }

  if (rowData.hasExplicitStt && (rowData.stt < 1 || rowData.stt > 120)) {
    return false;
  }

  return true;
}

/**
 * Xây dựng lưới tiêu đề 2 chiều (xử lý đúng rowspan/colspan) và ánh xạ chỉ số cột.
 */
function mapHeaderRowsToColMap(trs, colMap, assignColByText) {
  if (!trs || trs.length === 0) return false;
  const grid = [];

  for (let r = 0; r < trs.length; r++) {
    if (!grid[r]) grid[r] = [];
    let colCursor = 0;
    const cells = Array.from(trs[r].children).filter(el => el.tagName === 'TH' || el.tagName === 'TD');
    for (const cell of cells) {
      while (grid[r][colCursor] !== undefined) colCursor++;
      const rs = Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10));
      const cs = Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10));
      const txt = normalizeText(cell.textContent).toLowerCase();
      for (let dr = 0; dr < rs; dr++) {
        if (!grid[r + dr]) grid[r + dr] = [];
        for (let dc = 0; dc < cs; dc++) {
          grid[r + dr][colCursor + dc] = txt;
        }
      }
      colCursor += cs;
    }
  }

  const bottomRow = grid[trs.length - 1] || [];
  for (let c = 0; c < bottomRow.length; c++) {
    // Ưu tiên text ở hàng dưới cùng; nếu rỗng thì lấy từ hàng trên
    let cellTxt = bottomRow[c] || '';
    if (!cellTxt) {
      for (let r = trs.length - 2; r >= 0; r--) {
        if (grid[r] && grid[r][c]) {
          cellTxt = grid[r][c];
          break;
        }
      }
    }
    assignColByText(c, cellTxt);
  }

  return Object.values(colMap).some(v => v !== -1);
}

/**
 * Ánh xạ tiêu đề cột bảng điểm (tính đúng rowspan/colspan) sang chỉ số cột <td> tương ứng.
 */
function findGridColumnIndices(doc, gridRoot) {
  const colMap = {
    comment: -1,
    tx1: -1,
    tx2: -1,
    tx3: -1,
    tx4: -1,
    ddggk: -1,
    ddgck: -1
  };

  const assignColByText = (idx, txt) => {
    const t = normalizeText(txt).toLowerCase();
    if (!t) return;
    if ((t.includes('nhận xét') || t.includes('ý kiến')) && !t.includes('danh mục') && !t.includes('xóa dấu')) {
      if (colMap.comment === -1) colMap.comment = idx;
    } else if (/^tx\s*1$/.test(t) || t === 'đđgtx 1') {
      colMap.tx1 = idx;
    } else if (/^tx\s*2$/.test(t) || t === 'đđgtx 2') {
      colMap.tx2 = idx;
    } else if (/^tx\s*3$/.test(t) || t === 'đđgtx 3') {
      colMap.tx3 = idx;
    } else if (/^tx\s*4$/.test(t) || t === 'đđgtx 4') {
      colMap.tx4 = idx;
    } else if (t.includes('đđggk') || t.includes('ddggk') || t === 'gk' || t.includes('giữa kỳ') || t.includes('giữa kì')) {
      colMap.ddggk = idx;
    } else if (t.includes('đđgck') || t.includes('ddgck') || t === 'ck' || t.includes('cuối kỳ') || t.includes('cuối kì')) {
      colMap.ddgck = idx;
    }
  };

  // Mở rộng phạm vi tìm header (hỗ trợ cả bảng chia đôi header / body ở các div cha)
  const scopes = [];
  if (gridRoot) {
    scopes.push(gridRoot);
    let p = gridRoot.parentElement;
    for (let up = 0; up < 3 && p && p !== doc.body; up++) {
      scopes.push(p);
      p = p.parentElement;
    }
  }
  scopes.push(doc);

  for (const scope of scopes) {
    // 1. ExtJS Header (.x-grid3-header)
    const extHeaders = Array.from(scope.querySelectorAll('.x-grid3-header'));
    for (const extHeader of extHeaders) {
      const trs = Array.from(extHeader.querySelectorAll('tr.x-grid3-hd-row, tr'));
      if (mapHeaderRowsToColMap(trs, colMap, assignColByText)) return colMap;
    }

    // 2. HTML <thead>
    const theads = Array.from(scope.querySelectorAll('thead'));
    for (const thead of theads) {
      const trs = Array.from(thead.querySelectorAll('tr'));
      if (mapHeaderRowsToColMap(trs, colMap, assignColByText)) return colMap;
    }

    // 3. Hàng tiêu đề đặt trong <tbody> (không dùng <thead>)
    const tables = scope.tagName === 'TABLE' ? [scope] : Array.from(scope.querySelectorAll('table'));
    for (const tbl of tables) {
      const firstRows = Array.from(tbl.querySelectorAll('tr')).slice(0, 4);
      const headerRows = firstRows.filter(tr => {
        if (tr.querySelector('th')) return true;
        const txt = normalizeText(tr.textContent).toLowerCase();
        return txt.includes('tx1') || txt.includes('đđgtx') || txt.includes('đđggk') || txt.includes('họ và tên');
      });
      if (headerRows.length > 0 && mapHeaderRowsToColMap(headerRows, colMap, assignColByText)) {
        return colMap;
      }
    }
  }

  // 4. Dự phòng theo class name của các ô td trên dòng dữ liệu đầu tiên
  const sampleRow = (gridRoot || doc).querySelector('.x-grid3-row, tr.x-grid-row, tbody tr');
  if (sampleRow) {
    const cells = getDirectCells(sampleRow);
    cells.forEach((td, idx) => {
      const cls = (td.className || '').toLowerCase();
      if (cls.includes('tx1')) colMap.tx1 = idx;
      else if (cls.includes('tx2')) colMap.tx2 = idx;
      else if (cls.includes('tx3')) colMap.tx3 = idx;
      else if (cls.includes('tx4')) colMap.tx4 = idx;
      else if (cls.includes('ddggk') || cls.includes('gk')) colMap.ddggk = idx;
      else if (cls.includes('ddgck') || cls.includes('ck')) colMap.ddgck = idx;
      else if (cls.includes('nhanxet') || cls.includes('nhan_xet') || cls.includes('comment')) colMap.comment = idx;
    });
  }

  return colMap;
}

function findCommentColumnIndex(doc, gridRoot) {
  return findGridColumnIndices(doc, gridRoot).comment;
}

function findCommentInputInRow(row, commentColIndex) {
  if (!row) return null;
  const cells = getDirectCells(row);

  if (commentColIndex >= 0 && commentColIndex < cells.length) {
    const targetCell = cells[commentColIndex];
    const inp = targetCell.querySelector('textarea, input[type="text"], input:not([type]), [contenteditable="true"]');
    if (inp) return inp;
  }

  const preferred = queryFirst(VNEDU_THCS_SELECTORS.commentInput, row);
  if (preferred) return preferred;

  // Tìm input text ở các ô phía cuối, tránh ô điểm ngắn (TX/GK/CK)
  for (let i = cells.length - 1; i >= 0; i--) {
    const td = cells[i];
    const cls = (td.className || '').toLowerCase();
    if (cls.includes('tx') || cls.includes('diem') || cls.includes('gk') || cls.includes('ck')) continue;
    const inp = td.querySelector('textarea, input[type="text"]');
    if (inp) return inp;
  }

  return null;
}

/**
 * Trích xuất danh sách học sinh từ 1 document cụ thể.
 * Hỗ trợ: ExtJS 3 LockingGridView, ExtJS 4+ LockingGrid, Single Grid và HTML Table chuẩn.
 */
function extractThcsStudentsFromDoc(targetDoc) {
  if (!targetDoc || !targetDoc.body) return [];

  // 1. Thử LockingGridView (ExtJS 3 & ExtJS 4/5/6)
  const lockedContainers = Array.from(targetDoc.querySelectorAll('.x-grid3-locked, .x-grid-inner-locked'));
  const unlockedContainers = Array.from(targetDoc.querySelectorAll('.x-grid3-unlocked, .x-grid-inner-normal'));

  if (lockedContainers.length > 0 && unlockedContainers.length > 0) {
    let bestLockedStudents = [];

    for (let g = 0; g < lockedContainers.length; g++) {
      const lBox = lockedContainers[g];
      const gridPanel = lBox.closest('.x-grid3, .x-grid, .x-panel') || targetDoc;
      const uBox = gridPanel.querySelector('.x-grid3-unlocked, .x-grid-inner-normal') || unlockedContainers[g];
      if (!uBox) continue;

      const lBody = queryFirst(['.x-grid3-body', '.x-grid-view', 'tbody'], lBox) || lBox;
      const uBody = queryFirst(['.x-grid3-body', '.x-grid-view', 'tbody'], uBox) || uBox;

      const lRows = Array.from(lBody.querySelectorAll('.x-grid3-row, tr.x-grid-row, table.x-grid-item'));
      const uRows = Array.from(uBody.querySelectorAll('.x-grid3-row, tr.x-grid-row, table.x-grid-item'));

      if (lRows.length === 0) continue;

      const colMap = findGridColumnIndices(targetDoc, uBox);
      const commentColIdx = colMap.comment;
      const students = [];
      const seenKeys = new Set();

      for (let i = 0; i < lRows.length; i++) {
        const lRow = lRows[i];
        const uRow = uRows[i] || null;
        const parsed = parseThcsStudentRow(lRow, uRow, i);
        if (!isValidThcsStudentRow(parsed)) continue;

        const uniqueKey = parsed.hasExplicitStt ? `stt_${parsed.stt}` : `name_${parsed.id}_${parsed.name}`;
        if (seenKeys.has(uniqueKey)) continue;
        seenKeys.add(uniqueKey);

        students.push({
          ...parsed,
          lockedRow: lRow,
          unlockedRow: uRow,
          row: uRow || lRow,
          commentInput: findCommentInputInRow(uRow, commentColIdx),
          commentColIndex: commentColIdx,
          colMap: colMap,
          rowIndex: students.length
        });
      }

      if (students.length > bestLockedStudents.length) {
        bestLockedStudents = students;
      }
    }

    if (bestLockedStudents.length > 0) {
      return bestLockedStudents;
    }
  }

  // 2. Thử Single ExtJS Grid (.x-grid3-row / tr.x-grid-row / table.x-grid-item)
  const gridBodies = Array.from(targetDoc.querySelectorAll('.x-grid3-body, .x-grid-view'));
  let bestSingleStudents = [];

  for (const body of gridBodies) {
    const rows = Array.from(body.querySelectorAll('.x-grid3-row, tr.x-grid-row, table.x-grid-item'));
    if (rows.length === 0) continue;

    const gridPanel = body.closest('.x-grid3, .x-grid, .x-panel') || targetDoc;
    const colMap = findGridColumnIndices(targetDoc, gridPanel);
    const commentColIdx = colMap.comment;
    const students = [];
    const seenKeys = new Set();

    rows.forEach((row, idx) => {
      const parsed = parseThcsStudentRow(row, row, idx);
      if (!isValidThcsStudentRow(parsed)) return;

      const uniqueKey = parsed.hasExplicitStt ? `stt_${parsed.stt}` : `name_${parsed.id}_${parsed.name}`;
      if (seenKeys.has(uniqueKey)) return;
      seenKeys.add(uniqueKey);

      students.push({
        ...parsed,
        row: row,
        commentInput: findCommentInputInRow(row, commentColIdx),
        commentColIndex: commentColIdx,
        colMap: colMap,
        rowIndex: students.length
      });
    });

    if (students.length > bestSingleStudents.length) {
      bestSingleStudents = students;
    }
  }

  if (bestSingleStudents.length > 0) {
    return bestSingleStudents;
  }

  // 3. Thử bảng HTML chuẩn / Handsontable (<table> với <tbody><tr>)
  const tables = Array.from(targetDoc.querySelectorAll('table'));
  let bestTableStudents = [];

  for (const tbl of tables) {
    const cls = (tbl.className || '').toLowerCase();
    // Bỏ qua bảng header, toolbar, menu, bảng con bên trong hàng
    if (cls.includes('x-grid3-hd') || cls.includes('x-toolbar') || cls.includes('x-date') || cls.includes('x-menu')) {
      continue;
    }
    if (tbl.closest('.x-grid3-header, .x-toolbar, thead')) continue;

    const tbodyRows = tbl.tBodies && tbl.tBodies.length > 0
      ? Array.from(tbl.tBodies[0].rows)
      : Array.from(tbl.querySelectorAll('tr'));

    if (tbodyRows.length === 0) continue;

    const colMap = findGridColumnIndices(targetDoc, tbl.closest('.handsontable, .table-responsive, div') || tbl);
    const commentColIdx = colMap.comment;
    const students = [];
    const seenKeys = new Set();

    tbodyRows.forEach((row, idx) => {
      if (row.closest('thead') || row.querySelector('th')) return;
      const parsed = parseThcsStudentRow(row, row, idx);
      if (!isValidThcsStudentRow(parsed)) return;

      const uniqueKey = parsed.hasExplicitStt ? `stt_${parsed.stt}` : `name_${parsed.id}_${parsed.name}`;
      if (seenKeys.has(uniqueKey)) return;
      seenKeys.add(uniqueKey);

      students.push({
        ...parsed,
        row: row,
        commentInput: findCommentInputInRow(row, commentColIdx),
        commentColIndex: commentColIdx,
        colMap: colMap,
        rowIndex: students.length
      });
    });

    if (students.length > bestTableStudents.length) {
      bestTableStudents = students;
    }
  }

  return bestTableStudents;
}

/**
 * Tìm khung cuộn (scroller) của bảng học sinh.
 */
function findGridScrollContainer(doc) {
  const candidateSelectors = [
    '.x-grid3-unlocked .x-grid3-scroller',
    '.x-grid3-scroller',
    '.x-grid-view',
    '.wtHolder',
    '.table-responsive'
  ];
  for (const sel of candidateSelectors) {
    const els = Array.from(doc.querySelectorAll(sel));
    for (const el of els) {
      if (el.scrollHeight > el.clientHeight + 20 && isElementVisible(el)) {
        return el;
      }
    }
  }

  // Fallback: leo từ dòng học sinh đầu tiên lên tìm phần tử có overflow scroll
  const firstRow = doc.querySelector('.x-grid3-row, tr.x-grid-row, table tbody tr');
  let p = firstRow ? firstRow.parentElement : null;
  while (p && p !== doc.body) {
    if (p.scrollHeight > p.clientHeight + 20) {
      const style = (doc.defaultView || window).getComputedStyle(p);
      if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
        return p;
      }
    }
    p = p.parentElement;
  }
  return null;
}

/**
 * Thu thập đầy đủ học sinh kể cả khi bảng dùng Virtual Scroll (chỉ render ~20 dòng trong DOM).
 */
async function extractAllStudentsWithVirtualScroll(targetDoc) {
  let currentStudents = extractThcsStudentsFromDoc(targetDoc);
  if (currentStudents.length === 0) return [];

  const scroller = findGridScrollContainer(targetDoc);
  if (!scroller) return currentStudents;

  const firstStt = currentStudents[0].stt;
  const lastStt = currentStudents[currentStudents.length - 1].stt;
  const hasGapsOrOffset = firstStt > 1 || (lastStt - firstStt + 1 > currentStudents.length);
  const mightBeVirtualized = scroller.scrollHeight > scroller.clientHeight + 50 && currentStudents.length < 35 && hasGapsOrOffset;

  if (!hasGapsOrOffset && !mightBeVirtualized) {
    return currentStudents;
  }

  // Lưu vị trí cuộn cũ và quét từ đầu đến cuối bảng
  const origScrollTop = scroller.scrollTop;
  const mergedMap = new Map();

  const addBatch = (list) => {
    list.forEach(st => {
      const key = st.hasExplicitStt ? `stt_${st.stt}` : `name_${st.id}_${st.name}`;
      if (!mergedMap.has(key)) {
        mergedMap.set(key, st);
      }
    });
  };

  addBatch(currentStudents);

  try {
    scroller.scrollTop = 0;
    scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    await sleep(140);
    addBatch(extractThcsStudentsFromDoc(targetDoc));

    const step = Math.max(220, Math.floor(scroller.clientHeight * 0.75));
    for (let attempt = 0; attempt < 20; attempt++) {
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 5) break;
      const prevTop = scroller.scrollTop;
      scroller.scrollTop = Math.min(scroller.scrollHeight, prevTop + step);
      scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
      await sleep(140);
      addBatch(extractThcsStudentsFromDoc(targetDoc));
      if (scroller.scrollTop === prevTop) break;
    }
  } finally {
    scroller.scrollTop = origScrollTop;
    scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
  }

  const all = Array.from(mergedMap.values());
  all.sort((a, b) => a.stt - b.stt);
  all.forEach((st, idx) => { st.rowIndex = idx; });
  return all;
}

/**
 * Tìm document tốt nhất chứa bảng học sinh hoặc giao diện Sổ điểm / Sổ chủ nhiệm vnEdu.
 */
function findVneduContext() {
  const entries = getAllAccessibleDocs(document);
  let bestEntry = null;
  let bestScore = -1;

  for (const entry of entries) {
    const students = extractThcsStudentsFromDoc(entry.doc);
    let score = students.length * 100;
    if (entry.isVisible) score += 50;

    const text = (entry.doc.body.innerText || '').toLowerCase();
    if (text.includes('sổ điểm') || text.includes('danh mục nhận xét') || text.includes('đđgtx') || text.includes('kết quả rèn luyện')) {
      score += 20;
    }
    if (entry.doc.querySelector('.x-grid3-row, tr.x-grid-row, input.x-form-text')) {
      score += 5;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  return bestEntry ? bestEntry.doc : document;
}

// =========================================================================
// 4. QUÉT NHẬN DIỆN THÔNG TIN TRANG (MÔN HỌC, LỚP, KHỐI, KỲ, SĨ SỐ)
// =========================================================================

function matchThcsSubjectFromText(text, allowShortStrict = false) {
  if (!text || typeof text !== 'string') return null;
  const raw = normalizeText(text);
  if (!raw || raw.length < 2) return null;
  const lower = raw.toLowerCase();

  // Loại trừ từ khóa ngữ cảnh không phải môn học
  if (
    lower.includes('học kỳ') || lower.includes('danh mục') ||
    lower.includes('của tôi') || lower.includes('giáo viên') ||
    lower.includes('tất cả') || lower.startsWith('khối ') ||
    lower.startsWith('lớp ')
  ) {
    return null;
  }

  // Làm sạch phần hậu tố khối lớp / kỳ nếu dính vào tên môn (VD: "Khoa học tự nhiên 6", "Toán - HK1")
  const cleaned = lower
    .replace(/\s*[-–|]\s*(?:khối|lớp|hk|học kỳ).*$/i, '')
    .replace(/\s+[6-9]\s*$/, '')
    .trim();

  for (const sub of THCS_SUBJECT_MAP) {
    for (const alias of sub.aliases) {
      if (cleaned === alias || lower === alias) {
        return { key: sub.key, name: sub.name };
      }
      if (alias.length >= 4 && (cleaned.startsWith(alias + ' ') || cleaned.includes(alias))) {
        return { key: sub.key, name: sub.name };
      }
    }
    if (allowShortStrict && sub.strictAliases) {
      for (const sAlias of sub.strictAliases) {
        if (cleaned === sAlias || lower === sAlias) {
          return { key: sub.key, name: sub.name };
        }
      }
    }
  }

  return null;
}

/**
 * Đọc giá trị các ô input/select nằm cạnh nhãn (hỗ trợ cả ExtJS FormItem và ExtJS Toolbar td kế tiếp).
 */
function findControlValuesByLabels(doc, labelPatterns, excludePatterns = []) {
  const values = [];
  if (!doc || !doc.body) return values;

  const candidates = Array.from(doc.querySelectorAll(
    'label, .x-form-item-label, td.x-toolbar-cell, td.x-field-label-cell, span, div'
  ));

  for (const el of candidates) {
    if (el.children.length > 1) continue;
    const rawTxt = normalizeText(el.textContent).toLowerCase();
    if (!rawTxt || rawTxt.length > 35) continue;
    if (excludePatterns.some(ex => rawTxt.includes(ex))) continue;
    if (!labelPatterns.some(pat => pat.test(rawTxt))) continue;

    // 1. Tìm trong cùng form-item / field / parent container
    const formContainer = el.closest('.x-form-item, .x-field, .form-group');
    const searchContainers = [];
    if (formContainer) searchContainers.push(formContainer);

    // 2. Trong ExtJS Toolbar, label nằm ở 1 td.x-toolbar-cell, combobox nằm ở td.x-toolbar-cell kế tiếp
    const tdCell = el.closest('td');
    if (tdCell && tdCell.nextElementSibling) {
      searchContainers.push(tdCell.nextElementSibling);
      if (tdCell.nextElementSibling.nextElementSibling) {
        searchContainers.push(tdCell.nextElementSibling.nextElementSibling);
      }
    }
    if (el.nextElementSibling) {
      searchContainers.push(el.nextElementSibling);
    }
    if (el.parentElement) {
      searchContainers.push(el.parentElement);
    }

    for (const container of searchContainers) {
      const inputs = (container.tagName === 'INPUT' || container.tagName === 'SELECT' || (container.className || '').includes('x-form-display-field'))
        ? [container]
        : Array.from(container.querySelectorAll('input, select, .x-form-display-field'));
      for (const inp of inputs) {
        if (inp.type === 'hidden' || inp.type === 'checkbox' || inp.type === 'radio') continue;
        let val = '';
        if (inp.tagName === 'SELECT') {
          val = inp.selectedOptions?.[0]?.text || inp.value || '';
        } else if ('value' in inp) {
          val = inp.value || '';
        } else {
          val = inp.textContent || '';
        }
        val = normalizeText(val);
        if (val) values.push(val);
      }
      if (values.length > 0) break;
    }
  }

  return values;
}

function detectThcsSubject(targetDoc) {
  const docsToCheck = targetDoc === document ? [targetDoc] : [targetDoc, document];

  // 1. Ưu tiên 1: Quét combobox/select gắn nhãn "Môn:" hoặc "Môn học:"
  for (const doc of docsToCheck) {
    const labeledVals = findControlValuesByLabels(
      doc,
      [/^môn(\s*học)?\s*:?$/i, /môn\s*học\s*:/i],
      ['danh mục', 'của môn học']
    );
    for (const val of labeledVals) {
      const matched = matchThcsSubjectFromText(val, true);
      if (matched) return matched;
    }
  }

  // 2. Ưu tiên 2: Quét tiêu đề "Môn học: ..." hoặc "Môn: ..." trong targetDoc
  const targetText = targetDoc.body ? (targetDoc.body.innerText || '') : '';
  const titleMatch = targetText.match(/(?:Môn\s*học|Môn)\s*:\s*([A-Za-zÀ-ỹ0-9\s&_\-\/().]+?)(?:\s*[-–|]\s*(?:Học|HK|Lớp|Khối|Giáo|Năm)|$|\n|\r)/i);
  if (titleMatch && titleMatch[1]) {
    const candidate = normalizeText(titleMatch[1]);
    const matched = matchThcsSubjectFromText(candidate, true);
    if (matched) return matched;
  }

  // 3. Ưu tiên 3: Quét toàn bộ combobox ExtJS / select trên thanh công cụ (ngoài bảng học sinh)
  for (const doc of docsToCheck) {
    const controls = Array.from(doc.querySelectorAll('input.x-form-text, input[type="text"], select'));
    for (const ctrl of controls) {
      if (ctrl.closest('.x-grid3-body, .x-grid-view, tbody')) continue;
      const val = normalizeText(
        ctrl.tagName === 'SELECT' ? (ctrl.selectedOptions?.[0]?.text || ctrl.value) : ctrl.value
      );
      if (!val || val.length < 2) continue;
      const matched = matchThcsSubjectFromText(val, true);
      if (matched) return matched;
    }
  }

  // 4. Dự phòng: Quét tên môn đầy đủ trong targetDoc (cấm tuyệt đối từ ngắn dễ nhầm như 'toán', 'tin', 'hát')
  const lowerTarget = targetText.toLowerCase();
  for (const sub of THCS_SUBJECT_MAP) {
    for (const alias of sub.aliases) {
      if (alias.length >= 6 && lowerTarget.includes(alias)) {
        return { key: sub.key, name: sub.name };
      }
    }
  }

  // 5. Nếu có tên môn thô ở nhãn/tiêu đề nhưng chưa nằm trong từ điển
  if (titleMatch && titleMatch[1]) {
    const cleanRaw = normalizeText(titleMatch[1]);
    if (cleanRaw.length >= 2 && !cleanRaw.toLowerCase().includes('của tôi')) {
      return { key: 'chung_diem', name: cleanRaw };
    }
  }

  return { key: 'chung_diem', name: 'Chưa xác định' };
}

function detectThcsClassAndGrade(targetDoc) {
  let detectedClass = '--';
  let detectedGrade = '--';
  const docsToCheck = targetDoc === document ? [targetDoc] : [targetDoc, document];

  // 1. Quét combobox nhãn "Lớp:" và "Khối:"
  for (const doc of docsToCheck) {
    const classVals = findControlValuesByLabels(doc, [/^lớp\s*:?$/i]);
    for (const val of classVals) {
      const m = val.match(/\b([6-9][A-Za-zÀ-ỹ0-9_.-]{0,5})\b/);
      if (m) {
        detectedClass = m[1];
        detectedGrade = m[1].charAt(0);
        break;
      }
    }

    const gradeVals = findControlValuesByLabels(doc, [/^khối\s*:?$/i]);
    for (const val of gradeVals) {
      const m = val.match(/([6-9])/);
      if (m) {
        detectedGrade = m[1];
        break;
      }
    }
    if (detectedClass !== '--') break;
  }

  // 2. Fallback: Quét input/select có định dạng tên lớp THCS (VD: 6A2, 7/1, 8.2, 9B)
  if (detectedClass === '--') {
    for (const doc of docsToCheck) {
      const controls = Array.from(doc.querySelectorAll('input.x-form-text, input[type="text"], select'));
      for (const ctrl of controls) {
        if (ctrl.closest('.x-grid3-body, .x-grid-view, tbody')) continue;
        const val = normalizeText(
          ctrl.tagName === 'SELECT' ? (ctrl.selectedOptions?.[0]?.text || ctrl.value) : ctrl.value
        );
        const m = val.match(/^(?:lớp\s*)?([6-9][A-Za-z]{1,4}\d{0,2}|[6-9][./-]\d{1,2})$/i);
        if (m) {
          detectedClass = m[1];
          detectedGrade = m[1].charAt(0);
          break;
        }
      }
      if (detectedClass !== '--') break;
    }
  }

  // 3. Fallback text trong targetDoc (chỉ bắt chữ "Lớp: ..." hoặc "Khối ...", tránh bắt nhầm điểm số 8.5)
  const targetText = targetDoc.body ? (targetDoc.body.innerText || '') : '';
  if (detectedClass === '--') {
    const cm = targetText.match(/Lớp\s*:?\s*([6-9][A-Za-zÀ-ỹ0-9_.-]{1,5})\b/i);
    if (cm) {
      detectedClass = cm[1];
      detectedGrade = cm[1].charAt(0);
    }
  }
  if (detectedGrade === '--') {
    const gm = targetText.match(/Khối\s*:?\s*(?:Khối\s*)?([6-9])\b/i);
    if (gm) detectedGrade = gm[1];
    else if (detectedClass !== '--') detectedGrade = detectedClass.charAt(0);
    else detectedGrade = '6';
  }

  return { className: detectedClass, grade: detectedGrade };
}

function detectThcsTerm(targetDoc) {
  const docsToCheck = targetDoc === document ? [targetDoc] : [targetDoc, document];
  const controlTexts = [];

  for (const doc of docsToCheck) {
    const termVals = findControlValuesByLabels(doc, [/^học\s*kỳ\s*:?$/i, /^đợt\s*:?$/i, /^kỳ\s*:?$/i]);
    controlTexts.push(...termVals);
    const controls = Array.from(doc.querySelectorAll('input.x-form-text, select'));
    for (const ctrl of controls) {
      if (ctrl.closest('.x-grid3-body, .x-grid-view, tbody')) continue;
      const val = normalizeText(
        ctrl.tagName === 'SELECT' ? (ctrl.selectedOptions?.[0]?.text || ctrl.value) : ctrl.value
      );
      if (/học\s*kỳ|hk\s*[12]|giữa\s*kỳ|cuối\s*kỳ|cả\s*năm/i.test(val)) {
        controlTexts.push(val);
      }
    }
  }

  const targetText = targetDoc.body ? (targetDoc.body.innerText || '') : '';
  const combined = (controlTexts.join(' ') + ' ' + targetText).toLowerCase();

  if (/giữa\s*(?:học\s*)?kỳ\s*1|giữa\s*hk1|gk1/i.test(combined)) return 'Giữa học kỳ 1';
  if (/cuối\s*(?:học\s*)?kỳ\s*1|cuối\s*hk1|ck1/i.test(combined)) return 'Cuối học kỳ 1';
  if (/giữa\s*(?:học\s*)?kỳ\s*2|giữa\s*hk2|gk2/i.test(combined)) return 'Giữa học kỳ 2';
  if (/cuối\s*(?:học\s*)?kỳ\s*2|cuối\s*hk2|ck2/i.test(combined)) return 'Cuối học kỳ 2';
  if (/cả\s*năm/i.test(combined)) return 'Cả năm';
  if (/học\s*kỳ\s*2|hk\s*2/i.test(combined)) return 'Học kỳ 2';
  if (/học\s*kỳ\s*1|hk\s*1/i.test(combined)) return 'Học kỳ 1';

  return 'Cuối học kỳ 1';
}

function detectThcsMonth(targetDoc) {
  const docsToCheck = targetDoc === document ? [targetDoc] : [targetDoc, document];
  for (const doc of docsToCheck) {
    const monthVals = findControlValuesByLabels(doc, [/^tháng\s*:?$/i]);
    if (monthVals.length > 0 && monthVals[0]) {
      return monthVals[0];
    }
  }

  const targetText = targetDoc.body ? (targetDoc.body.innerText || '') : '';
  const mFull = targetText.match(/Tháng\s+thứ\s+[a-zà-ỹ]+(?:\s*\(\s*Tháng\s*\d{1,2}\s*\))?/i);
  if (mFull) return normalizeText(mFull[0]);

  const mNum = targetText.match(/Tháng\s*[:\s]\s*(\d{1,2})/i);
  if (mNum) return `Tháng ${mNum[1]}`;

  return 'Tháng hiện tại';
}

async function detectThcsPageInfo() {
  const targetDoc = findVneduContext();
  const targetText = (targetDoc.body ? targetDoc.body.innerText : '').toLowerCase();
  const topText = (document.body ? document.body.innerText : '').toLowerCase();

  // 1. Môn học, Lớp & Khối, Đợt đánh giá, Tháng
  const subjectInfo = detectThcsSubject(targetDoc);
  const classInfo = detectThcsClassAndGrade(targetDoc);
  const detectedTerm = detectThcsTerm(targetDoc);
  const detectedMonth = detectThcsMonth(targetDoc);

  // 2. Vai trò trang (Sổ điểm GVBM vs Sổ theo dõi chất lượng - Nhận xét tháng)
  let pageRole = 'subject';
  const roleSample = targetText || topText;
  if (
    roleSample.includes('sổ theo dõi chất lượng') ||
    roleSample.includes('theo dõi chất lượng') ||
    (roleSample.includes('môn học và hoạt động giáo dục') && roleSample.includes('năng lực'))
  ) {
    pageRole = 'monthly';
  }

  // 3. Trích xuất danh sách học sinh (hỗ trợ cả Virtual Scroll)
  const students = await extractAllStudentsWithVirtualScroll(targetDoc);

  const stats = {
    total: students.length,
    gioi: 0,
    kha: 0,
    dat: 0,
    chuaDat: 0,
    totRL: 0,
    khaRL: 0,
    datRL: 0,
    chuaDatRL: 0
  };

  students.forEach(st => {
    if (st.score !== null && !isNaN(st.score)) {
      if (st.score >= 8.0) stats.gioi++;
      else if (st.score >= 6.5) stats.kha++;
      else if (st.score >= 5.0) stats.dat++;
      else stats.chuaDat++;
    }
    if (st.conduct === 'Tốt') stats.totRL++;
    else if (st.conduct === 'Khá') stats.khaRL++;
    else if (st.conduct === 'Đạt') stats.datRL++;
    else if (st.conduct === 'Chưa đạt') stats.chuaDatRL++;
  });

  // Chỉ trả về dữ liệu tuần tự hóa được qua Chrome Messaging (không chứa DOM nodes)
  const serializableStudents = students.map(st => ({
    stt: st.stt,
    id: st.id,
    name: st.name,
    dob: st.dob,
    score: st.score,
    rating: st.rating,
    conduct: st.conduct,
    rowIndex: st.rowIndex
  }));

  return {
    success: true,
    pageRole: pageRole,
    subjectKey: subjectInfo.key,
    subjectName: subjectInfo.name,
    className: classInfo.className,
    grade: classInfo.grade,
    term: detectedTerm,
    month: detectedMonth,
    studentCount: students.length,
    students: serializableStudents,
    stats: stats
  };
}

// =========================================================================
// 5. THỰC THI ĐIỀN NHẬN XÉT: GVBM & GVCN (HỖ TRỢ VIRTUAL SCROLL)
// =========================================================================

async function openAndGetCellEditor(targetDoc, activeRow, commentColIndex) {
  let targetInput = findCommentInputInRow(activeRow, commentColIndex);
  if (targetInput) return targetInput;

  const cells = getDirectCells(activeRow);
  if (cells.length === 0) return null;

  let targetCell = (commentColIndex >= 0 && commentColIndex < cells.length)
    ? cells[commentColIndex]
    : cells[cells.length - 1];

  // Thử click (ExtJS clicksToEdit: 1), nếu chưa mở thì dblclick
  triggerClick(targetCell, false);
  await sleep(100);
  targetInput = findCommentInputInRow(activeRow, commentColIndex) || findActiveGridEditor(targetDoc);

  if (!targetInput) {
    triggerClick(targetCell, true);
    await sleep(120);
    targetInput = findCommentInputInRow(activeRow, commentColIndex) || findActiveGridEditor(targetDoc);
  }

  return targetInput;
}

function findActiveGridEditor(targetDoc) {
  const editors = Array.from(targetDoc.querySelectorAll(
    '.x-grid-editor input, .x-grid-editor textarea, .x-editor input, .x-editor textarea, .x-layer input.x-form-text, .handsontableInput, input.txt-edit, input[class*="edit"]'
  ));
  const visible = editors.find(el => isElementVisible(el) && !el.closest('.x-toolbar, .x-grid3-header'));
  if (visible) return visible;

  const active = targetDoc.activeElement;
  if (active && !active.closest('.x-toolbar, .x-grid3-header')) {
    if (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable) {
      return active;
    }
  }
  return null;
}

function dispatchEnterAndBlur(element) {
  if (!element) return;
  const viewWin = element.ownerDocument.defaultView || window;
  ['keydown', 'keypress', 'keyup'].forEach(evtName => {
    try {
      element.dispatchEvent(new KeyboardEvent(evtName, {
        key: 'Enter',
        code: 'Enter',
        keyCode: 13,
        which: 13,
        bubbles: true,
        cancelable: true,
        view: viewWin
      }));
    } catch (e) { }
  });
  try {
    if (isElementVisible(element)) {
      element.dispatchEvent(new Event('blur', { bubbles: true, cancelable: true }));
      element.blur();
    }
  } catch (e) { }
}

/**
 * Ghi giá trị vào 1 ô điểm trong bảng VnEdu (hỗ trợ input trực tiếp, ExtJS EditorGridPanel, contenteditable và activeElement).
 */
async function editGridCellValue(targetDoc, cell, value) {
  if (!cell) return false;
  try {
    cell.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
  } catch (e) { }

  // 1. Ô có sẵn input/textarea bên trong
  let editorInput = cell.querySelector('input[type="text"], input:not([type]), textarea');
  if (editorInput) {
    setInputValue(editorInput, value);
    dispatchEnterAndBlur(editorInput);
    return true;
  }

  // 2. Ô hoặc phần tử con là contenteditable
  const editableInner = cell.isContentEditable ? cell : cell.querySelector('[contenteditable="true"]');
  if (editableInner) {
    editableInner.focus();
    editableInner.innerText = value;
    ['input', 'change', 'blur'].forEach(ev => {
      editableInner.dispatchEvent(new Event(ev, { bubbles: true, cancelable: true }));
    });
    return true;
  }

  // 3. Click / Double-click vào vùng nội dung bên trong ô để kích hoạt editor nổi
  const clickTarget = cell.querySelector('.x-grid3-cell-inner, div, span') || cell;
  triggerClick(clickTarget, false);
  await sleep(75);
  editorInput = cell.querySelector('input[type="text"], input:not([type]), textarea') || findActiveGridEditor(targetDoc);

  if (!editorInput) {
    triggerClick(clickTarget, true);
    await sleep(95);
    editorInput = cell.querySelector('input[type="text"], input:not([type]), textarea') || findActiveGridEditor(targetDoc);
  }

  if (editorInput) {
    if (editorInput.isContentEditable) {
      editorInput.innerText = value;
      ['input', 'change', 'blur'].forEach(ev => {
        editorInput.dispatchEvent(new Event(ev, { bubbles: true, cancelable: true }));
      });
    } else {
      setInputValue(editorInput, value);
      await sleep(30);
      dispatchEnterAndBlur(editorInput);
      await sleep(35);
    }
    return true;
  }

  return false;
}

async function fillStudentsLoop(studentsData, options, onProgress, mode) {
  abortControllerFlag = false;
  let successCount = 0;
  let filledCellsCount = 0;
  const notFoundList = [];
  const delayMs = options.speed === 'slow' ? 350 : (options.speed === 'fast' ? 70 : 180);

  const targetDoc = findVneduContext();
  const scroller = findGridScrollContainer(targetDoc);
  let domStudents = extractThcsStudentsFromDoc(targetDoc);

  if (!domStudents || domStudents.length === 0) {
    throw new Error(
      mode === 'homeroom'
        ? 'Không tìm thấy bảng học sinh trên trang Vnedu! Vui lòng mở đúng Sổ chủ nhiệm / Đánh giá rèn luyện.'
        : 'Không tìm thấy bảng học sinh trên trang Vnedu! Vui lòng mở đúng Sổ điểm môn học.'
    );
  }

  const assignedKeys = new Set();
  const total = studentsData.length;

  const findMatchInCurrentDom = (item) => {
    const current = extractThcsStudentsFromDoc(targetDoc);
    for (const d of current) {
      const k = d.hasExplicitStt ? `stt_${d.stt}` : `name_${d.id}_${d.name}`;
      if (!assignedKeys.has(k) && window.Matcher && window.Matcher.match(d, item, options)) {
        assignedKeys.add(k);
        return d;
      }
    }
    return null;
  };

  for (let i = 0; i < total; i++) {
    if (abortControllerFlag) break;

    const item = studentsData[i];
    let matchedDom = findMatchInCurrentDom(item);

    // Nếu không thấy trong khung nhìn hiện tại và có thanh cuộn ảo, tự động cuộn tìm
    if (!matchedDom && scroller) {
      scroller.scrollTop = 0;
      scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
      await sleep(120);
      matchedDom = findMatchInCurrentDom(item);

      if (!matchedDom) {
        const step = Math.max(220, Math.floor(scroller.clientHeight * 0.75));
        for (let attempt = 0; attempt < 20; attempt++) {
          if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 5) break;
          const prevTop = scroller.scrollTop;
          scroller.scrollTop = Math.min(scroller.scrollHeight, prevTop + step);
          scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
          await sleep(120);
          matchedDom = findMatchInCurrentDom(item);
          if (matchedDom || scroller.scrollTop === prevTop) break;
        }
      }
    }

    if (!matchedDom) {
      notFoundList.push(item.name || `STT ${item.stt}`);
      if (onProgress) onProgress({ current: i + 1, total, success: successCount, notFound: notFoundList });
      continue;
    }

    const activeRow = matchedDom.unlockedRow || matchedDom.row;
    let filled = false;

    if (mode === 'scores' && activeRow) {
      const selectedCols = Array.isArray(options.columns) && options.columns.length > 0
        ? options.columns
        : ['tx1', 'tx2', 'tx3', 'tx4', 'ddggk', 'ddgck'];
      const cells = getDirectCells(activeRow);
      const colMap = matchedDom.colMap || {};

      for (const col of selectedCols) {
        if (abortControllerFlag) break;
        const val = item[col] !== undefined && item[col] !== null ? String(item[col]).trim() : '';
        if (!val) continue;

        const colIdx = colMap[col];
        if (colIdx !== undefined && colIdx >= 0 && colIdx < cells.length) {
          const ok = await editGridCellValue(targetDoc, cells[colIdx], val);
          if (ok) {
            filled = true;
            filledCellsCount++;
          }
        }
      }
    } else if (mode === 'subject' || mode === 'homeroom') {
      const commentText = mode === 'subject'
        ? (item.commentSubject || item.comment || '')
        : (item.commentHomeroom || item.comment || '');

      if (commentText && activeRow) {
        const targetInput = await openAndGetCellEditor(targetDoc, activeRow, matchedDom.commentColIndex);
        if (targetInput) {
          setInputValue(targetInput, commentText);
          filled = true;
        }
      }

      if (mode === 'homeroom' && item.conduct && activeRow) {
        const conductSelect = activeRow.querySelector('select');
        if (conductSelect) {
          const val = item.conduct.toUpperCase();
          for (const opt of conductSelect.options) {
            if (opt.text.toUpperCase().includes(val) || opt.value.toUpperCase().includes(val)) {
              conductSelect.value = opt.value;
              conductSelect.dispatchEvent(new Event('change', { bubbles: true }));
              filled = true;
              break;
            }
          }
        }
      }
    }

    if (filled) successCount++;

    if (onProgress) {
      onProgress({
        current: i + 1,
        total,
        success: successCount,
        studentName: item.name || matchedDom.name,
        notFound: notFoundList
      });
    }

    await sleep(delayMs);
  }

  if (mode !== 'scores' && options.autoSave && successCount > 0 && !abortControllerFlag) {
    await sleep(500);
    const saveBtn = queryFirst(VNEDU_THCS_SELECTORS.saveButton, targetDoc);
    if (saveBtn) {
      triggerClick(saveBtn);
      await dismissModalIfPresent(targetDoc);
    }
  }

  return {
    successCount,
    filledCellsCount,
    notFoundList,
    total,
    debugColMap: domStudents[0] ? domStudents[0].colMap : null
  };
}

function findMonthlyTextareas(targetDoc) {
  let subjectInput = null;
  let competenceInput = null;
  let qualityInput = null;

  const rows = Array.from(targetDoc.querySelectorAll('tr'));
  for (const r of rows) {
    const txt = normalizeText(r.textContent).toLowerCase();
    const input = r.querySelector('textarea, input[type="text"], div[contenteditable="true"]');
    if (!input) continue;
    if (txt.includes('môn học') || txt.includes('kiến thức')) subjectInput = input;
    else if (txt.includes('năng lực')) competenceInput = input;
    else if (txt.includes('phẩm chất')) qualityInput = input;
  }

  if (!subjectInput || !competenceInput || !qualityInput) {
    const allTextareas = Array.from(targetDoc.querySelectorAll('textarea')).filter(el => isElementVisible(el));
    if (allTextareas.length >= 3) {
      subjectInput = subjectInput || allTextareas[0];
      competenceInput = competenceInput || allTextareas[1];
      qualityInput = qualityInput || allTextareas[2];
    }
  }

  return { subjectInput, competenceInput, qualityInput };
}

function findMonthlySaveButton(targetDoc) {
  const candidates = Array.from(targetDoc.querySelectorAll('button, .x-btn, a, input[type="button"], span.x-btn-text'));
  for (const el of candidates) {
    if (!isElementVisible(el)) continue;
    const t = normalizeText(el.textContent || el.value || '').toLowerCase();
    if (t === 'lưu') {
      return el.closest('button, .x-btn, a') || el;
    }
  }
  return queryFirst(VNEDU_THCS_SELECTORS.saveButton, targetDoc);
}

/**
 * Điền nhận xét tháng 3 mục (Môn học & HĐGD, Năng lực, Phẩm chất) trên Sổ theo dõi chất lượng
 * và tự động bấm Lưu + đóng thông báo cho từng học sinh.
 */
async function executeFillMonthly(studentsData, options, onProgress) {
  abortControllerFlag = false;
  let successCount = 0;
  const notFoundList = [];
  const delayMs = options.speed === 'slow' ? 900 : (options.speed === 'fast' ? 400 : 650);

  const targetDoc = findVneduContext();
  const scroller = findGridScrollContainer(targetDoc);

  if (scroller) {
    scroller.scrollTop = 0;
    scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    await sleep(250);
  }

  await dismissModalIfPresent(targetDoc, 2);

  const assignedKeys = new Set();
  const total = studentsData.length;

  const findMatchInCurrentDom = (item) => {
    const current = extractThcsStudentsFromDoc(targetDoc);
    for (const d of current) {
      const k = d.hasExplicitStt ? `stt_${d.stt}` : `name_${d.id}_${d.name}`;
      if (!assignedKeys.has(k) && window.Matcher && window.Matcher.match(d, item, options)) {
        assignedKeys.add(k);
        return d;
      }
    }
    return null;
  };

  for (let i = 0; i < total; i++) {
    if (abortControllerFlag) break;

    await dismissModalIfPresent(targetDoc, 1);

    const item = studentsData[i];
    let matchedDom = findMatchInCurrentDom(item);

    if (!matchedDom && scroller) {
      const step = Math.max(200, Math.floor(scroller.clientHeight * 0.75));
      for (let attempt = 0; attempt < 20; attempt++) {
        if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 5) break;
        const prevTop = scroller.scrollTop;
        scroller.scrollTop = Math.min(scroller.scrollHeight, prevTop + step);
        scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
        await sleep(180);
        matchedDom = findMatchInCurrentDom(item);
        if (matchedDom || scroller.scrollTop === prevTop) break;
      }
    }

    if (!matchedDom) {
      notFoundList.push(item.name || `STT ${item.stt}`);
      if (onProgress) onProgress({ current: i + 1, total, success: successCount, notFound: notFoundList });
      continue;
    }

    const rowEl = matchedDom.lockedRow || matchedDom.row;
    const cells = getDirectCells(rowEl);
    const clickTarget = cells[1] || cells[0] || rowEl;
    triggerClick(clickTarget, false);
    await sleep(650);

    const { subjectInput, competenceInput, qualityInput } = findMonthlyTextareas(targetDoc);
    let filled = false;

    if (item.commentSubject && subjectInput) {
      setInputValue(subjectInput, item.commentSubject);
      filled = true;
    }
    if (item.commentCompetence && competenceInput) {
      setInputValue(competenceInput, item.commentCompetence);
      filled = true;
    }
    if (item.commentQuality && qualityInput) {
      setInputValue(qualityInput, item.commentQuality);
      filled = true;
    }

    if (filled) {
      await sleep(220);
      const saveBtn = findMonthlySaveButton(targetDoc);
      if (saveBtn) {
        triggerClick(saveBtn, false);
        await dismissModalIfPresent(targetDoc, 6);
      }
      successCount++;
    }

    if (onProgress) {
      onProgress({
        current: i + 1,
        total,
        success: successCount,
        studentName: item.name || matchedDom.name,
        notFound: notFoundList
      });
    }

    await sleep(delayMs);
  }

  if (scroller) {
    try {
      scroller.scrollTop = 0;
      scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    } catch (e) { }
  }
  await dismissModalIfPresent(targetDoc, 2);

  return { successCount, notFoundList, total };
}

function executeFillSubject(studentsData, options, onProgress) {
  return fillStudentsLoop(studentsData, options, onProgress, 'subject');
}

function executeFillScores(studentsData, options, onProgress) {
  return fillStudentsLoop(studentsData, options, onProgress, 'scores');
}

// =========================================================================
// 6. LẮNG NGHE YÊU CẦU TỪ POPUP
// =========================================================================

function hasRelevantContentInThisFrame() {
  if (window === window.top) return true;
  const targetDoc = findVneduContext();
  return extractThcsStudentsFromDoc(targetDoc).length > 0;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'PING') {
    if (!hasRelevantContentInThisFrame()) return false;
    sendResponse({ status: 'PONG', url: window.location.href });
    return false;
  }

  if (request.action === 'DETECT_PAGE') {
    if (!hasRelevantContentInThisFrame()) return false;
    detectThcsPageInfo()
      .then(res => sendResponse(res))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (request.action === 'EXECUTE_FILL_SUBJECT') {
    const targetDoc = findVneduContext();
    if (window !== window.top && extractThcsStudentsFromDoc(targetDoc).length === 0) return false;

    executeFillSubject(request.studentsData, request.options, (progress) => {
      chrome.runtime.sendMessage({ action: 'FILL_PROGRESS', data: progress }).catch(() => { });
    })
      .then(result => sendResponse({ success: true, result }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (request.action === 'EXECUTE_FILL_MONTHLY') {
    const targetDoc = findVneduContext();
    if (window !== window.top && extractThcsStudentsFromDoc(targetDoc).length === 0) return false;

    executeFillMonthly(request.studentsData, request.options, (progress) => {
      chrome.runtime.sendMessage({ action: 'FILL_PROGRESS', data: progress }).catch(() => { });
    })
      .then(result => sendResponse({ success: true, result }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (request.action === 'EXECUTE_FILL_SCORES') {
    const targetDoc = findVneduContext();
    if (window !== window.top && extractThcsStudentsFromDoc(targetDoc).length === 0) return false;

    executeFillScores(request.studentsData, request.options, (progress) => {
      chrome.runtime.sendMessage({ action: 'FILL_PROGRESS', data: progress }).catch(() => { });
    })
      .then(result => sendResponse({ success: true, result }))
      .catch(err => sendResponse({ success: false, error: err.message }));
    return true;
  }

  if (request.action === 'ABORT_FILL') {
    abortControllerFlag = true;
    sendResponse({ success: true });
    return false;
  }

  return false;
});
