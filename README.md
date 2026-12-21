# N E Wonder Wheels — Self-Drive Car & Bike Rental Website

Standalone, responsive self-drive vehicle rental website for **N E Wonder Wheels** (Silpukhuri, Guwahati, Assam), built with Next.js App Router on **vinext** + TypeScript + Tailwind CSS, configured for **Cloudflare Workers** deployment.

## Business Details
- **Name:** N E Wonder Wheels
- **Phone / WhatsApp:** `9435037043` (`https://wa.me/919435037043`)
- **Email:** `ne.wonderwheels@gmail.com`
- **Address:** R R Palace, Silpukhuri, Behind Hotel Rhino, Guwahati, 781003, Kamrup (M), Assam.

## Exact Vehicle Inventory
All pricing and specification fields are intentionally left uninvented (`null`) in [`lib/vehicles.ts`](./lib/vehicles.ts) so they can be edited easily once supplied:
- **Cars:** Tata Curvv, Hyundai Creta, Maruti Swift Dzire
- **Bikes:** Royal Enfield 450, Royal Enfield 440, Royal Enfield 411

## Updating Prices, Specs & Business Info
- **Vehicle rates & specifications:** Edit `pricing.dailyRate`, `pricing.securityDeposit`, and `specs[].value` in `lib/vehicles.ts`.
- **Contact info, address & WhatsApp templates:** Edit `lib/business.ts`.
- **Domain URL for SEO (`sitemap.xml` / `robots.txt` / OpenGraph):** Update `BUSINESS.siteUrl` in `lib/business.ts` once your custom domain is connected.

## Local Development & Build
```bash
npm install
npm run dev       # Local Vite/vinext dev server
npm run build     # Production Cloudflare Workers bundle + prerendering
npm run start     # Preview production build locally
```

## Deploy to Cloudflare Workers
Authenticate with Cloudflare (`npx cf login` or set `CLOUDFLARE_API_TOKEN` in your environment), then run:
```bash
npm run deploy
```
All routes are configured in `cloudflare.config.ts` and `vite.config.ts` with static-asset CDN caching and route prerendering.

## Brand Palette
- Deep Blue: `#075A9C`
- Ocean Blue: `#0799D5`
- Forest Green: `#188B35`
- Fresh Green: `#65B82E`
- Dark Navy: `#102B45`
- White: `#FFFFFF`

## Media
All website photography in `public/images/` is 100% AI-generated with Northeast India mountain, forest, waterfall, and blue-river backgrounds, optimized as WebP (plus `og-share.jpg` and trimmed logo assets derived from the provided N E Wonder Wheels logo).
