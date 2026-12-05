// Defaults used only when WordPress has no records for these collections (mentor, success-story,
// university). They are not part of landing-sections.json: the homepage sections there are the bundled
// copy, and these arrays are the "empty collection" fallback of those sections.
import type { Locale } from "@/lib/i18n";

export const landingFallbacks: Record<
  Locale,
  {
    mentors: { fallback: Array<{ img: string; w: number; h: number; name: string; role: string; creds: string; motto: string; items: string[] }> };
    results: { testimonials: Array<{ name: string; result: string; quote: string }> };
    universities: { fallback: string[] };
  }
> = {
  vi: {
    mentors: {
      fallback: [
        {
          img: "kim-chung.jpg",
          w: 208,
          h: 270,
          name: "Bùi Thị Kim Chung",
          role: "Founder & Mentor chính",
          creds: "HSK 8 · IELTS 8.0",
          motto: "Hành trình học thuật không giới hạn",
          items: [
            "NCS Tiến sĩ Giáo dục Hán ngữ Quốc tế — Học bổng toàn phần CIS",
            "Nhận offer Tiến sĩ ĐH Nam Kinh (2024)",
            "ThS Giảng dạy tiếng Anh — University of Huddersfield (Anh), loại Giỏi",
            "Trúng tuyển ThS ĐH Phúc Đán & ĐH Tô Châu (HB toàn phần)",
            "HB Odon Vallet · HB Bộ GD&ĐT",
            "Báo cáo tại BAAL 2025, hội nghị Lan Châu 2025 & Cáp Nhĩ Tân 2024",
            "Mentor & Youth Development Trainer (Erasmus+, Nepal)"
          ]
        },
        {
          img: "li-jiapeng.jpg",
          w: 202,
          h: 278,
          name: "Li Jiapeng",
          role: "Cố vấn học thuật · STEM / AI",
          creds: "GPA 81.88/100 · Tác giả The Computer Journal (2025)",
          motto: "",
          items: [
            "NCS Tiến sĩ — City University of Hong Kong (AI ứng dụng trong y học)",
            "ThS Kỹ thuật Robot — The Chinese University of Hong Kong",
            "CN Kỹ thuật Robot — ĐH Công nghiệp Cáp Nhĩ Tân (HIT, C9)",
            "Giải Ba cấp Quốc gia ICAN (2023)"
          ]
        },
        {
          img: "phuong-anh.jpg",
          w: 218,
          h: 280,
          name: "Lê Thị Phương Anh",
          role: "Mentor · Hoạt động ngoại khóa",
          creds: "GPA 4.0 · IELTS 8.0",
          motto: "",
          items: [
            "ThS ĐH Tứ Xuyên (Top 12 Trung Quốc) — tốt nghiệp xuất sắc",
            "HB toàn phần Thạc sĩ — ĐH Tứ Xuyên & TP Thượng Hải",
            "Đại diện Việt Nam duy nhất — dự án INEX-SDA (Séc, 2024)",
            "Trợ lý & đại diện tuyển sinh: Nagoya Univ. of Commerce & Business"
          ]
        }
      ]
    },
    results: {
      testimonials: [
        {
          name: "Hải Đăng",
          result: "ĐH Công nghệ Bắc Kinh · HB Lanshan – ĐH Công nghệ Nam Kinh",
          quote: "Nhờ ChinaHack, mình đã có cơ hội bước ra thế giới và theo đuổi con đường mà trước đây chưa từng nghĩ tới."
        },
        {
          name: "Quỳnh Phương",
          result: "HB toàn phần ĐH CN Thành Đô · HB tỉnh Chiết Giang · HB TP Bắc Kinh",
          quote: "Điều mình trân trọng nhất không chỉ là sự chuyên nghiệp, tận tâm mà còn là cảm giác an tâm và luôn được tiếp thêm động lực."
        },
        {
          name: "Minh Nguyệt",
          result: "CSC – ĐH TC-KT Thượng Hải (MIB) · Đề cử CSC – ĐH Trùng Khánh (MBA)",
          quote: "Dù đến với ChinaHack khá muộn, mình lại nhận được kết quả sớm hơn mong đợi."
        }
      ]
    },
    universities: {
      fallback: [
        "ĐH Thanh Hoa",
        "ĐH Bắc Kinh",
        "ĐH Phúc Đán",
        "ĐH Sư phạm Nam Kinh",
        "ĐH Nam Khai",
        "ĐH Trùng Khánh",
        "ĐH TC-KT Trung ương",
        "ĐH TC-KT Thượng Hải",
        "ĐH Công nghệ Bắc Kinh",
        "ĐH KT & Thương mại QT (UIBE)",
        "ĐH Trung Sơn",
        "ĐH Thiên Tân",
        "ĐH Giang Nam",
        "ĐH Tây Nam",
        "ĐH Bách khoa Hoa Trung",
        "ĐH Bắc Kinh Lý Công"
      ]
    }
  },
  en: {
    mentors: {
      fallback: [
        {
          img: "kim-chung.jpg",
          w: 208,
          h: 270,
          name: "Bùi Thị Kim Chung",
          role: "Founder & Lead Mentor",
          creds: "HSK 8 · IELTS 8.0",
          motto: "An academic journey without limits",
          items: [
            "PhD candidate in International Chinese Education — full CIS scholarship",
            "PhD offer from Nanjing University (2024)",
            "MA in English Language Teaching — University of Huddersfield (UK), Merit",
            "Admitted to MA at Fudan University & Soochow University (full scholarships)",
            "Odon Vallet Scholarship · MOET Scholarship",
            "Presented at BAAL 2025, Lanzhou 2025 and Harbin 2024 conferences",
            "Mentor & Youth Development Trainer (Erasmus+, Nepal)"
          ]
        },
        {
          img: "li-jiapeng.jpg",
          w: 202,
          h: 278,
          name: "Li Jiapeng",
          role: "Academic advisor · STEM / AI",
          creds: "GPA 81.88/100 · Author in The Computer Journal (2025)",
          motto: "",
          items: [
            "PhD candidate — City University of Hong Kong (AI in medicine)",
            "MSc in Robotics Engineering — The Chinese University of Hong Kong",
            "BEng in Robotics Engineering — Harbin Institute of Technology (HIT, C9)",
            "National Third Prize, ICAN (2023)"
          ]
        },
        {
          img: "phuong-anh.jpg",
          w: 218,
          h: 280,
          name: "Lê Thị Phương Anh",
          role: "Mentor · Extracurricular activities",
          creds: "GPA 4.0 · IELTS 8.0",
          motto: "",
          items: [
            "MA, Sichuan University (Top 12 in China) — graduated with distinction",
            "Full Master's scholarships — Sichuan University & Shanghai Government",
            "Sole Vietnam representative — INEX-SDA project (Czechia, 2024)",
            "Assistant & admissions representative: Nagoya Univ. of Commerce & Business"
          ]
        }
      ]
    },
    results: {
      testimonials: [
        {
          name: "Hải Đăng",
          result: "Beijing University of Technology · Lanshan Scholarship – Nanjing Tech University",
          quote: "Thanks to ChinaHack, I got the chance to step out into the world and follow a path I had never imagined."
        },
        {
          name: "Quỳnh Phương",
          result: "Full scholarship Chengdu University of Technology · Zhejiang Provincial · Beijing Municipal",
          quote: "What I value most is not only the professionalism and dedication, but the sense of reassurance and constant motivation."
        },
        {
          name: "Minh Nguyệt",
          result: "CSC – Shanghai University of Finance and Economics (MIB) · CSC nominee – Chongqing University (MBA)",
          quote: "Even though I came to ChinaHack quite late, I got results earlier than expected."
        }
      ]
    },
    universities: {
      fallback: [
        "Tsinghua University",
        "Peking University",
        "Fudan University",
        "Nanjing Normal University",
        "Nankai University",
        "Chongqing University",
        "Central University of Finance and Economics",
        "Shanghai University of Finance and Economics",
        "Beijing University of Technology",
        "University of International Business and Economics (UIBE)",
        "Sun Yat-sen University",
        "Tianjin University",
        "Jiangnan University",
        "Southwest University",
        "Huazhong University of Science and Technology",
        "Beijing Institute of Technology"
      ]
    }
  },
  zh: {
    mentors: {
      fallback: [
        {
          img: "kim-chung.jpg",
          w: 208,
          h: 270,
          name: "Bùi Thị Kim Chung",
          role: "创始人 & 首席导师",
          creds: "HSK 8 · IELTS 8.0",
          motto: "没有边界的学术之旅",
          items: [
            "国际中文教育博士研究生——CIS 全额奖学金",
            "获南京大学博士 offer（2024）",
            "英语教学硕士——英国哈德斯菲尔德大学，良好",
            "录取复旦大学与苏州大学硕士（全额奖学金）",
            "Odon Vallet 奖学金 · 越南教育部奖学金",
            "在 BAAL 2025、兰州 2025 及哈尔滨 2024 会议上作报告",
            "导师 & 青年发展培训师（Erasmus+，尼泊尔）"
          ]
        },
        {
          img: "li-jiapeng.jpg",
          w: 202,
          h: 278,
          name: "Li Jiapeng",
          role: "学术顾问 · STEM / AI",
          creds: "GPA 81.88/100 · The Computer Journal 作者（2025）",
          motto: "",
          items: [
            "博士研究生——香港城市大学（医学人工智能应用）",
            "机器人工程理学硕士——香港中文大学",
            "机器人工程学士——哈尔滨工业大学（C9）",
            "ICAN 国家级三等奖（2023）"
          ]
        },
        {
          img: "phuong-anh.jpg",
          w: 218,
          h: 280,
          name: "Lê Thị Phương Anh",
          role: "导师 · 课外活动",
          creds: "GPA 4.0 · IELTS 8.0",
          motto: "",
          items: [
            "四川大学硕士（中国前 12）——优秀毕业",
            "硕士全额奖学金——四川大学 & 上海市政府",
            "越南唯一代表——INEX-SDA 项目（捷克，2024）",
            "助理及招生代表：名古屋商科大学"
          ]
        }
      ]
    },
    results: {
      testimonials: [
        {
          name: "Hải Đăng",
          result: "北京工业大学 · 蓝山奖学金——南京工业大学",
          quote: "多亏了 ChinaHack，我有机会走向世界，走上一条以前从未想过的道路。"
        },
        {
          name: "Quỳnh Phương",
          result: "成都理工大学全额奖学金 · 浙江省奖学金 · 北京市奖学金",
          quote: "我最珍惜的不仅是专业与用心，更是那份安心感，以及始终被给予的动力。"
        },
        {
          name: "Minh Nguyệt",
          result: "CSC——上海财经大学（MIB）· CSC 推荐——重庆大学（MBA）",
          quote: "虽然我来到 ChinaHack 比较晚，但得到的结果比预期更早。"
        }
      ]
    },
    universities: {
      fallback: [
        "清华大学",
        "北京大学",
        "复旦大学",
        "南京师范大学",
        "南开大学",
        "重庆大学",
        "中央财经大学",
        "上海财经大学",
        "北京工业大学",
        "对外经济贸易大学（UIBE）",
        "中山大学",
        "天津大学",
        "江南大学",
        "西南大学",
        "华中科技大学",
        "北京理工大学"
      ]
    }
  }
};
