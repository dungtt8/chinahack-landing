import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n.ts");

const wordpressHostname = process.env.WORDPRESS_HOSTNAME;
const wordpressUrl = process.env.WORDPRESS_URL;

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    // The WordPress host rate limits bursts; pre-rendering fewer pages at once keeps the build under it.
    staticGenerationMaxConcurrency: 2,
  },
  images: {
    remotePatterns: wordpressHostname
      ? [
        {
          protocol: "https",
          hostname: wordpressHostname, // Dùng biến động thay vì viết chết tên miền
          port: "",
          pathname: "/**",
        },
        {
          protocol: "http", // Thêm cấu hình này để phòng trường hợp WordPress trả về link http
          hostname: wordpressHostname,
          port: "",
          pathname: "/**",
        },
      ]
      : [],
  },
  async redirects() {
    if (!wordpressUrl) {
      return [];
    }
    return [
      {
        source: "/admin",
        destination: `${wordpressUrl}/wp-admin`,
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
