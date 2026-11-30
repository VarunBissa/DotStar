# DotStar — Session Notebook (2026-11-30)

Repository: `https://github.com/VarunBissa/DotStar.git`  
Branch: `main` · Base Commit: `91a9718`

---

## 1. Environment Fix & App Execution
- Installed missing project dependencies via `npm install` (resolving TypeScript and Next.js module errors in `src/app/layout.tsx`).
- Added `nodemailer` and `@types/nodemailer` in `package.json`.

## 2. Atelier Theme & Interactive Upgrades
- **Catalog Data** (`src/data/catalog.ts`): Added 3 selectable colorways per collection (with Pantone TCX codes and CSS tint filters), `strikeOffLead` times on base fabrics, and studio `deliverable` notes on custom print steps.
- **Hero Stage** (`src/components/Hero.tsx`): Added a 3-column pencilled export ledger (`From 80 m / colorway`, `6 – 10 days dispatch`, `Pantone TCX · Reactive`) and registration corner proof marks on the hero mat.
- **Swatch Studio** (`src/components/SwatchSwitcher.tsx`): Added interactive colorway chips, a Pantone TCX badge, a `10 cm repeat ref` scale bar, and `1× Proof` / `2× Loupe` / `Repeat Tile` preview modes.
- **Base Fabric Table** (`src/components/FabricSpecTable.tsx`): Added a `Strike-off` lead-time column and `Select` / `Attached ✓` row actions wired into `src/app/page.tsx`.
- **Custom Steps** (`src/components/CustomDesignSection.tsx`): Displayed pencilled deliverable tags under each step.
- **Footer Colophon** (`src/components/Footer.tsx`): Redesigned into a 3-column Atelier colophon with the `Export Textile House` stamp, 4-swatch pigment strip, `Catalogue` / `Production` / `Export Desk` columns, and `Back to top ↑`.

## 3. Multi-Page Routes & Navigation
- Updated `src/components/Navbar.tsx` with Next.js `Link` routing and active-route highlighting (`usePathname`), plus updated `src/components/Footer.tsx` links:
  - `/collections` (`src/app/collections/page.tsx`): Print Archive & Seasonal Repeats with technique filters (`All`, `Digital`, `Rotary`, `Flatbed`) and colorway selectors.
  - `/fabrics` (`src/app/fabrics/page.tsx`): Base Fabrics spec table + 4-card Printing Methods Matrix (`Digital Reactive`, `Digital Pigment`, `Rotary Screen`, `Flatbed & Hand-Block`).
  - `/custom-prints` (`src/app/custom-prints/page.tsx`): Custom Pattern Development workflow + Artwork & Lead-Time Ledger.

## 4. Designer Cloth Curtain Page Transition
- Created `src/app/template.tsx` wrapping routes in `.page-transition`.
- Styled `curtainLeftOpen` and `curtainRightOpen` in `src/styles/atelier.css` (`2000ms cubic-bezier(0.45, 0, 0.15, 1)`) using GPU-composited `translate3d(±102%, 0, 0)` on two woven botanical-motif cloth panels with stitched selvedge borders.
- Enabled smooth anchor scrolling in `src/styles/base.css`.

## 5. DotStar Brand Mark & Favicon
- Created `src/components/DotStarMark.tsx` (vector 4-point asymmetrical star + bottom dot) and applied it to `src/components/Navbar.tsx`, `src/components/Footer.tsx`, and `src/components/QuoteInquiryCard.tsx`.
- Created `src/app/icon.svg` for the browser tab favicon.

## 6. Inquiry Request Board & Email Integration
- Created `/api/inquiry` (`src/app/api/inquiry/route.ts`) supporting SMTP (`nodemailer`) and Resend API (`RESEND_API_KEY`) with HTML-escaped Atelier email formatting.
- Updated `src/components/QuoteInquiryCard.tsx` with an `Attached to brief` summary strip, **Contact / WhatsApp number** field, **Estimated yardage** selector, loading state, and `POST /api/inquiry` submission.
- Set displayed export email to `Info.dotstarsupport@gmail.com` in `src/components/QuoteInquiryCard.tsx`, `src/components/Footer.tsx`, and local `.env.local` (ignored by `.gitignore`).

> **Note**: To enable live Gmail SMTP delivery from `.env.local`, set `SMTP_PASS` to a 16-character Google App Password for `Info.dotstarsupport@gmail.com` (Google Account → Security → 2-Step Verification → App passwords).

## 7. GitHub Pages Static Export & Deployment (`29deba6`)
- **Static Export Config** (`next.config.ts`): Added `output: "export"` and `NEXT_PUBLIC_BASE_PATH` support so `next build` outputs a static `./out` directory for `/DotStar`.
- **Asset Base-Path Helper** (`src/data/catalog.ts`, `src/components/Hero.tsx`, `src/components/CustomDesignSection.tsx`): Added `withBasePath()` so SVG/image slot paths resolve both locally (`/`) and on GitHub Pages (`/DotStar`).
- **GitHub Actions Workflow** (`.github/workflows/deploy.yml`): Added automated build and deploy to GitHub Pages on push to `main` (with `NEXT_PUBLIC_BASE_PATH=/DotStar`).

> **Important (API Route Compatibility)**: `output: "export"` for GitHub Pages only supports static sites and cannot run Next.js server routes like `src/app/api/inquiry/route.ts` (nor `nodemailer` in browser bundles). To use the `/api/inquiry` email endpoint, deploy on **Vercel** (without `output: "export"`), or switch `QuoteInquiryCard.tsx` to a client-side form service (e.g. Formspree / Web3Forms) and remove `src/app/api/inquiry/route.ts` for pure GitHub Pages hosting.
