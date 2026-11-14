# Rafi Portfolio

A static Next.js recreation of the existing WordPress portfolio.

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

The profile image currently loads from the original WordPress media library. The WordPress site should remain available unless the image is copied into this repository later.

This project recreates the public-facing pages only. It does not move the WordPress dashboard, PHP backend, database, or WordPress editing tools to Vercel.


## Live website statistics

See [ANALYTICS_SETUP.md](./ANALYTICS_SETUP.md) for the Supabase setup, Vercel environment variables, and comment moderation steps.
