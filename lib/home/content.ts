import type { HomeContent } from "@/lib/home/types";

export const fallbackHomeContent: HomeContent = {
    hero: {
        title: "Chinh phục học bổng Trung Quốc cùng Mentor ChinaHack",
        subtitle: "Lộ trình cá nhân hóa, từ hồ sơ đến phỏng vấn.",
        ctaText: "Nhận tư vấn miễn phí",
        ctaHref: "#lead-form",
        mentorImage: {
            src: "/images/mentor-hero.webp",
            alt: "Mentor ChinaHack",
            width: 640,
            height: 860,
        },
    },
    about: {
        heading: "Về chúng tôi",
        body: "ChinaHack hỗ trợ học viên tối ưu hồ sơ và chiến lược học bổng.",
        highlightQuote: "Đúng lộ trình đúng, cơ hội học bổng mở rộng hơn.",
        image: {
            src: "/images/anh-team.png",
            alt: "ChinaHack visual",
        },
    },
    whyChoose: [
        {
            id: "w1",
            title: { en: "Hands-on Mentors", vi: "Mentor thực chiến", zh: "实战导师" },
            description: {
                en: "Guided by a mentor team of PhD candidates with hands-on academic, research, and professional experience in China and internationally.",
                vi: "Đồng hành bởi đội ngũ Mentor là Nghiên cứu sinh Tiến sĩ với kinh nghiệm học tập, nghiên cứu và làm việc thực tế tại môi trường Trung Quốc và quốc tế.",
                zh: "由拥有中国及国际学习、科研和实际工作经验的博士生导师团队全程陪伴。",
            },
            icon: "book",
        },
        {
            id: "w2",
            title: { en: "Clear Roadmap", vi: "Lộ trình rõ ràng", zh: "清晰的路线图" },
            description: {
                en: "Each profile is built on a personalized strategy with a clear timeline and goals for every stage of the application.",
                vi: "Mỗi hồ sơ được xây dựng theo chiến lược cá nhân hóa với timeline và mục tiêu cụ thể cho từng giai đoạn apply.",
                zh: "每份档案都根据个性化策略制定，明确每个申请阶段的时间表和目标。",
            },
            icon: "target",
        },
        {
            id: "w3",
            title: { en: "Quality Resources", vi: "Tài nguyên chất lượng", zh: "优质资源" },
            description: {
                en: "A checklist, template, and resource library updated continuously to optimize your application and scholarship preparation.",
                vi: "Hệ thống checklist, mẫu bài và tài liệu được cập nhật liên tục nhằm tối ưu quá trình chuẩn bị hồ sơ và học bổng.",
                zh: "持续更新的清单、模板和资料库，优化申请和奖学金准备流程。",
            },
            icon: "medal",
        },
        {
            id: "w4",
            title: { en: "Supportive Community", vi: "Cộng đồng hỗ trợ", zh: "支持性社区" },
            description: {
                en: "Connecting mentors, mentees, and alumni to support you before, during, and after the application season — not just until you get an offer.",
                vi: "Kết nối mentor, mentee và alumni để đồng hành trước, trong và sau mùa apply, không chỉ dừng lại ở một offer.",
                zh: "连接导师、学员和校友，在申请季前、中、后期全程陪伴，而不仅仅止于拿到offer。",
            },
            icon: "network",
        },
    ],
    mentors: [
    ],
    stats: [
        { id: "s1", label: { en: "Students", vi: "Học viên", zh: "学生" }, value: 120, suffix: "+" },
        { id: "s2", label: { en: "Scholarship Rate", vi: "Học bổng", zh: "奖学金率" }, value: 85, suffix: "%" },
        { id: "s3", label: { en: "Partners", vi: "Đối tác", zh: "合作伙伴" }, value: 30, suffix: "+" },
        { id: "s4", label: { en: "Years of Experience", vi: "Năm kinh nghiệm", zh: "年经验" }, value: 6, suffix: "+" },
    ],
    process: [
        {
            id: "p1",
            title: {
                en: "Profile Assessment & Initial Direction",
                vi: "Đánh giá hồ sơ & Định hướng ban đầu",
                zh: "档案评估与初步定位",
            },
            description: {
                en: "Assess academic ability, personal strengths, and identify the most suitable scholarship opportunities and study programs.",
                vi: "Đánh giá năng lực học thuật, thế mạnh cá nhân và xác định những cơ hội học bổng, chương trình học phù hợp nhất.",
                zh: "评估学术能力和个人优势，确定最合适的奖学金机会和学习项目。",
            },
        },
        {
            id: "p2",
            title: {
                en: "Building a Personalized Application Strategy",
                vi: "Xây dựng chiến lược ứng tuyển cá nhân hóa",
                zh: "制定个性化申请策略",
            },
            description: {
                en: "Design an application roadmap based on each student's major direction, academic ability, and development goals.",
                vi: "Thiết kế lộ trình ứng tuyển dựa trên định hướng ngành học, năng lực học thuật và mục tiêu phát triển của từng học viên.",
                zh: "根据每位学生的专业方向、学术能力和发展目标，设计申请路线图。",
            },
        },
        {
            id: "p3",
            title: {
                en: "Building and Refining Academic Documents",
                vi: "Xây dựng và hoàn thiện hồ sơ học thuật",
                zh: "建立并完善学术档案",
            },
            description: {
                en: "Support in building, editing, and optimizing application documents such as CV, Study Plan, Personal Statement, Portfolio, and research profile (if applicable).",
                vi: "Đồng hành xây dựng, chỉnh sửa và tối ưu các tài liệu ứng tuyển như CV, Study Plan, Personal Statement, Portfolio và hồ sơ nghiên cứu (nếu có).",
                zh: "协助建立、修改并优化申请材料，如简历、学习计划、个人陈述、作品集和研究档案（如有）。",
            },
        },
        {
            id: "p4",
            title: {
                en: "University Selection & Application Submission",
                vi: "Lựa chọn trường & Nộp hồ sơ ứng tuyển",
                zh: "择校与提交申请",
            },
            description: {
                en: "Advise on choosing suitable universities and programs, and closely track the application process to ensure timing and quality.",
                vi: "Tư vấn lựa chọn trường, chương trình học phù hợp và theo sát quá trình ứng tuyển nhằm đảm bảo tiến độ và chất lượng hồ sơ.",
                zh: "建议选择合适的院校和专业，并密切跟进申请进度，确保进度和档案质量。",
            },
        },
        {
            id: "p5",
            title: {
                en: "Interview Practice & Admission Preparation",
                vi: "Luyện phỏng vấn & Chuẩn bị xét tuyển",
                zh: "面试训练与录取准备",
            },
            description: {
                en: "1-on-1 mock interviews with mentors, detailed feedback, and preparation for scholarship, professor, or admission committee interviews.",
                vi: "Tổ chức mock interview 1-1 cùng mentor, phản hồi chi tiết và chuẩn bị cho các vòng phỏng vấn học bổng, giáo sư hoặc hội đồng tuyển sinh.",
                zh: "与导师进行一对一模拟面试，提供详细反馈，为奖学金、教授或招生委员会面试做好准备。",
            },
        },
        {
            id: "p6",
            title: {
                en: "Ongoing Support After Receiving the Scholarship",
                vi: "Đồng hành sau khi nhận học bổng",
                zh: "获得奖学金后的持续陪伴",
            },
            description: {
                en: "Support with visa procedures, enrollment, pre-departure preparation, and connecting with the mentee-alumni community in China.",
                vi: "Hỗ trợ thủ tục visa, nhập học, chuẩn bị trước khi lên đường và kết nối cộng đồng mentee - alumni tại Trung Quốc.",
                zh: "协助办理签证、入学手续、行前准备，并连接在中国的学员与校友社群。",
            },
        },
    ],
    services: [
        {
            id: "sv1",
            packageLabel: { en: "Package 1", vi: "Gói 1", zh: "套餐 1" },
            name: { en: "Basic Package", vi: "Gói cơ bản", zh: "基础套餐" },
            priceValue: 10000000,
            currency: "VND",
            sections: [
                {
                    icon: "profile",
                    title: { en: "Roadmap Direction", vi: "Định hướng lộ trình", zh: "路线规划指导" },
                    items: [
                        { en: "Ability analysis, suitable major and a shortlist of 3-5 priority universities.", vi: "Phân tích năng lực, định hướng ngành học và gợi ý top 3-5 trường ưu tiên.", zh: "分析能力，指导选择专业，并推荐 3-5 所优先院校。" },
                    ],
                },
                {
                    icon: "optimize",
                    title: { en: "Profile Optimization", vi: "Tối ưu hóa hồ sơ", zh: "档案优化" },
                    items: [
                        { en: "Study Plan: up to 2 edit rounds.", vi: "Study Plan: tối đa 2 lần chỉnh sửa.", zh: "学习计划：最多 2 次修改。" },
                        { en: "CV: up to 2 edit rounds.", vi: "CV: tối đa 2 lần chỉnh sửa.", zh: "简历：最多 2 次修改。" },
                        { en: "Recommendation letters: 2 letters, 1 edit round.", vi: "Thư giới thiệu: 2 thư, chỉnh sửa 1 lần.", zh: "推荐信：2 份，修改 1 次。" },
                    ],
                },
            ],
            refundPolicy: { type: "none", items: [] },
            ctaText: { en: "Choose Basic", vi: "Chọn gói cơ bản", zh: "选择基础套餐" },
            ctaHref: "#lead-form",
        },
        {
            id: "sv2",
            packageLabel: { en: "Package 2", vi: "Gói 2", zh: "套餐 2" },
            name: { en: "University-funded Scholarship Package", vi: "Gói học bổng trường tính", zh: "校内奖学金套餐" },
            priceValue: 25000000,
            currency: "VND",
            sections: [
                {
                    icon: "profile",
                    title: { en: "Profile Building & Refinement", vi: "Xây dựng & hoàn thiện hồ sơ", zh: "档案建设与完善" },
                    items: [
                        { en: "Profile strategy for up to 2 majors.", vi: "Chiến lược xây dựng profile cho tối đa 2 ngành học.", zh: "为最多 2 个专业制定档案策略。" },
                        { en: "CV, personal statement, recommendation letters and other required documents.", vi: "Hoàn thiện CV, bài luận cá nhân, thư giới thiệu và các tài liệu cần thiết.", zh: "完善简历、个人陈述、推荐信及其他所需材料。" },
                        { en: "Research proposal and pre-acceptance letter request (Master's/PhD).", vi: "Xây dựng đề cương nghiên cứu, xin pre-acceptance letter (Thạc sĩ/Tiến sĩ).", zh: "撰写研究计划书，申请预录取信（硕士/博士）。" },
                    ],
                },
                {
                    icon: "apply",
                    title: { en: "University Selection & Submission", vi: "Chọn trường & nộp hồ sơ", zh: "择校与提交申请" },
                    items: [
                        { en: "Shortlist of 6 suitable universities, full submission support.", vi: "Tư vấn 6 trường phù hợp và hỗ trợ nộp hồ sơ trọn gói.", zh: "提供 6 所合适院校建议，全程协助提交申请。" },
                    ],
                },
                {
                    icon: "interview",
                    title: { en: "Mock Interview", vi: "Luyện phỏng vấn", zh: "面试训练" },
                    items: [
                        { en: "2 mock interview sessions, flexible scheduling.", vi: "2 buổi mock interview, thời gian linh hoạt.", zh: "2 次模拟面试，时间灵活安排。" },
                    ],
                },
                {
                    icon: "support",
                    title: { en: "Ongoing Support & Issue Handling", vi: "Đồng hành & xử lý sự cố", zh: "全程陪伴与问题处理" },
                    items: [
                        { en: "Liaises with universities and handles issues on your behalf.", vi: "Thay mặt liên hệ nhà trường và xử lý sự cố phát sinh.", zh: "代表学生联系院校，处理突发问题。" },
                    ],
                },
            ],
            note: {
                en: "Also covers extra applications to CSC (Government) and Confucius Institute scholarships, but the refund policy below does not apply if either is awarded.",
                vi: "Có hỗ trợ nộp thêm học bổng CSC (Chính phủ) và CIS (Khổng Tử), nhưng không áp dụng chính sách hoàn phí bên dưới nếu trúng hai loại học bổng này.",
                zh: "支持额外申请 CSC（政府）及孔子学院奖学金，但若获得这两类奖学金，以下退费政策不适用。",
            },
            refundPolicy: {
                type: "conditional",
                items: [
                    { en: "No scholarship awarded: refund of 5,000,000 VND.", vi: "Không đỗ học bổng nào: hoàn lại 5.000.000 VND.", zh: "未获得任何奖学金：退还 5,000,000 VND。" },
                ],
            },
            ctaText: { en: "Choose Standard", vi: "Chọn gói học bổng trường tính", zh: "选择校内奖学金套餐" },
            ctaHref: "#lead-form",
            isFeatured: true,
        },
        {
            id: "sv3",
            packageLabel: { en: "Package 3", vi: "Gói 3", zh: "套餐 3" },
            name: { en: "Full Scholarship Package", vi: "Gói học bổng toàn phần", zh: "全额奖学金套餐" },
            priceValue: 36000000,
            currency: "VND",
            sections: [
                {
                    icon: "profile",
                    title: { en: "Profile Building & Refinement", vi: "Xây dựng & hoàn thiện hồ sơ", zh: "档案建设与完善" },
                    items: [
                        { en: "Profile strategy for up to 2 majors.", vi: "Chiến lược xây dựng profile cho tối đa 2 ngành học.", zh: "为最多 2 个专业制定档案策略。" },
                        { en: "CV, personal statement, recommendation letters and other required documents.", vi: "Hoàn thiện CV, bài luận cá nhân, thư giới thiệu và các tài liệu cần thiết.", zh: "完善简历、个人陈述、推荐信及其他所需材料。" },
                        { en: "Research proposal and pre-acceptance letter request (Master's/PhD).", vi: "Xây dựng đề cương nghiên cứu, xin pre-acceptance letter (Thạc sĩ/Tiến sĩ).", zh: "撰写研究计划书，申请预录取信（硕士/博士）。" },
                    ],
                },
                {
                    icon: "apply",
                    title: { en: "University Selection & Submission", vi: "Chọn trường & nộp hồ sơ", zh: "择校与提交申请" },
                    items: [
                        { en: "No limit on universities, full support from account setup to submission.", vi: "Không giới hạn số trường, hỗ trợ trọn gói từ tạo tài khoản đến nộp hồ sơ.", zh: "不限申请院校数量，从建账户到提交全程协助。" },
                    ],
                },
                {
                    icon: "interview",
                    title: { en: "Advanced Mock Interview", vi: "Luyện phỏng vấn chuyên sâu", zh: "深度面试训练" },
                    items: [
                        { en: "3 in-depth mock interview sessions, flexible scheduling.", vi: "3 buổi mock interview chuyên sâu, thời gian linh hoạt.", zh: "3 次深度模拟面试，时间灵活安排。" },
                    ],
                },
                {
                    icon: "support",
                    title: { en: "Ongoing Support & Issue Handling", vi: "Đồng hành & xử lý sự cố", zh: "全程陪伴与问题处理" },
                    items: [
                        { en: "Liaises with universities and resolves issues as fast as possible.", vi: "Thay mặt liên hệ nhà trường, xử lý sự cố nhanh nhất.", zh: "代表学生联系院校，最快处理突发情况。" },
                    ],
                },
            ],
            refundPolicy: {
                type: "conditional",
                items: [
                    { en: "University scholarship awarded but CSC not awarded: refund of 15,000,000 VND.", vi: "Đỗ học bổng trường nhưng trượt CSC: hoàn lại 15.000.000 VND.", zh: "获得校内奖学金但未获 CSC：退还 15,000,000 VND。" },
                    { en: "No scholarship awarded (applies when applying to 2+ universities): refund of 25,000,000 VND.", vi: "Không đỗ học bổng nào (nộp từ 2 trường trở lên): hoàn lại 25.000.000 VND.", zh: "未获得任何奖学金（须申请 2 所以上院校）：退还 25,000,000 VND。" },
                ],
            },
            ctaText: { en: "Choose Premium", vi: "Chọn gói học bổng toàn phần", zh: "选择全额奖学金套餐" },
            ctaHref: "#lead-form",
        },
    ],
    universities: [
        { id: "u1", name: "Tsinghua", logo: "/images/university-1.webp" },
        {
            id: "u2",
            name: "Peking University",
            logo: "/images/university-2.webp",
        },
        { id: "u3", name: "Fudan", logo: "/images/university-3.webp" },
        { id: "u4", name: "SJTU", logo: "/images/university-4.webp" },
    ],
    successStories: [
        {
            id: "ss1",
            studentName: "Minh Anh",
            avatar: "/images/student-1.webp",
            quote: {
                en: "Profile was clearly optimized and easier to understand.",
                vi: "Hồ sơ được tối ưu rõ rệt và dễ hiểu hơn.",
                zh: "档案得到了明显优化，更易理解。",
            },
            outcome: {
                en: "Received 80% scholarship",
                vi: "Nhận học bổng 80%",
                zh: "获得80%奖学金",
            },
        },
        {
            id: "ss2",
            studentName: "Quang Huy",
            avatar: "/images/student-2.webp",
            quote: {
                en: "Interview preparation greatly reduced anxiety.",
                vi: "Phỏng vấn giảm cảm giác lo lắng rất nhiều.",
                zh: "面试准备大大减轻了焦虑。",
            },
            outcome: {
                en: "Admitted to master's program",
                vi: "Trúng tuyển chương trình thạc sĩ",
                zh: "被录取参加硕士项目",
            },
        },
    ],
    blogTabs: [
        { id: "all", label: { en: "All", vi: "Tất cả", zh: "全部" }, slug: "all" },
        { id: "scholarship", label: { en: "Scholarship", vi: "Học bổng", zh: "奖学金" }, slug: "hoc-bong" },
        { id: "guide", label: { en: "Guide", vi: "Hướng dẫn", zh: "指南" }, slug: "huong-dan" },
    ],
    community: [
        {
            id: "c1",
            name: "Facebook",
            description: "Cập nhật sàn học bổng và chia sẻ kinh nghiệm.",
            href: "https://facebook.com",
            bannerImage: "/images/community-facebook.webp",
        },
        {
            id: "c2",
            name: "TikTok",
            description: "Video ngắn về quy trình và tips nhanh.",
            href: "https://tiktok.com",
            bannerImage: "/images/community-tiktok.webp",
        },
        {
            id: "c3",
            name: "YouTube",
            description: "Hướng dẫn chi tiết và webinar.",
            href: "https://youtube.com",
            bannerImage: "/images/community-youtube.webp",
        },
    ],
    leadForm: {
        title: "Đăng ký đánh giá hồ sơ",
        subtitle: "Nhận lộ trình cá nhân hóa trong 24h",
        submitText: "Nhận đánh giá hồ sơ miễn phí",
        loadingText: "Đang xử lý...",
    },
};
