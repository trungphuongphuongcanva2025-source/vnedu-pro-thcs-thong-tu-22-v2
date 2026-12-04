/**
 * background.js
 * Service Worker cho Vnedu Pro THCS Chrome Extension (Manifest V3)
 * Chuẩn Thông tư 22/2021/TT-BGDĐT
 */

chrome.runtime.onInstalled.addListener((details) => {
  console.log('[Vnedu Pro THCS] Tiện ích đã được cài đặt:', details.reason);

  // Khởi tạo mẫu nhận xét THCS mặc định nếu chưa có trong storage
  chrome.storage.local.get(['vnedu_thcs_templates'], (result) => {
    if (!result.vnedu_thcs_templates) {
      const defaultTemplates = {
        subject_grade: [
          { id: 'sg1', title: 'Giỏi / Tốt (8.0 - 10.0)', text: 'Nắm vững kiến thức trọng tâm, tư duy logic tốt, hoàn thành xuất sắc các bài tập vận dụng; tích cực xây dựng bài học.' },
          { id: 'sg2', title: 'Khá (6.5 - 7.9)', text: 'Nắm chắc kiến thức cơ bản của môn học, làm bài cẩn thận; cần rèn luyện thêm kĩ năng làm các câu hỏi nâng cao.' },
          { id: 'sg3', title: 'Đạt / TB (5.0 - 6.4)', text: 'Nắm được các kiến thức cơ bản; cần chú ý tập trung nghe giảng, tích cực ôn tập để nâng cao kết quả học tập.' },
          { id: 'sg4', title: 'Chưa đạt (< 5.0)', text: 'Kiến thức chưa vững, kĩ năng làm bài còn hạn chế; cần chăm chỉ học bài và tăng cường tự học, trao đổi với thầy cô.' }
        ],
        subject_eval: [
          { id: 'se1', title: 'Môn nhận xét - Đạt (Tốt/Tích cực)', text: 'Tích cực tham gia các hoạt động học tập và thực hành; hoàn thành tốt các yêu cầu cần đạt của môn học.' },
          { id: 'se2', title: 'Môn nhận xét - Đạt (Hoàn thành)', text: 'Hoàn thành các nội dung và bài tập thực hành theo yêu cầu; cần chủ động sáng tạo hơn trong các giờ học.' },
          { id: 'se3', title: 'Môn nhận xét - Chưa đạt', text: 'Chưa hoàn thành đầy đủ nhiệm vụ học tập trên lớp; cần tích cực tham gia các hoạt động thực hành, trải nghiệm.' }
        ],
        homeroom_conduct: [
          { id: 'hc1', title: 'Rèn luyện - Tốt', text: 'Chấp hành nghiêm túc nội quy nhà trường; lễ phép, trung thực, có tinh thần trách nhiệm cao và tích cực tham gia phong trào tập thể.' },
          { id: 'hc2', title: 'Rèn luyện - Khá', text: 'Thực hiện tốt nội quy trường lớp, kính thầy mến bạn; có ý thức kỷ luật tốt, tích cực trong các hoạt động của lớp.' },
          { id: 'hc3', title: 'Rèn luyện - Đạt', text: 'Chấp hành nội quy nhà trường; cần năng nổ, tích cực hơn trong các hoạt động tập thể và rèn luyện kỹ năng tự quản.' },
          { id: 'hc4', title: 'Rèn luyện - Chưa đạt', text: 'Còn vi phạm một số nội quy trường lớp; cần rèn luyện ý thức tổ chức kỷ luật và nỗ lực tu dưỡng đạo đức.' }
        ],
        homeroom_report: [
          { id: 'hr1', title: 'Học bạ / Sổ liên lạc - Tốt', text: 'Học lực giỏi, rèn luyện tốt; có tinh thần tự giác cao, tư duy nhanh nhạy, xứng đáng là tấm gương sáng của lớp.' },
          { id: 'hr2', title: 'Học bạ / Sổ liên lạc - Khá', text: 'Ngoan ngoãn, chăm chỉ, hoàn thành tốt nhiệm vụ học tập và rèn luyện; có ý thức vươn lên trong học tập.' },
          { id: 'hr3', title: 'Học bạ / Sổ liên lạc - Đạt', text: 'Có tiến bộ trong học tập và rèn luyện; cần chủ động, tập trung hơn trong giờ học để đạt kết quả cao hơn.' },
          { id: 'hr4', title: 'Học bạ / Sổ liên lạc - Cần cố gắng', text: 'Cần nỗ lực nhiều hơn trong học tập và rèn luyện nền nếp; gia đình cần phối hợp chặt chẽ cùng giáo viên.' }
        ]
      };

      chrome.storage.local.set({ vnedu_thcs_templates: defaultTemplates }, () => {
        console.log('[Vnedu Pro THCS] Đã nạp bộ mẫu nhận xét mặc định Thông tư 22.');
      });
    }
  });
});

// Lắng nghe tin nhắn cập nhật trạng thái
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'UPDATE_BADGE') {
    try {
      const badgeDetails = { text: request.text || '' };
      if (sender.tab && typeof sender.tab.id === 'number') {
        badgeDetails.tabId = sender.tab.id;
      }
      chrome.action.setBadgeText(badgeDetails);
      if (request.text) {
        chrome.action.setBadgeBackgroundColor({ color: request.color || '#2b6cb0' });
      }
    } catch (e) {
      console.warn('[Vnedu Pro THCS] Không thể cập nhật badge:', e);
    }
    sendResponse({ status: 'ok' });
    return true;
  }
  return true;
});
