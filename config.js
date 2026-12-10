/**
 * Cấu hình Thiệp Mời Lễ Tốt Nghiệp 2026 — Trường Đại học CMC
 * Bạn có thể chỉnh sửa trực tiếp các thông tin cá nhân của mình bên dưới,
 * hoặc nhấn nút "Sửa thông tin" ngay trên trang web để cập nhật & tạo link chia sẻ.
 */

window.GRADUATION_CONFIG = {
  // URL backend SQLite (VPS) dùng khi frontend chạy từ GitHub Pages hoặc static host
  apiBaseUrl: "https://price-built-brass-license.trycloudflare.com",

  // === THÔNG TIN TÂN CỬ NHÂN (BẠN CÓ THỂ SỬA TRỰC TIẾP TẠI ĐÂY) ===
  graduate: {
    fullName: "Tân Cử Nhân CMC",
    major: "Khoa Công nghệ Thông tin & Truyền thông — Khóa 2",
    cohort: "NIÊN KHÓA 2023 – 2026",
    phone: "0987 654 321",
    zalo: "0987654321",
    email: "tancunhan@cmcu.edu.vn",
    portraitUrl: "./portrait.jpg?v=2", // Có thể dán link ảnh chân dung của bạn (VD: "./avatar.jpg" hoặc URL ảnh)
    letterTitle: "Gửi những người bạn đã đi cùng mình suốt một thời thanh xuân,",
    letterParagraphs: [
      "Vậy là hành trình bốn năm tại Trường Đại học CMC sắp khép lại bằng một buổi chiều thật đáng nhớ tại Trung tâm Hội nghị Quốc gia. Những ngày thức trắng chạy deadline, những buổi chiều tan học ở giảng đường, và cả những tiếng cười vô tư giữa sân trường — tất cả rồi sẽ trở thành kỷ niệm đẹp nhất của tuổi trẻ.",
      "Lễ Tốt Nghiệp sẽ không thể trọn vẹn nếu thiếu đi sự có mặt của bạn. Không cần quà cáp cầu kỳ, mình chỉ mong được gặp bạn thật sớm vào khung giờ chụp ảnh đầu buổi (12:00 – 13:30), cùng lưu lại một tấm hình kỷ niệm và chia sẻ khoảnh khắc tung mũ đầy tự hào này."
    ],
    pullQuote: "Một chương thanh xuân khép lại, và niềm vui sẽ nhân đôi khi có bạn ở đó chứng kiến."
  },

  // === THÔNG TIN CHÍNH THỨC TỪ PORTAL S360 TRƯỜNG ĐẠI HỌC CMC ===
  event: {
    title: "Lễ Tốt Nghiệp 2026",
    university: "Trường Đại học CMC",
    universityShort: "CMC UNIVERSITY",
    issueLabel: "LỄ TỐT NGHIỆP · 13/12/2026",
    dateISO: "2026-12-13",
    dateDisplay: "Chủ Nhật, ngày 13/12/2026",
    dateStampDay: "13",
    dateStampMonthYear: "THÁNG 12 · 2026",
    timeRange: "12:00 – 17:00",
    photoWindowStart: "12:00",
    photoWindowEnd: "13:30",
    targetArrivalTime: "12:30", // Mục tiêu gợi ý để bạn bè đến kịp chụp ảnh đầu giờ
    countdownTargetISO: "2026-12-13T12:00:00+07:00",
    officialPortalUrl: "https://s360.cmcu.edu.vn/graduation/d4a3c184-9f80-463d-b487-5a53cf57c044",
    dressCode: "Lịch sự, trang nhã (Khuyến khích tông Trắng / Be / Xanh Navy)",
    seatingNote: "Khu ghế Khách mời & Người thân: dãy NT-1, NT-2, NT-3 và khu cánh NT-4, NT-5 · Lối vào 01 & 02"
  },

  // === ĐỊA ĐIỂM & TỌA ĐỘ CHÍNH XÁC ===
  venue: {
    name: "Trung tâm Hội nghị Quốc gia",
    hall: "Phòng Khánh tiết — National Convention Center",
    address: "Số 57 Đại lộ Thăng Long (Cổng số 1 Đại lộ Thăng Long / Cổng Phạm Hùng), Mễ Trì, Nam Từ Liêm, Hà Nội",
    lat: 21.0064671,
    lng: 105.7870381,
    coordLabel: "21.0065° N, 105.7870° E — HÀ NỘI"
  },

  // === LỊCH TRÌNH CHÍNH THỨC (12:00 – 17:00) ===
  timeline: [
    {
      time: "12:00 – 13:30",
      title: "Đón tiếp & Chụp ảnh kỷ niệm",
      description: "Sinh viên check-in nhận vé vào hội trường; chụp ảnh tự do cùng bạn bè, gia đình và người thân tại sảnh.",
      highlight: true,
      badge: "Khung giờ đẹp nhất để gặp nhau & chụp ảnh"
    },
    {
      time: "13:30 – 14:00",
      title: "Ổn định hội trường",
      description: "Tiếp đón Đại biểu, Cán bộ, Giảng viên và khách mời ổn định vị trí chỗ ngồi trong Phòng Khánh tiết.",
      highlight: false
    },
    {
      time: "14:00 – 14:40",
      title: "Khai mạc buổi lễ",
      description: "Nghi thức khai mạc trang trọng, các phần phát biểu & chào mừng Tân Cử nhân 2026.",
      highlight: false
    },
    {
      time: "14:40 – 15:10",
      title: "Chương trình nghệ thuật \"Thanh xuân\"",
      description: "Tiết mục nghệ thuật đặc biệt & nghi thức Tri ân Thầy cô, Phụ huynh.",
      highlight: false
    },
    {
      time: "15:10 – 16:40",
      title: "Lễ Trao bằng Tốt nghiệp 2026",
      description: "Khoảnh khắc vinh danh từng Tân Cử nhân bước lên sân khấu nhận tấm bằng tốt nghiệp.",
      highlight: false
    },
    {
      time: "16:40 – 17:00",
      title: "Nghi lễ Tung mũ & Chụp ảnh tập thể",
      description: "Khép lại chặng đường thanh xuân rực rỡ bằng nghi thức tung mũ truyền thống.",
      highlight: true,
      badge: "Khoảnh khắc kết lễ"
    }
  ],

  // === CÁC KHU VỰC HÀ NỘI GỢI Ý NHANH KHI TRA CỨU TỌA ĐỘ ===
  quickLocations: [
    { label: "ĐH CMC Vạn Phúc (Hà Đông)", lat: 20.9781, lng: 105.7686, area: "Vạn Phúc, Hà Đông" },
    { label: "ĐH CMC Duy Tân (Cầu Giấy)", lat: 21.0312, lng: 105.7834, area: "Duy Tân, Cầu Giấy" },
    { label: "Hồ Hoàn Kiếm", lat: 21.0285, lng: 105.8542, area: "Hoàn Kiếm, Hà Nội" },
    { label: "Chùa Bộc (Đống Đa)", lat: 21.0079, lng: 105.8266, area: "Đống Đa, Hà Nội" },
    { label: "Bách Khoa (Hai Bà Trưng)", lat: 21.0056, lng: 105.8433, area: "Hai Bà Trưng, Hà Nội" },
    { label: "Sân vận động Mỹ Đình", lat: 21.0205, lng: 105.7639, area: "Mỹ Đình, Nam Từ Liêm" }
  ],

  /**
   * === CÁC TRANG THIỆP MỜI DÀNH CHO TỪNG NHÓM KHÁCH MỜI ===
   * Mỗi nhóm đối tượng có giọng văn, lời ngỏ và lựa chọn xác nhận tham dự riêng.
   * Bạn có thể xem trước bất kỳ trang nào bằng URL: ?page=<id>&skipGate=1
   * Ví dụ: http://localhost:8080/?page=cap3&skipGate=1
   */
  guestPages: {
    default: {
      id: "default",
      label: "Thiệp mời chung (Mặc định khi ngoài vùng range)",
      eyebrow: "Thư mời trân trọng",
      coordBadge: "LỜI MỜI & LỘ TRÌNH",
      heroNote: "Rất mong được đón tiếp bạn tại Trung tâm Hội nghị Quốc gia vào trưa Chủ Nhật 13/12/2026.",
      section01HeadingHtml: "Một cột mốc<br /><em>đáng nhớ</em>",
      pullQuote: "Một chương thanh xuân khép lại, và niềm vui sẽ nhân đôi khi có bạn ở đó chứng kiến.",
      letterTitle: "Gửi những người bạn đã đi cùng mình suốt một thời thanh xuân,",
      letterParagraphs: [
        "Vậy là hành trình bốn năm tại Trường Đại học CMC sắp khép lại bằng một buổi chiều thật đáng nhớ tại Trung tâm Hội nghị Quốc gia. Những ngày thức trắng chạy deadline, những buổi chiều tan học ở giảng đường, và cả những tiếng cười vô tư giữa sân trường — tất cả rồi sẽ trở thành kỷ niệm đẹp nhất của tuổi trẻ.",
        "Lễ Tốt Nghiệp sẽ không thể trọn vẹn nếu thiếu đi sự có mặt của bạn. Không cần quà cáp cầu kỳ, mình chỉ mong được gặp bạn thật sớm vào khung giờ chụp ảnh đầu buổi (12:00 – 13:30), cùng lưu lại một tấm hình kỷ niệm và chia sẻ khoảnh khắc tung mũ đầy tự hào này."
      ],
      noteBox1Label: "TRANG PHỤC GỢI Ý",
      noteBox1Text: "Lịch sự, trang nhã (Khuyến khích tông Trắng / Be / Xanh Navy)",
      noteBox2Label: "KHU GHẾ KHÁCH MỜI",
      noteBox2Text: "Khu ghế Khách mời & Người thân: dãy NT-1, NT-2, NT-3 và khu cánh NT-4, NT-5 · Lối vào 01 & 02",
      scheduleIntro: "Lịch trình theo thông báo chính thức của Trường Đại học CMC. Nếu bạn ghé qua chúc mừng và chụp ảnh cùng mình, khung giờ đẹp nhất là <strong>12:00 – 13:30</strong> hoặc sau nghi thức tung mũ lúc <strong>16:40</strong>.",
      rsvpHeadingHtml: "Hẹn gặp bạn<br /><em>tại buổi lễ</em>",
      rsvpIntro: "Cho mình biết bạn có thể ghé chung vui vào khung giờ nào nhé, để mình chuẩn bị đón bạn thật chu đáo tại sảnh Trung tâm Hội nghị Quốc gia.",
      rsvpOptions: [
        {
          value: "join",
          title: "Mình chắc chắn sẽ tới!",
          sub: "Cùng chụp ảnh & dự lễ chúc mừng bạn"
        },
        {
          value: "photo",
          title: "Ghé chụp ảnh đầu giờ (12:00 – 13:30)",
          sub: "Tới sớm chung vui, chụp kỷ niệm rồi xin phép về trước"
        },
        {
          value: "remote",
          title: "Bận mất rồi, gửi lời chúc từ xa nhé",
          sub: "Không tới trực tiếp được nhưng luôn cổ vũ bạn!"
        }
      ]
    },

    cap3: {
      id: "cap3",
      label: "Trang mời #1 — Bạn bè thời cấp 3 (Mời đến chơi cho vui)",
      eyebrow: "Thiệp mời gặp mặt · Lễ Tốt Nghiệp 2026",
      coordBadge: "LỜI MỜI BẠN CẤP 3",
      heroNote: "Lâu lắm từ hồi cấp 3 chưa có dịp gặp lại! Trưa Chủ Nhật 13/12 rảnh thì ghé qua Trung tâm Hội nghị Quốc gia chơi với mình một lúc, chụp chung vài kiểu ảnh cho vui nhé.",
      section01HeadingHtml: "Lâu rồi mình<br /><em>chưa gặp lại</em>",
      pullQuote: "Chẳng mấy khi có dịp tụ họp — trưa Chủ Nhật rảnh ghé qua chơi góp vui với mình nhé!",
      letterTitle: "Chào cậu — người bạn từ những năm tháng cấp 3,",
      letterParagraphs: [
        "Từ ngày tốt nghiệp cấp 3, mỗi đứa một trường, một guồng quay riêng nên cũng ít có dịp ngồi lại với nhau. Thoắt cái mà mình cũng đã đi tới cuối chặng đường sinh viên tại Trường Đại học CMC rồi.",
        "Trưa Chủ Nhật ngày 13/12/2026 tới đây, trường mình tổ chức Lễ Tốt Nghiệp ở Trung tâm Hội nghị Quốc gia. Không cần quà cáp hay câu nệ lễ nghi gì đâu nhé — mình gửi lời mời nhỏ này rủ cậu nếu rảnh thì ghé qua chơi cho vui, anh em gặp mặt hỏi thăm nhau vài câu chuyện cũ và chụp chung mấy tấm hình làm kỷ niệm.",
        "Khung giờ thoải mái và dễ gặp nhất là từ 12:00 – 13:30 ở ngoài sảnh chính (cậu chỉ cần tạt qua tầm đó chơi, chụp ảnh cùng nhau là mình vui lắm rồi, không áp lực phải ngồi dự hết buổi lễ dài trong hội trường đâu!). Hôm đó tới cổng cứ nháy máy là mình chạy ra đón liền nhé."
      ],
      noteBox1Label: "GỢI Ý NHỎ",
      noteBox1Text: "Cứ ăn mặc tự nhiên, thoải mái theo phong cách của cậu để lên hình cùng nhau thật tươi là chuẩn nhất — không câu nệ dress code đâu!",
      noteBox2Label: "ĐIỂM HẸN DỄ GẶP",
      noteBox2Text: "Sảnh ngoài Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (vào Cổng số 1 Đại lộ Thăng Long hoặc Cổng Phạm Hùng rồi gọi mình ra đón).",
      scheduleIntro: "Nếu cậu ghé qua chơi và chụp ảnh kỷ niệm cùng mình một lúc, cứ nhắm khung giờ <strong>12:00 – 13:30</strong> ngoài sảnh là thoải mái và đông vui nhất nhé — còn nếu chiều Chủ Nhật rảnh rỗi ở lại xem lễ hay chờ lúc tung mũ (<strong>16:40</strong>) thì càng tuyệt!",
      rsvpHeadingHtml: "Hôm đó rảnh<br /><em>ghé chơi nhé</em>",
      rsvpIntro: "Báo trước cho mình một tiếng ở dưới đây nhé, để trưa 13/12 mình biết đường căn giờ ra sảnh đón cậu!",
      rsvpOptions: [
        {
          value: "photo",
          title: "Okê, trưa 12:00 – 13:30 mình ghé qua chơi & chụp ảnh nhé!",
          sub: "Qua gặp mặt hàn huyên, làm vài kiểu ảnh kỷ niệm cho vui"
        },
        {
          value: "join",
          title: "Mình qua chơi & ở lại cổ vũ lễ tốt nghiệp luôn!",
          sub: "Rảnh chiều Chủ Nhật, chung vui tới lúc tung mũ kết lễ"
        },
        {
          value: "remote",
          title: "Hôm đó mình kẹt lịch mất rồi, chúc mừng từ xa nha!",
          sub: "Hẹn cậu kèo cà phê bù sau lễ tốt nghiệp nhé"
        }
      ]
    },

    daihoc: {
      id: "daihoc",
      label: "Trang mời #2 — Bạn đại học đã từng học chung",
      eyebrow: "Thiệp mời tri kỷ giảng đường · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI BẠN TỪNG HỌC CHUNG",
      heroNote: "Từng ngồi chung giảng đường và đi qua những kỳ học đáng nhớ — ngày 13/12 này mình chính thức tốt nghiệp rồi, rất mong cậu ghé Trung tâm Hội nghị Quốc gia chụp cùng mình vài tấm hình kỷ niệm nhé!",
      section01HeadingHtml: "Kỷ niệm từ những<br /><em>mùa học chung</em>",
      pullQuote: "Có những kỳ học trôi qua thật nhanh, nhưng sự đồng hành của những người bạn từng học chung thì luôn ở lại.",
      letterTitle: "Gửi cậu — người bạn đại học đã từng học chung với mình,",
      letterParagraphs: [
        "Nhìn lại quãng thời gian đại học ở Trường Đại học CMC, mình vẫn luôn nhớ những buổi lên lớp cùng nhau, những lần làm bài nhóm, ôn thi hay ngồi trò chuyện giữa giờ giải lao. Dù sau đó lịch học và hướng đi của mỗi đứa có khác nhau ít nhiều, nhưng những kỳ học từng gắn bó chung vẫn là một phần rất đẹp trong hành trình sinh viên của mình.",
        "Chủ Nhật ngày 13/12/2026 tới đây, mình chính thức bước vào Lễ Tốt Nghiệp tại Trung tâm Hội nghị Quốc gia. Sẽ thật trọn vẹn và ý nghĩa nếu trong ngày khép lại quãng đời sinh viên này có sự hiện diện của cậu — người đã từng đi chung với mình một chặng đường trên giảng đường đại học.",
        "Không cần quà cáp cầu kỳ đâu nhé, mình chỉ mong gặp lại cậu ở sảnh chính vào khung giờ 12:00 – 13:30 (hoặc lúc tung mũ 16:40) để hàn huyên cập nhật tình hình của nhau và lưu lại vài bức ảnh kỷ niệm thật đẹp!"
      ],
      noteBox1Label: "HẸN GẶP & LÊN HÌNH",
      noteBox1Text: "Trang phục lịch sự, thoải mái theo gu của cậu để tụi mình chụp chung bộ ảnh kỷ niệm thời đại học thật rạng rỡ nhé!",
      noteBox2Label: "ĐIỂM ĐÓN TẠI HỘI TRƯỜNG",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (Số 57 Đại lộ Thăng Long). Tới nơi nháy máy mình ra đón liền, khu ghế khách mời ở dãy NT-1 đến NT-5.",
      scheduleIntro: "Khung giờ lý tưởng nhất để anh em từng học chung gặp nhau trò chuyện và chụp ảnh thoải mái ngoài sảnh là <strong>12:00 – 13:30</strong>. Nếu chiều Chủ Nhật cậu thong thả thời gian thì vào hội trường dự lễ trao bằng và khoảnh khắc tung mũ (<strong>16:40</strong>) cùng mình luôn nhé!",
      rsvpHeadingHtml: "Hẹn gặp lại cậu<br /><em>ngày nhận bằng</em>",
      rsvpIntro: "Nhắn cho mình biết lịch của cậu hôm 13/12 ở dưới đây nhé, để mình chủ động ra sảnh đón và giữ chỗ chụp ảnh cùng nhau!",
      rsvpOptions: [
        {
          value: "join",
          title: "Chắc chắn có mặt! Mình sẽ tới chụp ảnh & dự lễ chúc mừng cậu",
          sub: "Gặp lại bạn học cũ trong ngày khoác áo cử nhân"
        },
        {
          value: "photo",
          title: "Mình ghé khung 12:00 – 13:30 chụp ảnh & hàn huyên cùng cậu nhé",
          sub: "Tới sớm chung vui đầu giờ rồi xin phép về trước"
        },
        {
          value: "remote",
          title: "Tiếc quá hôm đó mình bận lịch mất rồi, gửi lời chúc mừng từ xa nha!",
          sub: "Chúc Tân Cử nhân chặng đường mới rực rỡ, hẹn dịp gặp lại sớm"
        }
      ]
    },

    thuyduong: {
      id: "thuyduong",
      label: "Trang mời #3 — Đàn em Nguyễn Thùy Dương",
      guestName: "Nguyễn Thùy Dương",
      eyebrow: "Thiệp mời đặc biệt · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI NGUYỄN THÙY DƯƠNG",
      heroNote: "Chào em! Ngày 13/12 này anh chính thức tốt nghiệp rồi — nếu trưa Chủ Nhật em rảnh thì ghé Trung tâm Hội nghị Quốc gia chung vui và chụp cùng anh vài tấm ảnh kỷ niệm nhé!",
      section01HeadingHtml: "Gửi đàn em<br /><em>Thùy Dương</em>",
      pullQuote: "Một chặng đường đại học sắp khép lại — sẽ vui hơn rất nhiều nếu hôm đó có em ghé qua chung vui!",
      letterTitle: "Gửi Nguyễn Thùy Dương thân mến,",
      letterParagraphs: [
        "Vậy là quãng thời gian sinh viên tại Trường Đại học CMC của anh cũng sắp khép lại bằng buổi Lễ Tốt Nghiệp vào Chủ Nhật, ngày 13/12/2026 tại Trung tâm Hội nghị Quốc gia.",
        "Anh thấy rất vui vì đã có dịp quen biết và nói chuyện cùng một cô em dễ thương, và năng nổ như Dương. Nhân dịp chắc là đặc biệt này, anh rất muốn mời em hôm đó ghé qua chơi, chung vui cùng anh và lưu lại vài bức ảnh kỷ niệm thật đẹp.",
        "Không cần quà cáp gì cầu kỳ đâu nhé — chỉ cần em sắp xếp ghé qua sảnh chính vào khung giờ 12:00 – 13:30 để anh em gặp mặt, chụp chung vài tấm hình kỷ niệm là anh đã thấy rất vui rồi (buổi lễ trong hội trường khá đông nên em cứ ghé ngoài sảnh tầm đó cho thoải mái, không cần ngồi chờ lâu đâu nhé!). Tới cổng cứ nhắn cho anh ra đón liền!"
      ],
      noteBox1Label: "GỢI Ý NHỎ CHO EM",
      noteBox1Text: "Cứ chọn trang phục thoải mái, xinh xắn theo phong cách của em để lên hình cùng nhau thật rạng rỡ nhé!",
      noteBox2Label: "ĐIỂM HẸN TẠI HỘI TRƯỜNG",
      noteBox2Text: "Sảnh ngoài Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (Số 57 Đại lộ Thăng Long). Tới cổng cứ gọi hoặc nhắn Zalo là anh chạy ra đón ngay.",
      scheduleIntro: "Khung giờ đẹp và thoải mái nhất để gặp nhau trò chuyện, chụp ảnh kỷ niệm là <strong>12:00 – 13:30</strong> ở ngoài sảnh chính. Buổi lễ bên trong hội trường khá đông chỗ nên em chỉ cần tạt qua khung giờ này chơi với anh là vui lắm rồi — hoặc nếu chiều tiện đường thì tầm <strong>16:40</strong> ghé lại ngoài sảnh lúc kết lễ tung mũ cũng được nhé!",
      rsvpHeadingHtml: "Hôm đó rảnh<br /><em>ghé anh nhé</em>",
      rsvpIntro: "Thùy Dương nhắn lại giúp anh lịch hôm 13/12 ở dưới đây nhé, để anh biết giờ ra sảnh đón em!",
      rsvpOptions: [
        {
          value: "photo",
          title: "Okê, trưa 12:00 – 13:30 em ghé qua chụp ảnh & chúc mừng anh nhé!",
          sub: "Qua gặp mặt hàn huyên và lưu vài tấm hình kỷ niệm ngoài sảnh"
        },
        {
          value: "join",
          title: "Em ghé ngoài sảnh chúc mừng anh (đầu giờ hoặc lúc kết lễ 16:40)",
          sub: "Chiều Chủ Nhật rảnh nên linh động ghé chung vui cùng anh"
        },
        {
          value: "remote",
          title: "Tiếc quá hôm đó em bận mất rồi, chúc mừng anh từ xa nha!",
          sub: "Chúc anh tốt nghiệp thật rực rỡ và thành công trên chặng đường mới"
        }
      ]
    },

    trang: {
      id: "trang",
      label: "Trang mời #4 — Hoàng Thị Trang",
      guestName: "Hoàng Thị Trang",
      eyebrow: "Thiệp mời đặc biệt · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI HOÀNG THỊ TRANG",
      heroNote: "Trang ơi, 13/12 này mình tốt nghiệp rồi! Rất vui nếu trưa hoặc chiều tối Chủ Nhật Trang rảnh và tiện đường ghé Trung tâm Hội nghị Quốc gia chụp cùng mình vài tấm ảnh kỷ niệm nhé.",
      section01HeadingHtml: "Gửi bạn<br /><em>Hoàng Thị Trang</em>",
      pullQuote: "Hôm đó rảnh và tiện đường thì ghé qua chung vui với mình một lúc nhé!",
      letterTitle: "Gửi Hoàng Thị Trang,",
      letterParagraphs: [
        "Chủ Nhật 13/12/2026 mình làm Lễ Tốt Nghiệp ở Trung tâm Hội nghị Quốc gia. Lâu rồi mới có dịp đặc biệt như vậy, rất mong nếu hôm đó Trang rảnh và tiện đường thì ghé qua chơi, chụp cùng mình vài tấm ảnh kỷ niệm nhé!",
        "Mình hẹn nhau ngoài sảnh chính vào một trong hai khung giờ thoải mái nhất là 12:00 trưa (đầu giờ) hoặc 16:30 chiều tối (lúc tan lễ) cho tiện lịch của Trang nhé. Tới cổng cứ nhắn mình ra đón liền nha."
      ],
      noteBox1Label: "GỢI Ý NHỎ",
      noteBox1Text: "Không cần quà cáp gì đâu nhé, cứ mặc đồ thoải mái tự nhiên lên hình cùng mình là vui rồi!",
      noteBox2Label: "ĐIỂM HẸN",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (57 Đại lộ Thăng Long). Tới cổng nhắn mình ra đón.",
      scheduleIntro: "Trang có thể chọn ghé ngoài sảnh chính vào 1 trong 2 khung giờ là <strong>12:00 trưa</strong> (chụp ảnh đầu giờ) hoặc <strong>16:30 chiều tối</strong> (lúc kết lễ tung mũ) nhé!",
      rsvpHeadingHtml: "Hẹn gặp Trang<br /><em>ngày 13/12 nhé</em>",
      rsvpIntro: "Trang nhắn giúp mình một tiếng ở dưới để hôm đó mình biết giờ ra sảnh đón Trang nhé!",
      rsvpOptions: [
        {
          value: "photo",
          title: "12:00 mình ghé qua chụp ảnh & chúc mừng nhé!",
          sub: "Qua gặp mặt hàn huyên một lúc ngoài sảnh đầu giờ"
        },
        {
          value: "join",
          title: "16:30 mình ghé ngoài sảnh chúc mừng & chụp ảnh lúc kết lễ nhé!",
          sub: "Qua chung vui lúc tan lễ tung mũ"
        },
        {
          value: "remote",
          title: "Hôm đó mình bận mất rồi, chúc mừng từ xa nha!",
          sub: "Hẹn dịp khác cà phê sau lễ tốt nghiệp nhé"
        }
      ]
    },

    yennhi: {
      id: "yennhi",
      label: "Trang mời #5 — Nguyễn Thị Yến Nhi",
      guestName: "Nguyễn Thị Yến Nhi",
      eyebrow: "Thiệp mời đặc biệt · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI NGUYỄN THỊ YẾN NHI",
      heroNote: "Nhi ơi, 13/12 này mình tốt nghiệp rồi! Rất mong nếu hôm đó Nhi rảnh và tiện đường thì ghé Trung tâm Hội nghị Quốc gia chụp cùng mình vài tấm ảnh kỷ niệm nhé.",
      section01HeadingHtml: "Gửi bạn<br /><em>Yến Nhi</em>",
      pullQuote: "Có những tình bạn đi qua nhiều năm vẫn luôn đáng quý — rất vui nếu hôm đó có Nhi ghé qua chung vui cùng mình!",
      letterTitle: "Gửi Nguyễn Thị Yến Nhi,",
      letterParagraphs: [
        "Chủ Nhật 13/12/2026 mình làm Lễ Tốt Nghiệp ở Trung tâm Hội nghị Quốc gia. Với một người bạn đã quen biết nhiều năm, sẽ rất vui nếu hôm đó Nhi rảnh và tiện đường ghé qua chơi, chụp cùng mình vài tấm ảnh kỷ niệm nhé!",
        "Nhi có thể ghé ngoài sảnh chính vào một trong hai khung giờ thoải mái nhất là 12:00 trưa (đầu giờ) hoặc 16:30 chiều tối (lúc tan lễ), không phải chờ lâu trong hội trường đâu. Tới nơi cứ nhắn mình ra đón ngay nha."
      ],
      noteBox1Label: "GỢI Ý NHỎ",
      noteBox1Text: "Không cần quà cáp cầu kỳ đâu nhé — có Nhi ghé qua chụp cùng tấm ảnh kỷ niệm là vui nhất rồi!",
      noteBox2Label: "ĐIỂM HẸN",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (57 Đại lộ Thăng Long). Tới nơi nhắn mình ra đón liền.",
      scheduleIntro: "Nhi có thể chọn ghé ngoài sảnh chính vào 1 trong 2 khung giờ là <strong>12:00 trưa</strong> (chụp ảnh đầu giờ) hoặc <strong>16:30 chiều tối</strong> (lúc kết lễ tung mũ) nhé!",
      rsvpHeadingHtml: "Hẹn gặp Nhi<br /><em>ngày 13/12 nhé</em>",
      rsvpIntro: "Nhi báo giúp mình ở dưới để hôm đó mình chủ động căn giờ ra sảnh đón Nhi nhé!",
      rsvpOptions: [
        {
          value: "photo",
          title: "12:00 mình ghé qua chụp ảnh & chúc mừng nhé!",
          sub: "Qua gặp mặt nói chuyện một lúc ngoài sảnh đầu giờ"
        },
        {
          value: "join",
          title: "16:30 mình ghé ngoài sảnh chúc mừng & chụp ảnh lúc kết lễ nhé!",
          sub: "Qua chung vui lúc tan lễ tung mũ"
        },
        {
          value: "remote",
          title: "Hôm đó mình bận mất rồi, chúc mừng từ xa nha!",
          sub: "Chúc Tân Cử nhân chặng đường mới thật nhiều niềm vui"
        }
      ]
    },

    tiendat: {
      id: "tiendat",
      label: "Trang mời #6 — Lục Tiến Đạt",
      guestName: "Lục Tiến Đạt",
      eyebrow: "Thiệp mời · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI ÔNG CHÁU Lục Tiến đạt",
      heroNote: "Thông báo cho ông cháu biết, 13/12 này là tốt nghiệp của gia cát nô rồi! Hôm đó ông cháu rảnh thì ghé Trung tâm Hội nghị Quốc gia chơi và chụp cùng vài tấm ảnh kỷ niệm nhé.",
      section01HeadingHtml: "Gửi<br /><em>Lục Tiến Đạt</em>",
      pullQuote: "Anh em đồng hành cùng nhau suốt quãng thời gian đại học — ngày tốt nghiệp nhất định phải có ông cháu góp mặt cho trọn vẹn!",
      letterTitle: "Gửi Lục Tiến Đạt,",
      letterParagraphs: [
        "Chủ Nhật 13/12/2026 khầy làm Lễ Tốt Nghiệp ở Trung tâm Hội nghị Quốc gia. Đi cùng nhau suốt mấy năm đại học ở CMC, ngày khép lại quãng đời sinh viên này chắc chắn không thể thiếu ông cháu qua chung vui và làm vài kiểu ảnh kỷ niệm cùng rồi!",
        "Ông cháu có thể ghé ngoài sảnh chính vào một trong hai khung giờ thoải mái nhất là 12:00 trưa (đầu giờ) hoặc 16:30 chiều tối (lúc tan lễ), tới cổng cứ ới khầy một câu là khầy chạy ra đón liền."
      ],
      noteBox2Label: "ĐIỂM HẸN ANH EM",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (57 Đại lộ Thăng Long). Tới cổng nháy máy hoặc nhắn Zalo mình ra đón ngay.",
      scheduleIntro: "Ông cháu có thể chọn ghé ngoài sảnh chính vào 1 trong 2 khung giờ là <strong>12:00 trưa</strong> (chụp ảnh đầu giờ) hoặc <strong>16:30 chiều tối</strong> (lúc kết lễ tung mũ) nhé!",
      rsvpHeadingHtml: "Hẹn gặp Đạt<br /><em>ngày 13/12 nhé</em>",
      rsvpIntro: "Ông cháu xác nhận time ở dưới để hôm đó khầy biết giờ ra sảnh đón ông cháu nhé!",
      rsvpOptions: [
        {
          value: "photo",
          title: "12:00 trưa đệ ghé qua chụp ảnh & chúc mừng nhé!",
          sub: "Qua gặp anh em đầu giờ ngoài sảnh"
        },
        {
          value: "join",
          title: "16:30 chiều tối đệ ghé ngoài sảnh chúc mừng & chụp ảnh lúc kết lễ nhé!",
          sub: "Qua chung vui lúc tan lễ tung mũ"
        },
        {
          value: "remote",
          title: "Hôm đó đệ kẹt lịch mất rồi, chúc mừng từ xa nha!",
          sub: "Hẹn kèo anh em bù sau lễ tốt nghiệp nhé"
        }
      ]
    },

    phuchung: {
      id: "phuchung",
      label: "Trang mời #7 — Đỗ Phúc Hưng",
      guestName: "Đỗ Phúc Hưng",
      eyebrow: "Thiệp mời đặc biệt · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI SÓI GIÀ ĐỖ PHÚC HƯNG",
      heroNote: "Hello sói già, 13/12 này tôi tốt nghiệp rồi! Rất vui nếu trưa hoặc chiều tối Chủ Nhật Hưng rảnh và tiện đường ghé Trung tâm Hội nghị Quốc gia chơi với anh em và làm vài tấm ảnh kỷ niệm nhé.",
      section01HeadingHtml: "Gửi sói già<br /><em>Đỗ Phúc Hưng</em>",
      pullQuote: "Hôm đó Hưng rảnh và tiện đường thì ghé qua chung vui với tôi một lúc nhé!",
      letterTitle: "Gửi sói già Đỗ Phúc Hưng,",
      letterParagraphs: [
        "Chủ Nhật 13/12/2026 tôi làm Lễ Tốt Nghiệp ở Trung tâm Hội nghị Quốc gia. Sẽ rất vui nếu hôm đó Hưng rảnh và tiện đường ghé qua chơi, chung vui và chụp với nhau vài tấm ảnh kỷ niệm nhé!",
        "Hưng có thể ghé ngoài sảnh chính vào một trong hai khung giờ thoải mái nhất là 12:00 trưa (đầu giờ) hoặc 16:30 chiều tối (lúc tan lễ), tới cổng cứ nhắn tôi ra đón liền nha."
      ],
      noteBox2Label: "ĐIỂM HẸN",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (57 Đại lộ Thăng Long). Tới cổng nháy máy hoặc nhắn Zalo mình ra đón ngay.",
      scheduleIntro: "Hưng có thể chọn ghé ngoài sảnh chính vào 1 trong 2 khung giờ là <strong>12:00 trưa</strong> (chụp ảnh đầu giờ) hoặc <strong>16:30 chiều tối</strong> (lúc kết lễ tung mũ) nhé!",
      rsvpHeadingHtml: "Hẹn gặp Hưng<br /><em>ngày 13/12 nhé</em>",
      rsvpIntro: "Hưng chọn giúp tôi một tiếng ở dưới để hôm đó mình biết giờ ra sảnh đón Hưng nhé!",
      rsvpOptions: [
        {
          value: "photo",
          title: "12:00 trưa mình ghé qua chụp ảnh & chúc mừng nhé!",
          sub: "Qua gặp mặt ngoài sảnh đầu giờ"
        },
        {
          value: "join",
          title: "16:30 chiều tối mình ghé ngoài sảnh chúc mừng & chụp ảnh lúc kết lễ nhé!",
          sub: "Qua chung vui lúc tan lễ tung mũ"
        },
        {
          value: "remote",
          title: "Hôm đó mình bận mất rồi, chúc mừng từ xa nha!",
          sub: "Hẹn kèo gặp mặt bù sau lễ tốt nghiệp nhé"
        }
      ]
    },

    nhuy: {
      id: "nhuy",
      label: "Trang mời #8 — Em gái Hoàng Như Ý",
      guestName: "Hoàng Như Ý",
      eyebrow: "Thiệp mời gia đình · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI CON LỢN NHỰA HOÀNG NHƯ Ý",
      heroNote: "13/12 này anh tốt nghiệp rồi! Hôm đó Ý rảnh thì qua Trung tâm Hội nghị Quốc gia chơi.",
      section01HeadingHtml: "Gửi em<br /><em>Hoàng Như Ý</em>",
      pullQuote: "Ngày tốt nghiệp có mi qua chung vui và chụp ảnh cùng thì còn gì tuyệt hơn!",
      letterTitle: "Gửi em gái Hoàng Như Ý,",
      letterParagraphs: [
        "Chủ Nhật 13/12/2026 Ông anh làm Lễ Tốt Nghiệp ở Trung tâm Hội nghị Quốc gia. Chặng đường đại học sắp khép lại rồi, hôm đó Ý sắp xếp qua chơi với khầy và làm vài tấm ảnh kỷ niệm nhé!",
      ],
      noteBox2Label: "ĐIỂM HẸN",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (57 Đại lộ Thăng Long). Tới cổng nhắn hoặc gọi anh ra đón liền.",
      scheduleIntro: "Con chiên sẽ được vinh dự vào xem khầy nhận bằng, quá tuyệt vời",
      rsvpHeadingHtml: "Hẹn gặp em<br /><em>ngày 13/12 nhé</em>",
      rsvpIntro: "Ý chọn giúp anh ở dưới để hôm đó anh biết giờ ra sảnh đón nhé!",
      rsvpOptions: [
        {
          value: "photo",
          title: "12:00 trưa em qua chụp ảnh & chúc mừng anh nhé!",
          sub: "Qua gặp anh ngoài sảnh đầu giờ"
        },
        {
          value: "join",
          title: "16:30 chiều tối em qua chúc mừng & chụp ảnh lúc kết lễ nhé!",
          sub: "Qua chung vui lúc tan lễ tung mũ"
        },
        {
          value: "remote",
          title: "Hôm đó em bận mất rồi, chúc mừng anh từ xa nha!",
          sub: "Chúc anh tốt nghiệp thật rực rỡ"
        }
      ]
    },

    bome: {
      id: "bome",
      label: "Trang mời #9 — Bố Mẹ (Hoàng Văn Sơn & Trương Thị Lợi)",
      guestName: "Bố Hoàng Văn Sơn & Mẹ Trương Thị Lợi",
      eyebrow: "Thư mời gia đình · Lễ Tốt Nghiệp 2026",
      coordBadge: "KÍNH MỜI BỐ MẸ",
      heroNote: "Bố Sơn, Mẹ Lợi ơi — Chủ Nhật ngày 13/12 này con chính thức tốt nghiệp đại học rồi! Con kính mời Bố Mẹ tới Trung tâm Hội nghị Quốc gia chứng kiến ngày vui và chụp ảnh kỷ niệm cùng con nhé.",
      section01HeadingHtml: "Kính gửi<br /><em>Bố Sơn &amp; Mẹ Lợi</em>",
      pullQuote: "Chặng đường đại học khép lại — niềm hạnh phúc lớn nhất của con là có Bố Mẹ ở đó chứng kiến khoảnh khắc con trưởng thành.",
      letterTitle: "Kính gửi Bố Hoàng Văn Sơn và Mẹ Trương Thị Lợi,",
      letterParagraphs: [
        "Chủ Nhật ngày 13/12/2026 tới đây, con chính thức tham dự Lễ Tốt Nghiệp tại Trung tâm Hội nghị Quốc gia. Cảm ơn Bố Mẹ đã luôn tin tưởng, đồng hành và vất vả lo cho con suốt chặng đường học tập vừa qua.",
        "Con kính mời Bố Mẹ thu xếp thời gian tới dự lễ cùng con (bắt đầu đón tiếp từ 12:00 trưa, khu ghế dành riêng cho Gia đình & Người thân trong Phòng Khánh tiết). Tới cổng Bố Mẹ cứ gọi để con chạy ra đón ngay nhé!"
      ],
      noteBox2Label: "KHU VỰC ĐÓN & CHỖ NGỒI",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (57 Đại lộ Thăng Long) · Khu ghế Người thân: dãy NT-1, NT-2, NT-3.",
      scheduleIntro: "Chương trình đón tiếp bắt đầu từ <strong>12:00 trưa</strong> (chụp ảnh gia đình trước giờ vào hội trường), ổn định chỗ ngồi lúc <strong>13:30</strong> và nghi lễ tung mũ kết thúc lúc <strong>17:00</strong> ạ.",
      rsvpHeadingHtml: "Con chờ đón<br /><em>Bố Mẹ ngày 13/12</em>",
      rsvpIntro: "Bố Mẹ xác nhận giúp con ở dưới để con chuẩn bị đón tiếp và giữ chỗ ngồi cho Bố Mẹ nhé!",
      rsvpOptions: [
        {
          value: "join",
          title: "Bố Mẹ sẽ tới dự lễ & chụp ảnh cùng con!",
          sub: "Có mặt từ đầu giờ để chung vui cùng con"
        },
        {
          value: "photo",
          title: "Bố Mẹ ghé khung 12:00 trưa hoặc 16:30 chiều tối để chụp ảnh cùng con",
          sub: "Sắp xếp thời gian ghé chung vui cùng gia đình"
        },
        {
          value: "remote",
          title: "Bố Mẹ bận việc nên chúc mừng con từ xa nhé!",
          sub: "Cả nhà luôn ủng hộ và tự hào về con"
        }
      ]
    },

    tuanlinh: {
      id: "tuanlinh",
      label: "Trang mời #10 — Lê Tuấn Linh",
      guestName: "Lê Tuấn Linh",
      eyebrow: "Thiệp mời bạn đại học · Lễ Tốt Nghiệp 2026",
      coordBadge: "GỬI LÊ VĂNG LINH",
      heroNote: "13/12 này mình tốt nghiệp rồi đấy! Cùng chung mái trường CMC, hôm đó rảnh thì qua Trung tâm Hội nghị Quốc gia chung vui và chụp cùng thằng bạn vài tấm ảnh kỷ niệm nhé.",
      section01HeadingHtml: "Gửi thằng bạn<br /><em>Lê Tuấn Linh</em>",
      pullQuote: "Lê Văng Linh hay Lê Tuấn Linh gì thì ngày 13/12 này cũng nhớ ghé làm vài kiểu ảnh kỷ niệm thời sinh viên CMC nhé!",
      letterTitle: "Gửi Lê Tuấn Linh (biệt danh Lê Văng Linh),",
      letterParagraphs: [
        "Chủ Nhật 13/12/2026 mình làm Lễ Tốt Nghiệp ở Trung tâm Hội nghị Quốc gia. Cùng học chung trường CMC suốt mấy năm đại học, ngày khép lại quãng đời sinh viên này có ông bạn qua chung vui và chụp vài tấm ảnh kỷ niệm là hết ý rồi!",
        "Linh có thể ghé ngoài sảnh chính vào một trong hai khung giờ thoải mái nhất là 12:00 trưa (đầu giờ) hoặc 16:30 chiều tối (lúc tan lễ tung mũ), tới cổng cứ ới mình một câu là mình chạy ra đón liền nha."
      ],
      noteBox2Label: "ĐIỂM HẸN ANH EM",
      noteBox2Text: "Sảnh Phòng Khánh tiết — Trung tâm Hội nghị Quốc gia (57 Đại lộ Thăng Long). Tới cổng nháy máy hoặc nhắn Zalo mình ra đón ngay.",
      scheduleIntro: "Linh có thể ghé ngoài sảnh chính vào 1 trong 2 khung giờ là <strong>12:00 trưa</strong> (chụp ảnh đầu giờ) hoặc <strong>16:30 chiều tối</strong> (lúc kết lễ tung mũ) nhé!",
      rsvpHeadingHtml: "Hẹn gặp Linh<br /><em>ngày 13/12 nhé</em>",
      rsvpIntro: "Linh chọn giúp mình một tiếng ở dưới để hôm đó mình biết giờ ra sảnh đón ông nhé!",
      rsvpOptions: [
        {
          value: "photo",
          title: "12:00 trưa mình ghé qua chụp ảnh & chúc mừng nhé!",
          sub: "Qua gặp mặt đầu giờ ngoài sảnh"
        },
        {
          value: "join",
          title: "16:30 chiều tối mình ghé ngoài sảnh chúc mừng & chụp ảnh lúc kết lễ nhé!",
          sub: "Qua chung vui lúc tan lễ tung mũ"
        },
        {
          value: "remote",
          title: "Hôm đó mình kẹt lịch mất rồi, chúc mừng từ xa nha!",
          sub: "Hẹn kèo anh em bù sau lễ tốt nghiệp nhé"
        }
      ]
    }
  },

  /**
   * === DANH SÁCH RANGE TỌA ĐỘ MỜI RIÊNG TỪNG NGƯỜI BẠN ===
   * Khi bạn bè mở trang web và xác nhận vị trí GPS:
   * - Nếu tọa độ (lat, lng) của họ nằm trong một range đang bật bên dưới -> tự động mở trang tương ứng (`pageId`) + cá nhân hóa theo người đó.
   * - Nếu không khớp range nào (hoặc họ không bật GPS) -> tự động mở thiệp mời chung (`guestPages.default`, không báo lỗi lệch vùng).
   *
   * HỖ TRỢ 2 ĐỊNH DẠNG RANGE:
   *   Cách 1 — Tâm + Bán kính:
   *     { pageId: "cap3", guestName: "Tuấn", lat: 21.0285, lng: 105.8542, radiusMeters: 1000 }
   *   Cách 2 — Khoảng Min/Max (tọa độ hình chữ nhật):
   *     { pageId: "cap3", guestName: "Hội bạn cấp 3", minLat: 20.970, maxLat: 20.985, minLng: 105.760, maxLng: 105.778 }
   *
   * MẸO TEST NHANH TRÊN MÁY TÍNH:
   *   - Xem thẳng trang Bạn cấp 3: http://localhost:8080/?page=cap3&skipGate=1
   *   - Xem trang Bạn cấp 3 từ màn hình phong bì: http://localhost:8080/?page=cap3
   */
  guestRanges: [
    {
      enabled: false, // Đổi thành true (hoặc xóa dòng này) và điền tọa độ thật của bạn cấp 3 để kích hoạt
      pageId: "cap3",
      guestName: "", // Có thể để trống (dùng lời chào chung cho bạn cấp 3) hoặc điền tên riêng VD: "Minh"
      lat: 21.0285,
      lng: 105.8542,
      radiusMeters: 1200
    },
    {
      enabled: false, // Ví dụ dùng Khoảng Min / Max
      pageId: "cap3",
      guestName: "Nhóm bạn cấp 3",
      minLat: 20.970,
      maxLat: 20.985,
      minLng: 105.760,
      maxLng: 105.778
    }
  ],

  // === LỜI CHÚC MẪU BAN ĐẦU TRONG SỔ LƯU BÚT ===
  starterWishes: [
    {
      id: "seed-1",
      name: "Minh Anh · K22 CNTT",
      attendance: "join",
      attendanceLabel: "Chắc chắn sẽ tới",
      guests: "Đi một mình",
      wish: "Chúc mừng Tân Cử nhân! Hẹn 12:15 có mặt ở cổng Đại lộ Thăng Long làm vài kiểu ảnh kỷ niệm trước khi vào hội trường nhé.",
      createdAt: "2026-11-29T14:20:00+07:00",
      isSample: true
    },
    {
      id: "seed-2",
      name: "Gia Huy & Nhóm bạn thân",
      attendance: "photo",
      attendanceLabel: "Ghé chụp ảnh đầu giờ (12:00 – 13:30)",
      guests: "Đi nhóm bạn",
      wish: "Chúc bạn bước sang chặng đường mới thật rực rỡ, vững vàng và gặt hái thật nhiều thành công. Tụi mình sẽ mang hoa tới sớm!",
      createdAt: "2026-11-29T19:45:00+07:00",
      isSample: true
    }
  ]
};
