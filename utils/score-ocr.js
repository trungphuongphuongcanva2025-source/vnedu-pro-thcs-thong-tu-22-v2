/**
 * utils/score-ocr.js
 * Trợ lý nhận diện bảng điểm viết tay từ ảnh chụp (qua Google Gemini Vision API)
 * Tự động chuẩn hóa điểm số và đánh dấu đỏ các con số dễ nhầm lẫn để giáo viên kiểm tra.
 */

const ScoreOcrHelper = {
  SCORE_COLUMNS: ['tx1', 'tx2', 'tx3', 'tx4', 'ddggk', 'ddgck'],

  /**
   * Đọc và nén nhẹ ảnh qua Canvas để gửi API nhanh nhưng vẫn giữ rõ nét chữ viết tay.
   */
  async fileToImagePayload(file, maxWidth = 1800, quality = 0.9) {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => reject(new Error(`Không thể đọc tệp ảnh: ${file.name}`));
      reader.readAsDataURL(file);
    });

    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error(`Tệp ảnh không hợp lệ: ${file.name}`));
      image.src = dataUrl;
    });

    let targetW = img.width;
    let targetH = img.height;
    if (targetW > maxWidth) {
      targetH = Math.round((targetH * maxWidth) / targetW);
      targetW = maxWidth;
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const compressedUrl = canvas.toDataURL('image/jpeg', quality);
    const base64Data = compressedUrl.split(',')[1];
    return {
      name: file.name,
      previewUrl: compressedUrl,
      mimeType: 'image/jpeg',
      base64: base64Data
    };
  },

  /**
   * Chuẩn hóa chuỗi điểm số (hỗ trợ dấu phẩy hoặc dấu chấm) và kiểm tra tính hợp lệ (0 - 10).
   */
  validateAndNormalizeScore(rawVal) {
    if (rawVal === null || rawVal === undefined) {
      return { value: '', valid: true, reason: '' };
    }
    const str = String(rawVal).trim();
    if (!str || str === '-' || str === '--') {
      return { value: '', valid: true, reason: '' };
    }

    const normalized = str.replace(/,/g, '.').replace(/\s+/g, '');
    if (!/^\d+([.]\d+)?$/.test(normalized)) {
      return { value: str, valid: false, reason: 'Không phải số hợp lệ' };
    }

    const num = parseFloat(normalized);
    if (isNaN(num) || num < 0 || num > 10) {
      return { value: normalized, valid: false, reason: 'Điểm nằm ngoài thang 0 - 10 (có thể thiếu dấu chấm)' };
    }

    const decimalPart = normalized.split('.')[1] || '';
    if (decimalPart.length > 2) {
      return { value: normalized, valid: false, reason: 'Nhiều chữ số thập phân bất thường' };
    }

    return { value: normalized, valid: true, reason: '' };
  },

  buildPrompt(vneduStudents) {
    const studentListText = (vneduStudents || []).length > 0
      ? vneduStudents.map(s => `${s.stt}. [${s.id || ''}] ${s.name}`).join('\n')
      : '(Chưa có sẵn danh sách từ VnEdu, hãy đọc STT và Họ tên trực tiếp trên ảnh)';

    return `Bạn là chuyên gia OCR đọc bảng điểm viết tay của giáo viên Việt Nam (bảng điểm xuất từ hệ thống VnEdu gồm các cột: STT, Mã HS, Họ và tên, Ngày sinh, ĐĐGtx gồm TX1, TX2, TX3, TX4, ĐĐGgk, ĐĐGck).

NHIỆM VỤ:
1. Đọc chính xác các con điểm viết tay từ ảnh chụp (có thể có 1 hoặc nhiều trang nối tiếp nhau).
2. Đối chiếu từng dòng trên ảnh với danh sách học sinh VnEdu bên dưới để trả về đúng STT, Mã HS, Họ tên và điểm ở 6 cột: "tx1", "tx2", "tx3", "tx4", "ddggk", "ddgck".
3. Ô nào trên giấy để trống (không viết điểm) thì trả về chuỗi rỗng "". KHÔNG tự bịa số hoặc dồn cột trái sang cột phải khi có ô trống.
4. Dùng dấu chấm "." cho số thập phân (ví dụ 7,5 -> "7.5", 9,8 -> "9.8").
5. QUAN TRỌNG - CẢNH BÁO SỐ DỄ NHẦM LẪN ("uncertain"):
   Nếu bất kỳ ô điểm nào có một trong các dấu hiệu sau, BẮT BUỘC ghi tên cột và lý do ngắn gọn vào object "uncertain" của dòng đó:
   - Nét chữ viết tay dễ nhầm lẫn giữa các cặp số (ví dụ: 1 và 7, 3 và 8, 5 và 6, 4 và 9, 0 và 6/8, 2 và 7).
   - Số bị gạch xóa, viết đè, sửa lại, nét mờ, nhòe hoặc bị che khuất.
   - Dấu phẩy/chấm thập phân không rõ ràng (ví dụ nhìn giống 75 hoặc 7.5).
   - Có dấu hiệu nghi ngờ lệch dòng hoặc lệch cột.

DANH SÁCH HỌC SINH TRÊN VNEDU:
${studentListText}

ĐỊNH DẠNG JSON BẮT BUỘC TRẢ VỀ (chỉ trả về JSON hợp lệ):
{
  "rows": [
    {
      "stt": 1,
      "id": "2605964341",
      "name": "Đồng Lê Quỳnh Anh",
      "tx1": "8",
      "tx2": "10",
      "tx3": "",
      "tx4": "",
      "ddggk": "7.5",
      "ddgck": "",
      "uncertain": {
        "ddggk": "Dấu thập phân mờ hoặc nét viết tay dễ nhầm"
      }
    }
  ]
}`;
  },

  async callGeminiEndpoint(modelName, apiKey, parts) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      const err = new Error(`Gemini API lỗi (${response.status}): ${errBody.slice(0, 220)}`);
      err.status = response.status;
      throw err;
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!text) {
      throw new Error('AI không trả về dữ liệu văn bản.');
    }

    const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    return JSON.parse(cleaned);
  },

  /**
   * Gửi danh sách ảnh lên Gemini Vision API để trích xuất điểm và ghép vào danh sách VnEdu.
   * Tự động thử lại và chuyển model dự phòng nếu gặp lỗi quá tải tạm thời (503/429/500).
   */
  async recognizeScoresFromImages(apiKey, imagePayloads, vneduStudents = [], onStatus = null) {
    if (!apiKey || !apiKey.trim()) {
      throw new Error('Vui lòng nhập và lưu Gemini API Key trước khi nhận diện ảnh!');
    }
    if (!imagePayloads || imagePayloads.length === 0) {
      throw new Error('Vui lòng chọn ít nhất 1 ảnh chụp bảng điểm!');
    }

    const parts = [{ text: this.buildPrompt(vneduStudents) }];
    imagePayloads.forEach(img => {
      parts.push({
        inline_data: {
          mime_type: img.mimeType,
          data: img.base64
        }
      });
    });

    const modelsToTry = [
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
      'gemini-2.0-flash',
      'gemini-2.5-flash'
    ];

    let parsedJson = null;
    let lastError = null;

    for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
      const modelName = modelsToTry[attempt];
      try {
        if (attempt > 0 && typeof onStatus === 'function') {
          onStatus(`⏳ Máy chủ AI đang bận, tự thử lại (${attempt + 1}/${modelsToTry.length})...`);
        }
        parsedJson = await this.callGeminiEndpoint(modelName, apiKey.trim(), parts);
        break;
      } catch (err) {
        lastError = err;
        const retryable = !err.status || [400, 404, 429, 500, 502, 503, 504].includes(err.status);
        // Nếu lỗi API Key sai (401/403), dừng ngay để báo người dùng
        if (!retryable) {
          throw err;
        }
        if (attempt < modelsToTry.length - 1) {
          await new Promise(r => setTimeout(r, 700 + attempt * 400));
        }
      }
    }

    if (!parsedJson) {
      throw lastError || new Error('Không kết nối được tới máy chủ Gemini AI.');
    }

    const aiRows = Array.isArray(parsedJson?.rows) ? parsedJson.rows : [];
    if (aiRows.length === 0) {
      throw new Error('Không đọc được dòng học sinh nào từ ảnh. Vui lòng kiểm tra ảnh chụp rõ nét và đủ ánh sáng.');
    }

    return this.mergeAndValidateRows(aiRows, vneduStudents);
  },

  /**
   * Ghép kết quả AI với danh sách VnEdu hiện có và kiểm tra toàn bộ các ô điểm nghi ngờ.
   */
  mergeAndValidateRows(aiRows, vneduStudents) {
    const finalRows = [];
    const usedAiIndices = new Set();

    const processRowData = (baseStudent, aiRow) => {
      const row = {
        stt: baseStudent ? baseStudent.stt : (aiRow.stt || finalRows.length + 1),
        id: (baseStudent && baseStudent.id) || aiRow.id || '',
        name: (baseStudent && baseStudent.name) || aiRow.name || '',
        tx1: '',
        tx2: '',
        tx3: '',
        tx4: '',
        ddggk: '',
        ddgck: '',
        uncertain: {}
      };

      const aiUncertain = (aiRow && typeof aiRow.uncertain === 'object' && aiRow.uncertain) ? aiRow.uncertain : {};

      this.SCORE_COLUMNS.forEach(col => {
        const raw = aiRow ? aiRow[col] : '';
        const check = this.validateAndNormalizeScore(raw);
        row[col] = check.value;

        if (!check.valid) {
          row.uncertain[col] = check.reason;
        } else if (aiUncertain[col]) {
          row.uncertain[col] = String(aiUncertain[col]);
        }
      });

      return row;
    };

    if (vneduStudents && vneduStudents.length > 0) {
      vneduStudents.forEach(vSt => {
        let matchedAi = null;
        for (let i = 0; i < aiRows.length; i++) {
          if (usedAiIndices.has(i)) continue;
          const ai = aiRows[i];
          const aiObj = { stt: ai.stt, id: ai.id, name: ai.name };
          if (window.Matcher && window.Matcher.match(vSt, aiObj, { fallbackToStt: true })) {
            matchedAi = ai;
            usedAiIndices.add(i);
            break;
          }
        }
        finalRows.push(processRowData(vSt, matchedAi));
      });
    } else {
      aiRows.forEach(ai => {
        finalRows.push(processRowData(null, ai));
      });
    }

    let uncertainCount = 0;
    let filledRowsCount = 0;
    finalRows.forEach(r => {
      const hasAnyScore = this.SCORE_COLUMNS.some(col => r[col] !== '');
      if (hasAnyScore) filledRowsCount++;
      uncertainCount += Object.keys(r.uncertain).length;
    });

    return {
      rows: finalRows,
      total: finalRows.length,
      filledRowsCount,
      uncertainCount
    };
  }
};

if (typeof window !== 'undefined') {
  window.ScoreOcrHelper = ScoreOcrHelper;
}
