# Rafi Portfolio

A standalone Next.js portfolio hosted through GitHub and Vercel. The public-facing pages, styles, scripts, and available local media are stored in this repository; the site does not need WordPress to render.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The project uses Next.js static export (`output: "export"`). The generated site is written to the `out/` directory.

## Deploy to Vercel

1. Import this GitHub repository in Vercel.
2. Keep the Framework Preset as **Next.js**.
3. Use `npm run build` as the build command.
4. Deploy. Vercel detects the static export configuration.

## WordPress independence and backup status

The portfolio frontend is hosted independently on Vercel. Its profile image is stored locally at `public/cv-profile-photo.jpg`; the homepage, metadata, and gallery no longer request files from WordPress. Rajshahi weather is fetched through a same-origin Vercel serverless endpoint that reads the Open-Meteo public API; it does not require WordPress or an API key.

The original WordPress.com site is currently suspended, so its page, post, media, theme, menu, and comment APIs cannot be read. This repository therefore contains the existing portfolio recreation and a record of the WordPress information that was previously available, **not a complete WordPress XML/database export**. Two original Rajshahi gallery photos are still missing and are shown as placeholders rather than broken WordPress links. See [wordpress-backup/README.md](./wordpress-backup/README.md) for the exact migration inventory and remaining items.

This project does not reproduce the WordPress dashboard, database, user accounts, PHP runtime, or the Miko theme's proprietary source. A complete content archive still requires a WordPress export (WXR XML) and the original media files when WordPress access is restored.
