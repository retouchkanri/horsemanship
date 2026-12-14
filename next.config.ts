import type { NextConfig } from "next";

const legacyPaths: [string, string][] = [
  ["/boshu", "/application/"],
  ["/boshu_thanks", "/application-thanks/"],
  ["/koho", "/press/"],
  ["/daigaku", "/university/"],
  ["/qa", "/faq/"],
  ["/contact_thanks", "/contact-thanks/"],
  ["/support_thanks", "/support-thanks/"],
  ["/tag/馬術大会", "/tag/equestrian-competition/"],
  ["/tag/高校生", "/tag/high-school-students/"],
  ["/tag/馬術部", "/tag/equestrian-club/"],
  ["/tag/高等学校", "/tag/high-school/"],
  ["/tag/馬の学校", "/tag/horse-school/"],
  ["/tag/%E9%A6%AC%E8%A1%93%E5%A4%A7%E4%BC%9A", "/tag/equestrian-competition/"],
  ["/tag/%E9%AB%98%E6%A0%A1%E7%94%9F", "/tag/high-school-students/"],
  ["/tag/%E9%A6%AC%E8%A1%93%E9%83%A8", "/tag/equestrian-club/"],
  ["/tag/%E9%AB%98%E7%AD%89%E5%AD%A6%E6%A0%A1", "/tag/high-school/"],
  ["/tag/%E9%A6%AC%E3%81%AE%E5%AD%A6%E6%A0%A1", "/tag/horse-school/"],
];

const nextConfig: NextConfig = {
  // 旧WordPressサイトと同じく末尾スラッシュ付きのURL（例: /about/）で配信する
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return legacyPaths.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `${source}/`, destination, permanent: true },
    ]);
  },
};

export default nextConfig;
