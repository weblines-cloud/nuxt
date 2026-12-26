# Nuxt starter

[![Deploy on Weblines](https://img.shields.io/badge/Deploy%20on-Weblines-25e07a?style=for-the-badge)](https://console.weblines.ir/deploy?repo=https://github.com/weblines-cloud/nuxt)

A minimal Nuxt 4 app with server-side rendering, ready to deploy on [Weblines Cloud](https://weblines.ir).

- Listens on `0.0.0.0` and the `PORT` env var (default `3000`), which is what Weblines expects.
- `GET /health` answers `200` for health checks.
- Builds from the `Dockerfile` in this repo.
- Server-side rendering plus an API route (`server/api/greeting.get.ts`).
- The runtime image carries only `.output`, no `node_modules`.
- `NUXT_GREETING` is read at runtime: change it and restart, no rebuild.

## Deploy

Click **Deploy on Weblines** above, or in the console: **New service → Custom app → Git repo**, paste `https://github.com/weblines-cloud/nuxt`, keep port `3000`.

## Run locally

```bash
npm install
npm run dev
```

---

<div dir="rtl">

## قالبِ Nuxt

قالبِ آماده‌ی Nuxt 4 با رندرِ سمتِ سرور برای دیپلوی روی [ابر وب‌لاینز](https://weblines.ir).

- روی `0.0.0.0` و پورتِ متغیرِ `PORT` گوش می‌دهد (پیش‌فرض `3000`)؛ همان چیزی که وب‌لاینز انتظار دارد.
- مسیرِ `/health` برای بررسیِ سلامت جوابِ `200` می‌دهد.
- با `Dockerfile` ِ همین ریپو build می‌شود.
- رندرِ سمتِ سرور به‌اضافه‌ی یک مسیرِ API (`server/api/greeting.get.ts`).
- image ِ نهایی فقط پوشه‌ی `.output` را دارد، بدونِ `node_modules`.
- `NUXT_GREETING` موقعِ اجرا خوانده می‌شود: تغییرش بدهید و Restart کنید، build ِ دوباره لازم نیست.

### دیپلوی

روی دکمه‌ی **Deploy on Weblines** بزنید، یا در کنسول: **سرویس جدید ← اپلیکیشن ← گیت**، آدرسِ `https://github.com/weblines-cloud/nuxt` را بدهید و پورت را `3000` بگذارید.

</div>
