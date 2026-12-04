# Vnedu Pro THCS – Tiện ích nhập nhận xét hàng loạt (Thông tư 22/2021/TT-BGDĐT)

**Vnedu Pro THCS** là tiện ích mở rộng (Chrome Extension) chuyên biệt dành cho **Giáo viên Trung học cơ sở (THCS)** trên hệ thống quản lý giáo dục Vnedu của VNPT. Tiện ích được thiết kế theo đúng quy định chuẩn của **Thông tư 22/2021/TT-BGDĐT** và **Chương trình Giáo dục phổ thông 2018**, tích hợp toàn diện 2 phân hệ:

1. **Giáo viên Bộ môn (GVBM):** Nhập nhận xét định kỳ (Giữa kỳ, Cuối kỳ) và nhận xét môn học cho cả môn tính điểm kết hợp nhận xét (*Toán, Ngữ văn, Tiếng Anh, KHTN, Lịch sử & Địa lí, GDCD, Tin học, Công nghệ*) và môn đánh giá bằng nhận xét (*GDTC, Nghệ thuật: Âm nhạc - Mĩ thuật, HĐTN-HN, Nội dung GD địa phương*).
2. **Giáo viên Chủ nhiệm (GVCN):** Đánh giá Kết quả rèn luyện (*Tốt, Khá, Đạt, Chưa đạt*), tự động điền nhận xét sự tiến bộ, ưu điểm và hạn chế phục vụ in **Học bạ điện tử** và **Sổ liên lạc**.

---

## 🌟 TÍNH NĂNG NỔI BẬT

* ⚡ **Tự động điền 1 chạm (Không cần file Excel):** Tự động nhận diện lớp, môn học, sĩ số và kết quả học tập/rèn luyện trên màn hình vnEdu, tự sinh câu nhận xét chuẩn mực theo Thông tư 22 và điền vào bảng chỉ với 1 click.
* 🔄 **Thuật toán xoay vòng chống trùng lặp:** Tự động hoán đổi và đa dạng hóa câu nhận xét giữa các học sinh trong cùng một lớp, tránh tình trạng cả lớp nhận xét giống hệt nhau.
* 📂 **Hỗ trợ nạp file Excel linh hoạt:** Tự động ghép nối theo Họ tên, Mã học sinh hoặc Số thứ tự (STT); tự động nhận diện cả định dạng gộp cột hoặc tách riêng cột *Họ đệm* và *Tên*.
* 🛡️ **Cơ chế điền an toàn & mô phỏng tự nhiên:** Tương thích tuyệt đối với công nghệ giao diện ExtJS (`LockingGridView`) của vnEdu, không gây đơ lag trình duyệt.
* 💾 **Tự động Lưu & Đóng thông báo:** Sau khi điền xong toàn bộ học sinh, tiện ích có thể tự động kích hoạt nút Lưu và đóng hộp thoại thông báo thành công của vnEdu.
* 📚 **Kho mẫu hơn 500+ câu nhận xét chuẩn mực:** Phân hóa chi tiết theo từng khối lớp (Khối 6, 7, 8, 9) và từng bộ môn, sẵn sàng tra cứu và sao chép nhanh 1 chạm.

---

## 🛠️ HƯỚNG DẪN CÀI ĐẶT VÀO TRÌNH DUYỆT (CHROME / CỐC CỐC / EDGE)

1. Mở trình duyệt Chrome (hoặc Cốc Cốc, Microsoft Edge).
2. Truy cập vào trang quản lý tiện ích:
   * **Google Chrome:** Nhập vào thanh địa chỉ: `chrome://extensions/`
   * **Cốc Cốc:** Nhập: `coccoc://extensions/`
   * **Microsoft Edge:** Nhập: `edge://extensions/`
3. Bật công tắc **Chế độ dành cho nhà phát triển (Developer mode)** ở góc trên bên phải màn hình.
4. Nhấn vào nút **Tải tiện ích đã giải nén (Load unpacked)** ở góc trên bên trái.
5. Chọn thư mục:
   ```text
   E:\TIỆN ÍCH ĐÁNH GIÁ THÔNG TƯ 27\vnedu-pro-thcs-thong-tu-22
   ```
6. Tiện ích **Vnedu Pro THCS** sẽ xuất hiện trên thanh công cụ. Nhấn vào biểu tượng ghim (Pin) để cố định tiện ích trên thanh tiện ích của trình duyệt.

---

## 📖 HƯỚNG DẪN SỬ DỤNG CHI TIẾT

### PHÂN HỆ 1: DÀNH CHO GIÁO VIÊN BỘ MÔN (GVBM)
1. Đăng nhập vào Vnedu, truy cập vào menu **Quản lý học sinh -> Sổ điểm chi tiết** (hoặc sổ theo dõi và đánh giá môn học của lớp bạn giảng dạy).
2. Nhấn vào biểu tượng **Vnedu Pro THCS** trên thanh trình duyệt.
3. Tiện ích sẽ tự động nhận diện Môn học, Tên lớp, Khối lớp và Sĩ số học sinh.
4. **Cách 1: Điền 1 chạm (Khuyên dùng)**
   * Chọn đúng môn học (nếu hệ thống chưa tự chọn).
   * Bấm nút **⚡ TỰ ĐỘNG ĐIỀN 1 CHẠM (KHÔNG CẦN EXCEL)**.
   * Tiện ích sẽ tự động điền nhận xét tương ứng với điểm số/mức đạt của từng học sinh.
5. **Cách 2: Dùng file Excel riêng**
   * Bấm nút **Tải file mẫu** để tải file mẫu Excel chuẩn Thông tư 22.
   * Nạp file Excel vào khung tải file -> Kiểm tra bảng danh sách -> Nhấn **Bắt đầu điền vào Vnedu**.

### PHÂN HỆ 2: DÀNH CHO GIÁO VIÊN CHỦ NHIỆM (GVCN)
1. Truy cập vào menu **Quản lý học sinh -> Đánh giá kết quả rèn luyện** (hoặc Sổ chủ nhiệm / Sổ in học bạ).
2. Mở tiện ích **Vnedu Pro THCS**, chọn tab **🎖️ GV Chủ nhiệm**.
3. Chọn nội dung muốn điền:
   * *Nhận xét Học bạ & Sổ liên lạc* (Ưu điểm, hạn chế, sự tiến bộ).
   * *Nhận xét Kết quả rèn luyện* (Hạnh kiểm, nề nếp, tác phong).
4. Bấm nút **⚡ TỰ ĐỘNG ĐIỀN 1 CHẠM (KHÔNG CẦN EXCEL)** hoặc nạp file Excel riêng của lớp chủ nhiệm.
5. Kiểm tra kết quả trên màn hình và nhấn Lưu.

---

## 📁 CẤU TRÚC THƯ MỤC TIỆN ÍCH

```text
vnedu-pro-thcs-thong-tu-22/
├── manifest.json              # Khai báo cấu hình Manifest V3
├── popup.html                 # Giao diện điều khiển chính của tiện ích
├── popup.css                  # Giao diện hiện đại, tối ưu màn hình giáo viên
├── popup.js                   # Xử lý tương tác, xuất nhập Excel và quét nhận diện
├── content.js                 # Script can thiệp bảng vnEdu ExtJS và tự động điền
├── background.js              # Service Worker Manifest V3
├── utils/
│   ├── comments-bank-thcs.js  # Ngân hàng 500+ câu nhận xét TT 22 cho cả 4 khối 6, 7, 8, 9
│   ├── excel.js               # Đọc và chuẩn hóa dữ liệu Excel (.xlsx, .xls, .csv)
│   └── matcher.js             # Thuật toán chuẩn hóa tiếng Việt và so khớp học sinh
├── templates/
│   ├── mau_nhan_xet_bo_mon_thcs.xlsx  # Mẫu Excel nhập điểm & nhận xét GVBM
│   └── mau_nhan_xet_gvcn_thcs.xlsx    # Mẫu Excel nhập rèn luyện & nhận xét GVCN
├── libs/
│   └── xlsx.full.min.js       # Thư viện xử lý Excel SheetJS
└── icons/                     # Bộ icon hiển thị (16x16, 48x48, 128x128)
```

---

*Lưu ý: Tiện ích này hoạt động hoàn toàn offline trên trình duyệt của bạn, mọi thao tác xử lý dữ liệu và nhận diện đều diễn ra trực tiếp tại máy tính người dùng, đảm bảo 100% tính bảo mật và an toàn dữ liệu.*
