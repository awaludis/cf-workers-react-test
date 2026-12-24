# cf-workers-react-test

Test project React + Vite (TypeScript SPA) yang siap di-deploy ke **Cloudflare Workers Static Assets** menggunakan `@cloudflare/vite-plugin` dan `cloudflare.config.ts`.

## Fitur Test

- **SPA Fallback Routing**: Konfigurasi `worker.assets.notFoundHandling: "single-page-application"` di `cloudflare.config.ts`, lengkap dengan tombol uji route client-side (`/`, `/about`, `/status`, `/test/deep-link`).
- **Cloudflare Vite Plugin**: Dev server, build, dan preview berjalan dengan konfigurasi Workers yang sama seperti produksi.
- **Observability Siap Pakai**: Workers Logs dan Traces aktif di `cloudflare.config.ts`.

## Perintah Lokal

```bash
npm install
npm run dev       # Jalankan Vite dev server dengan Cloudflare plugin
npm run build     # Type-check TypeScript + production build
npm run preview   # Preview hasil production build secara lokal
npm run deploy    # Build dan deploy ke Cloudflare Workers via cf CLI
```

## Deploy via Git Integration (Cloudflare Dashboard)

1. Buka **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Workers** → **Import a repository**.
2. Pilih repository `cf-workers-react-test`.
3. Pastikan konfigurasi build:
   - **Build command**: `npm run build`
   - **Deploy command**: `npx cf deploy --prebuilt`
4. Klik **Save and Deploy**.
