import type { NextConfig } from "next";

// PAGES=1: xuất file tĩnh cho GitHub Pages (haoskyland-realestate.github.io/my-portfolio).
// Không có PAGES: chạy như bình thường (dev, Vercel).
const pages = process.env.PAGES === "1";
const basePath = pages ? "/my-portfolio" : "";

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching chưa hỗ trợ xuất tĩnh; site không dùng "use cache" nên tắt hẳn.
  ...(pages && { output: "export", basePath, trailingSlash: true }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // shortcut: GitHub Pages không có máy chủ tối ưu ảnh nên ảnh phục vụ nguyên bản (≤2400px JPG); thêm loader/ảnh nhiều cỡ nếu Pages thành host chính thức.
  images: { formats: ["image/avif", "image/webp"], qualities: [75], unoptimized: pages },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
