/**
 * utils/comments-bank-thcs.js
 * NGÂN HÀNG CÂU NHẬN XÉT CẤP THCS CHUẨN THÔNG TƯ 22/2021/TT-BGDĐT & GDPT 2018
 * Phân hóa chi tiết theo từng môn học và từng khối lớp (Khối 6, Khối 7, Khối 8, Khối 9)
 * Tích hợp toàn diện 2 phân hệ:
 *   1. GIÁO VIÊN BỘ MÔN (Môn tính điểm & Môn đánh giá bằng nhận xét Đ/CĐ)
 *   2. GIÁO VIÊN CHỦ NHIỆM (Đánh giá Kết quả rèn luyện, Học bạ & Sổ liên lạc, Khen thưởng)
 */

window.COMMENTS_BANK_THCS = {
  // =========================================================================
  // I. DÀNH CHO GIÁO VIÊN BỘ MÔN (GVBM)
  // =========================================================================
  subject: {
    // 1. MÔN TOÁN (Đánh giá bằng điểm số kết hợp nhận xét)
    toan: {
      T: [
        "Nắm vững các định nghĩa, định lý và công thức toán học; tư duy logic nhạy bén, giải toán linh hoạt.",
        "Tiếp thu bài rất nhanh, tính toán chuẩn xác; có năng lực giải quyết các bài toán thực tế và nâng cao.",
        "Kĩ năng biến đổi đại số và chứng minh hình học xuất sắc; trình bày bài giải khoa học, lập luận chặt chẽ.",
        "Tư duy toán học tốt, nắm chắc phương pháp giải các dạng toán; tích cực phát biểu xây dựng bài học.",
        "Hoàn thành xuất sắc các bài kiểm tra; có tinh thần tự học cao, ham tìm tòi những cách giải độc đáo.",
        "Tính toán nhanh nhẹn, cẩn thận; trình bày bài vở sạch đẹp, có tinh thần tương trợ hướng dẫn bạn bè."
      ],
      K: [
        "Nắm chắc các kiến thức toán học cơ bản; tính toán cẩn thận và hoàn thành tốt bài tập trên lớp.",
        "Hiểu và áp dụng đúng các công thức toán học; cần rèn luyện thêm kĩ năng phân tích đề bài hình học.",
        "Kĩ năng tính toán khá tốt; cần chú ý trình bày các bước lập luận bài giải chặt chẽ, mạch lạc hơn.",
        "Có tinh thần học tập nghiêm túc, làm bài tập đầy đủ; cần tự tin hơn khi thử sức với các bài toán vận dụng cao.",
        "Nắm được phương pháp giải các dạng toán trọng tâm; cần rèn thêm tính cẩn thận ở các phép tính phức tạp."
      ],
      D: [
        "Nắm được các công thức và kiến thức cơ bản; cần rèn luyện thêm kĩ năng biến đổi và tính toán cẩn thận.",
        "Biết cách vận dụng công thức vào bài tập đơn giản; cần tập trung chú ý hơn khi học các bài chứng minh hình học.",
        "Hoàn thành các bài tập ở mức độ biết và hiểu; cần tăng cường làm thêm bài tập ở nhà để củng cố kỹ năng.",
        "Có cố gắng trong học tập; cần chú ý đọc kĩ đề bài để tránh nhầm lẫn dấu và sai sót số liệu khi tính toán."
      ],
      CD: [
        "Chưa nắm vững các công thức toán học cơ bản, tính toán hay nhầm lẫn; cần dành nhiều thời gian ôn luyện lại.",
        "Kĩ năng giải toán còn hạn chế; cần chú ý lắng nghe thầy cô giảng bài và chủ động hỏi bạn bè khi chưa hiểu.",
        "Còn lúng túng khi làm các bài tập cơ bản; cần tự giác làm bài tập về nhà và tham gia các buổi phụ đạo."
      ],
      byGrade: {
        '6': {
          T: [
            "Thực hiện thành thạo các phép tính với số tự nhiên, số nguyên và phân số; vận dụng linh hoạt tính chất phép tính.",
            "Nắm chắc dấu hiệu chia hết, ước chung lớn nhất, bội chung nhỏ nhất; giải chính xác các bài toán đố thực tiễn.",
            "Nhận biết và vẽ chuẩn xác các hình học phẳng cơ bản; tính chu vi, diện tích các hình nhanh và chính xác.",
            "Biết thu thập, biểu diễn dữ liệu thống kê và đánh giá xác suất thực nghiệm một cách khoa học, rõ ràng."
          ],
          K: [
            "Tính toán khá tốt trên tập hợp số nguyên và phân số; cần chú ý quy tắc dấu ngoặc và thứ tự thực hiện phép tính.",
            "Nắm được cách tìm ước, bội và phân tích một số ra thừa số nguyên tố; cần rèn thêm dạng toán tìm x nâng cao.",
            "Nhận biết đúng các hình có trục đối xứng, tâm đối xứng; cần trình bày bài tính diện tích hình phẳng cẩn thận hơn."
          ],
          D: [
            "Thực hiện được các phép cộng, trừ, nhân, chia số tự nhiên và phân số đơn giản; cần rèn quy tắc dấu với số nguyên.",
            "Biết đo góc và nhận diện các hình tam giác đều, hình vuông, lục giác đều; cần luyện thêm kĩ năng quy đồng mẫu số."
          ],
          CD: [
            "Hay nhầm lẫn dấu khi cộng trừ số nguyên và quy đồng phân số; cần ôn lại bảng cửu chương và quy tắc tính cơ bản.",
            "Còn lúng túng khi vẽ hình và đổi đơn vị đo độ dài, diện tích; cần làm lại các bài tập mẫu trong sách giáo khoa."
          ]
        },
        '7': {
          T: [
            "Thực hiện thành thạo phép tính với số hữu tỉ, số thực; nắm vững tính chất của dãy tỉ số bằng nhau.",
            "Lập luận chứng minh hai tam giác bằng nhau sắc sảo, trình bày hình học mạch lạc, vẽ hình chuẩn xác.",
            "Hiểu rõ đại lượng tỉ lệ thuận, tỉ lệ nghịch; vận dụng giải quyết tốt các bài toán chia tỉ lệ trong thực tiễn.",
            "Thu gọn và tính toán chính xác với đa thức một biến; biết biểu diễn và phân tích biểu đồ đoạn thẳng, hình quạt tròn."
          ],
          K: [
            "Nắm chắc quy tắc tính lũy thừa, căn bậc hai số học và tỉ lệ thức; cần chú ý điều kiện khi giải bài toán tỉ lệ.",
            "Biết vận dụng các trường hợp bằng nhau của tam giác để chứng minh đoạn thẳng bằng nhau; cần trình bày gọn hơn.",
            "Thực hiện cộng trừ đa thức một biến khá tốt; cần rèn thêm kĩ năng kiểm tra lại kết quả sau khi tính toán."
          ],
          D: [
            "Thực hiện được các phép tính cơ bản trên số hữu tỉ; còn lúng túng khi vận dụng tính chất dãy tỉ số bằng nhau.",
            "Nhận biết được các góc so le trong, đồng vị và hai tam giác bằng nhau; cần luyện thêm cách viết giả thiết, kết luận."
          ],
          CD: [
            "Chưa nắm vững quy tắc tính với số hữu tỉ và lũy thừa; cần rèn luyện lại các phép toán cơ bản mỗi ngày.",
            "Còn gặp nhiều khó khăn khi vẽ hình và chứng minh tam giác bằng nhau; cần đọc kĩ lại định lí và xem bài mẫu."
          ]
        },
        '8': {
          T: [
            "Vận dụng linh hoạt bảy hằng đẳng thức đáng nhớ và các phương pháp phân tích đa thức thành nhân tử.",
            "Thực hiện chính xác phép tính trên phân thức đại số; vẽ đồ thị và giải tốt bài toán hàm số bậc nhất.",
            "Chứng minh thành thạo tính chất các loại tứ giác đặc biệt và vận dụng xuất sắc định lí Thalès, tam giác đồng dạng.",
            "Tính toán chuẩn xác diện tích xung quanh, thể tích hình chóp tam giác đều, tứ giác đều và áp dụng định lí Pythagore tốt."
          ],
          K: [
            "Nắm chắc các hằng đẳng thức và quy tắc rút gọn phân thức; cần chú ý tìm điều kiện xác định của phân thức.",
            "Nhận biết và chứng minh khá tốt hình bình hành, hình chữ nhật, hình thoi; cần rèn thêm bài toán tam giác đồng dạng.",
            "Giải đúng phương trình bậc nhất một ẩn; cần rèn thêm kĩ năng lập phương trình từ bài toán có lời văn."
          ],
          D: [
            "Áp dụng được một số hằng đẳng thức đơn giản; cần luyện thêm kĩ năng đặt nhân tử chung và nhóm hạng tử.",
            "Biết vận dụng định lí Pythagore tính độ dài cạnh tam giác vuông; cần rèn luyện thêm phần chứng minh tứ giác."
          ],
          CD: [
            "Còn nhầm lẫn dấu khi nhân đa thức và áp dụng hằng đẳng thức; cần học thuộc công thức và làm bài tập cơ bản.",
            "Chưa nắm được dấu hiệu nhận biết các hình tứ giác và tam giác đồng dạng; cần tăng cường ôn tập hình học."
          ]
        },
        '9': {
          T: [
            "Giải thành thạo hệ phương trình bậc nhất hai ẩn, phương trình bậc hai và vận dụng xuất sắc định lí Vi-ét.",
            "Biến đổi biểu thức chứa căn bậc hai, căn bậc ba chuẩn xác; vẽ đồ thị hàm số y = ax² và giải bài toán tương giao tốt.",
            "Vận dụng linh hoạt tỉ số lượng giác của góc nhọn và các định lí về đường tròn, tứ giác nội tiếp để chứng minh hình học.",
            "Tính toán nhanh và chính xác diện tích, thể tích hình trụ, hình nón, hình cầu; tư duy giải đề tổng hợp rất vững vàng."
          ],
          K: [
            "Nắm chắc cách giải hệ phương trình và phương trình bậc hai một ẩn; cần chú ý đối chiếu điều kiện nghiệm khi làm bài.",
            "Thực hiện rút gọn biểu thức chứa căn khá tốt; cần cẩn thận hơn ở bước khử mẫu và tìm giá trị nguyên.",
            "Chứng minh được các bài toán cơ bản về tiếp tuyến và góc nội tiếp đường tròn; cần rèn thêm câu hình nâng cao."
          ],
          D: [
            "Giải được phương trình bậc hai theo công thức nghiệm và hệ phương trình đơn giản; cần luyện thêm bài toán lập hệ.",
            "Tính được tỉ số lượng giác trong tam giác vuông; cần ôn tập thêm các tính chất góc với đường tròn và tứ giác nội tiếp."
          ],
          CD: [
            "Còn sai sót khi biến đổi căn thức bậc hai và giải phương trình; cần tập trung ôn luyện kiến thức trọng tâm thi vào 10.",
            "Chưa nắm vững mối liên hệ giữa các góc trong đường tròn; cần vẽ hình rõ ràng và ôn lại các định lí cơ bản."
          ]
        }
      }
    },

    // 2. MÔN NGỮ VĂN (Đánh giá bằng điểm số kết hợp nhận xét)
    ngu_van: {
      T: [
        "Cảm thụ văn học sâu sắc; vốn từ phong phú, kĩ năng hành văn lưu loát, giàu hình ảnh và cảm xúc.",
        "Kĩ năng đọc hiểu văn bản tốt, nắm chắc đặc trưng thể loại; bài viết văn có bố cục rõ ràng, lập luận chặt chẽ.",
        "Hành văn mạch lạc, chữ viết đẹp, diễn đạt truyền cảm; có nhiều liên hệ thực tế độc đáo, sáng tạo.",
        "Nắm vững các biện pháp tu từ và kiến thức tiếng Việt; kĩ năng viết đoạn văn, bài văn nghị luận xuất sắc.",
        "Tiếp thu bài nhanh, tích cực đóng góp ý kiến xây dựng bài học; kĩ năng thuyết trình văn học tự tin, truyền cảm."
      ],
      K: [
        "Nắm được nội dung trọng tâm của các tác phẩm; biết cách xây dựng dàn ý và viết bài văn đúng thể loại.",
        "Hiểu bài và trả lời tốt các câu hỏi đọc hiểu; cần rèn luyện cách diễn đạt để câu văn trau chuốt, sinh động hơn.",
        "Bài viết có bố cục đầy đủ các phần; cần chú ý rèn thêm kĩ năng mở rộng dẫn chứng và tránh lỗi chính tả.",
        "Có cảm xúc khi viết văn; cần chú ý sắp xếp các luận điểm, luận cứ cho mạch lạc và thuyết phục hơn.",
        "Hoàn thành tốt các nhiệm vụ học tập trên lớp; cần tích cực đọc thêm sách báo để mở rộng vốn từ ngữ."
      ],
      D: [
        "Nắm được nội dung cơ bản của bài học; kĩ năng viết bài còn đơn giản, câu văn còn vụng và lặp từ.",
        "Trả lời được câu hỏi đọc hiểu cơ bản; cần chú ý đọc kĩ văn bản và rèn thêm kĩ năng diễn đạt trọn vẹn câu.",
        "Biết cách làm bài văn theo mẫu; cần cố gắng rèn chữ viết, tránh mắc các lỗi chính tả và dùng từ sai ngữ pháp.",
        "Có cố gắng học tập; cần chủ động hơn trong việc soạn bài và rèn thói quen đọc sách mỗi ngày."
      ],
      CD: [
        "Kĩ năng đọc hiểu và tạo lập văn bản còn yếu; câu văn rời rạc, sai nhiều lỗi chính tả và ngữ pháp.",
        "Chưa nắm được đặc trưng thể loại và nội dung tác phẩm; cần chăm chỉ soạn bài và nhờ thầy cô hỗ trợ thêm."
      ],
      byGrade: {
        '6': {
          T: [
            "Nắm chắc đặc trưng truyền thuyết, cổ tích, truyện đồng thoại; kể chuyện sáng tạo, giàu sức biểu cảm.",
            "Cảm nhận tinh tế vẻ đẹp thơ lục bát và văn bản kí; viết bài văn kể lại trải nghiệm và miêu tả cảnh sinh hoạt rất sinh động.",
            "Nhận diện và phân tích hiệu quả từ đơn, từ phức, ẩn dụ, hoán dụ chuẩn xác; kĩ năng nói và nghe tự tin."
          ],
          K: [
            "Hiểu cốt truyện, nhân vật trong truyện dân gian và truyện đồng thoại; viết bài văn miêu tả, tự sự đúng bố cục.",
            "Nắm được gieo vần, ngắt nhịp trong thơ lục bát; cần rèn thêm cách sử dụng biện pháp tu từ để câu văn hay hơn.",
            "Hoàn thành tốt bài viết trình bày ý kiến về hiện tượng đời sống; cần chú ý diễn đạt gãy gọn và soát lỗi chính tả."
          ],
          D: [
            "Kể lại được sự việc chính trong truyện cổ tích, truyền thuyết; bài viết miêu tả còn ngắn, ý văn chưa phong phú.",
            "Nhận biết được các phép so sánh, nhân hóa đơn giản; cần chú ý tách đoạn rõ ràng khi viết bài văn kể chuyện."
          ],
          CD: [
            "Còn lúng túng khi tóm tắt văn bản tự sự và xác định chủ đề bài đọc hiểu; cần đọc trước văn bản ở nhà.",
            "Viết đoạn văn còn thiếu liên kết, hay mắc lỗi chính tả; cần luyện viết câu đúng ngữ pháp và trình bày sạch đẹp."
          ]
        },
        '7': {
          T: [
            "Phân tích sắc sảo đặc trưng truyện ngụ ngôn, truyện khoa học viễn tưởng và các văn bản nghị luận, thông tin.",
            "Cảm thụ tốt nhịp điệu thơ bốn chữ, năm chữ; viết bài văn biểu cảm về con người, sự việc chân thành và sâu lắng.",
            "Vận dụng linh hoạt phó từ, số từ, phép nói quá, nói giảm nói tránh; kĩ năng tóm tắt văn bản và thuyết trình xuất sắc."
          ],
          K: [
            "Hiểu ý nghĩa bài học rút ra từ truyện ngụ ngôn, tục ngữ; viết bài văn phân tích đặc điểm nhân vật khá rõ nét.",
            "Nắm được phương pháp viết văn nghị luận về một vấn đề trong đời sống; cần bổ sung thêm lí lẽ và bằng chứng cụ thể.",
            "Sử dụng từ Hán Việt và dấu câu tương đối chuẩn xác; cần trau dồi thêm vốn từ biểu cảm khi viết đoạn văn."
          ],
          D: [
            "Nắm được nội dung chính của truyện ngụ ngôn và bài thơ bốn chữ, năm chữ; bài viết biểu cảm còn sơ sài.",
            "Biết cách nêu ý kiến tán thành hoặc phản đối vấn đề quen thuộc; cần luyện thêm cách triển khai luận điểm rõ ràng."
          ],
          CD: [
            "Chưa phân biệt rõ văn bản biểu cảm và nghị luận; trả lời câu hỏi đọc hiểu còn chung chung, thiếu dẫn chứng.",
            "Bài viết còn lan man, chưa bám sát yêu cầu đề bài; cần rèn luyện kĩ năng lập dàn ý trước khi viết."
          ]
        },
        '8': {
          T: [
            "Đọc hiểu sâu sắc truyện lịch sử, thơ thất ngôn bát cú, tứ tuyệt Đường luật và các tác phẩm hài kịch, truyện cười.",
            "Viết bài văn nghị luận xã hội và phân tích tác phẩm văn học chặt chẽ, biết vận dụng linh hoạt các kiểu câu và biệt ngữ xã hội.",
            "Biết viết văn bản thuyết minh giải thích một hiện tượng tự nhiên hoặc giới thiệu cuốn sách khoa học, hấp dẫn."
          ],
          K: [
            "Nắm vững niêm, luật, đối trong thơ Đường luật và xung đột trong hài kịch; bài phân tích có cảm xúc và bố cục rõ.",
            "Thực hiện tốt bài viết nghị luận về một vấn đề đời sống; cần rèn thêm kĩ năng phản biện và liên hệ mở rộng.",
            "Nhận diện đúng câu phủ định, câu nghi vấn, đảo ngữ; cần chú ý cách trích dẫn ngữ liệu chuẩn xác khi làm bài."
          ],
          D: [
            "Hiểu được bối cảnh và nhân vật chính trong truyện lịch sử; phân tích thơ Đường luật còn dừng lại ở mức kể lại nội dung.",
            "Biết cấu trúc bài văn thuyết minh và nghị luận xã hội; cần đọc thêm dẫn chứng thực tế để bài viết thuyết phục hơn."
          ],
          CD: [
            "Còn gặp khó khăn khi đọc hiểu văn bản thơ trung đại và hài kịch; chưa nắm được cách phân tích nghệ thuật trong tác phẩm.",
            "Bài nghị luận còn thiếu luận cứ, diễn đạt lủng củng; cần tích cực rèn kĩ năng viết đoạn văn theo mô hình diễn dịch, quy nạp."
          ]
        },
        '9': {
          T: [
            "Phân tích tinh tế truyện truyền kì, truyện thơ Nôm, bi kịch và thơ song thất lục bát với tư duy thẩm mĩ sâu sắc.",
            "Viết bài nghị luận văn học và nghị luận xã hội xuất sắc; lập luận sắc bén, dẫn chứng tiêu biểu, văn phong giàu tính thuyết phục.",
            "Vận dụng thành thạo các biện pháp tu từ, cách dẫn trực tiếp, gián tiếp và tích hợp kiến thức vào làm đề tổng hợp rất tốt."
          ],
          K: [
            "Nắm chắc giá trị nội dung và nghệ thuật của truyện thơ Nôm, truyện ngắn hiện đại; viết đoạn văn nghị luận rõ luận điểm.",
            "Có kĩ năng giải quyết tốt phần đọc hiểu ngữ liệu ngoài sách giáo khoa; cần rèn thêm cách viết mở bài, kết bài ấn tượng.",
            "Biết nhận diện và sửa lỗi câu mơ hồ, câu sai logic; cần quản lí thời gian làm bài viết tự luận hợp lí hơn."
          ],
          D: [
            "Nắm được cốt truyện và chủ đề các văn bản trọng tâm lớp 9; phần phân tích chi tiết nghệ thuật còn chưa sâu.",
            "Viết được bài nghị luận có đủ ba phần; cần rèn thêm kĩ năng liên kết đoạn và tránh diễn xuôi ý thơ."
          ],
          CD: [
            "Kĩ năng đọc hiểu văn bản ngoài sách giáo khoa và viết bài nghị luận còn hạn chế; cần ôn luyện gấp các dạng đề chuẩn bị thi vào 10.",
            "Chưa nắm chắc cách triển khai đoạn văn nghị luận xã hội; cần rèn viết theo từng bước nêu vấn đề, giải thích và bàn luận."
          ]
        }
      }
    },

    // 3. MÔN TIẾNG ANH (Ngoại ngữ 1)
    tieng_anh: {
      T: [
        "Nắm chắc ngữ pháp và vốn từ vựng phong phú; phát âm chuẩn, giao tiếp tiếng Anh tự tin, lưu loát.",
        "Kĩ năng nghe và đọc hiểu rất tốt; hoàn thành xuất sắc các bài tập ngữ pháp và viết đoạn văn đúng chuẩn.",
        "Tích cực tham gia các hoạt động tương tác, nói tiếng Anh tự nhiên, phản xạ ngôn ngữ nhanh nhạy.",
        "Nắm vững các cấu trúc câu và từ vựng theo chủ đề; chữ viết cẩn thận, làm bài thi đạt kết quả xuất sắc."
      ],
      K: [
        "Nắm vững các cấu trúc ngữ pháp cơ bản và từ vựng trọng tâm; kĩ năng đọc hiểu và làm bài tập khá tốt.",
        "Phát âm tương đối rõ ràng; cần rèn luyện thêm kĩ năng nghe hiểu và tự tin hơn trong các hoạt động nói.",
        "Hoàn thành tốt các bài tập trên lớp; cần chú ý luyện viết câu đúng ngữ pháp và tránh nhầm thì động từ.",
        "Có ý thức học tập tốt, học thuộc từ vựng; cần rèn thêm phản xạ giao tiếp và ngữ điệu câu hỏi, câu trần thuật."
      ],
      D: [
        "Nắm được một số từ vựng và cấu trúc đơn giản; kĩ năng nghe và phát âm còn lúng túng, cần luyện tập thêm.",
        "Làm được các bài tập ngữ pháp cơ bản; cần dành thêm thời gian học thuộc từ vựng theo từng đơn vị bài học.",
        "Có cố gắng trong học tập; cần chú ý ghi chép cẩn thận và tích cực tham gia luyện nói cùng các bạn trong nhóm."
      ],
      CD: [
        "Vốn từ vựng còn nghèo nàn, chưa nắm được các thì cơ bản; kĩ năng nghe và đọc hiểu còn rất hạn chế.",
        "Còn thụ động, ngại nói tiếng Anh; cần dành thời gian học bài mỗi ngày và nhờ thầy cô hướng dẫn thêm."
      ],
      byGrade: {
        '6': {
          T: [
            "Sử dụng chuẩn xác thì hiện tại đơn, hiện tại tiếp diễn và tương lai đơn; giao tiếp tự tin về trường học, gia đình, bạn bè.",
            "Phát âm chuẩn các cặp âm cơ bản, vốn từ vựng tiếng Anh lớp 6 phong phú; viết đoạn văn ngắn miêu tả mạch lạc.",
            "Nghe hiểu tốt các đoạn hội thoại quen thuộc và thực hiện xuất sắc các dự án học tập theo nhóm."
          ],
          K: [
            "Nắm chắc chia động từ ở thì hiện tại đơn và hiện tại tiếp diễn; cần chú ý thêm giới từ chỉ vị trí và thời gian.",
            "Đọc hiểu khá tốt các bài khóa ngắn; cần luyện thêm phát âm đuôi -s/-es và tự tin hơn khi nói trước lớp."
          ],
          D: [
            "Nhớ được từ vựng quen thuộc về đồ dùng học tập, ngôi nhà và hoạt động hằng ngày; cần ôn kĩ cấu trúc câu hỏi Wh-.",
            "Viết được câu đơn giản theo mẫu; cần rèn thêm kĩ năng nghe và ghi nhớ cách chia động từ to be, trợ động từ."
          ],
          CD: [
            "Chưa phân biệt được thì hiện tại đơn và hiện tại tiếp diễn; hay viết sai chính tả từ vựng cơ bản.",
            "Còn rụt rè khi luyện nói tiếng Anh; cần học thuộc từ mới theo từng chủ đề và làm đủ bài tập trong sách bài tập."
          ]
        },
        '7': {
          T: [
            "Vận dụng thành thạo thì quá khứ đơn, câu so sánh và động từ khuyết thiếu; giao tiếp tự nhiên về sở thích, sức khỏe, giao thông.",
            "Kĩ năng đọc hiểu văn bản về lễ hội, nguồn năng lượng rất tốt; viết đoạn văn tiếng Anh rõ ý, ít lỗi ngữ pháp.",
            "Phát âm chuẩn trọng âm từ hai âm tiết; tích cực thảo luận và thuyết trình bằng tiếng Anh rất tự tin."
          ],
          K: [
            "Sử dụng đúng thì quá khứ đơn và cấu trúc chỉ sự khác biệt; cần chú ý học thuộc bảng động từ bất quy tắc.",
            "Nghe hiểu được ý chính của đoạn hội thoại; cần luyện thêm dạng bài đọc điền từ và viết lại câu giữ nguyên nghĩa."
          ],
          D: [
            "Nắm được nghĩa các từ vựng chủ đề giao thông, phim ảnh, lễ hội; còn nhầm lẫn khi đổi động từ sang thì quá khứ.",
            "Làm được các bài tập trắc nghiệm ngữ pháp cơ bản; cần chú ý phân biệt tính từ đuôi -ed và -ing."
          ],
          CD: [
            "Chưa nắm được cách chia động từ bất quy tắc ở thì quá khứ đơn và cấu trúc so sánh; vốn từ vựng còn yếu.",
            "Kĩ năng nghe và viết câu còn chậm; cần dành thời gian ôn lại ngữ pháp trọng tâm và luyện đọc to mỗi ngày."
          ]
        },
        '8': {
          T: [
            "Sử dụng nhuần nhuyễn thì quá khứ tiếp diễn, câu điều kiện loại 1, câu phức và câu tường thuật cơ bản.",
            "Phát âm chuẩn xác trọng âm từ có đuôi -ic, -al, -ese; kĩ năng nghe và đọc hiểu văn bản khoa học, môi trường xuất sắc.",
            "Viết đoạn văn nêu ưu nhược điểm hoặc thư điện tử tiếng Anh lưu loát, sử dụng từ nối tự nhiên và chính xác."
          ],
          K: [
            "Nắm chắc cách dùng động từ theo sau bởi V-ing/to-V và câu ghép; cần chú ý hơn quy tắc lùi thì trong câu tường thuật.",
            "Hoàn thành tốt các bài nói theo chủ đề cuộc sống nông thôn, công nghệ; cần mở rộng thêm vốn từ vựng học thuật."
          ],
          D: [
            "Hiểu được cấu trúc câu điều kiện loại 1 và câu hỏi Yes/No; kĩ năng viết đoạn văn còn ngắn và lặp cấu trúc câu.",
            "Đọc hiểu được các ý rõ ràng trong bài đọc; cần rèn thêm kĩ năng đoán nghĩa từ vựng theo ngữ cảnh."
          ],
          CD: [
            "Còn nhầm lẫn giữa các thì quá khứ đơn, quá khứ tiếp diễn và hiện tại; chưa nắm chắc quy tắc chuyển câu gián tiếp.",
            "Gặp nhiều khó khăn trong bài đọc hiểu và nghe hiểu; cần ôn tập lại từ vựng từng Unit và làm bài tập củng cố."
          ]
        },
        '9': {
          T: [
            "Vận dụng xuất sắc mệnh đề quan hệ, câu ước, câu điều kiện loại 2 và các cụm động từ (phrasal verbs) phong phú.",
            "Kĩ năng đọc hiểu chuyên sâu và viết lại câu biến đổi cấu trúc rất vững; đạt điểm cao ổn định trong các bài kiểm tra chuẩn bị thi vào 10.",
            "Giao tiếp tiếng Anh lưu loát, phát âm và ngữ điệu tự nhiên; trình bày quan điểm về nghề nghiệp và toàn cầu hóa thuyết phục."
          ],
          K: [
            "Nắm vững cách dùng mệnh đề quan hệ xác định, không xác định và câu bị động; cần rèn thêm các cụm động từ nâng cao.",
            "Làm tốt dạng bài đọc hiểu trả lời câu hỏi; cần cẩn thận hơn ở dạng bài tìm lỗi sai và phát âm nâng cao."
          ],
          D: [
            "Sử dụng được mệnh đề quan hệ đơn giản với who, which và câu ước ở hiện tại; cần luyện thêm kĩ năng viết lại câu.",
            "Nắm được từ vựng cốt lõi lớp 9; cần tăng cường làm đề tổng hợp và ghi chú lại các cấu trúc hay nhầm lẫn."
          ],
          CD: [
            "Chưa nắm chắc cấu trúc mệnh đề quan hệ, câu điều kiện và các thì phức hợp; kĩ năng làm bài đọc hiểu còn yếu.",
            "Cần tăng tốc ôn tập hệ thống ngữ pháp THCS và học từ vựng trọng tâm để cải thiện điểm số trong các kì thi sắp tới."
          ]
        }
      }
    },

    // 4. MÔN KHOA HỌC TỰ NHIÊN (KHTN: Vật lí, Hóa học, Sinh học)
    khtn: {
      T: [
        "Nắm vững kiến thức khoa học tự nhiên, hiểu rõ bản chất hiện tượng; kĩ năng làm thí nghiệm và thực hành rất tốt.",
        "Tư duy khoa học sắc sảo, giải thích chuẩn xác các hiện tượng tự nhiên; vận dụng kiến thức vào thực tiễn linh hoạt.",
        "Kĩ năng viết phương trình hóa học, tính toán công thức vật lí và phân tích quy luật sinh học xuất sắc.",
        "Chủ động tìm tòi, tích cực thực hiện các dự án học tập khoa học; thao tác thí nghiệm an toàn, chuẩn xác."
      ],
      K: [
        "Nắm chắc kiến thức trọng tâm của môn học; kĩ năng giải bài tập tính toán và thực hành thí nghiệm đạt mức khá.",
        "Hiểu được các quy luật và hiện tượng khoa học; cần rèn luyện thêm kĩ năng phân tích bảng số liệu, biểu đồ.",
        "Hoàn thành tốt các bài tập và báo cáo thực hành; cần chú ý cẩn thận hơn khi áp dụng công thức tính toán.",
        "Có tinh thần hợp tác nhóm tốt trong các giờ thực hành; cần tự tin hơn khi trình bày kết quả trước lớp."
      ],
      D: [
        "Nắm được các khái niệm và hiện tượng cơ bản; kĩ năng tính toán và vận dụng công thức còn chậm.",
        "Tham gia đầy đủ các giờ học và thực hành; cần chú ý tập trung nghe giảng để hiểu rõ hơn bản chất hiện tượng.",
        "Làm được các bài tập trắc nghiệm cơ bản; cần củng cố thêm kĩ năng làm bài tập tự luận và vẽ sơ đồ, đồ thị."
      ],
      CD: [
        "Chưa nắm chắc các khái niệm khoa học cơ bản, lúng túng khi giải bài tập; kĩ năng thực hành còn hạn chế.",
        "Cần tăng cường ôn tập lí thuyết, chú ý làm bài tập về nhà và tích cực hỏi thầy cô những phần chưa hiểu."
      ],
      byGrade: {
        '6': {
          T: [
            "Sử dụng thành thạo thước, cân, đồng hồ, kính lúp và kính hiển vi quang học trong các giờ thực hành KHTN 6.",
            "Nắm vững kiến thức về các thể của chất, oxygen, không khí, tế bào và sự đa dạng của thế giới sống.",
            "Hiểu rõ bản chất lực, lực hấp dẫn, trọng lượng và các dạng năng lượng; giải thích tốt các hiện tượng tự nhiên quanh em."
          ],
          K: [
            "Thực hiện đúng quy tắc an toàn phòng thực hành và đo được chiều dài, khối lượng, thể tích, nhiệt độ khá chính xác.",
            "Phân biệt tốt tế bào nhân sơ với nhân thực và các nhóm sinh vật; cần rèn thêm kĩ năng tách chất khỏi hỗn hợp.",
            "Hiểu sự chuyển hóa năng lượng và tác dụng của lực; cần trình bày rõ đơn vị đo trong bài tập tính trọng lượng."
          ],
          D: [
            "Biết cách dùng dụng cụ đo cơ bản và nhận biết một số vật liệu, nguyên liệu thông dụng; cần ôn lại phần cấu tạo tế bào.",
            "Nêu được các ví dụ về lực tiếp xúc, lực không tiếp xúc; cần chú ý đọc kĩ câu hỏi về bảo vệ đa dạng sinh học."
          ],
          CD: [
            "Còn lúng túng khi sử dụng kính hiển vi và đổi đơn vị đo độ dài, khối lượng, thời gian.",
            "Chưa nắm được đặc điểm các giới sinh vật và sự chuyển thể của chất; cần xem lại tóm tắt kiến thức cuối mỗi chủ đề."
          ]
        },
        '7': {
          T: [
            "Nắm chắc cấu tạo nguyên tử, bảng tuần hoàn, hóa trị và viết đúng công thức hóa học của các hợp chất.",
            "Tính toán nhanh tốc độ chuyển động, vẽ và đọc tốt đồ thị quãng đường - thời gian; hiểu sâu bản chất âm thanh, ánh sáng, từ trường.",
            "Giải thích rõ ràng quá trình quang hợp, hô hấp tế bào, trao đổi nước và tập tính cảm ứng ở sinh vật."
          ],
          K: [
            "Xác định đúng số proton, electron, hóa trị và phân biệt được liên kết ion với liên kết cộng hóa trị.",
            "Vận dụng được công thức tính tốc độ v = s/t và vẽ được đường đi tia phản xạ ánh sáng; cần chú ý đổi đơn vị m/s sang km/h.",
            "Hiểu mối quan hệ giữa trao đổi chất và chuyển hóa năng lượng; cần rèn thêm kĩ năng phân tích thí nghiệm sinh học."
          ],
          D: [
            "Thuộc kí hiệu hóa học một số nguyên tố phổ biến và tính được tốc độ trong bài tập đơn giản; cần ôn kĩ quy tắc hóa trị.",
            "Nhận biết được đường sức từ và hiện tượng phản xạ âm; cần luyện thêm kĩ năng vẽ đồ thị quãng đường - thời gian."
          ],
          CD: [
            "Hay nhầm lẫn kí hiệu hóa học, hóa trị và cách lập công thức hóa học; cần dành thời gian học thuộc bảng nguyên tố cơ bản.",
            "Còn sai sót khi đổi đơn vị tốc độ và chưa nắm rõ vai trò của quang hợp, hô hấp; cần tích cực ôn tập lại."
          ]
        },
        '8': {
          T: [
            "Cân bằng thành thạo phương trình hóa học, tính toán chuẩn xác theo số mol, nồng độ dung dịch và nhận biết tốt acid - base - muối.",
            "Vận dụng linh hoạt công thức tính khối lượng riêng, áp suất chất rắn/lỏng/khí, lực đẩy Archimedes và vẽ sơ đồ mạch điện chính xác.",
            "Hiểu sâu cấu tạo, chức năng các hệ cơ quan trong cơ thể người và quy luật cân bằng tự nhiên, bảo vệ hệ sinh thái."
          ],
          K: [
            "Lập đúng phương trình hóa học và tính được lượng chất theo phương trình; cần chú ý đọc đúng độ pH và tính chất của oxide.",
            "Giải tốt các bài tập về lực đẩy Archimedes, đòn bẩy và đo cường độ dòng điện, hiệu điện thế; cần cẩn thận khi đổi đơn vị.",
            "Nắm vững cơ chế tiêu hóa, tuần hoàn, hô hấp ở người; cần chú ý liên hệ biện pháp phòng chống bệnh tật thực tế."
          ],
          D: [
            "Biết đếm số nguyên tử để cân bằng phương trình hóa học đơn giản và tính được khối lượng mol; cần luyện thêm bài toán nồng độ.",
            "Nêu được tác dụng của dòng điện và cấu tạo hệ cơ quan cơ thể người; cần rèn thêm cách giải bài tập áp suất."
          ],
          CD: [
            "Chưa nắm được quy tắc cân bằng phương trình hóa học và công thức chuyển đổi số mol; cần luyện lại từ bài tập cơ bản.",
            "Còn nhầm lẫn giữa khối lượng, trọng lượng riêng và áp suất; cần chú ý nghe giảng và làm lại các ví dụ mẫu."
          ]
        },
        '9': {
          T: [
            "Giải xuất sắc các bài tập cơ năng, định luật khúc xạ ánh sáng, thấu kính hội tụ/phân kì và định luật Ohm, công suất điện.",
            "Nắm vững tính chất dãy hoạt động hóa học kim loại, hợp chất hữu cơ (alkane, alkene, ethylic alcohol, acetic acid, lipid, carbohydrate).",
            "Giải thành thạo bài tập quy luật di truyền Mendel, cơ chế nhân đôi ADN, phiên mã, dịch mã và tiến hóa sinh giới."
          ],
          K: [
            "Tính toán tốt động năng, thế năng, điện trở tương đương và vẽ đúng ảnh qua thấu kính; cần chú ý quy ước dấu trong quang học.",
            "Viết đúng phương trình phản ứng của kim loại, phi kim và hợp chất hữu cơ; cần rèn thêm bài toán hỗn hợp hóa học.",
            "Hiểu rõ nguyên tắc bổ sung trong ADN và giải đúng bài tập lai một, hai cặp tính trạng; cần trình bày sơ đồ lai rõ ràng."
          ],
          D: [
            "Áp dụng được định luật Ohm và công thức tính động năng, thế năng ở mức đơn giản; cần ôn kĩ phần cảm ứng điện từ.",
            "Nhận biết được công thức cấu tạo một số hợp chất hữu cơ và viết được sơ đồ lai cơ bản; cần luyện thêm bài tập tính toán hóa."
          ],
          CD: [
            "Còn lúng túng khi áp dụng công thức điện học, vẽ tia sáng qua thấu kính và viết phương trình phản ứng hữu cơ.",
            "Chưa nắm vững cơ chế nguyên phân, giảm phân và quy luật Mendel; cần hệ thống lại kiến thức trọng tâm từng phân môn."
          ]
        }
      }
    },

    // 5. MÔN LỊCH SỬ VÀ ĐỊA LÍ
    lich_su_dia_ly: {
      T: [
        "Nắm vững các mốc sự kiện lịch sử và quy luật địa lí; kĩ năng đọc bản đồ, biểu đồ và khai thác tư liệu rất tốt.",
        "Hiểu sâu sắc tiến trình lịch sử, biết phân tích nguyên nhân và ý nghĩa; tư duy địa lí phong phú, lập luận sắc sảo.",
        "Yêu thích môn học, tích cực phát biểu xây dựng bài; bài làm trình bày khoa học, giàu tư liệu minh họa thực tế."
      ],
      K: [
        "Nắm chắc kiến thức lịch sử và địa lí cơ bản; kĩ năng sử dụng lược đồ, Atlat và bảng số liệu khá thành thạo.",
        "Hiểu bài và trả lời tốt các câu hỏi trọng tâm; cần rèn thêm kĩ năng liên hệ thực tế và so sánh các sự kiện.",
        "Ghi chép bài đầy đủ, làm bài cẩn thận; cần chú ý phân tích sâu hơn nguyên nhân các hiện tượng địa lí."
      ],
      D: [
        "Nắm được các sự kiện và đặc điểm địa lí cơ bản; kĩ năng đọc Atlat và phân tích số liệu còn chậm.",
        "Có cố gắng hoàn thành bài học; cần rèn luyện thêm kĩ năng hệ thống hóa kiến thức theo sơ đồ tư duy."
      ],
      CD: [
        "Chưa ghi nhớ các mốc lịch sử và kiến thức địa lí cốt lõi; cần chăm chỉ học bài và tích cực làm bài tập hơn."
      ],
      byGrade: {
        '6': {
          T: [
            "Nắm chắc cách tính thời gian trong lịch sử và đặc điểm các quốc gia cổ đại phương Đông, phương Tây, thời kì Bắc thuộc.",
            "Xác định chuẩn xác tọa độ địa lí trên bản đồ; giải thích rõ ràng các chuyển động của Trái Đất và các đới khí hậu.",
            "Khai thác tốt lược đồ các cuộc đấu tranh giành độc lập và trình bày mạch lạc về cấu tạo thủy quyển, thổ nhưỡng quyển."
          ],
          K: [
            "Hiểu diễn biến các cuộc khởi nghĩa tiêu biểu thời Bắc thuộc và đọc được bản đồ tỉ lệ cơ bản; cần nhớ kĩ mốc năm lịch sử.",
            "Nắm được cấu tạo bên trong Trái Đất và các đới thiên nhiên; cần chú ý phân biệt thời tiết và khí hậu."
          ],
          D: [
            "Kể được một số thành tựu văn minh cổ đại và xác định được kinh tuyến, vĩ tuyến; cần ôn thêm phần chuyển động Trái Đất.",
            "Nhận biết được các dạng địa hình chính trên bề mặt Trái Đất; cần luyện thêm cách tính tỉ lệ bản đồ."
          ],
          CD: [
            "Chưa phân biệt được cách tính năm trước Công nguyên, sau Công nguyên và đọc kí hiệu bản đồ; cần xem lại kiến thức nền."
          ]
        },
        '7': {
          T: [
            "Hiểu sâu sắc thời kì phong kiến phương Đông, phương Tây, các cuộc phát kiến địa lí và lịch sử Đại Việt thời Lý - Trần - Lê.",
            "Phân tích sắc sảo đặc điểm tự nhiên, dân cư, kinh tế các châu lục (Á, Âu, Phi, Mĩ, Đại Dương) qua bản đồ và số liệu.",
            "Nắm vững nghệ thuật quân sự ba lần kháng chiến chống Mông - Nguyên và liên hệ tốt vấn đề môi trường ở các châu lục."
          ],
          K: [
            "Nắm vững chiến công chống ngoại xâm thời Lý, Trần, Lam Sơn và đặc điểm các đới khí hậu châu Á, châu Âu.",
            "Khai thác tốt lược đồ và bảng số liệu dân số các châu lục; cần chú ý so sánh đặc điểm địa hình giữa các khu vực."
          ],
          D: [
            "Trình bày được nét chính về chế độ phong kiến và vị trí địa lí các châu lục; cần luyện thêm kĩ năng nhận xét biểu đồ.",
            "Nhớ được các cuộc khởi nghĩa lớn thời Đại Việt; cần chú ý hệ thống lại diễn biến các sự kiện theo trục thời gian."
          ],
          CD: [
            "Còn nhầm lẫn các triều đại lịch sử Đại Việt và vị trí các đại dương, châu lục; cần sử dụng lược đồ thường xuyên khi học bài."
          ]
        },
        '8': {
          T: [
            "Phân tích thấu đáo các cuộc cách mạng tư sản, Cách mạng công nghiệp và tiến trình lịch sử Việt Nam từ thế kỉ XVI đến đầu thế kỉ XX.",
            "Nắm vững đặc điểm địa hình, khí hậu, thủy văn, thổ nhưỡng và sinh vật Việt Nam; kĩ năng đọc Atlat Địa lí rất thành thạo.",
            "Đánh giá sắc nét công cuộc thực thi chủ quyền của nhà nước Đại Việt tại quần đảo Hoàng Sa, Trường Sa qua tư liệu lịch sử."
          ],
          K: [
            "Hiểu rõ nguyên nhân nhà Nguyễn mất nước và các phong trào yêu nước cuối thế kỉ XIX; trình bày bài tự luận mạch lạc.",
            "Phân tích tốt sự phân hóa đa dạng của thiên nhiên Việt Nam; cần chú ý liên hệ vấn đề bảo vệ tài nguyên biển đảo."
          ],
          D: [
            "Nêu được một số sự kiện lịch sử cận đại và đặc điểm gió mùa ở Việt Nam; cần rèn thêm kĩ năng khai thác Atlat.",
            "Trình bày được nét chính về phong trào Cần Vương và các hệ thống sông lớn nước ta; cần rèn cách giải thích ngắn gọn."
          ],
          CD: [
            "Chưa nắm được mạch nối giữa các sự kiện lịch sử cận đại và đặc điểm sông ngòi, khí hậu Việt Nam; cần tích cực ôn tập."
          ]
        },
        '9': {
          T: [
            "Đánh giá sắc bén tiến trình lịch sử thế giới từ 1918 đến nay và thắng lợi vĩ đại của cách mạng Việt Nam trong hai cuộc kháng chiến, công cuộc Đổi mới.",
            "Phân tích tổng hợp xuất sắc địa lí dân cư, các ngành kinh tế và 7 vùng kinh tế Việt Nam; vẽ và nhận xét biểu đồ chuẩn xác.",
            "Vận dụng linh hoạt kiến thức lịch sử - địa lí vào giải quyết các câu hỏi liên hệ thực tiễn phát triển bền vững vùng kinh tế."
          ],
          K: [
            "Nắm chắc các mốc son lịch sử Việt Nam từ 1930 đến nay và thế mạnh phát triển kinh tế của từng vùng miền nước ta.",
            "Vẽ đúng biểu đồ cột, tròn, đường, kết hợp; cần rèn thêm phần giải thích nguyên nhân chuyển dịch cơ cấu kinh tế."
          ],
          D: [
            "Ghi nhớ được các sự kiện lớn của lịch sử dân tộc thế kỉ XX và kể tên được các vùng kinh tế trọng điểm; cần luyện thêm kĩ năng vẽ biểu đồ.",
            "Biết khai thác bảng số liệu kinh tế vùng; cần ôn kĩ ý nghĩa lịch sử các chiến dịch lớn trong hai cuộc kháng chiến."
          ],
          CD: [
            "Còn lúng túng khi hệ thống hóa các giai đoạn cách mạng Việt Nam và xử lí số liệu vẽ biểu đồ Địa lí; cần ôn tập trọng tâm."
          ]
        }
      }
    },

    // 6. MÔN GIÁO DỤC CÔNG DÂN (GDCD)
    gdcd: {
      T: [
        "Nắm vững các chuẩn mực đạo đức và quy định pháp luật; biết vận dụng linh hoạt để giải quyết các tình huống thực tiễn.",
        "Ý thức công dân gương mẫu, có lối sống lành mạnh, chuẩn mực; tích cực tham gia các hoạt động xã hội của trường lớp.",
        "Lập luận sắc bén khi xử lý tình huống đạo đức và pháp luật; kĩ năng sống và giao tiếp rất tốt."
      ],
      K: [
        "Hiểu rõ các bài học đạo đức và pháp luật; có ý thức chấp hành tốt nội quy và quy định của nhà trường.",
        "Xử lý tốt các tình huống giả định trong bài học; cần chủ động bày tỏ quan điểm cá nhân mạnh dạn hơn."
      ],
      D: [
        "Nắm được nội dung cơ bản của bài học; cần chú ý liên hệ bài học vào thực tế cuộc sống hàng ngày để tự rèn luyện."
      ],
      CD: [
        "Chưa nắm chắc nội dung các bài học đạo đức, pháp luật; cần chú ý lắng nghe và rèn luyện hành vi đúng chuẩn mực."
      ],
      byGrade: {
        '6': {
          T: [
            "Thực hành chuẩn mực các giá trị tự hào truyền thống gia đình, yêu thương con người, siêng năng, kiên trì và tiết kiệm.",
            "Hiểu rõ quyền cơ bản của trẻ em, có tinh thần tự lập và biết cách ứng phó an toàn trong các tình huống nguy hiểm."
          ],
          K: [
            "Nhận biết đúng hành vi tôn trọng sự thật, tự lập và quyền, bổn phận của trẻ em; tích cực tham gia thảo luận nhóm.",
            "Biết trân trọng truyền thống gia đình, quê hương và có ý thức rèn tính tiết kiệm trong sinh hoạt hằng ngày."
          ],
          D: [
            "Nêu được biểu hiện của siêng năng, tiết kiệm và quyền trẻ em; cần rèn thêm cách xử lí tình huống ứng xử hằng ngày."
          ],
          CD: [
            "Còn thụ động trong giờ học, chưa biết phân tích các tình huống về quyền và bổn phận trẻ em; cần chú ý bài học hơn."
          ]
        },
        '7': {
          T: [
            "Thể hiện rõ nét phẩm chất trung thực, tự trọng, giữ chữ tín và biết cách quản lí tiền hợp lí, khoa học.",
            "Nhận diện và đề xuất giải pháp thiết thực phòng, chống bạo lực học đường và các tệ nạn xã hội quanh em."
          ],
          K: [
            "Hiểu ý nghĩa của việc quan tâm, cảm thông, chia sẻ và biết lập kế hoạch chi tiêu cá nhân phù hợp lứa tuổi.",
            "Biết cách ứng xử văn hóa để phòng tránh bạo lực học đường và giữ gìn chữ tín với thầy cô, bạn bè."
          ],
          D: [
            "Nắm được dấu hiệu của bạo lực học đường và nguyên tắc giữ chữ tín; cần mạnh dạn hơn khi phát biểu xây dựng bài."
          ],
          CD: [
            "Chưa nắm vững quy định phòng chống bạo lực học đường và các kĩ năng ứng phó tình huống; cần đọc lại nội dung bài học."
          ]
        },
        '8': {
          T: [
            "Phân tích sắc sảo các vấn đề bảo vệ lẽ phải, bảo vệ môi trường, tài nguyên thiên nhiên và phòng chống bạo lực gia đình.",
            "Nắm vững quyền và nghĩa vụ lao động của công dân, biết lập kế hoạch chi tiêu tài chính và phòng tránh tai nạn vũ khí, cháy nổ."
          ],
          K: [
            "Hiểu rõ tác hại của tệ nạn xã hội và quy định pháp luật về phòng chống bạo lực gia đình; xử lí tình huống pháp luật khá tốt.",
            "Nhận thức đúng trách nhiệm tôn trọng sự đa dạng của các dân tộc và tích cực tham gia bảo vệ môi trường xanh."
          ],
          D: [
            "Nắm được quy định cơ bản về độ tuổi lao động và bảo vệ môi trường; cần liên hệ thực tiễn sâu sắc hơn."
          ],
          CD: [
            "Còn lúng túng khi phân tích tình huống pháp luật về lao động và phòng chống tệ nạn xã hội; cần ôn tập kĩ hơn."
          ]
        },
        '9': {
          T: [
            "Sống có lí tưởng cao đẹp, thể hiện tinh thần khoan dung, tích cực hoạt động cộng đồng và ý thức trách nhiệm công dân.",
            "Vận dụng chuẩn xác quy định pháp luật về quyền tự do kinh doanh, nghĩa vụ nộp thuế, quyền tham gia quản lí nhà nước và phòng chống tham nhũng."
          ],
          K: [
            "Hiểu rõ trách nhiệm của thanh niên trong xây dựng đất nước và các quyền dân chủ của công dân; lập luận tình huống chắc chắn.",
            "Có ý thức tìm hiểu pháp luật về hôn nhân, gia đình, bảo vệ hòa bình và thực hành tiêu dùng thông minh."
          ],
          D: [
            "Trình bày được khái niệm sống có lí tưởng, khoan dung và quyền, nghĩa vụ cơ bản của công dân; cần phân tích tình huống rõ hơn."
          ],
          CD: [
            "Chưa nắm chắc các quy định pháp luật về quyền và nghĩa vụ công dân lớp 9; cần dành thời gian ôn tập bài đầy đủ."
          ]
        }
      }
    },

    // 7. MÔN TIN HỌC
    tin_hoc: {
      T: [
        "Tư duy thuật toán và lập trình tốt; sử dụng thành thạo các phần mềm ứng dụng; thao tác máy tính nhanh nhẹn, chính xác.",
        "Tiếp thu bài nhanh, sáng tạo trong việc thiết kế sản phẩm số; thực hiện xuất sắc các dự án học tập Tin học.",
        "Nắm vững kiến thức an toàn thông tin và ứng xử văn hóa trên không gian mạng; có tinh thần hỗ trợ bạn bè nhiệt tình."
      ],
      K: [
        "Thao tác máy tính khá thành thạo; nắm vững các câu lệnh cơ bản và thực hiện tốt bài thực hành trên máy.",
        "Hoàn thành các nhiệm vụ được giao; cần rèn luyện thêm kĩ năng gõ phím nhanh và xử lý các bài tập nâng cao."
      ],
      D: [
        "Nắm được các thao tác cơ bản trên máy tính; cần dành thêm thời gian thực hành để nâng cao kĩ năng thao tác."
      ],
      CD: [
        "Kĩ năng thực hành trên máy tính còn chậm, chưa nắm vững các thao tác cơ bản; cần chú ý thực hành nhiều hơn."
      ],
      byGrade: {
        '6': {
          T: [
            "Phân biệt chuẩn xác thông tin, dữ liệu và đơn vị đo dữ liệu; thiết kế sơ đồ tư duy và định dạng văn bản Word rất đẹp, khoa học.",
            "Hiểu rõ nguyên lí mạng máy tính, Internet và thực hành tìm kiếm thông tin, gửi thư điện tử an toàn, văn minh."
          ],
          K: [
            "Thực hiện tốt thao tác quản lí tệp, thư mục, chèn bảng và hình ảnh trong phần mềm soạn thảo; cần rèn thêm kĩ năng gõ mười ngón.",
            "Biết cách trình bày sơ đồ tư duy rõ ràng và tìm kiếm tài liệu học tập trên Internet đúng từ khóa."
          ],
          D: [
            "Tạo và lưu được tệp văn bản, sơ đồ tư duy cơ bản; cần chú ý hơn quy tắc an toàn khi sử dụng Internet."
          ],
          CD: [
            "Còn chậm khi định dạng văn bản và tổ chức thư mục trên máy tính; cần tích cực thực hành thêm ở phòng máy."
          ]
        },
        '7': {
          T: [
            "Sử dụng thành thạo phần mềm bảng tính (Excel) với các hàm SUM, AVERAGE, MAX, MIN và thiết kế bài trình chiếu sinh động.",
            "Hiểu rõ chức năng hệ điều hành, mạng xã hội an toàn và mô phỏng đúng thuật toán tìm kiếm tuần tự, nhị phân, sắp xếp."
          ],
          K: [
            "Lập được công thức tính toán trong bảng tính và tạo hiệu ứng trình chiếu hợp lí; cần chú ý định dạng bảng số liệu gọn đẹp hơn.",
            "Phân biệt được thiết bị vào - ra và biết thực hành mô tả các bước thuật toán tìm kiếm, sắp xếp cơ bản."
          ],
          D: [
            "Nhập được dữ liệu vào bảng tính và tạo được trang trình chiếu đơn giản; cần ôn lại cú pháp các hàm cơ bản."
          ],
          CD: [
            "Hay nhập sai công thức hàm trong bảng tính và chưa hiểu rõ các bước thuật toán tìm kiếm, sắp xếp; cần ôn luyện thêm."
          ]
        },
        '8': {
          T: [
            "Sử dụng linh hoạt địa chỉ tương đối, tuyệt đối, lọc và sắp xếp dữ liệu trong bảng tính; biên tập tài liệu số có tính thẩm mĩ cao.",
            "Lập trình trực quan (Scratch) xuất sắc với biến, biểu thức, cấu trúc rẽ nhánh và vòng lặp; tuân thủ nghiêm túc đạo đức số."
          ],
          K: [
            "Hiểu sự khác biệt giữa địa chỉ tương đối và tuyệt đối trong Excel; viết được chương trình Scratch có dùng biến và vòng lặp.",
            "Biết chèn biểu đồ trực quan từ bảng dữ liệu và tôn trọng bản quyền khi sử dụng tài nguyên số."
          ],
          D: [
            "Biết lọc dữ liệu đơn giản và lắp ghép khối lệnh điều kiện trong lập trình trực quan; cần rèn thêm tư duy gỡ lỗi."
          ],
          CD: [
            "Còn lúng túng khi sử dụng địa chỉ ô tuyệt đối ($) và xây dựng thuật toán có cấu trúc rẽ nhánh; cần thực hành nhiều hơn."
          ]
        },
        '9': {
          T: [
            "Vận dụng thành thạo các hàm điều kiện (IF, COUNTIF, SUMIF) giải quyết bài toán quản lí tài chính thực tế trên bảng tính.",
            "Khai thác hiệu quả phần mềm mô phỏng, làm video/sản phẩm đa phương tiện sáng tạo và hiểu rõ vấn đề pháp lí trong môi trường số."
          ],
          K: [
            "Sử dụng khá tốt hàm điều kiện, đếm có điều kiện và công cụ xác thực dữ liệu; cần rèn thêm bài toán lồng nhiều hàm.",
            "Thực hành tốt phần mềm mô phỏng khoa học và biên tập bài trình chiếu/video giới thiệu chủ đề học tập rõ nét."
          ],
          D: [
            "Áp dụng được hàm IF đơn giản và thao tác cơ bản với phần mềm chỉnh sửa ảnh/video; cần chú ý kiểm tra điều kiện logic."
          ],
          CD: [
            "Hay nhầm lẫn cú pháp hàm COUNTIF, SUMIF, IF và chưa hoàn thành đầy đủ sản phẩm dự án số; cần tập trung thực hành lại."
          ]
        }
      }
    },

    // 8. MÔN CÔNG NGHỆ
    cong_nghe: {
      T: [
        "Nắm vững nguyên lý kĩ thuật và công nghệ; kĩ năng thực hành thiết kế, lắp ráp và ứng dụng vào đời sống rất tốt.",
        "Sáng tạo trong các sản phẩm thực hành công nghệ; có ý thức bảo vệ môi trường và an toàn lao động tuyệt đối."
      ],
      K: [
        "Hiểu được các quy trình công nghệ; thao tác thực hành cẩn thận, đúng kĩ thuật và hoàn thành tốt sản phẩm."
      ],
      D: [
        "Nắm được kiến thức cơ bản; cần chú ý quan sát và cẩn thận hơn trong các giờ thực hành kĩ thuật."
      ],
      CD: [
        "Chưa nắm được quy trình kĩ thuật; thao tác thực hành còn lúng túng, cần cố gắng học hỏi và rèn luyện thêm."
      ],
      byGrade: {
        '6': {
          T: [
            "Hiểu rõ kiến trúc nhà ở thông minh, cách bảo quản chế biến thực phẩm an toàn, lựa chọn trang phục và sử dụng đồ dùng điện tiết kiệm.",
            "Biết thiết kế thực đơn bữa ăn dinh dưỡng cân đối và đề xuất cách phối hợp trang phục phù hợp hoàn cảnh."
          ],
          K: [
            "Nắm chắc nguyên tắc xây dựng bữa ăn dinh dưỡng và an toàn điện trong gia đình; sản phẩm thực hành gọn gàng, sạch sẽ.",
            "Phân biệt được các loại vải thông dụng và biết cách đọc thông số công suất trên thiết bị điện gia dụng."
          ],
          D: [
            "Biết các nhóm chất dinh dưỡng và công dụng đồ dùng điện gia đình; cần rèn thêm kĩ năng tính toán tiêu thụ điện năng."
          ],
          CD: [
            "Chưa nắm được quy trình bảo quản thực phẩm và cách sử dụng an toàn các thiết bị điện gia dụng; cần ôn tập thêm."
          ]
        },
        '7': {
          T: [
            "Nắm vững quy trình trồng trọt, nhân giống cây trồng, bảo vệ rừng và kĩ thuật chăn nuôi, nuôi trồng thủy sản bền vững.",
            "Biết vận dụng kiến thức chọn giống, chăm sóc và phòng trừ sâu bệnh thân thiện môi trường vào thực tế gia đình."
          ],
          K: [
            "Hiểu rõ kĩ thuật làm đất, bón phân, chăm sóc cây trồng và vật nuôi đúng quy trình; tích cực tham gia thực hành nông nghiệp.",
            "Nêu được biện pháp bảo vệ môi trường nuôi thủy sản và vai trò trồng, chăm sóc rừng phòng hộ."
          ],
          D: [
            "Nhận biết được một số loại giống cây trồng, vật nuôi và vai trò của rừng; cần chú ý trình tự các bước kĩ thuật."
          ],
          CD: [
            "Chưa phân biệt được các phương pháp nhân giống và biện pháp phòng trừ sâu bệnh an toàn; cần xem kĩ bài học."
          ]
        },
        '8': {
          T: [
            "Đọc và vẽ chuẩn xác hình chiếu vuông góc, bản vẽ kĩ thuật; am hiểu truyền động cơ khí, an toàn điện và thiết kế kĩ thuật sáng tạo.",
            "Thiết kế được mô hình sản phẩm kĩ thuật ứng dụng mạch cảm biến đơn giản và phân tích đúng thông số tỉ số truyền cơ khí."
          ],
          K: [
            "Vẽ được ba hình chiếu của vật thể đơn giản và lắp ráp đúng mạch điện điều khiển cơ bản; thao tác thực hành an toàn.",
            "Hiểu nguyên lí hoạt động của bộ truyền động đai, xích, bánh răng và quy tắc phòng tránh tai nạn điện."
          ],
          D: [
            "Nhận diện được các khối hình học trong bản vẽ kĩ thuật và dụng cụ cơ khí cầm tay; cần rèn thêm độ chính xác khi vẽ."
          ],
          CD: [
            "Còn nhầm lẫn vị trí các hình chiếu đứng, bằng, cạnh và quy tắc sơ cứu người bị tai nạn điện; cần thực hành lại."
          ]
        },
        '9': {
          T: [
            "Thiết kế và lắp đặt thành thạo mạch điện trong nhà đúng sơ đồ nguyên lí, sơ đồ lắp đặt; có định hướng nghề nghiệp kĩ thuật rõ ràng.",
            "Tính toán chính xác tiết diện dây dẫn, lựa chọn aptomat phù hợp và đánh giá tốt năng lực bản thân theo nhóm nghề công nghệ."
          ],
          K: [
            "Sử dụng đúng đồng hồ đo điện, thiết bị đóng cắt và lắp hoàn chỉnh bảng điện cơ bản; luôn tuân thủ quy tắc an toàn điện.",
            "Phân tích được các yếu tố ảnh hưởng đến lựa chọn nghề nghiệp trong lĩnh vực kĩ thuật, công nghệ."
          ],
          D: [
            "Đọc được sơ đồ nguyên lí mạch điện đơn giản và nắm được hệ thống giáo dục nghề nghiệp; cần rèn kĩ năng nối dây chắc chắn."
          ],
          CD: [
            "Còn lúng túng khi phân biệt sơ đồ nguyên lí với sơ đồ lắp đặt và đấu nối mạch điện; cần có sự hướng dẫn trực tiếp khi thực hành."
          ]
        }
      }
    },

    // 9. NHẬN XÉT MÔN HỌC CHUNG THEO MỨC ĐIỂM (Dùng chung cho mọi môn)
    chung_diem: {
      T: [
        "Hoàn thành xuất sắc nhiệm vụ học tập của môn học; tiếp thu bài nhanh, tư duy tốt, tích cực phát biểu.",
        "Nắm vững kiến thức trọng tâm, kĩ năng làm bài chắc chắn; làm bài thi đạt điểm cao, bài vở sạch đẹp.",
        "Học tập chăm chỉ, có tinh thần tự học cao, luôn chủ động tìm tòi mở rộng kiến thức môn học.",
        "Kĩ năng vận dụng kiến thức vào thực tiễn xuất sắc; luôn gương mẫu và giúp đỡ các bạn cùng tiến bộ."
      ],
      K: [
        "Nắm chắc các kiến thức cơ bản của môn học; hoàn thành tốt các bài kiểm tra và bài tập trên lớp.",
        "Có ý thức học tập nghiêm túc, làm bài cẩn thận; cần tự tin hơn khi thử sức với các bài tập vận dụng nâng cao.",
        "Tiếp thu bài tương đối nhanh, có nhiều tiến bộ; cần phát huy tính chủ động phát biểu trong giờ học."
      ],
      D: [
        "Nắm được kiến thức cơ bản của bài học; cần chú ý tập trung nghe giảng để nâng cao kết quả học tập.",
        "Hoàn thành các bài tập ở mức độ cơ bản; cần dành thêm thời gian ôn tập và tự rèn luyện ở nhà."
      ],
      CD: [
        "Chưa nắm vững kiến thức trọng tâm của môn học; cần cố gắng nhiều hơn, chăm chỉ học bài và nhờ thầy cô hỗ trợ."
      ],
      byGrade: {
        '6': {
          T: [
            "Thích nghi rất nhanh với phương pháp học tập bậc THCS; ghi chép khoa học và hoàn thành xuất sắc mọi nhiệm vụ môn học.",
            "Chủ động tìm hiểu bài mới, tích cực phát biểu và hỗ trợ các bạn trong nhóm học tập rất hiệu quả."
          ],
          K: [
            "Có ý thức làm quen nề nếp học tập lớp 6 rất tốt; cần rèn thêm kĩ năng tự tóm tắt kiến thức trọng tâm sau mỗi bài."
          ],
          D: [
            "Hoàn thành các bài tập cơ bản của chương trình lớp 6; cần tập trung nghe giảng và chuẩn bị bài đầy đủ hơn trước khi đến lớp."
          ],
          CD: [
            "Còn bỡ ngỡ với cách học bậc THCS, ghi bài chưa đầy đủ; cần rèn thói quen tự học và trao đổi thêm với thầy cô."
          ]
        },
        '7': {
          T: [
            "Giữ vững phong độ học tập xuất sắc ở lớp 7; tư duy độc lập tốt và trình bày bài kiểm tra rõ ràng, sáng tạo.",
            "Tích cực tham gia các dự án học tập và hoạt động nhóm; luôn đạt kết quả cao trong các đợt kiểm tra đánh giá."
          ],
          K: [
            "Tiếp thu tốt kiến thức lớp 7, làm bài tập đầy đủ; cần rèn thêm kĩ năng hệ thống hóa kiến thức trước kì kiểm tra."
          ],
          D: [
            "Nắm được nội dung cốt lõi của môn học lớp 7; cần tăng cường làm thêm bài tập thực hành để nâng cao điểm số."
          ],
          CD: [
            "Kết quả học tập lớp 7 chưa ổn định, còn thiếu tập trung trong giờ học; cần nỗ lực ôn tập lại kiến thức cơ bản."
          ]
        },
        '8': {
          T: [
            "Tư duy logic và kĩ năng vận dụng kiến thức lớp 8 rất tốt; chủ động đào sâu kiến thức và đạt thành tích nổi bật.",
            "Tác phong học tập chững chạc, nghiêm túc; giải quyết tốt các dạng bài tập tổng hợp và câu hỏi vận dụng cao."
          ],
          K: [
            "Nắm chắc kiến thức trọng tâm chương trình lớp 8; cần phát huy tính tự giác hơn khi làm các bài tập phân hóa."
          ],
          D: [
            "Hoàn thành yêu cầu cần đạt ở mức cơ bản của lớp 8; cần rèn luyện sự cẩn thận và chủ động hỏi bài khi gặp phần khó."
          ],
          CD: [
            "Kiến thức nền lớp 8 còn hổng một số phần quan trọng; cần dành nhiều thời gian tự ôn tập và tham gia học phụ đạo."
          ]
        },
        '9': {
          T: [
            "Ý thức học tập cuối cấp rất cao; hệ thống kiến thức vững vàng, kĩ năng làm bài thi tổng hợp chính xác và tốc độ.",
            "Hoàn thành xuất sắc mọi bài kiểm tra định kì lớp 9, sẵn sàng nền tảng vững chắc cho kì thi chuyển cấp sắp tới."
          ],
          K: [
            "Nghiêm túc ôn tập kiến thức lớp 9, nắm chắc các dạng bài trọng tâm; cần rèn thêm tâm lí vững vàng và phân bổ thời gian làm bài."
          ],
          D: [
            "Nắm được kiến thức cơ bản lớp 9; cần tăng tốc luyện đề và củng cố những chuyên đề hay sai sót để chuẩn bị cho cuối năm."
          ],
          CD: [
            "Cần tập trung cao độ hơn cho năm học cuối cấp, tránh chủ quan và phải rà soát ôn luyện lại ngay các kiến thức cốt lõi."
          ]
        }
      }
    },

    // =======================================================================
    // 10. CÁC MÔN ĐÁNH GIÁ CHỈ BẰNG NHẬN XÉT (Mức: Đạt - Đ / Chưa đạt - CĐ)
    // =======================================================================

    // GIÁO DỤC THỂ CHẤT (GDTC)
    gdtc: {
      D: [
        "Thể lực tốt, thực hiện chuẩn xác các động tác bài tập thể dục; tích cực rèn luyện nâng cao sức khỏe.",
        "Nắm chắc kĩ thuật động tác, tích cực tham gia các trò chơi vận động; có tinh thần đồng đội tốt.",
        "Nhanh nhẹn, có ý thức kỉ luật tốt trong giờ học; hoàn thành tốt các nội dung kiểm tra tiêu chuẩn rèn luyện thân thể.",
        "Tích cực tham gia các hoạt động thể dục thể thao của trường lớp; có ý thức tự giác rèn luyện thân thể mỗi ngày."
      ],
      CD: [
        "Thể lực còn hạn chế, động tác chưa chuẩn xác; cần tích cực tập luyện thường xuyên để nâng cao sức khỏe.",
        "Còn e dè, chưa tích cực tham gia các bài tập vận động; cần chú ý rèn luyện kỉ luật và tinh thần thể thao."
      ],
      byGrade: {
        '6': {
          D: [
            "Thực hiện đúng kĩ thuật đội hình đội ngũ, chạy cự li ngắn 60m và bài thể dục nhịp điệu lớp 6 với tinh thần sôi nổi.",
            "Có ý thức khởi động kĩ trước khi tập, phối hợp nhịp nhàng cùng bạn trong các nội dung thể thao tự chọn.",
            "Hoàn thành tốt các bài tập rèn luyện tư thế và vận động cơ bản đầu cấp; có tinh thần kỉ luật giờ học tốt."
          ],
          CD: [
            "Động tác đội hình đội ngũ và bước chạy cự li ngắn lớp 6 còn chậm; cần tích cực tập luyện thể dục buổi sáng.",
            "Còn thiếu chủ động khi tham gia khởi động và thực hiện bài thể dục nhịp điệu; cần luyện tập thêm tại nhà."
          ]
        },
        '7': {
          D: [
            "Thực hiện chuẩn kĩ thuật bật xa tại chỗ, chạy giữa quãng và các động tác ném bóng, đá cầu trong chương trình lớp 7.",
            "Thể lực phát triển cân đối, chấp hành nghiêm túc quy định an toàn sân bãi và tích cực tập luyện thể thao tự chọn.",
            "Biết phối hợp nhịp thở khi chạy bền và hoàn thành đúng chỉ tiêu rèn luyện thể lực lứa tuổi lớp 7."
          ],
          CD: [
            "Kĩ thuật bật nhảy và phối hợp chân tay trong giờ GDTC lớp 7 chưa đều; cần kiên trì rèn luyện thể lực thêm.",
            "Còn bỏ dở cự li chạy và chưa thực hiện đúng động tác bổ trợ; cần rèn sức bền thường xuyên hơn."
          ]
        },
        '8': {
          D: [
            "Nắm chắc kĩ thuật chạy bền, nhảy xa kiểu ngồi và bài thể dục liên hoàn lớp 8; sức bền và sự dẻo dai tốt.",
            "Thể hiện tinh thần thi đấu trung thực, đoàn kết trong môn thể thao tự chọn (cầu lông/bóng chuyền/bóng đá).",
            "Thực hiện tốt các động tác phối hợp, giữ thăng bằng và chủ động rèn luyện thể chất ngoài giờ học."
          ],
          CD: [
            "Sức bền khi chạy cự li trung bình và kĩ thuật nhảy xa lớp 8 chưa đạt yêu cầu; cần tập thở đều và vận động thường xuyên.",
            "Chưa hoàn thành đủ số lượt tập luyện môn tự chọn trên sân; cần nghiêm túc hơn trong giờ học thực hành."
          ]
        },
        '9': {
          D: [
            "Hoàn thành xuất sắc bài kiểm tra chạy bền, nhảy cao/nhảy xa và các kĩ chiến thuật môn thể thao tự chọn lớp 9.",
            "Tác phong nhanh nhẹn, thể lực sung sức, có ý thức tự lập kế hoạch rèn luyện sức khỏe phục vụ học tập cuối cấp.",
            "Biết vận dụng kiến thức dinh dưỡng và phòng tránh chấn thương để duy trì phong độ thể lực ổn định."
          ],
          CD: [
            "Chưa đạt chuẩn cự li chạy hoặc kĩ thuật động tác nâng cao lớp 9; cần dành thời gian rèn luyện thể chất đều đặn.",
            "Còn hạn chế về sức bật và độ dẻo dai ở bài kiểm tra cuối kì; cần tích cực vận động nâng cao thể lực."
          ]
        }
      }
    },

    // NGHỆ THUẬT - ÂM NHẠC
    nghe_thuat_am_nhac: {
      D: [
        "Cảm thụ âm nhạc tốt, hát đúng cao độ, trường độ và nhịp điệu bài hát; tự tin biểu diễn trước lớp.",
        "Nắm chắc các nốt nhạc và nhạc lí cơ bản; tích cực tham gia các hoạt động hát tập thể và gõ đệm theo bài hát.",
        "Yêu thích âm nhạc, giọng hát trong sáng, biết thể hiện cảm xúc phù hợp với giai điệu bài hát."
      ],
      CD: [
        "Còn hát sai nhịp hoặc chưa thuộc lời bài hát; cần chú ý lắng nghe giai điệu và tích cực luyện tập hơn."
      ],
      byGrade: {
        '6': {
          D: [
            "Hát đúng giai điệu, thuộc lời các bài hát lớp 6, đọc đúng tên nốt bài đọc nhạc và biết sử dụng nhạc cụ gõ đệm nhịp nhàng.",
            "Tích cực tham gia hát tốp ca, thể hiện tình cảm vui tươi phù hợp sắc thái bài hát dân ca và ca khúc thiếu nhi."
          ],
          CD: [
            "Còn lúng túng khi đọc tên nốt nhạc và giữ nhịp gõ đệm; cần nghe mẫu nhiều lần và luyện hát thuộc lời bài hát.",
            "Chưa hát đúng cao độ ở một số đoạn chuyển nhịp; cần mạnh dạn luyện tập cùng bạn trong giờ học."
          ]
        },
        '7': {
          D: [
            "Hát rõ lời, diễn cảm, đọc đúng cao độ các bài tập đọc nhạc nhịp 2/4, 3/4 và chơi tốt tiết tấu nhạc cụ giai điệu lớp 7.",
            "Hiểu và cảm thụ tốt nét đẹp một số bài dân ca vùng miền và tác phẩm âm nhạc truyền thống."
          ],
          CD: [
            "Chưa giữ được trường độ nốt móc đơn, nốt trắng khi đọc nhạc và còn ngại biểu diễn trước lớp; cần luyện tập thêm.",
            "Còn sai nhịp khi ghép phần gõ đệm với bài hát lớp 7; cần chú ý quan sát kí hiệu trường độ trong bản nhạc."
          ]
        },
        '8': {
          D: [
            "Hát đúng sắc thái, biết hát bè hoặc kết hợp vận động phụ họa sáng tạo; đọc nhạc nhịp 4/4 và phân tích được cấu trúc bài hát lớp 8.",
            "Có kiến thức tốt về các nhạc cụ truyền thống dân tộc và tác phẩm âm nhạc cổ điển thế giới."
          ],
          CD: [
            "Khả năng giữ cao độ khi hát kết hợp nhạc cụ còn chệch nhịp; cần ôn lại các kí hiệu âm nhạc cơ bản.",
            "Chưa hoàn thành phần đọc nhạc nhịp 4/4 và biểu diễn nhóm; cần tích cực tham gia luyện tập hơn."
          ]
        },
        '9': {
          D: [
            "Thể hiện tự tin, truyền cảm các ca khúc tuổi học trò, quê hương đất nước; nắm vững nhạc lí và thực hành nhạc cụ lớp 9 rất tốt.",
            "Biết đánh giá, thưởng thức âm nhạc tinh tế và chủ động dàn dựng tiết mục biểu diễn nhóm sáng tạo."
          ],
          CD: [
            "Còn hát thiếu tự tin hoặc chưa hoàn thành phần thực hành đọc nhạc, nhạc cụ lớp 9; cần tích cực tham gia tập luyện cùng nhóm.",
            "Chưa nắm vững kiến thức nhạc lí về giọng trưởng, giọng thứ và quãng; cần xem lại bài học trên lớp."
          ]
        }
      }
    },

    // NGHỆ THUẬT - MĨ THUẬT
    nghe_thuat_my_thuat: {
      D: [
        "Kĩ năng vẽ tranh và phối màu tốt; ý tưởng sáng tạo độc đáo, sản phẩm mĩ thuật sinh động và giàu tính thẩm mĩ.",
        "Nắm vững các kĩ thuật tạo hình cơ bản; bài vẽ có bố cục cân đối, màu sắc hài hòa, trình bày sạch sẽ.",
        "Chủ động thực hiện sản phẩm, biết cảm thụ và chia sẻ ý kiến nhận xét tác phẩm mĩ thuật một cách tự tin."
      ],
      CD: [
        "Kĩ năng vẽ hình và phối màu còn hạn chế; cần cẩn thận hơn khi hoàn thiện sản phẩm và chú ý bố cục tranh."
      ],
      byGrade: {
        '6': {
          D: [
            "Biết vận dụng chấm, nét, hình, mảng, màu sắc cơ bản để vẽ tranh đề tài và tạo hình sản phẩm thủ công lớp 6 rất sinh động.",
            "Trình bày bài vẽ sạch đẹp, màu sắc tươi sáng và bước đầu biết giới thiệu ý tưởng sản phẩm của mình."
          ],
          CD: [
            "Bố cục hình vẽ còn rời rạc, tô màu chưa đều và thường nộp bài chậm; cần chuẩn bị đủ họa phẩm khi đến lớp.",
            "Chưa hoàn thiện đủ sản phẩm tạo hình theo yêu cầu môn Mĩ thuật 6; cần tập trung thực hành tại lớp."
          ]
        },
        '7': {
          D: [
            "Nắm chắc nguyên lí cân bằng, tương phản, nhịp điệu; vẽ tốt tranh tĩnh vật, trang trí chữ và sản phẩm tạo hình 3D lớp 7.",
            "Có óc quan sát tinh tế, biết sử dụng vật liệu tái chế để sáng tạo sản phẩm mĩ thuật ứng dụng đẹp mắt."
          ],
          CD: [
            "Chưa diễn tả được đậm nhạt và tỉ lệ trong tranh tĩnh vật; cần quan sát kĩ vật mẫu và luyện vẽ phác hình.",
            "Sản phẩm tạo hình 3D còn đơn giản, thiếu sự gắn kết bố cục; cần đầu tư thêm thời gian hoàn thiện."
          ]
        },
        '8': {
          D: [
            "Vận dụng sáng tạo luật xa gần và họa tiết dân tộc vào thiết kế đồ họa, tranh cổ động, thời trang trong chương trình lớp 8.",
            "Sản phẩm có tính thẩm mĩ cao, phối màu hài hòa, biết phân tích giá trị nghệ thuật một số tác phẩm mĩ thuật hiện đại."
          ],
          CD: [
            "Còn lúng túng khi dựng hình theo luật xa gần và phối màu tranh trang trí; cần chú ý quan sát hướng dẫn của giáo viên.",
            "Thiếu bài thực hành thiết kế đồ họa/trang phục theo quy định; cần bổ sung đầy đủ hồ sơ sản phẩm."
          ]
        },
        '9': {
          D: [
            "Thể hiện tư duy thiết kế chuyên sâu qua các sản phẩm mĩ thuật ứng dụng, thiết kế không gian và tranh sáng tác chủ đề lớp 9.",
            "Biết kết nối nghệ thuật thị giác với định hướng nghề nghiệp thiết kế và trưng bày, thuyết trình sản phẩm ấn tượng."
          ],
          CD: [
            "Bài thực hành còn sơ sài, chưa thể hiện rõ ý tưởng thiết kế và bố cục thẩm mĩ; cần đầu tư thời gian hoàn thiện sản phẩm.",
            "Còn thiếu phần giới thiệu, chia sẻ ý nghĩa tác phẩm mĩ thuật lớp 9; cần tích cực tham gia hoạt động nhóm."
          ]
        }
      }
    },

    // HOẠT ĐỘNG TRẢI NGHIỆM, HƯỚNG NGHIỆP (HĐTN-HN)
    hdtn_hn: {
      D: [
        "Nhiệt tình, tích cực tham gia đầy đủ các chủ đề trải nghiệm; có kĩ năng làm việc nhóm và giao tiếp rất tốt.",
        "Biết tự nhận thức bản thân, có ý thức tìm hiểu nghề nghiệp tương lai; chủ động giải quyết các vấn đề thực tiễn.",
        "Năng nổ trong các hoạt động phong trào; có tinh thần trách nhiệm, gắn kết tốt với tập thể lớp."
      ],
      CD: [
        "Còn thụ động khi tham gia các hoạt động tập thể; cần chủ động, cởi mở hơn để rèn luyện các kĩ năng sống."
      ],
      byGrade: {
        '6': {
          D: [
            "Nhanh chóng hòa nhập môi trường trường mới, tự tin khám phá sở thích bản thân và biết tự chăm sóc sức khỏe, sắp xếp góc học tập.",
            "Tích cực tham gia hoạt động giữ gìn truyền thống nhà trường, ứng xử văn minh với thầy cô và bạn bè mới.",
            "Hoàn thành tốt các nhiệm vụ trải nghiệm lớp 6, có ý thức tự lập và giữ gìn vệ sinh môi trường lớp học."
          ],
          CD: [
            "Còn rụt rè khi tham gia hoạt động tập thể lớp 6 và chưa tự giác thực hiện nhiệm vụ trực nhật, tự quản.",
            "Chưa hoàn thành đầy đủ sổ tay trải nghiệm và còn thụ động khi làm việc nhóm cùng các bạn."
          ]
        },
        '7': {
          D: [
            "Biết kiểm soát cảm xúc, rèn luyện kĩ năng hợp tác giải quyết mâu thuẫn bạn bè và tham gia tích cực các dự án cộng đồng.",
            "Có ý thức tiết kiệm tài chính cá nhân, bảo vệ cảnh quan thiên nhiên và tìm hiểu các nghề truyền thống quanh em.",
            "Tích cực chia sẻ ý kiến xây dựng kế hoạch sinh hoạt lớp và thực hiện tốt các chủ đề trải nghiệm lớp 7."
          ],
          CD: [
            "Kĩ năng làm việc nhóm và quản lí cảm xúc đôi lúc chưa tốt; cần cởi mở lắng nghe và chia sẻ cùng bạn bè.",
            "Còn thiếu tích cực trong các hoạt động thiện nguyện và bảo vệ cảnh quan trường lớp."
          ]
        },
        '8': {
          D: [
            "Thể hiện tốt kĩ năng lập kế hoạch cá nhân, quản lí chi tiêu gia đình và phòng chống bắt nạt, tệ nạn học đường.",
            "Chủ động tìm hiểu yêu cầu phẩm chất, năng lực của các nhóm nghề phổ biến trong xã hội hiện đại.",
            "Biết xây dựng dự án truyền thông nhỏ về giữ gìn môi trường xanh và văn hóa ứng xử học đường."
          ],
          CD: [
            "Chưa tích cực chuẩn bị nội dung thảo luận chủ đề hướng nghiệp và kĩ năng sống lớp 8; cần chủ động tham gia hơn.",
            "Còn lúng túng khi lập kế hoạch tài chính cá nhân và tham gia chưa đều các tiết sinh hoạt theo chủ đề."
          ]
        },
        '9': {
          D: [
            "Đánh giá đúng năng lực, sở thích, hoàn cảnh bản thân để định hướng lựa chọn con đường học tập THPT hoặc học nghề sau THCS.",
            "Có kĩ năng thích ứng với sự thay đổi, tham gia trách nhiệm các hoạt động thiện nguyện, bảo vệ môi trường địa phương.",
            "Hoàn thành tốt hồ sơ định hướng nghề nghiệp lớp 9 và thể hiện tinh thần trách nhiệm cao với tập thể cuối cấp."
          ],
          CD: [
            "Còn mơ hồ trong việc xác định sở thích nghề nghiệp và chưa hoàn thành đầy đủ phiếu thu hoạch trải nghiệm lớp 9.",
            "Thiếu chủ động trong các buổi tư vấn hướng nghiệp và hoạt động tập thể cuối cấp; cần tích cực tham gia hơn."
          ]
        }
      }
    },

    // NỘI DUNG GIÁO DỤC CỦA ĐỊA PHƯƠNG (GDĐP)
    gddp: {
      D: [
        "Hiểu biết tốt về truyền thống lịch sử, văn hóa và địa lí địa phương; có ý thức giữ gìn và phát huy bản sắc quê hương.",
        "Nắm vững các chủ đề giáo dục địa phương; tích cực tham gia thảo luận và hoàn thành tốt bài thu hoạch."
      ],
      CD: [
        "Chưa nắm chắc kiến thức về văn hóa, lịch sử địa phương; cần chú ý đọc thêm tài liệu và hoàn thành bài tập."
      ],
      byGrade: {
        '6': {
          D: [
            "Nắm được đặc điểm vị trí địa lí, danh lam thắng cảnh và lễ hội văn hóa truyền thống tiêu biểu của địa phương.",
            "Hoàn thành tốt sản phẩm giới thiệu món ăn đặc sản hoặc di tích lịch sử quê hương rất sinh động."
          ],
          CD: [
            "Chưa ghi nhớ tên các di tích, lễ hội tiêu biểu của tỉnh nhà và nộp bài thu hoạch GDĐP lớp 6 chưa đúng hạn.",
            "Còn thiếu ý thức sưu tầm tranh ảnh tư liệu địa phương theo phân công của nhóm; cần cố gắng hơn."
          ]
        },
        '7': {
          D: [
            "Hiểu rõ các nhân vật lịch sử, văn học nghệ thuật dân gian và đặc trưng khí hậu, tài nguyên thiên nhiên địa phương.",
            "Tích cực sưu tầm tư liệu và có ý thức trân trọng, quảng bá nét đẹp văn hóa các dân tộc tại địa phương."
          ],
          CD: [
            "Còn thiếu tư liệu sưu tầm khi thực hành chủ đề văn hóa dân gian địa phương; cần tích cực tham gia thảo luận nhóm.",
            "Chưa trình bày được nét đặc trưng văn hóa truyền thống của quê hương; cần đọc kĩ tài liệu GDĐP lớp 7."
          ]
        },
        '8': {
          D: [
            "Nắm vững kiến thức về làng nghề truyền thống, phát triển kinh tế và vấn đề bảo vệ môi trường sinh thái tại địa phương.",
            "Biết đề xuất những giải pháp thiết thực giúp giữ gìn cảnh quan sạch đẹp và phát triển du lịch bền vững quê hương."
          ],
          CD: [
            "Bài tìm hiểu về kinh tế và môi trường địa phương còn sơ sài; cần quan sát thực tế và ghi chép đầy đủ hơn.",
            "Chưa hoàn thành nhiệm vụ thực hành chủ đề bảo vệ môi trường địa phương lớp 8; cần bổ sung đúng hạn."
          ]
        },
        '9': {
          D: [
            "Hiểu sâu sắc các thành tựu phát triển kinh tế - xã hội, chính sách an sinh và nhu cầu nhân lực, nghề nghiệp tại địa phương.",
            "Có ý thức trách nhiệm của thế hệ trẻ trong việc xây dựng quê hương văn minh, hiện đại và gắn định hướng nghề nghiệp phù hợp."
          ],
          CD: [
            "Chưa nắm rõ xu hướng ngành nghề phát triển tại địa phương và chưa hoàn thành bài thuyết trình cuối chủ đề.",
            "Bài thu hoạch tìm hiểu cơ hội nghề nghiệp tại địa phương còn sơ sài; cần tìm hiểu kĩ và hoàn thiện lại."
          ]
        }
      }
    }
  },

  // =========================================================================
  // II. NHẬN XÉT THÁNG CẤP THCS - SỔ THEO DÕI CHẤT LƯỢNG (3 MỤC GDPT 2018)
  // Phân hóa theo Khối 6, Khối 7, Khối 8, Khối 9 và các mức T (Tốt), K (Khá), D (Đạt/Cần cố gắng)
  // =========================================================================
  monthly: {
    // 1. MÔN HỌC VÀ HOẠT ĐỘNG GIÁO DỤC (KIẾN THỨC, KĨ NĂNG)
    mon_hoc: {
      T: [
        "Trong tháng, nắm vững kiến thức trọng tâm các môn học, tiếp thu bài nhanh và hoàn thành xuất sắc các bài kiểm tra thường xuyên.",
        "Học tập chủ động, tích cực phát biểu xây dựng bài; kĩ năng vận dụng kiến thức vào giải quyết vấn đề thực tiễn rất tốt.",
        "Chuẩn bị bài đầy đủ trước khi đến lớp, ghi chép khoa học và luôn đạt kết quả nổi bật trong các hoạt động học tập.",
        "Tư duy logic tốt, hoàn thành sớm và chính xác các nhiệm vụ môn học; tích cực hỗ trợ bạn bè cùng tiến bộ."
      ],
      K: [
        "Trong tháng, nắm chắc kiến thức cơ bản của các môn học; làm bài tập đầy đủ và hoàn thành tốt nhiệm vụ được giao.",
        "Có ý thức học tập nghiêm túc, tiến bộ đều ở nhiều môn; cần mạnh dạn phát biểu và thử sức với các câu hỏi nâng cao.",
        "Hoàn thành các bài đánh giá thường xuyên đạt mức khá; cần rèn thêm kĩ năng tự tóm tắt kiến thức sau mỗi chủ đề."
      ],
      D: [
        "Trong tháng, nắm được kiến thức cơ bản của bài học; cần tập trung nghe giảng và tăng cường ôn bài tại nhà.",
        "Có cố gắng hoàn thành các bài tập cơ bản; cần chú ý chuẩn bị bài cũ chu đáo và hỏi thầy cô khi gặp nội dung chưa rõ."
      ],
      CD: [
        "Trong tháng, còn hổng nhiều kiến thức cơ bản ở một số môn học; cần tập trung nghe giảng, ghi chép bài đầy đủ và tích cực ôn luyện lại.",
        "Chưa hoàn thành đầy đủ nhiệm vụ học tập được giao; cần dành nhiều thời gian học bài ở nhà và chủ động nhờ thầy cô, bạn bè hướng dẫn thêm."
      ],
      byGrade: {
        '6': {
          T: [
            "Tháng này thích nghi rất nhanh với phương pháp học tập bậc THCS; học đều các môn, hoàn thành tốt bài thực hành KHTN, Toán, Ngữ văn.",
            "Chủ động khám phá kiến thức mới của chương trình lớp 6; trình bày bài vở sạch đẹp, khoa học và đạt nhiều điểm cao.",
            "Tích cực tham gia các hoạt động trải nghiệm và thảo luận nhóm ở lớp 6 với tinh thần hào hứng, sáng tạo."
          ],
          K: [
            "Đang bắt nhịp tốt với nề nếp học tập lớp 6; hoàn thành đầy đủ bài tập về nhà và tích cực tham gia hoạt động trên lớp.",
            "Hiểu bài và làm đúng các dạng bài cơ bản lớp 6; cần rèn thêm tính cẩn thận khi làm bài kiểm tra thường xuyên."
          ],
          D: [
            "Bước đầu làm quen với chương trình các môn lớp 6; cần rèn thói quen ghi chép bài đầy đủ và chuẩn bị sách vở đúng thời khóa biểu.",
            "Hoàn thành mức cơ bản nhiệm vụ học tập tháng này; cần dành thêm thời gian đọc trước bài mới ở nhà."
          ]
        },
        '7': {
          T: [
            "Tháng này giữ vững phong độ học tập xuất sắc ở lớp 7; tư duy phân tích tốt và vận dụng linh hoạt kiến thức liên môn.",
            "Hoàn thành vượt mức các dự án học tập và bài kiểm tra thường xuyên lớp 7; khả năng tự đọc, tự nghiên cứu rất đáng khen.",
            "Nắm chắc kiến thức trọng tâm các môn học lớp 7; trình bày bài làm rõ ràng, lập luận chặt chẽ và sáng tạo."
          ],
          K: [
            "Tiếp thu tốt nội dung bài học lớp 7 trong tháng; cần chú ý hệ thống hóa công thức và từ khóa trọng tâm sau mỗi tuần.",
            "Có tiến bộ rõ nét ở các giờ thực hành và bài tập vận dụng lớp 7; cần phát huy sự tự tin khi trình bày trước lớp."
          ],
          D: [
            "Nắm được kiến thức cốt lõi các môn học lớp 7 trong tháng; cần tăng cường luyện tập thêm để cải thiện điểm đánh giá thường xuyên.",
            "Có ý thức tham gia giờ học; cần khắc phục sự mất tập trung và ôn lại các phần kiến thức nền còn hổng."
          ]
        },
        '8': {
          T: [
            "Tháng này thể hiện tư duy logic và khả năng phân tích sâu sắc ở chương trình lớp 8; đạt thành tích nổi bật trong các bài kiểm tra.",
            "Chủ động đào sâu kiến thức, thực hiện xuất sắc các bài thực hành thí nghiệm và nhiệm vụ học tập phân hóa lớp 8.",
            "Tác phong học tập chững chạc, biết tự lập kế hoạch ôn tập và đạt hiệu quả rất cao ở hầu hết các môn học."
          ],
          K: [
            "Nắm vững nội dung trọng tâm các môn học lớp 8 trong tháng; cần rèn thêm kĩ năng giải các bài tập tổng hợp và vận dụng cao.",
            "Hoàn thành tốt các nhiệm vụ học tập lớp 8; cần phân bổ thời gian tự học hợp lí để nâng cao kết quả đều các môn."
          ],
          D: [
            "Hoàn thành các yêu cầu cần đạt mức cơ bản của chương trình lớp 8; cần chủ động trao đổi với thầy cô khi gặp chuyên đề khó.",
            "Trong tháng còn một số nội dung kiến thức lớp 8 chưa vững; cần tăng cường tự ôn luyện và làm đủ bài tập giao về nhà."
          ]
        },
        '9': {
          T: [
            "Tháng này thể hiện ý thức học tập cuối cấp rất cao; hệ thống hóa chắc kiến thức lớp 9 và làm bài đánh giá đạt độ chính xác cao.",
            "Chủ động luyện tập các chuyên đề trọng tâm lớp 9, giữ vững phong độ xuất sắc và tích cực hỗ trợ nhóm học tập.",
            "Kĩ năng tổng hợp, phân tích và giải quyết đề thi tổng hợp lớp 9 rất vững vàng; hoàn thành xuất sắc mọi nhiệm vụ tháng."
          ],
          K: [
            "Nghiêm túc ôn luyện kiến thức lớp 9 trong tháng; nắm chắc các dạng bài cơ bản và cần rèn thêm tốc độ làm bài kiểm tra.",
            "Có tiến bộ rõ rệt trong quá trình ôn tập cuối cấp; cần chú ý rà soát kĩ các lỗi sai nhỏ để tối ưu điểm số."
          ],
          D: [
            "Nắm được kiến thức cơ bản chương trình lớp 9; cần tập trung cao độ hơn cho việc ôn tập hàng tuần và củng cố kiến thức nền.",
            "Có cố gắng trong học tập tháng này; cần xây dựng thời gian biểu ôn tập nghiêm túc để chuẩn bị tốt cho các kì thi lớp 9."
          ]
        }
      }
    },

    // 2. NĂNG LỰC (CHUNG & ĐẶC THÙ THCS)
    nang_luc: {
      T: [
        "Năng lực tự chủ và tự học rất tốt; biết tự lập kế hoạch học tập, tìm kiếm tài liệu và chủ động giải quyết nhiệm vụ.",
        "Năng lực giao tiếp và hợp tác nổi bật; biết lắng nghe, chia sẻ và điều phối công việc nhóm hiệu quả.",
        "Tư duy giải quyết vấn đề linh hoạt, sáng tạo; biết đề xuất nhiều ý tưởng mới và bảo vệ quan điểm thuyết phục.",
        "Sử dụng thành thạo công nghệ thông tin và học liệu số phục vụ học tập, thuyết trình tự tin, mạch lạc."
      ],
      K: [
        "Có khả năng tự học và làm việc nhóm khá tốt; phối hợp nhịp nhàng cùng các bạn khi thực hiện nhiệm vụ chung.",
        "Biết cách thu thập thông tin và trình bày ý kiến cá nhân rõ ràng; cần rèn thêm sự tự tin khi phản biện trước đám đông.",
        "Vận dụng được kiến thức đã học để xử lí các tình huống quen thuộc; cần phát huy tính sáng tạo nhiều hơn."
      ],
      D: [
        "Bước đầu biết phối hợp cùng bạn trong hoạt động nhóm; cần rèn luyện thêm kĩ năng tự quản lí thời gian và tự học.",
        "Còn rụt rè khi phát biểu và trình bày sản phẩm trước lớp; cần mạnh dạn chia sẻ ý kiến cùng thầy cô và bạn bè."
      ],
      CD: [
        "Khả năng tự học và quản lí thời gian còn hạn chế, còn thụ động khi thực hiện nhiệm vụ học tập; cần sự nhắc nhở, hỗ trợ sát sao hơn.",
        "Chưa tích cực phối hợp khi làm việc nhóm và còn lúng túng khi trình bày ý kiến; cần rèn luyện thêm kĩ năng giao tiếp, hợp tác."
      ],
      byGrade: {
        '6': {
          T: [
            "Năng lực tự phục vụ, tự quản và thích ứng môi trường THCS rất tốt; hợp tác tích cực với bạn mới trong mọi hoạt động.",
            "Biết sử dụng sơ đồ tư duy để ghi nhớ bài học lớp 6 và thuyết trình nhóm tự tin, rõ ràng.",
            "Chủ động đặt câu hỏi tìm hiểu vấn đề và hoàn thành tốt vai trò thành viên tích cực trong nhóm."
          ],
          K: [
            "Hình thành tốt thói quen tự học đầu cấp; biết trao đổi, chia sẻ nhiệm vụ với các bạn trong bàn, trong tổ.",
            "Tham gia tích cực các hoạt động thực hành lớp 6; cần rèn thêm kĩ năng nói to, rõ ràng trước tập thể."
          ],
          D: [
            "Đang từng bước rèn luyện năng lực tự học và làm việc nhóm ở lớp 6; cần chú ý chuẩn bị đồ dùng học tập đầy đủ hơn.",
            "Còn phụ thuộc vào sự nhắc nhở khi làm việc nhóm; cần chủ động nhận và hoàn thành phần việc của mình."
          ]
        },
        '7': {
          T: [
            "Năng lực hợp tác và giải quyết vấn đề trong học tập lớp 7 rất vững; biết phân công nhiệm vụ hợp lí khi làm dự án nhóm.",
            "Có năng lực tự nghiên cứu, khai thác bảng số liệu, hình ảnh khoa học và trình bày báo cáo rất mạch lạc.",
            "Tư duy phản biện tích cực, biết lắng nghe và góp ý xây dựng cho bài làm của bạn một cách văn minh."
          ],
          K: [
            "Thực hiện tốt các nhiệm vụ tự học và thảo luận nhóm lớp 7; biết sử dụng công cụ số cơ bản để hoàn thiện sản phẩm học tập.",
            "Có tiến bộ trong năng lực giải quyết tình huống thực tiễn; cần tự tin hơn khi đảm nhận vai trò nhóm trưởng."
          ],
          D: [
            "Tham gia được hoạt động nhóm lớp 7 theo hướng dẫn; cần rèn thêm kĩ năng tự kiểm tra, đánh giá lại bài làm của bản thân.",
            "Khả năng trình bày ý tưởng cá nhân còn hạn chế; cần luyện tập diễn đạt mạch lạc hơn trong các tiết thảo luận."
          ]
        },
        '8': {
          T: [
            "Năng lực tự học, nghiên cứu khoa học và ứng dụng công nghệ số rất xuất sắc; hoàn thành nhiều sản phẩm dự án lớp 8 ấn tượng.",
            "Có khả năng lãnh đạo nhóm, phân tích nguyên nhân - hệ quả sắc bén và giải quyết tốt các bài toán thực tiễn phức hợp.",
            "Giao tiếp tự tin, ứng xử khéo léo và biết sử dụng đa dạng phương tiện trực quan khi thuyết trình."
          ],
          K: [
            "Năng lực tự chủ và hợp tác ở lớp 8 phát triển ổn định; biết phối hợp hiệu quả để hoàn thành sản phẩm học tập đúng hạn.",
            "Có khả năng tự tìm kiếm thông tin tin cậy trên Internet; cần rèn thêm kĩ năng phản biện và lập luận chặt chẽ."
          ],
          D: [
            "Biết thực hiện các bước cơ bản khi làm việc nhóm lớp 8; cần chủ động tự tìm tài liệu mở rộng thay vì chỉ học thụ động.",
            "Cần rèn thêm kĩ năng lập kế hoạch học tập cá nhân và quản lí thời gian hiệu quả hơn."
          ]
        },
        '9': {
          T: [
            "Năng lực tự học, tự định hướng và giải quyết vấn đề ở học sinh cuối cấp rất nổi bật; biết tự đánh giá năng lực để lập lộ trình ôn tập.",
            "Phối hợp làm việc nhóm chuyên nghiệp, tư duy độc lập sắc sảo và tự tin trong giao tiếp, thuyết trình các chuyên đề lớp 9.",
            "Biết vận dụng linh hoạt công nghệ và kĩ năng sống vào tìm hiểu nghề nghiệp tương lai phù hợp với bản thân."
          ],
          K: [
            "Có năng lực tự chủ tốt trong ôn tập lớp 9; biết hợp tác chia sẻ kinh nghiệm học tập hiệu quả cùng bạn bè.",
            "Xử lí tốt các nhiệm vụ thực hành và thuyết trình; cần tiếp tục rèn bản lĩnh bình tĩnh trong các bài kiểm tra áp lực thời gian."
          ],
          D: [
            "Có ý thức phối hợp cùng bạn trong nhóm ôn tập lớp 9; cần tăng cường tính tự giác và tự lập kế hoạch học tập hàng tuần.",
            "Năng lực tự phát hiện và sửa lỗi sai khi làm bài còn chậm; cần trao đổi thêm với thầy cô để khắc phục."
          ]
        }
      }
    },

    // 3. PHẨM CHẤT (YÊU NƯỚC, NHÂN ÁI, CHĂM CHỈ, TRUNG THỰC, TRÁCH NHIỆM)
    pham_chat: {
      T: [
        "Lễ phép, trung thực, đoàn kết và giàu lòng nhân ái; chấp hành xuất sắc nội quy trường lớp và tích cực giúp đỡ bạn bè.",
        "Chăm chỉ, có tinh thần trách nhiệm cao với tập thể lớp; luôn gương mẫu giữ gìn vệ sinh và bảo vệ tài sản chung.",
        "Ý thức tổ chức kỉ luật tốt, đi học đúng giờ, trang phục chỉnh tề và tích cực tham gia các phong trào thiện nguyện, Đội/Đoàn.",
        "Thẳng thắn, trung thực trong học tập và kiểm tra; biết trân trọng thành quả lao động và tôn trọng mọi người xung quanh."
      ],
      K: [
        "Ngoan ngoãn, lễ phép với thầy cô, hòa đồng với bạn bè; thực hiện nghiêm túc nội quy của trường và lớp học.",
        "Có ý thức chăm chỉ học tập, trung thực và hoàn thành các nhiệm vụ trực nhật, lao động được phân công.",
        "Tác phong gọn gàng, chấp hành tốt giờ giấc; cần phát huy tinh thần xung phong, năng nổ hơn trong các hoạt động tập thể."
      ],
      D: [
        "Cơ bản chấp hành nội quy trường lớp; cần chú ý giữ gìn trật tự trong giờ học và rèn thêm tính tự giác.",
        "Hòa đồng với bạn bè; cần cố gắng đi học đúng giờ và hoàn thành đầy đủ các nhiệm vụ tập thể được giao."
      ],
      CD: [
        "Ý thức chấp hành nội quy và nề nếp học tập trong tháng chưa cao; cần nghiêm túc khắc phục tình trạng đi muộn, thiếu bài hoặc mất trật tự.",
        "Chưa tự giác trong các hoạt động chung và rèn luyện cá nhân; cần rèn thêm tính chăm chỉ, trung thực và tinh thần trách nhiệm."
      ],
      byGrade: {
        '6': {
          T: [
            "Chăm ngoan, lễ phép, hòa đồng cùng bạn mới lớp 6; thực hiện rất tốt nề nếp đồng phục, giờ giấc và hoạt động Đội đầu cấp.",
            "Trung thực, biết nhận lỗi và sửa lỗi; tích cực giữ gìn lớp học xanh - sạch - đẹp và giúp đỡ bạn bè trong lớp.",
            "Có ý thức tự giác cao khi mới lên cấp THCS; biết yêu thương gia đình, kính trọng thầy cô và giữ gìn truyền thống nhà trường."
          ],
          K: [
            "Ngoan ngoãn, chấp hành tốt nội quy học sinh lớp 6; biết đoàn kết với các bạn trong tổ và giữ gìn vệ sinh cá nhân, lớp học.",
            "Có tinh thần chăm chỉ, trung thực; cần mạnh dạn hơn khi tham gia các phong trào văn nghệ, thể thao của chi đội."
          ],
          D: [
            "Đang từng bước rèn luyện nề nếp kỉ luật lớp 6; cần khắc phục tình trạng còn nói chuyện riêng hoặc quên chuẩn bị dụng cụ học tập.",
            "Biết lắng nghe thầy cô nhắc nhở; cần rèn thói quen đi học đúng giờ và giữ gìn góc học tập ngăn nắp."
          ]
        },
        '7': {
          T: [
            "Thể hiện rõ sự trung thực, tự trọng và tinh thần trách nhiệm cao trong mọi hoạt động của tập thể lớp 7.",
            "Biết quan tâm, cảm thông và giúp đỡ bạn bè gặp khó khăn; tích cực tham gia các phong trào nhân ái và bảo vệ môi trường.",
            "Gương mẫu chấp hành an toàn giao thông, ứng xử văn minh trên không gian mạng và giữ gìn văn hóa học đường."
          ],
          K: [
            "Chấp hành đúng nội quy lớp 7, lễ phép và tôn trọng mọi người; tích cực tham gia các buổi lao động, sinh hoạt tập thể.",
            "Có ý thức rèn luyện đạo đức tốt; cần chú ý giữ bình tĩnh và kiểm soát cảm xúc khi trao đổi ý kiến với bạn."
          ],
          D: [
            "Cơ bản thực hiện quy định của lớp 7; cần chú ý tác phong đồng phục và tránh trêu đùa mất trật tự giờ chuyển tiết.",
            "Có ý thức sửa đổi khi được nhắc nhở; cần rèn thêm tính kiên trì, chăm chỉ trong học tập và trực nhật lớp."
          ]
        },
        '8': {
          T: [
            "Tác phong chững chạc, trung thực, sống có trách nhiệm với bản thân, gia đình và tích cực đóng góp cho phong trào lớp 8.",
            "Biết tôn trọng sự khác biệt, bảo vệ lẽ phải và có ý thức rõ nét trong việc giữ gìn tài nguyên, môi trường xanh.",
            "Gương mẫu đi đầu trong các hoạt động Đoàn - Đội và phòng chống tệ nạn xã hội, bạo lực học đường."
          ],
          K: [
            "Ý thức tổ chức kỉ luật tốt, chấp hành nghiêm túc quy chế lớp 8; biết quan tâm, hợp tác tốt với tập thể.",
            "Chăm chỉ, thật thà; cần tích cực hơn trong các hoạt động cộng đồng và phong trào thi đua của trường."
          ],
          D: [
            "Chấp hành nội quy lớp 8 ở mức đạt; cần chú ý chuyên cần, sử dụng điện thoại/mạng xã hội đúng mục đích và thời gian.",
            "Cần rèn luyện thêm tinh thần trách nhiệm khi thực hiện nhiệm vụ chung và tránh chủ quan trong học tập."
          ]
        },
        '9': {
          T: [
            "Phẩm chất đạo đức mẫu mực của học sinh cuối cấp; sống có lí tưởng, khoan dung, trung thực và trách nhiệm cao với tập thể lớp 9.",
            "Gương mẫu tuyệt đối về nề nếp, tác phong và tinh thần tương trợ bạn bè cùng tiến bộ trong năm học cuối cấp THCS.",
            "Tích cực tham gia các hoạt động cộng đồng, giữ gìn bản sắc văn hóa địa phương và làm tấm gương tốt cho các em khối dưới."
          ],
          K: [
            "Ngoan ngoãn, nghiêm túc trong tu dưỡng đạo đức và rèn luyện cuối cấp; đoàn kết, tôn trọng thầy cô và bạn bè.",
            "Chấp hành tốt nội quy nhà trường; cần giữ tinh thần lạc quan, chăm chỉ và hỗ trợ tập thể hoàn thành tốt chỉ tiêu thi đua."
          ],
          D: [
            "Cơ bản thực hiện đúng nội quy học sinh lớp 9; cần nâng cao tinh thần tự giác, đúng giờ và tập trung hơn cho chặng cuối cấp.",
            "Có tiến bộ trong thái độ rèn luyện; cần nghiêm túc khắc phục những thiếu sót nhỏ để đạt kết quả rèn luyện tốt cuối kì."
          ]
        }
      }
    }
  }
};

/**
 * Lấy câu nhận xét xoay vòng theo mục (subject / monthly), mức đánh giá và khối lớp (6, 7, 8, 9).
 */
window.getRandomThcsComment = function(category, subCategory, level, index = 0, grade = '') {
  try {
    const bank = window.COMMENTS_BANK_THCS;
    const gradeKey = grade ? String(grade).replace(/[^6-9]/g, '') : '';
    let pool = [];

    if (category === 'subject') {
      const subObj = bank.subject[subCategory] || bank.subject.chung_diem;
      const gradePool = (gradeKey && subObj.byGrade && subObj.byGrade[gradeKey] && subObj.byGrade[gradeKey][level]) || [];
      const generalPool = subObj[level] || (bank.subject.chung_diem && bank.subject.chung_diem[level]) || [];
      pool = [...gradePool, ...generalPool];
    } else if (category === 'monthly') {
      const mObj = (bank.monthly && bank.monthly[subCategory]) || (bank.monthly && bank.monthly.mon_hoc);
      if (mObj) {
        const gradePool = (gradeKey && mObj.byGrade && mObj.byGrade[gradeKey] && mObj.byGrade[gradeKey][level]) || [];
        const generalPool = mObj[level] || [];
        pool = [...gradePool, ...generalPool];
      }
    }

    if (!pool || pool.length === 0) {
      if (category === 'subject') {
        pool = bank.subject.chung_diem[level] || bank.subject.chung_diem.T;
      } else if (bank.monthly && bank.monthly.mon_hoc) {
        pool = bank.monthly.mon_hoc[level] || bank.monthly.mon_hoc.T;
      }
    }

    if (pool && pool.length > 0) {
      const pickedIndex = Math.abs(index) % pool.length;
      return pool[pickedIndex];
    }
  } catch (e) {
    console.warn('[CommentsBankTHCS] Lỗi lấy câu nhận xét:', e);
  }
  return "Hoàn thành tốt nhiệm vụ học tập và rèn luyện theo quy định.";
};
