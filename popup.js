/**
 * popup.js - Vnedu Pro THCS
 * Điều khiển giao diện Extension Vnedu Pro cấp THCS (Thông tư 22/2021/TT-BGDĐT)
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. STATE & BIẾN TOÀN CỤC
  // ==========================================
  let activeTabId = null;
  let activeFrameId = null;
  let isVneduPage = false;
  let detectedPageInfo = null;

  let excelStudentsSubject = [];
  let monthlyStudents = [];
  let isMonthlyExcelLoaded = false;
  let monthlyGenSeed = 0;

  // DOM Elements - Status & Tabs
  const connectionStatus = document.getElementById('connectionStatus');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  // DOM Elements - GV Bộ môn
  const txtDetectStatusSubject = document.getElementById('txtDetectStatusSubject');
  const btnRescanSubject = document.getElementById('btnRescanSubject');
  const detectedSubjectName = document.getElementById('detectedSubjectName');
  const detectedClassSubject = document.getElementById('detectedClassSubject');
  const detectedTermSubject = document.getElementById('detectedTermSubject');
  const detectedCountSubject = document.getElementById('detectedCountSubject');
  const selSubjectSelect = document.getElementById('selSubjectSelect');
  const btnAutoFillSubjectDirect = document.getElementById('btnAutoFillSubjectDirect');

  const fileInputSubject = document.getElementById('fileInputSubject');
  const fileInfoSubject = document.getElementById('fileInfoSubject');
  const fileNameSubject = document.getElementById('fileNameSubject');
  const btnRemoveFileSubject = document.getElementById('btnRemoveFileSubject');
  const previewCardSubject = document.getElementById('previewCardSubject');
  const previewBodySubject = document.getElementById('previewBodySubject');
  const previewCountSubject = document.getElementById('previewCountSubject');
  const btnStartFillSubjectExcel = document.getElementById('btnStartFillSubjectExcel');
  const btnDownloadTemplateSubject = document.getElementById('btnDownloadTemplateSubject');

  // DOM Elements - Nhận xét tháng
  const txtDetectStatusMonthly = document.getElementById('txtDetectStatusMonthly');
  const btnRescanMonthly = document.getElementById('btnRescanMonthly');
  const detectedClassMonthly = document.getElementById('detectedClassMonthly');
  const detectedGradeMonthly = document.getElementById('detectedGradeMonthly');
  const detectedMonthMonthly = document.getElementById('detectedMonthMonthly');
  const detectedCountMonthly = document.getElementById('detectedCountMonthly');
  const btnAutoFillMonthlyDirect = document.getElementById('btnAutoFillMonthlyDirect');

  const fileInputMonthly = document.getElementById('fileInputMonthly');
  const fileInfoMonthly = document.getElementById('fileInfoMonthly');
  const fileNameMonthly = document.getElementById('fileNameMonthly');
  const btnRemoveFileMonthly = document.getElementById('btnRemoveFileMonthly');
  const previewCardMonthly = document.getElementById('previewCardMonthly');
  const previewBodyMonthly = document.getElementById('previewBodyMonthly');
  const previewCountMonthly = document.getElementById('previewCountMonthly');
  const selGradeMonthly = document.getElementById('selGradeMonthly');
  const btnSetAllMonthlyT = document.getElementById('btnSetAllMonthlyT');
  const btnSetAllMonthlyK = document.getElementById('btnSetAllMonthlyK');
  const btnSetAllMonthlyD = document.getElementById('btnSetAllMonthlyD');
  const btnSetAllMonthlyMixed = document.getElementById('btnSetAllMonthlyMixed');
  const btnAutoGenerateCommentsMonthly = document.getElementById('btnAutoGenerateCommentsMonthly');
  const btnStartFillMonthlyExcel = document.getElementById('btnStartFillMonthlyExcel');
  const btnDownloadTemplateMonthly = document.getElementById('btnDownloadTemplateMonthly');

  // DOM Elements - Kho mẫu nhận xét
  const selBankCategory = document.getElementById('selBankCategory');
  const selBankGrade = document.getElementById('selBankGrade');
  const selBankSubCategory = document.getElementById('selBankSubCategory');
  const selBankLevel = document.getElementById('selBankLevel');
  const templatesList = document.getElementById('templatesList');

  // DOM Elements - Cài đặt
  const selSpeed = document.getElementById('selSpeed');
  const chkAutoSave = document.getElementById('chkAutoSave');
  const chkFallbackStt = document.getElementById('chkFallbackStt');

  // DOM Elements - Modal Tiến trình
  const progressModal = document.getElementById('progressModal');
  const progressBarFill = document.getElementById('progressBarFill');
  const progressCurrent = document.getElementById('progressCurrent');
  const progressPercent = document.getElementById('progressPercent');
  const btnAbortProgress = document.getElementById('btnAbortProgress');

  // DOM Elements - Nhập điểm từ ảnh (OCR)
  const txtDetectStatusScoreOcr = document.getElementById('txtDetectStatusScoreOcr');
  const btnRescanScoreOcr = document.getElementById('btnRescanScoreOcr');
  const txtGeminiApiKey = document.getElementById('txtGeminiApiKey');
  const btnSaveApiKey = document.getElementById('btnSaveApiKey');
  const apiKeyStatusBadge = document.getElementById('apiKeyStatusBadge');
  const fileInputScoreImages = document.getElementById('fileInputScoreImages');
  const scoreImageThumbs = document.getElementById('scoreImageThumbs');
  const btnClearScoreImages = document.getElementById('btnClearScoreImages');
  const btnAnalyzeScoreImages = document.getElementById('btnAnalyzeScoreImages');
  const scorePreviewCard = document.getElementById('scorePreviewCard');
  const scoreOcrSummary = document.getElementById('scoreOcrSummary');
  const scorePreviewBody = document.getElementById('scorePreviewBody');
  const btnConfirmAllUncertain = document.getElementById('btnConfirmAllUncertain');
  const btnStartFillScores = document.getElementById('btnStartFillScores');

  let geminiApiKey = '';
  let ocrImagePayloads = [];
  let ocrScoreRows = [];

  // ==========================================
  // 2. CHUYỂN ĐỔI TAB GIAO DIỆN
  // ==========================================
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetTabId);
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // ==========================================
  // 3. KHỞI TẠO & KẾT NỐI VNEDU
  // ==========================================
  async function initConnection() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab || !tab.url) {
        setConnectionStatus('disconnected', 'Không rõ trang');
        return;
      }

      activeTabId = tab.id;
      if (tab.url.includes('vnedu.vn')) {
        isVneduPage = true;
        setConnectionStatus('connected', 'Đã kết nối Vnedu');
        await scanVneduPage();
      } else {
        setConnectionStatus('disconnected', 'Chưa mở Vnedu');
      }
    } catch (e) {
      console.warn('Lỗi initConnection:', e);
      setConnectionStatus('disconnected', 'Lỗi kết nối');
    }
  }

  function setConnectionStatus(status, text) {
    connectionStatus.className = `status-badge ${status}`;
    const txtEl = connectionStatus.querySelector('.status-text');
    if (txtEl) txtEl.textContent = text;
  }

  async function ensureContentScriptsInjected(tabId) {
    if (!chrome.scripting) return false;
    try {
      const checkResults = await chrome.scripting.executeScript({
        target: { tabId: tabId, allFrames: true },
        func: () => typeof detectThcsPageInfo === 'function'
      });
      const allInjected = Array.isArray(checkResults) && checkResults.length > 0 && checkResults.every(r => r.result === true);
      if (!allInjected) {
        await chrome.scripting.executeScript({
          target: { tabId: tabId, allFrames: true },
          files: ['utils/matcher.js', 'utils/comments-bank-thcs.js', 'content.js']
        });
        await new Promise(r => setTimeout(r, 250));
      }
      return true;
    } catch (e) {
      console.warn('Không thể inject content script:', e);
      return false;
    }
  }

  function applyDetectedPageInfo(res) {
    if (!res || !res.success) {
      txtDetectStatusSubject.textContent = 'Chưa phát hiện bảng điểm';
      txtDetectStatusMonthly.textContent = 'Chưa phát hiện Sổ theo dõi chất lượng';
      detectedSubjectName.textContent = 'Chưa xác định';
      detectedClassSubject.textContent = '--';
      detectedTermSubject.textContent = '--';
      detectedCountSubject.textContent = '0 học sinh';
      detectedClassMonthly.textContent = '--';
      detectedCountMonthly.textContent = '0 học sinh';
      btnAutoFillSubjectDirect.disabled = true;
      btnAutoFillMonthlyDirect.disabled = true;
      btnAutoFillMonthlyDirect.textContent = '⚡ TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG (1 CHẠM)';
      if (!isMonthlyExcelLoaded) {
        monthlyStudents = [];
        previewCardMonthly.classList.add('hidden');
        previewBodyMonthly.innerHTML = '';
      }
      return;
    }

    detectedPageInfo = res;

    // Cập nhật tab GV Bộ môn
    detectedSubjectName.textContent = res.subjectName || 'Chưa xác định';
    if (res.className && res.className !== '--') {
      detectedClassSubject.textContent = res.grade && res.grade !== '--'
        ? `${res.className} (Khối ${res.grade})`
        : res.className;
    } else if (res.grade && res.grade !== '--') {
      detectedClassSubject.textContent = `Khối ${res.grade}`;
    } else {
      detectedClassSubject.textContent = '--';
    }
    detectedTermSubject.textContent = res.term || '--';
    detectedCountSubject.textContent = `${res.studentCount} học sinh`;

    if (res.subjectKey && selSubjectSelect) {
      const hasOpt = Array.from(selSubjectSelect.options).some(opt => opt.value === res.subjectKey);
      if (hasOpt) selSubjectSelect.value = res.subjectKey;
    }

    if (res.grade && selBankGrade && ['6', '7', '8', '9'].includes(String(res.grade))) {
      selBankGrade.value = String(res.grade);
      renderTemplatesList();
    }

    // Cập nhật tab Nhận xét tháng
    detectedClassMonthly.textContent = res.className || '--';
    detectedGradeMonthly.textContent = res.grade && res.grade !== '--' ? `Khối ${res.grade}` : '--';
    detectedMonthMonthly.textContent = res.month || res.term || '--';
    detectedCountMonthly.textContent = `${res.studentCount} học sinh`;
    if (res.grade && selGradeMonthly && ['6', '7', '8', '9'].includes(String(res.grade))) {
      selGradeMonthly.value = String(res.grade);
    }

    // Kích hoạt các nút 1 chạm nếu có học sinh
    if (res.studentCount > 0) {
      btnAutoFillSubjectDirect.disabled = false;
      btnAutoFillMonthlyDirect.disabled = false;
      btnAutoFillMonthlyDirect.textContent = `⚡ TỰ ĐỘNG ĐIỀN ${res.studentCount} HỌC SINH NHẬN XÉT THÁNG (1 CHẠM)`;
      txtDetectStatusSubject.textContent = `Đã nhận diện: ${res.studentCount} HS`;
      txtDetectStatusMonthly.textContent = `Đã nhận diện: ${res.studentCount} HS`;
      if (txtDetectStatusScoreOcr) {
        const clsText = res.className && res.className !== '--' ? res.className : 'Lớp hiện tại';
        const subText = res.subjectName && res.subjectName !== 'Chưa xác định' ? ` - ${res.subjectName}` : '';
        txtDetectStatusScoreOcr.textContent = `${clsText}${subText} (${res.studentCount} HS)`;
      }

      if (!isMonthlyExcelLoaded) {
        populateMonthlyFromDetected(res);
      }

      // Tự động chuyển tab thông minh dựa trên trang hiện tại
      if (res.pageRole === 'monthly') {
        const monthlyTabBtn = document.querySelector('.tab-btn[data-tab="tab-monthly"]');
        if (monthlyTabBtn && !monthlyTabBtn.classList.contains('active')) {
          monthlyTabBtn.click();
        }
      }
    } else {
      btnAutoFillSubjectDirect.disabled = true;
      btnAutoFillMonthlyDirect.disabled = true;
      btnAutoFillMonthlyDirect.textContent = '⚡ TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG (1 CHẠM)';
      txtDetectStatusSubject.textContent = 'Chưa phát hiện danh sách học sinh';
      txtDetectStatusMonthly.textContent = 'Chưa phát hiện danh sách học sinh';
      if (txtDetectStatusScoreOcr) {
        txtDetectStatusScoreOcr.textContent = 'Chưa phát hiện bảng điểm Vnedu';
      }
      if (!isMonthlyExcelLoaded) {
        monthlyStudents = [];
        previewCardMonthly.classList.add('hidden');
        previewBodyMonthly.innerHTML = '';
      }
    }
  }

  // ==========================================
  // 4. QUÉT NHẬN DIỆN THÔNG MINH TỪ TRANG VNEDU (ĐA FRAME)
  // ==========================================
  async function scanVneduPage() {
    if (!activeTabId || !isVneduPage) return;

    txtDetectStatusSubject.textContent = 'Đang quét bảng điểm...';
    txtDetectStatusMonthly.textContent = 'Đang quét Sổ theo dõi chất lượng...';

    try {
      const injected = await ensureContentScriptsInjected(activeTabId);
      if (injected && chrome.scripting) {
        const execResults = await chrome.scripting.executeScript({
          target: { tabId: activeTabId, allFrames: true },
          func: () => {
            if (typeof detectThcsPageInfo === 'function') {
              return detectThcsPageInfo();
            }
            return null;
          }
        });

        let bestResult = null;
        let bestFrameId = null;
        let bestRank = -1;

        for (const frameRes of (execResults || [])) {
          const r = frameRes && frameRes.result;
          if (!r || !r.success) continue;

          let rank = (r.studentCount || 0) * 100;
          if (r.subjectName && r.subjectName !== 'Chưa xác định') rank += 20;
          if (r.className && r.className !== '--') rank += 10;

          if (rank > bestRank) {
            bestRank = rank;
            bestResult = r;
            bestFrameId = frameRes.frameId;
          }
        }

        if (bestResult) {
          activeFrameId = bestFrameId;
          setConnectionStatus('connected', 'Đã kết nối Vnedu');
          applyDetectedPageInfo(bestResult);
          return;
        }
      }
    } catch (e) {
      console.warn('Lỗi quét đa frame via scripting:', e);
    }

    // Dự phòng: gửi message thông thường
    chrome.tabs.sendMessage(activeTabId, { action: 'DETECT_PAGE' }, (res) => {
      if (chrome.runtime.lastError || !res || !res.success) {
        setConnectionStatus('disconnected', 'Cần F5 lại trang Vnedu');
        applyDetectedPageInfo(null);
        return;
      }
      activeFrameId = null;
      applyDetectedPageInfo(res);
    });
  }

  if (btnRescanSubject) btnRescanSubject.addEventListener('click', scanVneduPage);
  if (btnRescanMonthly) btnRescanMonthly.addEventListener('click', scanVneduPage);

  // ==========================================
  // 5. TÍNH NĂNG 1 CHẠM: TỰ ĐỘNG ĐIỀN CHO GV BỘ MÔN
  // ==========================================
  btnAutoFillSubjectDirect.addEventListener('click', () => {
    if (!detectedPageInfo || detectedPageInfo.studentCount === 0) {
      alert('Không tìm thấy học sinh nào trên trang Vnedu! Vui lòng mở đúng Sổ điểm môn học.');
      return;
    }

    const subjectKey = selSubjectSelect.value;
    const isEvalOnlySubject = ['gdtc', 'nghe_thuat_am_nhac', 'nghe_thuat_my_thuat', 'hdtn_hn', 'gddp'].includes(subjectKey);
    const scannedStudents = Array.isArray(detectedPageInfo.students) ? detectedPageInfo.students : [];
    const totalStudents = scannedStudents.length || detectedPageInfo.studentCount;
    const generatedStudents = [];

    for (let i = 0; i < totalStudents; i++) {
      const st = scannedStudents[i] || { stt: i + 1 };
      let level = 'T';

      if (isEvalOnlySubject) {
        if (st.rating === 'CD') level = 'CD';
        else if (st.rating === 'D') level = 'D';
        else level = (i % 15 === 14) ? 'CD' : 'D';
      } else if (st.score !== null && st.score !== undefined && !isNaN(parseFloat(st.score))) {
        const s = parseFloat(st.score);
        if (s >= 8.0) level = 'T';
        else if (s >= 6.5) level = 'K';
        else if (s >= 5.0) level = 'D';
        else level = 'CD';
      } else {
        if (i % 7 === 5) level = 'K';
        else if (i % 11 === 9) level = 'D';
      }

      const detectedGrade = (detectedPageInfo && detectedPageInfo.grade) || '';
      const comment = window.getRandomThcsComment('subject', subjectKey, level, i, detectedGrade);
      generatedStudents.push({
        stt: st.stt || (i + 1),
        id: st.id || '',
        name: st.name || '',
        commentSubject: comment
      });
    }

    startExecution('subject', generatedStudents, {
      fallbackToStt: true,
      autoSave: chkAutoSave.checked,
      speed: selSpeed.value
    });
  });

  // ==========================================
  // 6. TÍNH NĂNG 1 CHẠM: TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG (3 MỤC + TỰ ĐỘNG LƯU)
  // ==========================================
  function normalizeMonthlyLevel(raw) {
    if (!raw) return '';
    const v = String(raw).trim().toUpperCase();
    if (v === 'T' || v === 'TOT' || v === 'TỐT' || v === 'G' || v === 'GIỎI') return 'T';
    if (v === 'K' || v === 'KHA' || v === 'KHÁ') return 'K';
    if (v === 'D' || v === 'Đ' || v === 'DAT' || v === 'ĐẠT' || v === 'TB') return 'D';
    if (v === 'CD' || v === 'CĐ' || v === 'CHUA DAT' || v === 'CHƯA ĐẠT') return 'CD';
    return '';
  }

  function getDefaultMixedMonthlyLevel(index) {
    return (index % 5 === 3) ? 'K' : 'T';
  }

  function generateSingleMonthlyRowComments(st, grade, idx) {
    const level = normalizeMonthlyLevel(st.rating) || 'T';
    st.rating = level;
    st.commentSubject = window.getRandomThcsComment('monthly', 'mon_hoc', level, idx + monthlyGenSeed, grade);
    st.commentCompetence = window.getRandomThcsComment('monthly', 'nang_luc', level, idx + 1 + monthlyGenSeed, grade);
    st.commentQuality = window.getRandomThcsComment('monthly', 'pham_chat', level, idx + 2 + monthlyGenSeed, grade);
  }

  function autoGenerateMonthlyComments(students, grade) {
    if (!students || students.length === 0) return 0;
    const activeGrade = grade || (selGradeMonthly ? selGradeMonthly.value : '6');
    const levelCounters = { T: 0, K: 0, D: 0, CD: 0 };

    students.forEach((st) => {
      const level = normalizeMonthlyLevel(st.rating) || 'T';
      st.rating = level;
      const offset = levelCounters[level] + monthlyGenSeed;
      st.commentSubject = window.getRandomThcsComment('monthly', 'mon_hoc', level, offset, activeGrade);
      st.commentCompetence = window.getRandomThcsComment('monthly', 'nang_luc', level, offset + 1, activeGrade);
      st.commentQuality = window.getRandomThcsComment('monthly', 'pham_chat', level, offset + 2, activeGrade);
      levelCounters[level]++;
    });
    return students.length;
  }

  function populateMonthlyFromDetected(res) {
    const scannedStudents = Array.isArray(res && res.students) ? res.students : [];
    const totalStudents = scannedStudents.length || (res && res.studentCount) || 0;
    if (totalStudents === 0) {
      monthlyStudents = [];
      previewCardMonthly.classList.add('hidden');
      previewBodyMonthly.innerHTML = '';
      return;
    }

    const activeGrade = (res && res.grade && ['6', '7', '8', '9'].includes(String(res.grade)))
      ? String(res.grade)
      : (selGradeMonthly ? selGradeMonthly.value : '6');

    if (selGradeMonthly && ['6', '7', '8', '9'].includes(activeGrade)) {
      selGradeMonthly.value = activeGrade;
    }

    monthlyStudents = [];
    for (let i = 0; i < totalStudents; i++) {
      const st = scannedStudents[i] || { stt: i + 1 };
      const detectedLevel = normalizeMonthlyLevel(st.rating) || getDefaultMixedMonthlyLevel(i);
      monthlyStudents.push({
        stt: st.stt || (i + 1),
        id: st.id || '',
        name: st.name || `Học sinh ${i + 1}`,
        rating: detectedLevel,
        commentSubject: '',
        commentCompetence: '',
        commentQuality: ''
      });
    }

    autoGenerateMonthlyComments(monthlyStudents, activeGrade);
    renderPreviewMonthly(monthlyStudents);
  }

  btnAutoFillMonthlyDirect.addEventListener('click', () => {
    if ((!monthlyStudents || monthlyStudents.length === 0) && detectedPageInfo && detectedPageInfo.studentCount > 0) {
      populateMonthlyFromDetected(detectedPageInfo);
    }

    if (!monthlyStudents || monthlyStudents.length === 0) {
      alert('Không tìm thấy học sinh nào trên trang Vnedu! Vui lòng mở đúng Sổ theo dõi chất lượng.');
      return;
    }

    startExecution('monthly', monthlyStudents, {
      fallbackToStt: chkFallbackStt ? chkFallbackStt.checked : true,
      autoSave: true,
      speed: selSpeed.value
    });
  });

  // ==========================================
  // 7. XỬ LÝ FILE EXCEL - GV BỘ MÔN
  // ==========================================
  fileInputSubject.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const buffer = await ExcelHelper.readFileAsync(file);
      const parsed = ExcelHelper.parseExcel(buffer, 'subject');
      excelStudentsSubject = parsed.students;

      fileNameSubject.textContent = `${file.name} (${parsed.total} HS)`;
      fileInfoSubject.classList.remove('hidden');

      // Tự động sinh nhận xét nếu cột nhận xét trong file trống
      const subjectKey = selSubjectSelect.value;
      const detectedGrade = (detectedPageInfo && detectedPageInfo.grade) || '';
      excelStudentsSubject.forEach((st, idx) => {
        if (!st.commentSubject) {
          let level = 'T';
          const score = parseFloat(st.score);
          if (!isNaN(score)) {
            if (score >= 8.0) level = 'T';
            else if (score >= 6.5) level = 'K';
            else if (score >= 5.0) level = 'D';
            else level = 'CD';
          }
          st.commentSubject = window.getRandomThcsComment('subject', subjectKey, level, idx, detectedGrade);
        }
      });

      renderPreviewSubject(excelStudentsSubject);
    } catch (err) {
      alert(`Lỗi đọc file Excel: ${err.message}`);
      fileInputSubject.value = '';
    }
  });

  btnRemoveFileSubject.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInputSubject.value = '';
    fileInfoSubject.classList.add('hidden');
    previewCardSubject.classList.add('hidden');
    excelStudentsSubject = [];
  });

  function renderPreviewSubject(students) {
    previewBodySubject.innerHTML = '';
    previewCountSubject.textContent = students.length;

    students.forEach((st) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${st.stt}</td>
        <td><strong>${st.name}</strong></td>
        <td><span style="font-weight: 600; color: #1e40af;">${st.score || st.rating || '--'}</span></td>
        <td style="color: #334155;">${st.commentSubject || '--'}</td>
      `;
      previewBodySubject.appendChild(tr);
    });

    previewCardSubject.classList.remove('hidden');
  }

  btnStartFillSubjectExcel.addEventListener('click', () => {
    if (!excelStudentsSubject || excelStudentsSubject.length === 0) {
      alert('Chưa có dữ liệu học sinh từ file Excel!');
      return;
    }
    startExecution('subject', excelStudentsSubject, {
      fallbackToStt: chkFallbackStt.checked,
      autoSave: chkAutoSave.checked,
      speed: selSpeed.value
    });
  });

  // ==========================================
  // 8. XỬ LÝ FILE EXCEL & BẢNG XEM TRƯỚC THÔNG MINH - NHẬN XÉT THÁNG (3 MỤC)
  // ==========================================
  fileInputMonthly.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const buffer = await ExcelHelper.readFileAsync(file);
      const parsed = ExcelHelper.parseExcel(buffer, 'monthly');
      isMonthlyExcelLoaded = true;
      monthlyStudents = parsed.students;

      fileNameMonthly.textContent = `${file.name} (${parsed.total} HS)`;
      fileInfoMonthly.classList.remove('hidden');

      const activeGrade = (selGradeMonthly && selGradeMonthly.value) || (detectedPageInfo && detectedPageInfo.grade) || '6';
      monthlyStudents.forEach((st, idx) => {
        const level = normalizeMonthlyLevel(st.rating) || getDefaultMixedMonthlyLevel(idx);
        st.rating = level;
        if (!st.commentSubject) {
          st.commentSubject = window.getRandomThcsComment('monthly', 'mon_hoc', level, idx, activeGrade);
        }
        if (!st.commentCompetence) {
          st.commentCompetence = window.getRandomThcsComment('monthly', 'nang_luc', level, idx + 1, activeGrade);
        }
        if (!st.commentQuality) {
          st.commentQuality = window.getRandomThcsComment('monthly', 'pham_chat', level, idx + 2, activeGrade);
        }
      });

      renderPreviewMonthly(monthlyStudents);
    } catch (err) {
      alert(`Lỗi đọc file Excel: ${err.message}`);
      fileInputMonthly.value = '';
    }
  });

  btnRemoveFileMonthly.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInputMonthly.value = '';
    fileInfoMonthly.classList.add('hidden');
    isMonthlyExcelLoaded = false;

    if (detectedPageInfo && detectedPageInfo.studentCount > 0) {
      populateMonthlyFromDetected(detectedPageInfo);
    } else {
      monthlyStudents = [];
      previewCardMonthly.classList.add('hidden');
      previewBodyMonthly.innerHTML = '';
    }
  });

  function renderPreviewMonthly(students) {
    previewBodyMonthly.innerHTML = '';
    previewCountMonthly.textContent = students.length;

    students.forEach((st, idx) => {
      st.rating = normalizeMonthlyLevel(st.rating) || 'T';
      const tr = document.createElement('tr');

      const tdStt = document.createElement('td');
      tdStt.className = 'col-stt';
      tdStt.textContent = st.stt || (idx + 1);

      const tdName = document.createElement('td');
      tdName.className = 'col-name';
      tdName.title = st.name || st.id || '';
      tdName.textContent = st.name || st.id || '';

      const tdRating = document.createElement('td');
      tdRating.className = 'col-rating';
      const sel = document.createElement('select');
      sel.className = `row-rating-select rating-${st.rating}`;
      sel.innerHTML = `
        <option value="T" ${st.rating === 'T' ? 'selected' : ''}>T</option>
        <option value="K" ${st.rating === 'K' ? 'selected' : ''}>K</option>
        <option value="D" ${st.rating === 'D' ? 'selected' : ''}>Đ</option>
        <option value="CD" ${st.rating === 'CD' ? 'selected' : ''}>CĐ</option>
      `;
      tdRating.appendChild(sel);

      const createEditableCell = (fieldKey) => {
        const td = document.createElement('td');
        td.className = 'col-comment';
        td.contentEditable = 'true';
        td.spellcheck = false;
        const val = st[fieldKey] || '';
        td.textContent = val;
        td.title = val || 'Bấm để nhập hoặc sửa nhận xét';

        td.addEventListener('input', () => {
          st[fieldKey] = td.textContent.trim();
        });
        td.addEventListener('blur', () => {
          const cleanText = td.textContent.trim();
          st[fieldKey] = cleanText;
          td.textContent = cleanText;
          td.title = cleanText || 'Bấm để nhập hoặc sửa nhận xét';
        });
        return td;
      };

      const tdSubject = createEditableCell('commentSubject');
      const tdCompetence = createEditableCell('commentCompetence');
      const tdQuality = createEditableCell('commentQuality');

      sel.addEventListener('change', (e) => {
        st.rating = e.target.value;
        sel.className = `row-rating-select rating-${st.rating}`;
        const activeGrade = selGradeMonthly ? selGradeMonthly.value : '6';
        generateSingleMonthlyRowComments(st, activeGrade, idx);
        tdSubject.textContent = st.commentSubject;
        tdSubject.title = st.commentSubject;
        tdCompetence.textContent = st.commentCompetence;
        tdCompetence.title = st.commentCompetence;
        tdQuality.textContent = st.commentQuality;
        tdQuality.title = st.commentQuality;
      });

      tr.appendChild(tdStt);
      tr.appendChild(tdName);
      tr.appendChild(tdRating);
      tr.appendChild(tdSubject);
      tr.appendChild(tdCompetence);
      tr.appendChild(tdQuality);
      previewBodyMonthly.appendChild(tr);
    });

    previewCardMonthly.classList.remove('hidden');
  }

  function applyQuickLevelToAllMonthly(mode) {
    if (!monthlyStudents || monthlyStudents.length === 0) return;
    monthlyStudents.forEach((st, idx) => {
      st.rating = mode === 'mixed' ? getDefaultMixedMonthlyLevel(idx) : mode;
    });
    const activeGrade = selGradeMonthly ? selGradeMonthly.value : '6';
    autoGenerateMonthlyComments(monthlyStudents, activeGrade);
    renderPreviewMonthly(monthlyStudents);
  }

  if (btnSetAllMonthlyT) {
    btnSetAllMonthlyT.addEventListener('click', () => applyQuickLevelToAllMonthly('T'));
  }
  if (btnSetAllMonthlyK) {
    btnSetAllMonthlyK.addEventListener('click', () => applyQuickLevelToAllMonthly('K'));
  }
  if (btnSetAllMonthlyD) {
    btnSetAllMonthlyD.addEventListener('click', () => applyQuickLevelToAllMonthly('D'));
  }
  if (btnSetAllMonthlyMixed) {
    btnSetAllMonthlyMixed.addEventListener('click', () => applyQuickLevelToAllMonthly('mixed'));
  }

  if (btnAutoGenerateCommentsMonthly) {
    btnAutoGenerateCommentsMonthly.addEventListener('click', () => {
      if (!monthlyStudents || monthlyStudents.length === 0) {
        alert('Chưa có danh sách học sinh! Vui lòng mở Sổ theo dõi chất lượng trên Vnedu hoặc nạp file Excel.');
        return;
      }

      const activeGrade = selGradeMonthly ? selGradeMonthly.value : '6';
      monthlyGenSeed += 1;
      autoGenerateMonthlyComments(monthlyStudents, activeGrade);
      renderPreviewMonthly(monthlyStudents);
      alert(`🎉 Đã tự động tạo nhận xét 3 mục cho Khối ${activeGrade} (${monthlyStudents.length} HS) theo mức từng em!\nThầy/cô có thể sửa trực tiếp trên bảng rồi bấm "Bắt đầu điền & tự động Lưu vào Vnedu".`);
    });
  }

  btnStartFillMonthlyExcel.addEventListener('click', () => {
    if (!monthlyStudents || monthlyStudents.length === 0) {
      alert('Chưa có dữ liệu học sinh để điền nhận xét tháng!');
      return;
    }
    startExecution('monthly', monthlyStudents, {
      fallbackToStt: chkFallbackStt.checked,
      autoSave: true,
      speed: selSpeed.value
    });
  });

  // ==========================================
  // 9. XUẤT FILE EXCEL MẪU CHO THCS
  // ==========================================
  function exportTemplateExcel(type) {
    if (!window.XLSX) {
      alert('Thư viện XLSX chưa sẵn sàng!');
      return;
    }

    let headers = [];
    let sampleData = [];
    let fileName = '';

    if (type === 'subject') {
      headers = ['STT', 'Mã học sinh', 'Họ và tên', 'Điểm số', 'Nhận xét môn học'];
      sampleData = [
        [1, '21006001', 'Nguyễn Hoàng An', 9.0, 'Nắm vững kiến thức trọng tâm, tư duy logic tốt, giải toán linh hoạt.'],
        [2, '21006002', 'Trần Thị Mai Anh', 7.5, 'Nắm chắc các kiến thức cơ bản của môn học, làm bài cẩn thận.'],
        [3, '21006003', 'Lê Văn Bình', 5.5, 'Nắm được các công thức cơ bản; cần rèn luyện thêm kĩ năng tính toán cẩn thận.']
      ];
      fileName = 'Mau_Nhan_Xet_Bo_Mon_THCS_TT22.xlsx';
    } else {
      headers = ['STT', 'Mã học sinh', 'Họ và tên', 'Môn học & HĐGD', 'Năng lực', 'Phẩm chất'];
      sampleData = [
        [
          1, '21006001', 'Nguyễn Hoàng An',
          'Trong tháng, nắm vững kiến thức trọng tâm các môn học, tiếp thu bài nhanh và hoàn thành xuất sắc bài kiểm tra.',
          'Năng lực tự chủ và tự học rất tốt; hợp tác tích cực với bạn trong các hoạt động nhóm.',
          'Lễ phép, trung thực, đoàn kết và chấp hành nghiêm túc nội quy trường lớp.'
        ],
        [
          2, '21006002', 'Trần Thị Mai Anh',
          'Nắm chắc kiến thức cơ bản của các môn học; làm bài tập đầy đủ và hoàn thành tốt nhiệm vụ được giao.',
          'Có khả năng tự học và làm việc nhóm khá tốt; biết trình bày ý kiến rõ ràng.',
          'Ngoan ngoãn, chăm chỉ học tập và hoàn thành tốt nhiệm vụ trực nhật được giao.'
        ]
      ];
      fileName = 'Mau_Nhan_Xet_Thang_THCS_TT22.xlsx';
    }

    const wsData = [headers, ...sampleData];
    const ws = window.XLSX.utils.aoa_to_sheet(wsData);
    const wb = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(wb, ws, 'DanhSach');
    window.XLSX.writeFile(wb, fileName);
  }

  btnDownloadTemplateSubject.addEventListener('click', () => exportTemplateExcel('subject'));
  btnDownloadTemplateMonthly.addEventListener('click', () => exportTemplateExcel('monthly'));

  // ==========================================
  // 10. ĐIỀU KHIỂN TIẾN TRÌNH THỰC THI (MODAL)
  // ==========================================
  function startExecution(role, students, options) {
    if (!activeTabId) {
      alert('Không tìm thấy tab Vnedu hợp lệ!');
      return;
    }

    // Mở modal
    progressModal.classList.remove('hidden');
    progressBarFill.style.width = '0%';
    progressPercent.textContent = '0%';
    progressCurrent.textContent = 'Đang chuẩn bị...';

    const action = role === 'subject'
      ? 'EXECUTE_FILL_SUBJECT'
      : (role === 'scores' ? 'EXECUTE_FILL_SCORES' : 'EXECUTE_FILL_MONTHLY');
    const payload = {
      action: action,
      studentsData: students,
      options: options
    };
    const msgCallback = (res) => {
      progressModal.classList.add('hidden');
      if (chrome.runtime.lastError) {
        alert(`Lỗi thực thi: ${chrome.runtime.lastError.message}`);
        return;
      }
      if (res && res.success) {
        const r = res.result;
        if (role === 'scores') {
          if (r.successCount > 0 || (r.filledCellsCount && r.filledCellsCount > 0)) {
            alert(`🎉 Đã đưa điểm lên Vnedu thành công: ${r.successCount}/${r.total} học sinh (${r.filledCellsCount || 0} ô điểm).\n\n👉 Vui lòng kiểm tra lại các cột điểm và tự bấm nút "Lưu" trên Vnedu.`);
          } else {
            const cm = r.debugColMap ? JSON.stringify(r.debugColMap) : 'không rõ';
            alert(`⚠️ Chưa điền được ô điểm nào lên Vnedu!\n\nNguyên nhân thường gặp:\n1. Trên Vnedu đang mở kỳ chưa phân công giảng dạy hoặc ô điểm đã bị khóa.\n2. Bảng điểm chưa mở đúng chế độ nhập điểm.\n\n(Thông tin cột dò được: ${cm})`);
          }
        } else if (role === 'monthly') {
          alert(`🎉 Hoàn thành nhận xét tháng!\n- Đã điền đủ 3 mục và tự động Lưu: ${r.successCount}/${r.total} học sinh.`);
        } else if (options && options.autoSave) {
          alert(`🎉 Hoàn thành xuất sắc!\n- Đã điền thành công: ${r.successCount}/${r.total} học sinh.`);
        } else {
          alert(`🎉 Đã điền nhận xét thành công: ${r.successCount}/${r.total} học sinh.\n\n👉 Vui lòng đọc lại, chỉnh sửa (nếu cần) và tự bấm nút "Lưu" trên Vnedu.`);
        }
      } else {
        alert(`Không thể hoàn thành: ${res?.error || 'Lỗi không xác định'}`);
      }
    };

    if (typeof activeFrameId === 'number') {
      chrome.tabs.sendMessage(activeTabId, payload, { frameId: activeFrameId }, msgCallback);
    } else {
      chrome.tabs.sendMessage(activeTabId, payload, msgCallback);
    }
  }

  // Lắng nghe cập nhật tiến trình từ content script
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === 'FILL_PROGRESS' && msg.data) {
      const { current, total, studentName } = msg.data;
      const pct = Math.round((current / total) * 100);
      progressBarFill.style.width = `${pct}%`;
      progressPercent.textContent = `${pct}%`;
      progressCurrent.textContent = `Đang điền: ${studentName || `HS ${current}/${total}`}`;
    }
  });

  btnAbortProgress.addEventListener('click', () => {
    if (activeTabId) {
      if (typeof activeFrameId === 'number') {
        chrome.tabs.sendMessage(activeTabId, { action: 'ABORT_FILL' }, { frameId: activeFrameId });
      } else {
        chrome.tabs.sendMessage(activeTabId, { action: 'ABORT_FILL' });
      }
    }
    progressModal.classList.add('hidden');
  });

  // ==========================================
  // 11. HIỂN THỊ KHO MẪU NHẬN XÉT THCS
  // ==========================================
  function renderTemplatesList() {
    templatesList.innerHTML = '';
    const cat = selBankCategory.value; // 'subject' hoặc 'homeroom'
    const grade = selBankGrade ? selBankGrade.value : '';
    const subCat = selBankSubCategory.value;
    let level = selBankLevel.value;

    const bank = window.COMMENTS_BANK_THCS;
    let list = [];

    const collectFromObj = (obj) => {
      if (!obj) return [];
      const effectiveLevel = (cat === 'subject' && !obj[level] && (level === 'T' || level === 'K') && obj.D)
        ? 'D'
        : level;

      if (grade && obj.byGrade && obj.byGrade[grade]) {
        const gradeItems = obj.byGrade[grade][effectiveLevel] || [];
        const baseItems = obj[effectiveLevel] || [];
        return [...gradeItems, ...baseItems];
      }

      const allItems = [...(obj[effectiveLevel] || [])];
      if (!grade && obj.byGrade) {
        ['6', '7', '8', '9'].forEach(g => {
          const gList = obj.byGrade[g] && obj.byGrade[g][effectiveLevel];
          if (Array.isArray(gList)) {
            gList.forEach(txt => allItems.push(`[Khối ${g}] ${txt}`));
          }
        });
      }
      return allItems;
    };

    if (cat === 'subject' && bank.subject[subCat]) {
      list = collectFromObj(bank.subject[subCat]);
    } else if (cat === 'monthly' && bank.monthly && bank.monthly[subCat]) {
      list = collectFromObj(bank.monthly[subCat]);
    }

    if (!list || list.length === 0) {
      templatesList.innerHTML = '<div style="text-align: center; color: #94a3b8; padding: 20px;">Không có mẫu câu phù hợp cho bộ lọc này.</div>';
      return;
    }

    list.forEach((rawText, i) => {
      const cleanCopyText = rawText.replace(/^\[Khối [6-9]\]\s*/, '');
      const item = document.createElement('div');
      item.className = 'template-card-item';
      item.innerHTML = `
        <div class="template-text-box">${i + 1}. ${rawText}</div>
        <button class="btn-copy-tpl" data-text="${encodeURIComponent(cleanCopyText)}">📋 Chép</button>
      `;
      templatesList.appendChild(item);
    });

    // Sự kiện nút Chép
    templatesList.querySelectorAll('.btn-copy-tpl').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = decodeURIComponent(btn.getAttribute('data-text'));
        navigator.clipboard.writeText(t).then(() => {
          btn.textContent = '✓ Đã chép!';
          setTimeout(() => { btn.textContent = '📋 Chép'; }, 1500);
        });
      });
    });
  }

  // Thay đổi danh mục cha -> Cập nhật danh mục con
  selBankCategory.addEventListener('change', () => {
    const isSubject = selBankCategory.value === 'subject';
    selBankSubCategory.innerHTML = '';

    if (isSubject) {
      const subjects = [
        { val: 'toan', text: 'Môn Toán' },
        { val: 'ngu_van', text: 'Môn Ngữ văn' },
        { val: 'tieng_anh', text: 'Tiếng Anh' },
        { val: 'khtn', text: 'Khoa học tự nhiên' },
        { val: 'lich_su_dia_ly', text: 'Lịch sử - Địa lí' },
        { val: 'gdcd', text: 'GDCD' },
        { val: 'tin_hoc', text: 'Tin học' },
        { val: 'cong_nghe', text: 'Công nghệ' },
        { val: 'gdtc', text: 'GD thể chất (Đ/CĐ)' },
        { val: 'nghe_thuat_am_nhac', text: 'Âm nhạc (Đ/CĐ)' },
        { val: 'nghe_thuat_my_thuat', text: 'Mĩ thuật (Đ/CĐ)' },
        { val: 'hdtn_hn', text: 'HĐTN, hướng nghiệp' },
        { val: 'gddp', text: 'GD địa phương (Đ/CĐ)' },
        { val: 'chung_diem', text: 'Chung theo mức điểm' }
      ];
      subjects.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.val;
        opt.textContent = s.text;
        selBankSubCategory.appendChild(opt);
      });

      selBankLevel.innerHTML = `
        <option value="T">Giỏi / Tốt (8-10đ)</option>
        <option value="K">Khá (6.5-7.9đ)</option>
        <option value="D">Đạt / TB (5.0-6.4đ)</option>
        <option value="CD">Chưa đạt (<5.0đ)</option>
      `;
    } else {
      selBankSubCategory.innerHTML = `
        <option value="mon_hoc">Môn học &amp; HĐGD</option>
        <option value="nang_luc">Năng lực</option>
        <option value="pham_chat">Phẩm chất</option>
      `;
      selBankLevel.innerHTML = `
        <option value="T">Mức Tốt / Tích cực</option>
        <option value="K">Mức Khá</option>
        <option value="D">Mức Đạt / Cần cố gắng</option>
        <option value="CD">Mức Chưa đạt (CĐ)</option>
      `;
    }

    renderTemplatesList();
  });

  if (selBankGrade) selBankGrade.addEventListener('change', renderTemplatesList);
  selBankSubCategory.addEventListener('change', renderTemplatesList);
  selBankLevel.addEventListener('change', renderTemplatesList);

  // ==========================================
  // 12. NHẬP ĐIỂM TỪ ẢNH CHỤP VIẾT TAY (GEMINI VISION AI)
  // ==========================================
  function updateApiKeyUi(keyVal) {
    geminiApiKey = (keyVal || '').trim();
    if (!apiKeyStatusBadge || !txtGeminiApiKey) return;
    txtGeminiApiKey.value = geminiApiKey;
    if (geminiApiKey) {
      apiKeyStatusBadge.textContent = 'Đã lưu Key';
      apiKeyStatusBadge.className = 'api-key-status ready';
    } else {
      apiKeyStatusBadge.textContent = 'Chưa có Key';
      apiKeyStatusBadge.className = 'api-key-status missing';
    }
    updateAnalyzeButtonState();
  }

  function updateAnalyzeButtonState() {
    if (!btnAnalyzeScoreImages) return;
    btnAnalyzeScoreImages.disabled = !(ocrImagePayloads.length > 0 && geminiApiKey);
  }

  function loadStoredApiKey() {
    if (!chrome.storage || !chrome.storage.local) return;
    chrome.storage.local.get(['vnedu_thcs_gemini_api_key'], (res) => {
      updateApiKeyUi(res && res.vnedu_thcs_gemini_api_key ? res.vnedu_thcs_gemini_api_key : '');
    });
  }

  if (btnSaveApiKey) {
    btnSaveApiKey.addEventListener('click', () => {
      const val = (txtGeminiApiKey.value || '').trim();
      if (!val) {
        alert('Vui lòng dán Gemini API Key hợp lệ trước khi lưu!');
        return;
      }
      chrome.storage.local.set({ vnedu_thcs_gemini_api_key: val }, () => {
        updateApiKeyUi(val);
        alert('Đã lưu Gemini API Key trên máy của bạn.');
      });
    });
  }

  if (btnRescanScoreOcr) {
    btnRescanScoreOcr.addEventListener('click', scanVneduPage);
  }

  function renderScoreImageThumbs() {
    if (!scoreImageThumbs) return;
    scoreImageThumbs.innerHTML = '';
    if (ocrImagePayloads.length === 0) {
      scoreImageThumbs.classList.add('hidden');
      if (btnClearScoreImages) btnClearScoreImages.classList.add('hidden');
      updateAnalyzeButtonState();
      return;
    }

    scoreImageThumbs.classList.remove('hidden');
    if (btnClearScoreImages) btnClearScoreImages.classList.remove('hidden');

    ocrImagePayloads.forEach((img, idx) => {
      const box = document.createElement('div');
      box.className = 'thumb-item';
      box.title = img.name;
      box.innerHTML = `
        <img src="${img.previewUrl}" alt="${img.name}">
        <button class="thumb-remove" data-idx="${idx}" title="Xóa ảnh này">✕</button>
      `;
      scoreImageThumbs.appendChild(box);
    });

    scoreImageThumbs.querySelectorAll('.thumb-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        ocrImagePayloads.splice(idx, 1);
        renderScoreImageThumbs();
      });
    });

    updateAnalyzeButtonState();
  }

  if (fileInputScoreImages) {
    fileInputScoreImages.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;
      try {
        for (const f of files) {
          const payload = await window.ScoreOcrHelper.fileToImagePayload(f);
          ocrImagePayloads.push(payload);
        }
        renderScoreImageThumbs();
      } catch (err) {
        alert(`Lỗi đọc ảnh: ${err.message}`);
      } finally {
        fileInputScoreImages.value = '';
      }
    });
  }

  if (btnClearScoreImages) {
    btnClearScoreImages.addEventListener('click', () => {
      ocrImagePayloads = [];
      renderScoreImageThumbs();
    });
  }

  function updateScoreOcrSummary() {
    if (!scoreOcrSummary) return;
    let uncertainCount = 0;
    let filledRows = 0;

    ocrScoreRows.forEach(r => {
      const cols = window.ScoreOcrHelper.SCORE_COLUMNS;
      if (cols.some(c => r[c] !== '')) filledRows++;
      uncertainCount += Object.keys(r.uncertain || {}).length;
    });

    if (uncertainCount > 0) {
      scoreOcrSummary.className = 'score-alert-banner has-warning';
      scoreOcrSummary.textContent = `Đã đọc ${filledRows}/${ocrScoreRows.length} HS • ⚠ Có ${uncertainCount} ô điểm dễ nhầm lẫn được tô đỏ cần kiểm tra lại!`;
    } else {
      scoreOcrSummary.className = 'score-alert-banner all-ok';
      scoreOcrSummary.textContent = `✓ Đã nhận diện ${filledRows}/${ocrScoreRows.length} HS • Tất cả con điểm đều rõ ràng, hợp lệ.`;
    }
  }

  function renderScoreOcrPreview() {
    if (!scorePreviewBody || !scorePreviewCard) return;
    scorePreviewBody.innerHTML = '';
    const cols = window.ScoreOcrHelper.SCORE_COLUMNS;

    ocrScoreRows.forEach((row, rowIdx) => {
      const tr = document.createElement('tr');
      const cellsHtml = cols.map(col => {
        const val = row[col] || '';
        const reason = row.uncertain && row.uncertain[col] ? row.uncertain[col] : '';
        const cls = reason ? 'score-cell-input score-uncertain' : 'score-cell-input';
        const titleAttr = reason ? `title="Cần kiểm tra: ${reason.replace(/"/g, '&quot;')}"` : '';
        return `<td><input type="text" class="${cls}" data-row="${rowIdx}" data-col="${col}" value="${val}" ${titleAttr}></td>`;
      }).join('');

      tr.innerHTML = `
        <td>${row.stt}</td>
        <td class="name-col" title="${row.name}"><strong>${row.name || '--'}</strong></td>
        ${cellsHtml}
      `;
      scorePreviewBody.appendChild(tr);
    });

    scorePreviewBody.querySelectorAll('.score-cell-input').forEach(inp => {
      inp.addEventListener('input', () => {
        const rIdx = parseInt(inp.getAttribute('data-row'), 10);
        const col = inp.getAttribute('data-col');
        const row = ocrScoreRows[rIdx];
        if (!row) return;

        const check = window.ScoreOcrHelper.validateAndNormalizeScore(inp.value);
        row[col] = check.value;

        if (!check.valid) {
          row.uncertain[col] = check.reason;
          inp.classList.add('score-uncertain');
          inp.title = `Cần kiểm tra: ${check.reason}`;
        } else {
          delete row.uncertain[col];
          inp.classList.remove('score-uncertain');
          inp.removeAttribute('title');
        }
        updateScoreOcrSummary();
      });
    });

    updateScoreOcrSummary();
    scorePreviewCard.classList.remove('hidden');
  }

  if (btnAnalyzeScoreImages) {
    btnAnalyzeScoreImages.addEventListener('click', async () => {
      if (!geminiApiKey) {
        alert('Vui lòng nhập và lưu Gemini API Key trước!');
        return;
      }
      if (ocrImagePayloads.length === 0) {
        alert('Vui lòng tải lên ít nhất 1 ảnh chụp bảng điểm!');
        return;
      }

      const originalText = btnAnalyzeScoreImages.textContent;
      btnAnalyzeScoreImages.disabled = true;
      btnAnalyzeScoreImages.textContent = '⏳ Đang đọc điểm viết tay bằng AI...';

      try {
        const vneduStudents = (detectedPageInfo && Array.isArray(detectedPageInfo.students))
          ? detectedPageInfo.students
          : [];
        const result = await window.ScoreOcrHelper.recognizeScoresFromImages(
          geminiApiKey,
          ocrImagePayloads,
          vneduStudents,
          (statusMsg) => {
            btnAnalyzeScoreImages.textContent = statusMsg;
          }
        );
        ocrScoreRows = result.rows;
        renderScoreOcrPreview();
      } catch (err) {
        alert(`Không thể nhận diện ảnh: ${err.message}`);
      } finally {
        btnAnalyzeScoreImages.textContent = originalText;
        updateAnalyzeButtonState();
      }
    });
  }

  if (btnConfirmAllUncertain) {
    btnConfirmAllUncertain.addEventListener('click', () => {
      ocrScoreRows.forEach(row => {
        window.ScoreOcrHelper.SCORE_COLUMNS.forEach(col => {
          const check = window.ScoreOcrHelper.validateAndNormalizeScore(row[col]);
          if (check.valid && row.uncertain && row.uncertain[col]) {
            delete row.uncertain[col];
          }
        });
      });
      renderScoreOcrPreview();
    });
  }

  if (btnStartFillScores) {
    btnStartFillScores.addEventListener('click', () => {
      if (!ocrScoreRows || ocrScoreRows.length === 0) {
        alert('Chưa có dữ liệu điểm từ ảnh để đưa lên Vnedu!');
        return;
      }

      const selectedCols = Array.from(document.querySelectorAll('.chk-score-col:checked')).map(c => c.value);
      if (selectedCols.length === 0) {
        alert('Vui lòng chọn ít nhất 1 cột điểm (TX1..TX4, ĐĐGgk, ĐĐGck) để đưa lên Vnedu!');
        return;
      }

      let invalidCount = 0;
      let warningCount = 0;
      ocrScoreRows.forEach(r => {
        selectedCols.forEach(col => {
          const check = window.ScoreOcrHelper.validateAndNormalizeScore(r[col]);
          if (!check.valid) invalidCount++;
          else if (r.uncertain && r.uncertain[col]) warningCount++;
        });
      });

      if (invalidCount > 0) {
        alert(`Hiện còn ${invalidCount} ô điểm không hợp lệ (ngoài thang 0 - 10 hoặc sai định dạng) đang tô đỏ. Vui lòng sửa trước khi đưa lên Vnedu!`);
        return;
      }

      if (warningCount > 0) {
        const ok = confirm(`Vẫn còn ${warningCount} ô điểm nghi ngờ (tô đỏ) chưa xác nhận.\nBạn có chắc chắn muốn tiếp tục đưa điểm lên Vnedu không?`);
        if (!ok) return;
      }

      startExecution('scores', ocrScoreRows, {
        columns: selectedCols,
        fallbackToStt: true,
        autoSave: false,
        speed: selSpeed.value
      });
    });
  }

  // ==========================================
  // KHỞI ĐỘNG
  // ==========================================
  loadStoredApiKey();
  initConnection();
  renderTemplatesList();
});
