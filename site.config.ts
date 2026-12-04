type LocaleSeo = {
  title: string;
  description: string;
};

type SiteConfig = {
  site_domain: string;
  site_name: string;
  site_description: string;
  seo: Record<"en" | "vi" | "zh", LocaleSeo>;
};

export const siteConfig: SiteConfig = {
  site_name: "ChinaHack",
  site_description: "Mentorship và quy trình ứng tuyển học bổng cho học sinh, sinh viên định hướng du học Trung Quốc.",
  site_domain: "https://chinahack.gb.edu.vn",
  seo: {
    vi: {
      title: "ChinaHack · Global Bridge – Tư vấn du học & học bổng Trung Quốc",
      description:
        "ChinaHack – thương hiệu mentoring của GLOBAL BRIDGE. Đồng hành 1-1 xây dựng hồ sơ, săn học bổng CSC, CIS, học bổng trường/tỉnh cho bậc tiếng Trung, đại học, thạc sĩ, tiến sĩ tại Trung Quốc.",
    },
    en: {
      title: "ChinaHack | Mentorship & Scholarship Application",
      description:
        "Mentorship and application guidance for students pursuing scholarships to study in China.",
    },
    zh: {
      title: "ChinaHack | 留学中国奖学金申请辅导",
      description: "为计划赴华留学的学生提供奖学金申请指导与全程陪伴。",
    },
  },
};
