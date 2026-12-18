# canhogladiaheights
## Hào Sky — Creative Portfolio

Next.js 16 + TypeScript + Tailwind v4 + GSAP. Song ngữ `/vi` và `/en`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # kiểm tra trước khi deploy
```

- Sửa chữ trên trang: `src/content/site.ts`.
- Thêm bộ ảnh: xem `ASSET_MANIFEST.md`, sau đó chạy `npm run images`.
- Tài liệu dự án: `DESIGN_SPEC.md`, `IMPLEMENTATION_PLAN.md`, `PROJECT_PROGRESS.md`, `DEPLOY.md`.

### Kiểm thử trình duyệt
Cần Playwright và Chromium (có sẵn trong môi trường cloud; trên máy cá nhân cài `playwright` toàn cục). Chạy bản build ở cổng 3123:

```bash
npm run build && npx next start -p 3123
```

Mở terminal khác:

```bash
npm run test:e2e
```
