// Copy for the homepage sections (ported from the live ChinaHack theme), in vi / en / zh.
// `**text**` marks bold fragments, rendered by components/home/rich-text.tsx.
import type { Locale } from "@/lib/i18n";

/** Language-independent data (contact details, social links). Editable in WordPress via the "site" section. */
const site = {
  email: "exe.globalbridge@gmail.com",
  hotlines: [
    { label: "0989 885 694", tel: "0989885694" },
    { label: "0989 885 684", tel: "0989885684" },
    { label: "0989 889 544", tel: "0989889544" },
  ],
  founderCn: { label: "(+86) 156 0240 9849", tel: "+8615602409849" },
  facebook: "https://facebook.com/chinahackduhoctq",
  facebookLabel: "facebook.com/chinahackduhoctq",
  xhs: "https://xhslink.cn/o/5WZ3X8rSz4w",
};

const vi = {
  nav: {
    brandSub: "by Global Bridge",
    skip: "Bỏ qua tới nội dung",
    menuLabel: "Mở menu",
    links: [
      { anchor: "ve-chung-toi", label: "Về chúng tôi" },
      { anchor: "chuong-trinh", label: "Chương trình" },
      { anchor: "mentor", label: "Mentor" },
      { anchor: "goi-dich-vu", label: "Gói dịch vụ" },
      { anchor: "ket-qua", label: "Kết quả" },
      { path: "/posts", label: "Cẩm nang" },
      { anchor: "hop-tac", label: "Hợp tác" },
    ],
    cta: "Tư vấn miễn phí",
  },
  hero: {
    eyebrow: "Global Bridge · ChinaHack",
    titleStart: "Chinh phục ",
    titleHighlight: "học bổng Trung Quốc",
    titleEnd: " cùng Mentor ChinaHack",
    tagline: "We don't choose perfect profiles. We build.",
    lead: "Tư vấn du học và mentoring học bổng Trung Quốc cho học sinh, sinh viên Việt Nam — đồng hành 1-1 từ định hướng, xây dựng hồ sơ, luyện phỏng vấn đến khi nhập học.",
    cta: "Đăng ký tư vấn miễn phí",
    ctaSecondary: "Xem kết quả mentee",
    levelsLabel: "Bậc học",
    levels: ["Tiếng Trung", "Đại học", "Thạc sĩ", "Tiến sĩ"],
    imageAlt: "Cổng trường Đại học Phúc Đán, Thượng Hải",
    float1: { icon: "🎓", num: "98%", text: "mentee 2026 nhận học bổng" },
    float2: { icon: "🏛️", num: "100%", text: "trúng tuyển Thanh Hoa · Bắc Đại · Phúc Đán" },
  },
  stats: {
    label: "Số liệu nổi bật",
    items: [
      { num: "3+", text: "năm kinh nghiệm mentoring học bổng Trung Quốc" },
      { num: "1.000+", text: "học viên được hướng dẫn ứng tuyển" },
      { num: "200+", text: "trường đại học Trung Quốc có học viên trúng tuyển" },
      { num: "150+", text: "loại học bổng học viên đã nhận qua các kỳ" },
    ],
    note: "* Theo số liệu nội bộ được tổng hợp của đội ngũ ChinaHack. Mùa 2025: 85% mentee đỗ học bổng bán phần & toàn phần.",
  },
  about: {
    eyebrow: "Về chúng tôi",
    heading: "Chúng tôi biến một mục tiêu du học thành một lộ trình có định hướng.",
    lead: "GLOBAL BRIDGE là đơn vị tư vấn giáo dục và du học Trung Quốc dành cho học sinh, sinh viên Việt Nam. Thông qua thương hiệu mentoring **ChinaHack**, chúng tôi đồng hành xuyên suốt từ định hướng đến khi bạn sang Trung Quốc.",
    body: "ChinaHack không cung cấp dịch vụ xử lý hồ sơ đại trà. Mentor cùng bạn nhận diện điểm mạnh, khai thác tiềm năng và xây dựng một **Academic Story** nhất quán — phản ánh đúng năng lực và mục tiêu của chính bạn.",
    imageAlt: "Mentee ChinaHack trong ngày tốt nghiệp",
    quote: "“Giá trị của hành trình du học không chỉ nằm ở suất học bổng, mà ở năng lực, trải nghiệm và định hướng người học xây dựng được.”",
    checks: [
      { title: "Bắt đầu từ mục tiêu", text: "mỗi lộ trình xuất phát từ mục tiêu học tập và định hướng nghề nghiệp của người học." },
      { title: "Đánh giá toàn diện", text: "kết quả học tập, ngoại ngữ, định hướng nghề nghiệp và ngân sách gia đình." },
      { title: "Bám sát thời hạn", text: "kế hoạch chuẩn bị theo mốc tuyển sinh của từng trường." },
    ],
    values: ["Cá nhân hóa", "Đồng hành xuyên suốt", "Minh bạch & có trách nhiệm"],
    mission: { title: "Sứ mệnh", text: "Mở rộng cơ hội tiếp cận giáo dục đại học tại Trung Quốc cho thế hệ trẻ Việt Nam, giúp người học hiểu rõ năng lực của bản thân, lựa chọn lộ trình phù hợp và phát triển nền tảng học thuật, chuyên môn cho tương lai." },
    vision: { title: "Tầm nhìn", text: "Xây dựng mạng lưới tư vấn du học Trung Quốc chuyên nghiệp trên toàn Việt Nam, với tiêu chuẩn thống nhất về đào tạo cố vấn, cung cấp thông tin và rà soát hồ sơ — để học sinh và gia đình ở nhiều tỉnh, thành đều tiếp cận được dịch vụ chất lượng." },
  },
  programs: {
    eyebrow: "Lĩnh vực hoạt động",
    heading: "Bốn nhóm chương trình — một lộ trình cho riêng bạn",
    lead: "Mỗi lộ trình bắt đầu từ mục tiêu, trình độ và điều kiện thực tế của người học.",
    items: [
      { title: "Chương trình tiếng Trung", text: "Tư vấn chương trình tiếng Trung một học kỳ hoặc một năm (1NT), phù hợp trình độ và mục tiêu của từng học viên.", who: "Dành cho: người cần nền tảng ngôn ngữ trước khi học chuyên ngành." },
      { title: "Du học bậc đại học", text: "Định hướng trường, ngành và cơ hội học bổng; lên kế hoạch HSK, hồ sơ và mốc nộp theo từng trường.", who: "Dành cho: học sinh tốt nghiệp THPT." },
      { title: "Du học bậc thạc sĩ", text: "Chiến lược ứng tuyển, lựa chọn chương trình và định vị hồ sơ theo định hướng học thuật hoặc nghề nghiệp — kể cả chuyển ngành.", who: "Dành cho: sinh viên, người đã tốt nghiệp đại học." },
      { title: "Du học bậc tiến sĩ", text: "Định hướng nghiên cứu, chọn trường và chuẩn bị tài liệu học thuật: đề cương nghiên cứu, thư giới thiệu.", who: "Dành cho: ứng viên nghiên cứu, người đã có bằng thạc sĩ." },
    ],
  },
  philosophy: {
    eyebrow: "ChinaHack · Mentorship & Scholarship Application",
    quoteStart: "We don't choose ",
    quoteEm: "perfect profiles.",
    quoteEnd: "We build.",
    lead: "Không có “hồ sơ hoàn hảo” cho tất cả mọi người. Mỗi học viên có xuất phát điểm, câu chuyện và định hướng riêng — nên chiến lược ứng tuyển cũng phải là của riêng bạn.",
    factorsTitle: "Mentor xây chiến lược dựa trên",
    factors: ["Kết quả học tập", "Trình độ ngoại ngữ", "Trải nghiệm cá nhân", "Định hướng nghề nghiệp", "Năng lực tài chính", "Yêu cầu chương trình"],
    outcome: "→ Chiến lược về trường, ngành, học bổng và kế hoạch chuẩn bị theo từng giai đoạn tuyển sinh.",
  },
  process: {
    eyebrow: "Quy trình",
    heading: "Đồng hành 6 giai đoạn",
    lead: "Từ buổi đánh giá hồ sơ đầu tiên đến khi bạn ổn định tại Trung Quốc.",
    steps: [
      { title: "Định hướng", text: "Đánh giá hồ sơ, xác định mục tiêu và lựa chọn trường, ngành, học bổng phù hợp." },
      { title: "Năng lực & hồ sơ", text: "Kế hoạch ngoại ngữ, học thuật, ngoại khóa; CV, Study Plan, thư giới thiệu, đề cương nghiên cứu khi cần." },
      { title: "Nộp hồ sơ", text: "Rà soát thông tin, bản dịch, định dạng và tài liệu; hỗ trợ nộp và theo dõi tiến độ trên hệ thống." },
      { title: "Luyện phỏng vấn", text: "Mock interview 1-1 theo hồ sơ và chương trình; hỗ trợ xử lý yêu cầu bổ sung từ trường." },
      { title: "Kết quả & visa", text: "Xem xét thư trúng tuyển, điều kiện học bổng, chi phí và thủ tục trước nhập học." },
      { title: "Lên đường & sau nhập học", text: "Hướng dẫn chuẩn bị trước khi khởi hành và các thủ tục ban đầu tại Trung Quốc." },
    ],
  },
  lanes: {
    eyebrow: "Học tiếng & làm hồ sơ song song",
    heading: "Chủ động trước kỳ tuyển sinh — ngay từ buổi học tiếng đầu tiên",
    lead: "GLOBAL BRIDGE hợp tác với mạng lưới trung tâm tiếng Trung trên toàn quốc. Bạn biết ngay trình độ HSK cần đạt, thời điểm dự thi và giấy tờ cần chuẩn bị sớm.",
    imageAlt: "Luyện viết chữ Hán",
    items: [
      { title: "Làn học tiếng", tag: "HSK", steps: ["Xác định trình độ HSK cần đạt", "Chọn thời điểm dự thi", "Học tại trung tâm đối tác", "Có chứng chỉ đúng hạn nộp"] },
      { title: "Làn hồ sơ", tag: "Apply", steps: ["Chuẩn bị sớm giấy tờ", "CV, Study Plan, thư giới thiệu", "Hoàn thiện hồ sơ học thuật", "Nộp đúng kỳ tuyển sinh"] },
    ],
  },
  mentors: {
    eyebrow: "Our Experts",
    heading: "Đội ngũ Mentor",
    lead: "Một hồ sơ tốt bắt đầu từ việc hiểu người học và hiểu chương trình. Mentor của ChinaHack từng trực tiếp ứng tuyển, học tập và nhận học bổng tại Trung Quốc, Hong Kong và Anh.",
    support: [
      { title: "Định hướng học thuật & chuyển ngành", text: "Xây câu chuyện học thuật, kết nối nền tảng cũ với ngành mới." },
      { title: "Hoạt động ngoại khóa", text: "Định hướng hoạt động phù hợp mục tiêu học tập." },
      { title: "Nhóm ngành STEM", text: "Yêu cầu đặc thù của hồ sơ khoa học – kỹ thuật." },
    ],
    // Used only when WordPress has no mentor records.
    fallback: [
      { img: "kim-chung.jpg", w: 208, h: 270, name: "Bùi Thị Kim Chung", role: "Founder & Mentor chính", creds: "HSK 8 · IELTS 8.0", motto: "Hành trình học thuật không giới hạn", items: [
        "NCS Tiến sĩ Giáo dục Hán ngữ Quốc tế — Học bổng toàn phần CIS",
        "Nhận offer Tiến sĩ ĐH Nam Kinh (2024)",
        "ThS Giảng dạy tiếng Anh — University of Huddersfield (Anh), loại Giỏi",
        "Trúng tuyển ThS ĐH Phúc Đán & ĐH Tô Châu (HB toàn phần)",
        "HB Odon Vallet · HB Bộ GD&ĐT",
        "Báo cáo tại BAAL 2025, hội nghị Lan Châu 2025 & Cáp Nhĩ Tân 2024",
        "Mentor & Youth Development Trainer (Erasmus+, Nepal)"] },
      { img: "li-jiapeng.jpg", w: 202, h: 278, name: "Li Jiapeng", role: "Cố vấn học thuật · STEM / AI", creds: "GPA 81.88/100 · Tác giả The Computer Journal (2025)", motto: "", items: [
        "NCS Tiến sĩ — City University of Hong Kong (AI ứng dụng trong y học)",
        "ThS Kỹ thuật Robot — The Chinese University of Hong Kong",
        "CN Kỹ thuật Robot — ĐH Công nghiệp Cáp Nhĩ Tân (HIT, C9)",
        "Giải Ba cấp Quốc gia ICAN (2023)"] },
      { img: "phuong-anh.jpg", w: 218, h: 280, name: "Lê Thị Phương Anh", role: "Mentor · Hoạt động ngoại khóa", creds: "GPA 4.0 · IELTS 8.0", motto: "", items: [
        "ThS ĐH Tứ Xuyên (Top 12 Trung Quốc) — tốt nghiệp xuất sắc",
        "HB toàn phần Thạc sĩ — ĐH Tứ Xuyên & TP Thượng Hải",
        "Đại diện Việt Nam duy nhất — dự án INEX-SDA (Séc, 2024)",
        "Trợ lý & đại diện tuyển sinh: Nagoya Univ. of Commerce & Business"] },
    ],
  },
  services: {
    eyebrow: "Bảng thông tin",
    heading: "Các gói Mentoring & Apply học bổng kỳ tháng 9/2027",
    lead: "Chính sách hoàn phí rõ ràng — liên hệ để được tư vấn gói phù hợp với hồ sơ của bạn.",
    cta: "Nhận tư vấn gói phù hợp",
    plans: [
      { tier: "basic", title: "Gói Cơ bản", sub: "Định hướng & chỉnh sửa tài liệu", badge: "",
        groups: [{ title: "Bao gồm", items: ["Phân tích hồ sơ & định hướng ngành", "Gợi ý trường phù hợp", "Chỉnh sửa Study Plan", "Chỉnh sửa CV", "Chỉnh sửa thư giới thiệu"] }],
        policy: ["Chính sách: Không hoàn phí"] },
      { tier: "mid", title: "Gói Học bổng Trường / Tỉnh", sub: "Apply tối đa 6 trường", badge: "",
        groups: [
          { title: "Bao gồm", items: ["Xây dựng & hoàn thiện hồ sơ", "Tư vấn chiến lược profile", "Hỗ trợ apply tối đa 6 trường", "Mock Interview", "Hỗ trợ xử lý sự cố trong quá trình apply"] },
          { title: "Hỗ trợ thêm", items: ["Học bổng CSC / CIS (nếu phù hợp)", "Tư vấn & hoàn thiện Research Proposal cho hệ Thạc sĩ / Tiến sĩ"] }],
        policy: ["Hoàn lại 5.000.000 VNĐ nếu không đỗ học bổng nào."] },
      { tier: "top", title: "Gói Học bổng Toàn phần", sub: "CSC / CIS / học bổng trường top", badge: "TOÀN DIỆN NHẤT",
        groups: [
          { title: "Bao gồm", items: ["Cá nhân hóa toàn bộ hồ sơ", "Không giới hạn số lượng trường", "Đồng hành xuyên suốt quá trình apply", "Mock Interview chuyên sâu", "Hỗ trợ xử lý sự cố trong quá trình apply"] },
          { title: "Phù hợp với", items: ["Mục tiêu CSC / CIS / học bổng trường top", "Hồ sơ cần chiến lược nâng cấp mạnh"] }],
        policy: ["Đỗ HB trường/tỉnh nhưng trượt CSC → hoàn 15.000.000 VNĐ", "Không đỗ HB nào (nộp từ 2 trường trở lên) → hoàn 25.000.000 VNĐ"] },
    ],
  },
  results: {
    eyebrow: "Kết quả học viên · Kỳ tuyển sinh 2026",
    heading: "Hành trình chinh phục học bổng",
    lead: "**100%** mentee ứng tuyển ĐH Thanh Hoa, ĐH Bắc Kinh, ĐH Phúc Đán nhận giấy báo trúng tuyển · **98%** mentee nhận ít nhất một loại học bổng.",
    galleryAlts: ["Câu chuyện mentee Thanh Nhàn – học bổng CSC", "Câu chuyện mentee Quỳnh Phương", "Câu chuyện mentee Mỹ Linh", "Câu chuyện mentee Thu Trang"],
    galleryAltDefault: "Câu chuyện thành công của mentee ChinaHack",
    lightbox: { label: "Xem ảnh", close: "Đóng", prev: "Ảnh trước", next: "Ảnh sau" },
    // Used only when WordPress has no success_story records.
    testimonials: [
      { name: "Hải Đăng", result: "ĐH Công nghệ Bắc Kinh · HB Lanshan – ĐH Công nghệ Nam Kinh", quote: "Nhờ ChinaHack, mình đã có cơ hội bước ra thế giới và theo đuổi con đường mà trước đây chưa từng nghĩ tới." },
      { name: "Quỳnh Phương", result: "HB toàn phần ĐH CN Thành Đô · HB tỉnh Chiết Giang · HB TP Bắc Kinh", quote: "Điều mình trân trọng nhất không chỉ là sự chuyên nghiệp, tận tâm mà còn là cảm giác an tâm và luôn được tiếp thêm động lực." },
      { name: "Minh Nguyệt", result: "CSC – ĐH TC-KT Thượng Hải (MIB) · Đề cử CSC – ĐH Trùng Khánh (MBA)", quote: "Dù đến với ChinaHack khá muộn, mình lại nhận được kết quả sớm hơn mong đợi." },
    ],
  },
  universities: {
    eyebrow: "Mạng lưới trúng tuyển",
    heading: "Một số trường mentee ChinaHack đang theo học",
    // Used only when WordPress has no university records.
    fallback: ["ĐH Thanh Hoa", "ĐH Bắc Kinh", "ĐH Phúc Đán", "ĐH Sư phạm Nam Kinh", "ĐH Nam Khai", "ĐH Trùng Khánh", "ĐH TC-KT Trung ương", "ĐH TC-KT Thượng Hải", "ĐH Công nghệ Bắc Kinh", "ĐH KT & Thương mại QT (UIBE)", "ĐH Trung Sơn", "ĐH Thiên Tân", "ĐH Giang Nam", "ĐH Tây Nam", "ĐH Bách khoa Hoa Trung", "ĐH Bắc Kinh Lý Công"],
    types: [
      { title: "Học bổng Chính phủ (CSC)", text: "Toàn phần · Con đường Tơ lụa · Cao đẳng trình độ cao" },
      { title: "Học bổng Khổng Tử (CIS)", text: "1 năm tiếng · 1 học kỳ · Thạc sĩ" },
      { title: "Học bổng Tỉnh / Thành phố", text: "Bắc Kinh · Thượng Hải · Chiết Giang · An Huy …" },
      { title: "Học bổng Trường", text: "Miễn học phí · KTX · trợ cấp" },
    ],
  },
  event: {
    eyebrow: "Sự kiện sắp diễn ra",
    heading: "NEXT STOP: CHINA 2027",
    lead: "Từ hồ sơ Việt Nam đến giảng đường Trung Quốc. Gặp trực tiếp mentor, Government Scholarship Holders và đại diện các trường TOP Trung Quốc — điểm dừng đầu tiên: **Vinh**.",
    body: "Hội thảo · chia sẻ học bổng · hỏi đáp với scholarship holders · consultation fair · university zone · nhận stamp trong **Study in China Passport**.",
    cta: "Đăng ký tham gia",
    ticketTitle: "8 trạm khám phá hành trình du học",
    stations: ["Bachelor Chinese-taught", "Bachelor English-taught", "Master & PhD", "Scholarship", "University Matching", "Profile Building", "Application Lab", "China Student Life"],
    note: "Thời gian & địa điểm cụ thể sẽ được công bố trên fanpage ChinaHack.",
  },
  blog: {
    eyebrow: "Cẩm nang du học",
    heading: "Kiến thức apply học bổng Trung Quốc từ A–Z",
    lead: "Quy trình, hồ sơ, HSK, học bổng CSC/CIS, timeline — được đội ngũ mentor biên soạn.",
    viewAll: "Xem tất cả bài viết →",
    read: "Đọc bài →",
    defaultCategory: "Cẩm nang",
  },
  partners: {
    eyebrow: "Cơ hội hợp tác",
    heading: "Cùng mở rộng cơ hội học tập có định hướng cho thế hệ trẻ Việt Nam",
    items: [
      { title: "Trung tâm tiếng Trung", text: "Kết nối lộ trình HSK với kế hoạch ứng tuyển, giới thiệu học viên hai chiều.", who: "Học viên có mục tiêu học tiếng rõ ràng, gắn với cơ hội học bổng thực tế." },
      { title: "Trường THPT, đại học, CLB", text: "Hội thảo, webinar định hướng du học và học bổng Trung Quốc, bảo trợ truyền thông.", who: "Thông tin thực tế, có định hướng cho học sinh, sinh viên và phụ huynh." },
      { title: "Đơn vị giáo dục & truyền thông", text: "Đồng tổ chức sự kiện, phát triển nội dung về du học Trung Quốc.", who: "Nội dung chất lượng từ đội ngũ mentor, cơ chế phối hợp minh bạch." },
      { title: "Đối tác giáo dục tại Trung Quốc", text: "Kết nối tuyển sinh, giới thiệu chương trình đào tạo đến học sinh, sinh viên Việt Nam.", who: "Tiếp cận ứng viên được định hướng và chuẩn bị hồ sơ kỹ." },
    ],
    flow: ["01 Trao đổi nhu cầu", "02 Thống nhất phạm vi & quyền lợi", "03 Triển khai", "04 Đánh giá & duy trì"],
    cta: "Liên hệ hợp tác:",
    mailSubject: "Liên hệ hợp tác",
  },
  faq: {
    eyebrow: "Câu hỏi thường gặp",
    heading: "Bạn đang băn khoăn?",
    items: [
      { q: "Hồ sơ của mình không có thành tích nổi bật, có săn được học bổng không?", a: "Có. ChinaHack không tìm kiếm hồ sơ hoàn hảo ngay từ đầu — mentor giúp bạn khai thác những trải nghiệm hiện có, bổ sung chứng chỉ phù hợp và xây dựng một câu chuyện học thuật nhất quán. Nhiều mentee năm 2026 có GPA trung bình khá, ít giải thưởng vẫn nhận học bổng toàn phần." },
      { q: "Mình muốn chuyển ngành khi học thạc sĩ, có bất lợi không?", a: "Chuyển ngành là một trong những thế mạnh của ChinaHack. Mentor giúp bạn kết nối nền tảng học tập, kinh nghiệm làm việc trước đây với ngành mới để tạo nên Academic Story thuyết phục hội đồng tuyển sinh." },
      { q: "Chưa có HSK thì có bắt đầu được không?", a: "Được. Bạn có thể bắt đầu từ chương trình 1 năm tiếng (1NT) hoặc học tiếng tại trung tâm đối tác, đồng thời làm hồ sơ song song để kịp kỳ tuyển sinh. Một số chương trình dạy bằng tiếng Anh chỉ yêu cầu IELTS/TOEFL." },
      { q: "Khi nào nên bắt đầu chuẩn bị cho kỳ nhập học tháng 9/2027?", a: "Càng sớm càng tốt. Các trường TOP mở đơn sớm từ tháng 9–10, cao điểm nộp hồ sơ từ tháng 10 đến tháng 2. Giai đoạn tháng 8–11 là lúc lý tưởng để chốt chiến lược, thi chứng chỉ và chuẩn bị kế hoạch học tập, thư tiếp nhận (接收函)." },
      { q: "Chính sách hoàn phí như thế nào?", a: "Gói Học bổng Trường/Tỉnh hoàn 5.000.000 VNĐ nếu không đỗ học bổng nào. Gói Học bổng Toàn phần hoàn 15.000.000 VNĐ nếu đỗ học bổng trường/tỉnh nhưng trượt CSC, và hoàn 25.000.000 VNĐ nếu không đỗ bất kỳ học bổng nào (điều kiện: nộp hồ sơ từ 2 trường trở lên). Gói Cơ bản không hoàn phí." },
      { q: "Phụ huynh có thể cùng tham gia tư vấn không?", a: "Rất hoan nghênh. ChinaHack đồng hành cùng cả học viên và phụ huynh để xây dựng lộ trình phù hợp với năng lực, mục tiêu và ngân sách của gia đình, với thông tin minh bạch về phạm vi dịch vụ, chi phí và điều kiện học bổng." },
    ],
  },
  contact: {
    eyebrow: "Liên hệ tư vấn",
    heading: "Let your profile tell a story.",
    lead: "Để lại thông tin — mentor ChinaHack sẽ liên hệ đánh giá hồ sơ miễn phí và gợi ý lộ trình phù hợp cho bạn.",
    hotline: "Hotline",
    founderCn: "Founder & Mentor (Trung Quốc)",
    email: "Email",
    office: "Văn phòng",
    address: "Tầng 4, Toà nhà Đồng Lợi, số 2 ngõ 1160 Đường Láng, P. Láng, Hà Nội",
    facebook: "Facebook · ChinaHack",
    xhs: "小红书 · Xiaohongshu",
  },
  form: {
    title: "Đăng ký tư vấn miễn phí",
    name: "Họ và tên *",
    phone: "Số điện thoại / Zalo *",
    email: "Email",
    level: "Bậc học quan tâm *",
    levelPlaceholder: "— Chọn —",
    levels: ["Chương trình tiếng Trung (1 kỳ / 1 năm)", "Đại học", "Thạc sĩ", "Tiến sĩ", "Sự kiện NEXT STOP: CHINA 2027", "Hợp tác"],
    eventLevelIndex: 4,
    intake: "Kỳ nhập học dự kiến",
    intakes: ["Tháng 9/2027", "Tháng 3/2027", "Tháng 9/2028", "Chưa xác định"],
    lang: "Trình độ HSK / IELTS hiện tại",
    langPlaceholder: "VD: HSK5 2xx, IELTS 6.5, chưa có…",
    note: "Bạn muốn hỏi gì?",
    notePlaceholder: "Ngành, trường mơ ước, GPA…",
    submit: "Gửi đăng ký",
    sending: "Đang gửi…",
    success: "Cảm ơn bạn! Mentor ChinaHack sẽ liên hệ trong vòng 24 giờ.",
    error: "Gửi đăng ký chưa thành công. Vui lòng thử lại hoặc gọi hotline.",
    privacy: "Thông tin của bạn chỉ dùng để mentor ChinaHack liên hệ tư vấn.",
    noteLabels: { level: "Bậc học quan tâm", intake: "Kỳ nhập học dự kiến", question: "Câu hỏi" },
  },
  footer: {
    org: "Công ty TNHH Giáo dục và Du học Cầu nối Quốc tế",
    legal: "MST 2902277236 · Đại diện: Bà Bùi Thị Kim Chung – Giám đốc",
    programsTitle: "Chương trình",
    programs: ["Tiếng Trung", "Đại học", "Thạc sĩ", "Tiến sĩ"],
    exploreTitle: "Khám phá",
    explore: [
      { anchor: "mentor", label: "Đội ngũ mentor" },
      { anchor: "goi-dich-vu", label: "Gói dịch vụ" },
      { anchor: "ket-qua", label: "Kết quả học viên" },
      { path: "/posts", label: "Cẩm nang du học" },
    ],
    contactTitle: "Liên hệ",
    rights: "© 2026 GLOBAL BRIDGE · CHINAHACK. All rights reserved.",
    callLabel: "Gọi hotline",
    facebookLabel: "Facebook ChinaHack",
  },
  site,
};

export type LandingCopy = typeof vi;

const en: LandingCopy = {
  nav: {
    brandSub: "by Global Bridge",
    skip: "Skip to content",
    menuLabel: "Open menu",
    links: [
      { anchor: "ve-chung-toi", label: "About us" },
      { anchor: "chuong-trinh", label: "Programs" },
      { anchor: "mentor", label: "Mentors" },
      { anchor: "goi-dich-vu", label: "Packages" },
      { anchor: "ket-qua", label: "Results" },
      { path: "/posts", label: "Guides" },
      { anchor: "hop-tac", label: "Partners" },
    ],
    cta: "Free consultation",
  },
  hero: {
    eyebrow: "Global Bridge · ChinaHack",
    titleStart: "Win a ",
    titleHighlight: "China scholarship",
    titleEnd: " with ChinaHack mentors",
    tagline: "We don't choose perfect profiles. We build.",
    lead: "Study-abroad advice and scholarship mentoring for Vietnamese high-school and university students — 1-on-1 support from direction-setting and profile building to interview practice and enrollment.",
    cta: "Book a free consultation",
    ctaSecondary: "See mentee results",
    levelsLabel: "Study levels",
    levels: ["Chinese language", "Bachelor", "Master", "PhD"],
    imageAlt: "Gate of Fudan University, Shanghai",
    float1: { icon: "🎓", num: "98%", text: "of 2026 mentees received a scholarship" },
    float2: { icon: "🏛️", num: "100%", text: "admitted to Tsinghua · Peking · Fudan" },
  },
  stats: {
    label: "Key figures",
    items: [
      { num: "3+", text: "years mentoring for China scholarships" },
      { num: "1,000+", text: "students guided through applications" },
      { num: "200+", text: "Chinese universities that admitted our students" },
      { num: "150+", text: "types of scholarships our students have received" },
    ],
    note: "* Based on internal figures compiled by the ChinaHack team. 2025 season: 85% of mentees won partial or full scholarships.",
  },
  about: {
    eyebrow: "About us",
    heading: "We turn a study-abroad goal into a clear, guided path.",
    lead: "GLOBAL BRIDGE is an education and China study-abroad consultancy for Vietnamese students. Through our mentoring brand **ChinaHack**, we support you all the way from first direction to arriving in China.",
    body: "ChinaHack does not run mass application processing. Mentors help you spot your strengths, unlock your potential and build a consistent **Academic Story** that reflects your own abilities and goals.",
    imageAlt: "ChinaHack mentee on graduation day",
    quote: "“The value of studying abroad lies not only in the scholarship, but in the abilities, experience and direction a learner builds.”",
    checks: [
      { title: "Start from the goal", text: "every path begins with the learner's study goals and career direction." },
      { title: "Whole-person assessment", text: "academic results, language skills, career direction and family budget." },
      { title: "Deadline-driven", text: "a preparation plan aligned with each university's admission milestones." },
    ],
    values: ["Personalized", "End-to-end support", "Transparent & accountable"],
    mission: { title: "Mission", text: "Expand access to higher education in China for young Vietnamese, helping learners understand their abilities, choose the right path and build an academic and professional foundation for the future." },
    vision: { title: "Vision", text: "Build a professional China study-abroad advisory network across Vietnam with unified standards for mentor training, information and profile review — so students and families in many provinces and cities can access quality service." },
  },
  programs: {
    eyebrow: "What we do",
    heading: "Four program groups — one path made for you",
    lead: "Every path starts from the learner's goals, level and real circumstances.",
    items: [
      { title: "Chinese language programs", text: "Advice on one-semester or one-year Chinese programs (1NT), matched to each learner's level and goals.", who: "For: those who need a language foundation before their major." },
      { title: "Bachelor's degree", text: "Guidance on universities, majors and scholarship options; HSK planning, profile and submission milestones for each university.", who: "For: high-school graduates." },
      { title: "Master's degree", text: "Application strategy, program selection and profile positioning for an academic or career direction — including changing fields.", who: "For: students and university graduates." },
      { title: "PhD", text: "Research direction, university selection and academic documents: research proposal and recommendation letters.", who: "For: research candidates and those with a master's degree." },
    ],
  },
  philosophy: {
    eyebrow: "ChinaHack · Mentorship & Scholarship Application",
    quoteStart: "We don't choose ",
    quoteEm: "perfect profiles.",
    quoteEnd: "We build.",
    lead: "There is no “perfect profile” for everyone. Every learner has their own starting point, story and direction — so the application strategy must be yours alone.",
    factorsTitle: "Mentors build your strategy from",
    factors: ["Academic results", "Language level", "Personal experience", "Career direction", "Financial capacity", "Program requirements"],
    outcome: "→ A strategy for universities, majors, scholarships and a preparation plan for each admission stage.",
  },
  process: {
    eyebrow: "Process",
    heading: "Support in 6 stages",
    lead: "From your first profile assessment until you settle in China.",
    steps: [
      { title: "Direction", text: "Assess your profile, set goals and choose suitable universities, majors and scholarships." },
      { title: "Skills & profile", text: "Language, academic and extracurricular planning; CV, Study Plan, recommendation letters and research proposal when needed." },
      { title: "Submission", text: "Review information, translations, formats and documents; help submit and track progress in the system." },
      { title: "Interview practice", text: "1-on-1 mock interviews tailored to your profile and program; help handling extra requests from universities." },
      { title: "Results & visa", text: "Review admission letters, scholarship conditions, costs and pre-enrollment procedures." },
      { title: "Departure & after arrival", text: "Pre-departure preparation and initial procedures in China." },
    ],
  },
  lanes: {
    eyebrow: "Language study & applications in parallel",
    heading: "Be ahead of admission season — from your very first language class",
    lead: "GLOBAL BRIDGE partners with Chinese-language centers nationwide. You know right away the HSK level you need, the exam date and the documents to prepare early.",
    imageAlt: "Practicing Chinese characters",
    items: [
      { title: "Language lane", tag: "HSK", steps: ["Find the HSK level you need", "Pick your exam date", "Study at a partner center", "Get your certificate before the deadline"] },
      { title: "Application lane", tag: "Apply", steps: ["Prepare documents early", "CV, Study Plan, recommendation letters", "Complete your academic profile", "Submit in the right intake"] },
    ],
  },
  mentors: {
    eyebrow: "Our Experts",
    heading: "Our Mentors",
    lead: "A strong profile starts with understanding the learner and the program. ChinaHack mentors have applied, studied and won scholarships in China, Hong Kong and the UK.",
    support: [
      { title: "Academic direction & changing fields", text: "Build an academic story that links your past background to a new field." },
      { title: "Extracurricular activities", text: "Choose activities that fit your study goals." },
      { title: "STEM fields", text: "Specific requirements of science and engineering profiles." },
    ],
    fallback: [
      { img: "kim-chung.jpg", w: 208, h: 270, name: "Bùi Thị Kim Chung", role: "Founder & Lead Mentor", creds: "HSK 8 · IELTS 8.0", motto: "An academic journey without limits", items: [
        "PhD candidate in International Chinese Education — full CIS scholarship",
        "PhD offer from Nanjing University (2024)",
        "MA in English Language Teaching — University of Huddersfield (UK), Merit",
        "Admitted to MA at Fudan University & Soochow University (full scholarships)",
        "Odon Vallet Scholarship · MOET Scholarship",
        "Presented at BAAL 2025, Lanzhou 2025 and Harbin 2024 conferences",
        "Mentor & Youth Development Trainer (Erasmus+, Nepal)"] },
      { img: "li-jiapeng.jpg", w: 202, h: 278, name: "Li Jiapeng", role: "Academic advisor · STEM / AI", creds: "GPA 81.88/100 · Author in The Computer Journal (2025)", motto: "", items: [
        "PhD candidate — City University of Hong Kong (AI in medicine)",
        "MSc in Robotics Engineering — The Chinese University of Hong Kong",
        "BEng in Robotics Engineering — Harbin Institute of Technology (HIT, C9)",
        "National Third Prize, ICAN (2023)"] },
      { img: "phuong-anh.jpg", w: 218, h: 280, name: "Lê Thị Phương Anh", role: "Mentor · Extracurricular activities", creds: "GPA 4.0 · IELTS 8.0", motto: "", items: [
        "MA, Sichuan University (Top 12 in China) — graduated with distinction",
        "Full Master's scholarships — Sichuan University & Shanghai Government",
        "Sole Vietnam representative — INEX-SDA project (Czechia, 2024)",
        "Assistant & admissions representative: Nagoya Univ. of Commerce & Business"] },
    ],
  },
  services: {
    eyebrow: "Information table",
    heading: "Mentoring & scholarship application packages — September 2027 intake",
    lead: "Clear refund policy — get in touch for the package that suits your profile.",
    cta: "Get advice on the right package",
    plans: [
      { tier: "basic", title: "Basic package", sub: "Direction & document editing", badge: "",
        groups: [{ title: "Includes", items: ["Profile analysis & major direction", "Suitable university suggestions", "Study Plan editing", "CV editing", "Recommendation letter editing"] }],
        policy: ["Policy: non-refundable"] },
      { tier: "mid", title: "University / Provincial Scholarship package", sub: "Apply to up to 6 universities", badge: "",
        groups: [
          { title: "Includes", items: ["Build & polish your profile", "Profile strategy consulting", "Apply to up to 6 universities", "Mock interview", "Support with issues during applications"] },
          { title: "Extra support", items: ["CSC / CIS scholarships (if suitable)", "Consulting & polishing a Research Proposal for Master's / PhD"] }],
        policy: ["VND 5,000,000 refunded if no scholarship is won."] },
      { tier: "top", title: "Full Scholarship package", sub: "CSC / CIS / top university scholarships", badge: "MOST COMPREHENSIVE",
        groups: [
          { title: "Includes", items: ["Fully personalized profile", "Unlimited number of universities", "Support throughout the application", "In-depth mock interview", "Support with issues during applications"] },
          { title: "Best for", items: ["Targeting CSC / CIS / top university scholarships", "Profiles that need a strong upgrade strategy"] }],
        policy: ["Won a university/provincial scholarship but missed CSC → VND 15,000,000 refunded", "No scholarship won (applied to 2+ universities) → VND 25,000,000 refunded"] },
    ],
  },
  results: {
    eyebrow: "Student results · 2026 intake",
    heading: "The journey to winning scholarships",
    lead: "**100%** of mentees applying to Tsinghua, Peking and Fudan University received admission offers · **98%** of mentees won at least one scholarship.",
    galleryAlts: ["Mentee story: Thanh Nhàn – CSC scholarship", "Mentee story: Quỳnh Phương", "Mentee story: Mỹ Linh", "Mentee story: Thu Trang"],
    galleryAltDefault: "ChinaHack mentee success story",
    lightbox: { label: "View image", close: "Close", prev: "Previous image", next: "Next image" },
    testimonials: [
      { name: "Hải Đăng", result: "Beijing University of Technology · Lanshan Scholarship – Nanjing Tech University", quote: "Thanks to ChinaHack, I got the chance to step out into the world and follow a path I had never imagined." },
      { name: "Quỳnh Phương", result: "Full scholarship Chengdu University of Technology · Zhejiang Provincial · Beijing Municipal", quote: "What I value most is not only the professionalism and dedication, but the sense of reassurance and constant motivation." },
      { name: "Minh Nguyệt", result: "CSC – Shanghai University of Finance and Economics (MIB) · CSC nominee – Chongqing University (MBA)", quote: "Even though I came to ChinaHack quite late, I got results earlier than expected." },
    ],
  },
  universities: {
    eyebrow: "Admission network",
    heading: "Some universities where ChinaHack mentees study",
    fallback: ["Tsinghua University", "Peking University", "Fudan University", "Nanjing Normal University", "Nankai University", "Chongqing University", "Central University of Finance and Economics", "Shanghai University of Finance and Economics", "Beijing University of Technology", "University of International Business and Economics (UIBE)", "Sun Yat-sen University", "Tianjin University", "Jiangnan University", "Southwest University", "Huazhong University of Science and Technology", "Beijing Institute of Technology"],
    types: [
      { title: "Chinese Government Scholarship (CSC)", text: "Full · Silk Road · Higher vocational" },
      { title: "Confucius Institute Scholarship (CIS)", text: "1-year language · 1 semester · Master's" },
      { title: "Provincial / Municipal scholarships", text: "Beijing · Shanghai · Zhejiang · Anhui …" },
      { title: "University scholarships", text: "Tuition waiver · dormitory · stipend" },
    ],
  },
  event: {
    eyebrow: "Upcoming event",
    heading: "NEXT STOP: CHINA 2027",
    lead: "From a Vietnamese profile to a Chinese lecture hall. Meet mentors, Government Scholarship Holders and representatives of top Chinese universities — first stop: **Vinh**.",
    body: "Seminars · scholarship sharing · Q&A with scholarship holders · consultation fair · university zone · collect stamps in the **Study in China Passport**.",
    cta: "Register to attend",
    ticketTitle: "8 stations to explore the study-abroad journey",
    stations: ["Bachelor Chinese-taught", "Bachelor English-taught", "Master & PhD", "Scholarship", "University Matching", "Profile Building", "Application Lab", "China Student Life"],
    note: "Exact time & venue will be announced on the ChinaHack fanpage.",
  },
  blog: {
    eyebrow: "Study-abroad guides",
    heading: "China scholarship knowledge from A to Z",
    lead: "Process, profile, HSK, CSC/CIS scholarships, timelines — written by our mentors.",
    viewAll: "View all articles →",
    read: "Read →",
    defaultCategory: "Guide",
  },
  partners: {
    eyebrow: "Partnership opportunities",
    heading: "Together, expanding guided learning opportunities for young Vietnamese",
    items: [
      { title: "Chinese-language centers", text: "Connect HSK pathways with application plans and refer learners in both directions.", who: "Learners with clear language goals tied to real scholarship opportunities." },
      { title: "High schools, universities, clubs", text: "Seminars and webinars on studying and scholarships in China, with media sponsorship.", who: "Practical, guided information for students and parents." },
      { title: "Education & media organizations", text: "Co-organize events and develop content about studying in China.", who: "Quality content from our mentors, with a transparent cooperation model." },
      { title: "Education partners in China", text: "Connect admissions and introduce programs to Vietnamese students.", who: "Reach candidates who are well guided and carefully prepared." },
    ],
    flow: ["01 Discuss needs", "02 Agree scope & benefits", "03 Implement", "04 Review & sustain"],
    cta: "Partnership inquiries:",
    mailSubject: "Partnership inquiry",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Still wondering?",
    items: [
      { q: "My profile has no standout achievements. Can I still win a scholarship?", a: "Yes. ChinaHack does not look for perfect profiles from the start — mentors help you draw on your existing experience, add suitable certificates and build a consistent academic story. Many 2026 mentees with average-good GPAs and few awards still won full scholarships." },
      { q: "I want to change fields for my master's. Is that a disadvantage?", a: "Changing fields is one of ChinaHack's strengths. Mentors help you connect your academic background and past work experience with the new field to create an Academic Story that convinces admission committees." },
      { q: "Can I start without an HSK certificate?", a: "Yes. You can start with a 1-year language program (1NT) or study at a partner center while preparing your application in parallel to meet the intake. Some English-taught programs only require IELTS/TOEFL." },
      { q: "When should I start preparing for the September 2027 intake?", a: "As early as possible. Top universities open applications as early as September–October, with peak submissions from October to February. August–November is the ideal window to settle your strategy, take certificate exams and prepare your study plan and acceptance letter (接收函)." },
      { q: "What is the refund policy?", a: "The University/Provincial Scholarship package refunds VND 5,000,000 if no scholarship is won. The Full Scholarship package refunds VND 15,000,000 if you win a university/provincial scholarship but miss CSC, and VND 25,000,000 if you win no scholarship at all (condition: applications to 2+ universities). The Basic package is non-refundable." },
      { q: "Can parents join the consultation?", a: "Absolutely. ChinaHack supports both students and parents to build a path that fits the family's abilities, goals and budget, with transparent information on service scope, costs and scholarship conditions." },
    ],
  },
  contact: {
    eyebrow: "Contact us",
    heading: "Let your profile tell a story.",
    lead: "Leave your details — a ChinaHack mentor will contact you for a free profile assessment and suggest a suitable path.",
    hotline: "Hotline",
    founderCn: "Founder & Mentor (China)",
    email: "Email",
    office: "Office",
    address: "4th Floor, Dong Loi Building, No. 2, Lane 1160 Lang Street, Lang Ward, Hanoi",
    facebook: "Facebook · ChinaHack",
    xhs: "小红书 · Xiaohongshu",
  },
  form: {
    title: "Free consultation sign-up",
    name: "Full name *",
    phone: "Phone / Zalo *",
    email: "Email",
    level: "Study level of interest *",
    levelPlaceholder: "— Select —",
    levels: ["Chinese language program (1 semester / 1 year)", "Bachelor", "Master", "PhD", "Event NEXT STOP: CHINA 2027", "Partnership"],
    eventLevelIndex: 4,
    intake: "Expected intake",
    intakes: ["September 2027", "March 2027", "September 2028", "Not decided"],
    lang: "Current HSK / IELTS level",
    langPlaceholder: "E.g. HSK5 2xx, IELTS 6.5, none yet…",
    note: "What would you like to ask?",
    notePlaceholder: "Major, dream university, GPA…",
    submit: "Submit",
    sending: "Sending…",
    success: "Thank you! A ChinaHack mentor will contact you within 24 hours.",
    error: "Submission failed. Please try again or call the hotline.",
    privacy: "Your information is only used by ChinaHack mentors to contact you.",
    noteLabels: { level: "Study level of interest", intake: "Expected intake", question: "Question" },
  },
  footer: {
    org: "Global Bridge International Education and Study Abroad Co., Ltd.",
    legal: "Tax code 2902277236 · Representative: Ms. Bùi Thị Kim Chung – Director",
    programsTitle: "Programs",
    programs: ["Chinese language", "Bachelor", "Master", "PhD"],
    exploreTitle: "Explore",
    explore: [
      { anchor: "mentor", label: "Mentors" },
      { anchor: "goi-dich-vu", label: "Packages" },
      { anchor: "ket-qua", label: "Student results" },
      { path: "/posts", label: "Study-abroad guides" },
    ],
    contactTitle: "Contact",
    rights: "© 2026 GLOBAL BRIDGE · CHINAHACK. All rights reserved.",
    callLabel: "Call hotline",
    facebookLabel: "ChinaHack Facebook",
  },
  site,
};

const zh: LandingCopy = {
  nav: {
    brandSub: "Global Bridge 旗下",
    skip: "跳到主要内容",
    menuLabel: "打开菜单",
    links: [
      { anchor: "ve-chung-toi", label: "关于我们" },
      { anchor: "chuong-trinh", label: "项目" },
      { anchor: "mentor", label: "导师" },
      { anchor: "goi-dich-vu", label: "服务套餐" },
      { anchor: "ket-qua", label: "成果" },
      { path: "/posts", label: "留学攻略" },
      { anchor: "hop-tac", label: "合作" },
    ],
    cta: "免费咨询",
  },
  hero: {
    eyebrow: "Global Bridge · ChinaHack",
    titleStart: "与 ChinaHack 导师一起",
    titleHighlight: "斩获中国奖学金",
    titleEnd: "",
    tagline: "We don't choose perfect profiles. We build.",
    lead: "为越南高中生、大学生提供赴华留学咨询与奖学金辅导——从方向规划、材料打造、面试训练到入学，全程 1 对 1 陪伴。",
    cta: "预约免费咨询",
    ctaSecondary: "查看学员成果",
    levelsLabel: "学习阶段",
    levels: ["中文进修", "本科", "硕士", "博士"],
    imageAlt: "上海复旦大学校门",
    float1: { icon: "🎓", num: "98%", text: "2026 届学员获得奖学金" },
    float2: { icon: "🏛️", num: "100%", text: "录取清华 · 北大 · 复旦" },
  },
  stats: {
    label: "核心数据",
    items: [
      { num: "3+", text: "年中国奖学金辅导经验" },
      { num: "1,000+", text: "名学员获得申请指导" },
      { num: "200+", text: "所中国高校录取过我们的学员" },
      { num: "150+", text: "种学员已获得的奖学金类型" },
    ],
    note: "* 数据来自 ChinaHack 团队内部统计。2025 年度：85% 的学员获得半额或全额奖学金。",
  },
  about: {
    eyebrow: "关于我们",
    heading: "我们把留学目标变成一条有方向的路径。",
    lead: "GLOBAL BRIDGE 是面向越南学生的教育与赴华留学咨询机构。通过辅导品牌 **ChinaHack**，我们从最初的方向规划一直陪伴你到抵达中国。",
    body: "ChinaHack 不做批量材料处理。导师与你一起发现优势、挖掘潜力，打造一份连贯的 **Academic Story**——真实反映你自己的能力与目标。",
    imageAlt: "ChinaHack 学员毕业典礼当天",
    quote: "“留学旅程的价值不仅在于一份奖学金，更在于学习者所建立的能力、经历与方向。”",
    checks: [
      { title: "从目标出发", text: "每条路径都始于学习者的学习目标和职业方向。" },
      { title: "全面评估", text: "学业成绩、外语水平、职业方向与家庭预算。" },
      { title: "紧扣时间节点", text: "按各校招生节点制定准备计划。" },
    ],
    values: ["个性化", "全程陪伴", "透明负责"],
    mission: { title: "使命", text: "为越南年轻一代拓宽赴华接受高等教育的机会，帮助学习者了解自身能力、选择合适路径，并为未来打下学术与专业基础。" },
    vision: { title: "愿景", text: "在越南全国建立专业的赴华留学咨询网络，在顾问培训、信息提供与材料审核方面采用统一标准，让各省市的学生和家庭都能获得优质服务。" },
  },
  programs: {
    eyebrow: "业务领域",
    heading: "四大项目——专属于你的路径",
    lead: "每条路径都从学习者的目标、水平和实际条件出发。",
    items: [
      { title: "中文进修项目", text: "提供一学期或一年中文进修项目（1NT）咨询，匹配每位学员的水平与目标。", who: "适合：需要先打好语言基础再读专业的人。" },
      { title: "本科留学", text: "指导院校、专业与奖学金机会；按各校制定 HSK、材料和递交节点计划。", who: "适合：高中毕业生。" },
      { title: "硕士留学", text: "按学术或职业方向制定申请策略、选择项目并定位材料——包括跨专业申请。", who: "适合：在校大学生、大学毕业生。" },
      { title: "博士留学", text: "研究方向规划、选校，并准备学术材料：研究计划和推荐信。", who: "适合：研究型申请人、已有硕士学位者。" },
    ],
  },
  philosophy: {
    eyebrow: "ChinaHack · Mentorship & Scholarship Application",
    quoteStart: "We don't choose ",
    quoteEm: "perfect profiles.",
    quoteEnd: "We build.",
    lead: "并不存在适合所有人的“完美材料”。每位学员都有自己的起点、故事和方向——因此申请策略也必须是你独有的。",
    factorsTitle: "导师基于以下因素制定策略",
    factors: ["学业成绩", "外语水平", "个人经历", "职业方向", "经济能力", "项目要求"],
    outcome: "→ 针对各招生阶段，制定院校、专业、奖学金及准备计划方面的策略。",
  },
  process: {
    eyebrow: "流程",
    heading: "六个阶段全程陪伴",
    lead: "从第一次材料评估，到你在中国安顿下来。",
    steps: [
      { title: "方向规划", text: "评估材料，明确目标，选择合适的院校、专业和奖学金。" },
      { title: "能力与材料", text: "外语、学术、课外活动规划；CV、学习计划、推荐信，必要时准备研究计划。" },
      { title: "递交申请", text: "核对信息、翻译、格式与文件；协助递交并在系统中跟踪进度。" },
      { title: "面试训练", text: "按材料和项目进行 1 对 1 模拟面试；协助处理学校的补充要求。" },
      { title: "结果与签证", text: "审阅录取通知、奖学金条件、费用及入学前手续。" },
      { title: "出发与入学后", text: "指导出发前准备及抵达中国后的初期手续。" },
    ],
  },
  lanes: {
    eyebrow: "语言学习与材料准备并行",
    heading: "在招生季之前抢占先机——从第一堂中文课开始",
    lead: "GLOBAL BRIDGE 与全国中文培训中心网络合作。你可以立刻知道需要达到的 HSK 等级、考试时间以及需要提前准备的材料。",
    imageAlt: "练习书写汉字",
    items: [
      { title: "语言线", tag: "HSK", steps: ["确定所需 HSK 等级", "选择考试时间", "在合作中心学习", "按期取得证书"] },
      { title: "材料线", tag: "Apply", steps: ["提前准备证件材料", "CV、学习计划、推荐信", "完善学术材料", "在正确的招生季递交"] },
    ],
  },
  mentors: {
    eyebrow: "Our Experts",
    heading: "导师团队",
    lead: "好的材料始于了解学习者和了解项目。ChinaHack 的导师都曾亲身在中国、中国香港和英国申请、学习并获得奖学金。",
    support: [
      { title: "学术方向与跨专业", text: "构建学术故事，把原有背景与新专业连接起来。" },
      { title: "课外活动", text: "选择与学习目标相匹配的活动。" },
      { title: "STEM 专业", text: "理工科材料的特殊要求。" },
    ],
    fallback: [
      { img: "kim-chung.jpg", w: 208, h: 270, name: "Bùi Thị Kim Chung", role: "创始人 & 首席导师", creds: "HSK 8 · IELTS 8.0", motto: "没有边界的学术之旅", items: [
        "国际中文教育博士研究生——CIS 全额奖学金",
        "获南京大学博士 offer（2024）",
        "英语教学硕士——英国哈德斯菲尔德大学，良好",
        "录取复旦大学与苏州大学硕士（全额奖学金）",
        "Odon Vallet 奖学金 · 越南教育部奖学金",
        "在 BAAL 2025、兰州 2025 及哈尔滨 2024 会议上作报告",
        "导师 & 青年发展培训师（Erasmus+，尼泊尔）"] },
      { img: "li-jiapeng.jpg", w: 202, h: 278, name: "Li Jiapeng", role: "学术顾问 · STEM / AI", creds: "GPA 81.88/100 · The Computer Journal 作者（2025）", motto: "", items: [
        "博士研究生——香港城市大学（医学人工智能应用）",
        "机器人工程理学硕士——香港中文大学",
        "机器人工程学士——哈尔滨工业大学（C9）",
        "ICAN 国家级三等奖（2023）"] },
      { img: "phuong-anh.jpg", w: 218, h: 280, name: "Lê Thị Phương Anh", role: "导师 · 课外活动", creds: "GPA 4.0 · IELTS 8.0", motto: "", items: [
        "四川大学硕士（中国前 12）——优秀毕业",
        "硕士全额奖学金——四川大学 & 上海市政府",
        "越南唯一代表——INEX-SDA 项目（捷克，2024）",
        "助理及招生代表：名古屋商科大学"] },
    ],
  },
  services: {
    eyebrow: "信息一览",
    heading: "2027 年 9 月入学季辅导与申请套餐",
    lead: "退费政策清晰——欢迎咨询，选择适合你材料的套餐。",
    cta: "获取适合的套餐建议",
    plans: [
      { tier: "basic", title: "基础套餐", sub: "方向规划与文书修改", badge: "",
        groups: [{ title: "包含", items: ["材料分析与专业方向", "推荐合适院校", "修改学习计划", "修改 CV", "修改推荐信"] }],
        policy: ["政策：不退费"] },
      { tier: "mid", title: "院校 / 省级奖学金套餐", sub: "最多申请 6 所院校", badge: "",
        groups: [
          { title: "包含", items: ["打造并完善材料", "材料策略咨询", "最多协助申请 6 所院校", "模拟面试", "协助处理申请过程中的问题"] },
          { title: "额外支持", items: ["CSC / CIS 奖学金（如适合）", "硕士 / 博士研究计划咨询与完善"] }],
        policy: ["若未获得任何奖学金，退还 5,000,000 越南盾。"] },
      { tier: "top", title: "全额奖学金套餐", sub: "CSC / CIS / 顶尖院校奖学金", badge: "最全面",
        groups: [
          { title: "包含", items: ["全部材料个性化定制", "申请院校数量不限", "全程陪伴申请过程", "深度模拟面试", "协助处理申请过程中的问题"] },
          { title: "适合", items: ["目标 CSC / CIS / 顶尖院校奖学金", "需要强力提升策略的材料"] }],
        policy: ["获得院校/省级奖学金但未获 CSC → 退还 15,000,000 越南盾", "未获任何奖学金（申请 2 所及以上院校）→ 退还 25,000,000 越南盾"] },
    ],
  },
  results: {
    eyebrow: "学员成果 · 2026 年招生季",
    heading: "斩获奖学金的旅程",
    lead: "申请清华大学、北京大学、复旦大学的学员 **100%** 收到录取通知 · **98%** 的学员至少获得一项奖学金。",
    galleryAlts: ["学员故事：Thanh Nhàn – CSC 奖学金", "学员故事：Quỳnh Phương", "学员故事：Mỹ Linh", "学员故事：Thu Trang"],
    galleryAltDefault: "ChinaHack 学员成功故事",
    lightbox: { label: "查看图片", close: "关闭", prev: "上一张", next: "下一张" },
    testimonials: [
      { name: "Hải Đăng", result: "北京工业大学 · 蓝山奖学金——南京工业大学", quote: "多亏了 ChinaHack，我有机会走向世界，走上一条以前从未想过的道路。" },
      { name: "Quỳnh Phương", result: "成都理工大学全额奖学金 · 浙江省奖学金 · 北京市奖学金", quote: "我最珍惜的不仅是专业与用心，更是那份安心感，以及始终被给予的动力。" },
      { name: "Minh Nguyệt", result: "CSC——上海财经大学（MIB）· CSC 推荐——重庆大学（MBA）", quote: "虽然我来到 ChinaHack 比较晚，但得到的结果比预期更早。" },
    ],
  },
  universities: {
    eyebrow: "录取网络",
    heading: "ChinaHack 学员就读的部分院校",
    fallback: ["清华大学", "北京大学", "复旦大学", "南京师范大学", "南开大学", "重庆大学", "中央财经大学", "上海财经大学", "北京工业大学", "对外经济贸易大学（UIBE）", "中山大学", "天津大学", "江南大学", "西南大学", "华中科技大学", "北京理工大学"],
    types: [
      { title: "中国政府奖学金（CSC）", text: "全额 · 丝路 · 高等职业教育" },
      { title: "孔子学院奖学金（CIS）", text: "一年语言 · 一学期 · 硕士" },
      { title: "省 / 市奖学金", text: "北京 · 上海 · 浙江 · 安徽 …" },
      { title: "学校奖学金", text: "免学费 · 宿舍 · 生活补助" },
    ],
  },
  event: {
    eyebrow: "即将举行的活动",
    heading: "NEXT STOP: CHINA 2027",
    lead: "从越南的申请材料到中国的课堂。与导师、中国政府奖学金获得者以及中国顶尖高校代表面对面——第一站：**荣市**。",
    body: "讲座 · 奖学金分享 · 与奖学金获得者问答 · 咨询展 · 院校展区 · 在 **Study in China Passport** 上集章。",
    cta: "报名参加",
    ticketTitle: "探索留学旅程的 8 个站点",
    stations: ["Bachelor Chinese-taught", "Bachelor English-taught", "Master & PhD", "Scholarship", "University Matching", "Profile Building", "Application Lab", "China Student Life"],
    note: "具体时间与地点将在 ChinaHack 粉丝专页公布。",
  },
  blog: {
    eyebrow: "留学攻略",
    heading: "中国奖学金申请知识 A–Z",
    lead: "流程、材料、HSK、CSC/CIS 奖学金、时间线——由导师团队编写。",
    viewAll: "查看全部文章 →",
    read: "阅读 →",
    defaultCategory: "攻略",
  },
  partners: {
    eyebrow: "合作机会",
    heading: "携手为越南年轻一代拓宽有方向的学习机会",
    items: [
      { title: "中文培训中心", text: "把 HSK 学习路径与申请计划连接起来，双向推荐学员。", who: "学习目标明确、并与真实奖学金机会相结合的学员。" },
      { title: "高中、大学、社团", text: "开展赴华留学与奖学金讲座、网络研讨会，提供媒体支持。", who: "为学生和家长提供真实、有方向的信息。" },
      { title: "教育与传媒机构", text: "联合举办活动，开发赴华留学相关内容。", who: "导师团队提供优质内容，合作机制透明。" },
      { title: "中国教育合作伙伴", text: "对接招生，向越南学生介绍培养项目。", who: "接触到经过指导、材料准备充分的申请人。" },
    ],
    flow: ["01 沟通需求", "02 约定范围与权益", "03 落地实施", "04 评估与长期合作"],
    cta: "合作联系：",
    mailSubject: "合作咨询",
  },
  faq: {
    eyebrow: "常见问题",
    heading: "还有疑问？",
    items: [
      { q: "我的材料没有突出成绩，还能拿到奖学金吗？", a: "可以。ChinaHack 并不一开始就寻找完美材料——导师帮助你挖掘现有经历，补充合适的证书，并构建一个连贯的学术故事。2026 届许多 GPA 中上、奖项不多的学员同样获得了全额奖学金。" },
      { q: "我想在读硕士时跨专业，会不利吗？", a: "跨专业是 ChinaHack 的优势之一。导师帮助你把过往的学习基础和工作经历与新专业连接起来，形成能说服招生委员会的 Academic Story。" },
      { q: "还没有 HSK 可以开始吗？", a: "可以。你可以从一年中文进修项目（1NT）开始，或在合作中心学习中文，同时并行准备材料以赶上招生季。部分英文授课项目只要求 IELTS/TOEFL。" },
      { q: "2027 年 9 月入学应该什么时候开始准备？", a: "越早越好。顶尖院校最早 9–10 月开放申请，10 月至次年 2 月为递交高峰。8–11 月是确定策略、参加证书考试、准备学习计划和接收函（接收函）的理想时期。" },
      { q: "退费政策是怎样的？", a: "院校/省级奖学金套餐：未获任何奖学金退还 5,000,000 越南盾。全额奖学金套餐：获得院校/省级奖学金但未获 CSC 退还 15,000,000 越南盾；未获任何奖学金退还 25,000,000 越南盾（条件：申请 2 所及以上院校）。基础套餐不退费。" },
      { q: "家长可以一起参加咨询吗？", a: "非常欢迎。ChinaHack 同时陪伴学员与家长，制定符合家庭能力、目标和预算的路径，并透明说明服务范围、费用和奖学金条件。" },
    ],
  },
  contact: {
    eyebrow: "联系咨询",
    heading: "Let your profile tell a story.",
    lead: "留下你的信息——ChinaHack 导师将联系你进行免费材料评估，并建议合适的路径。",
    hotline: "热线",
    founderCn: "创始人 & 导师（中国）",
    email: "邮箱",
    office: "办公室",
    address: "越南河内市朗坊朗街 1160 巷 2 号同利大厦 4 楼",
    facebook: "Facebook · ChinaHack",
    xhs: "小红书 · Xiaohongshu",
  },
  form: {
    title: "免费咨询报名",
    name: "姓名 *",
    phone: "电话 / Zalo *",
    email: "邮箱",
    level: "感兴趣的学习阶段 *",
    levelPlaceholder: "— 请选择 —",
    levels: ["中文进修项目（一学期 / 一年）", "本科", "硕士", "博士", "活动 NEXT STOP: CHINA 2027", "合作"],
    eventLevelIndex: 4,
    intake: "预计入学时间",
    intakes: ["2027 年 9 月", "2027 年 3 月", "2028 年 9 月", "尚未确定"],
    lang: "目前的 HSK / IELTS 水平",
    langPlaceholder: "例：HSK5 2xx、IELTS 6.5、暂无…",
    note: "你想咨询什么？",
    notePlaceholder: "专业、理想院校、GPA…",
    submit: "提交报名",
    sending: "发送中…",
    success: "谢谢！ChinaHack 导师将在 24 小时内联系你。",
    error: "提交未成功，请重试或拨打热线。",
    privacy: "你的信息仅用于 ChinaHack 导师联系咨询。",
    noteLabels: { level: "感兴趣的学习阶段", intake: "预计入学时间", question: "问题" },
  },
  footer: {
    org: "全球桥梁国际教育与留学有限责任公司（GLOBAL BRIDGE）",
    legal: "税号 2902277236 · 法定代表人：Bùi Thị Kim Chung 女士——总经理",
    programsTitle: "项目",
    programs: ["中文进修", "本科", "硕士", "博士"],
    exploreTitle: "探索",
    explore: [
      { anchor: "mentor", label: "导师团队" },
      { anchor: "goi-dich-vu", label: "服务套餐" },
      { anchor: "ket-qua", label: "学员成果" },
      { path: "/posts", label: "留学攻略" },
    ],
    contactTitle: "联系方式",
    rights: "© 2026 GLOBAL BRIDGE · CHINAHACK。保留所有权利。",
    callLabel: "拨打热线",
    facebookLabel: "ChinaHack Facebook",
  },
  site,
};

export const landingCopy: Record<Locale, LandingCopy> = { vi, en, zh };

export function getLandingCopy(locale: string): LandingCopy {
  return landingCopy[(locale in landingCopy ? locale : "vi") as Locale];
}

export const GALLERY_FILES = [
  "thanh-nhan.jpg", "quynh-phuong.jpg", "my-linh.jpg", "thu-trang.jpg",
  "story-8.jpg", "story-9.jpg", "story-10.jpg", "story-11.jpg", "story-12.jpg", "story-13.jpg", "story-14.jpg", "story-15.jpg",
];

/* ------------------------------------------------------------------------------------------
 * WordPress overrides. Sections live in the `landing_section` post type; each post's slug is the
 * section key (hero, about, ...) and its ACF fields hold JSON: copy_all (every language), then
 * copy_vi / copy_en / copy_zh on top. The bundled copy above is always the fallback.
 * ---------------------------------------------------------------------------------------- */

export type LandingOverrides = Record<"all" | Locale, Record<string, unknown>>;

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** True when `value` has every key of `shape` (same JS type, checked recursively for objects). */
function matchesShape(shape: unknown, value: unknown): boolean {
  if (Array.isArray(shape)) {
    return Array.isArray(value) && value.every((item) => shape.length === 0 || shape.some((s) => matchesShape(s, item)));
  }
  if (isObject(shape)) {
    return isObject(value) && Object.keys(shape).every((k) => k in value && matchesShape(shape[k], value[k]));
  }
  return typeof value === typeof shape;
}

function mergeValue(base: unknown, over: unknown, path: string, warn: (m: string) => void): unknown {
  if (over === undefined || over === null) return base;

  if (Array.isArray(base)) {
    if (!Array.isArray(over) || over.length === 0) return base;
    if (!matchesShape(base, over)) {
      warn(`${path}: array items do not match the expected structure, using the default`);
      return base;
    }
    return over;
  }
  if (isObject(base)) {
    if (!isObject(over)) {
      warn(`${path}: expected an object, using the default`);
      return base;
    }
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(base)) {
      out[key] = mergeValue(base[key], over[key], `${path}.${key}`, warn);
    }
    return out;
  }
  if (typeof over === typeof base) return over;
  warn(`${path}: expected ${typeof base}, using the default`);
  return base;
}

/**
 * Merges WordPress overrides onto the bundled copy. Only keys that already exist are taken, with
 * the same type; arrays are replaced as a whole and only when every item has the expected shape.
 * Anything malformed is ignored (and reported through `warn`), so bad JSON can never break the page.
 */
export function mergeLandingCopy(
  base: LandingCopy,
  overrides: LandingOverrides | undefined,
  locale: Locale,
  warn: (m: string) => void = () => {}
): LandingCopy {
  if (!overrides) return base;
  let result: unknown = base;
  for (const layer of [overrides.all, overrides[locale]]) {
    if (isObject(layer) && Object.keys(layer).length > 0) {
      result = mergeValue(result, layer, "copy", warn);
    }
  }
  return result as LandingCopy;
}
