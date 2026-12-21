import type { NextConfig } from "next";

/**
 * 이 사이트(say-english-academy.vercel.app)는 예전 홈페이지입니다.
 * 수강료·정보가 새 홈페이지와 달라 검색엔진·AI가 헷갈리지 않도록,
 * 모든 주소를 새 홈페이지로 영구 이동(308)시킵니다.
 */
const NEW_SITE = "https://sayenglish-website.vercel.app";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 새 사이트에 같은 페이지가 있는 주소
      { source: "/contact", destination: `${NEW_SITE}/contact`, permanent: true },
      { source: "/faq", destination: `${NEW_SITE}/faq`, permanent: true },
      // 그 밖의 모든 주소 (홈, 프로그램·커리큘럼 등 새 사이트에선 홈으로 합쳐진 페이지, robots.txt, sitemap.xml 포함)
      { source: "/:path*", destination: `${NEW_SITE}/`, permanent: true },
    ];
  },
};

export default nextConfig;
