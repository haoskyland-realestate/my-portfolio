import type { NextConfig } from "next";

// PAGES=1: xuất file tĩnh cho GitHub Pages (haoskyland-realestate.github.io/my-portfolio).
// Không có PAGES: chạy như bình thường (dev, Vercel).
const pages = process.env.PAGES === "1";
const basePath = pages ? "/my-portfolio" : "";

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching chưa hỗ trợ xuất tĩnh; site không dùng "use cache" nên tắt hẳn.
  ...(pages && { output: "export", basePath, trailingSlash: true }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // GitHub Pages không có máy chủ tối ưu ảnh: loader tĩnh trỏ tới bản WebP nhiều cỡ do `npm run images` dựng sẵn.
  images: { formats: ["image/avif", "image/webp"], qualities: [75], ...(pages && { loader: "custom", loaderFile: "./src/content/image-loader.ts" }) },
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
