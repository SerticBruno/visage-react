# Visage – estetski studio Sisak (visagestudio.hr)

Marketing site + digital price list for an aesthetic studio. Next.js 15 (App Router) + React 19 + Tailwind 4 + TypeScript. Deployed on Vercel. Content is Croatian; all content lives in TS data files (no CMS, no DB on master).

## Commands
- `npm run dev` – dev server (turbopack)
- `npm run build` – production build
- `npx tsc --noEmit` – type check (ignore errors from stale `.next/types/*`, e.g. from the webshop branch build)
- `npm run generate-cjenik -- --type=products|services|all [--force]` – publish CSV price lists whose content changed

## Project map
```
src/
  app/                         Routes (Croatian slugs)
    page.tsx                   Home (composed of components/sections/*)
    usluge/                    Services list + [pageName] detail (keys from data/services/index.ts)
    cjenik/                    Price list page (data/pricing.ts + comboPackages.ts)
    katalog/                   Product catalog (data/products.ts)
    cjenici/                   Digitalni cjenici page (reads public/cjenici/index.json)
    blog/                      Blog, author, tag pages – disabled via BLOG_ENABLED (not planned to return)
    o-nama/ kontakt/ privatnost/
    api/contact/route.ts       Contact form -> Gmail via nodemailer (GMAIL_* env)
    api/newsletter/subscribe/  Newsletter -> Brevo (BREVO_* env)
    sitemap.ts robots.ts layout.tsx (GTM, cookie consent, structured data)
  components/
    sections/                  Page sections (Hero, Services, FAQ, Contact, CTA, sliders…)
    ui/                        Cards, modals (Product, BeautyTreatment, ComboPackage), sliders
    blog/                      Blog-specific components
    Header, Footer, CookieConsent, GoogleTagManager, StructuredData, SearchBar
  data/                        ALL CONTENT lives here
    services/*.ts              One file per service + index.ts (slug -> service) + types.ts
    pricing.ts                 Service prices; each item has price + anchorPrice (sidrena cijena)
    comboPackages.ts products.ts posts.ts faq.ts team.ts about.ts business.ts
  lib/
    cjenikExport.ts            CSV builders + filename/manifest format for digitalni cjenik
    anchorPrice.ts             Bazna cijena dates: services 2026-09-10, products (kozmetika) 2025-05-02
    config.ts                  Feature flags
    gtm.ts cookieConsent.ts services.ts utils.ts imagePreloader.ts
scripts/generate-cjenik.ts     Writes public/cjenici/*.csv + index.json on content change, keeps replaced files 15 days
public/cjenici/                Generated CSVs (bot-committed) + proizvodi.csv / usluge.csv stable copies
public/images/                 ~72 MB of images (services/, products/, partners/…)
.github/workflows/generate-cjenik.yml  On push of price data (or manual dispatch); bot commits CSVs
```

## Digitalni cjenik (legal requirement)
Governed by NN 132/2026 (in force 17.11.2026): Pravilnik o načinu objave cjenika proizvoda (br. 1584)
and Pravilnik o isticanju bazne cijene proizvoda (br. 1583). The older Vladine odluke (NN 101/110/2026) are repealed.
- Publish only when a list changes, by 11:00 on the day of the change (not daily). Push price changes that day before 11.
- File name: OIB_salon_adresa_U-01_ROBA|USLUGE_brojpohrane_GGGGMMDD_SSMM.csv; UTF-8; separator `;`.
- Columns are fixed by the pravilnik (roba: 10 fields, usluge: 3) – don't add extra columns.
- Bazna cijena: products (kozmetika) = price on 2.5.2025, services/packages = price on 10.9.2026
  (items added later: price on the day first offered → set anchorDate).
- Replaced files stay available at least 15 days. Akcije: set isOnSale (products need oldPrice) → "DA" column.

## Conventions / gotchas
- Adding a service: new file in `data/services/`, register slug in `data/services/index.ts`, add prices to `data/pricing.ts`.
- Prices are strings (e.g. "120 €"); `anchorPrice` is required by law (sidrene cijene) – keep it when changing prices.
- The bot pushes a CSV commit almost every weekday: always `git pull` before working on master.
- `next.config.js` is the active config; `next.config.ts` is an empty leftover.
- Branches: `webshop` (Stripe/Supabase/admin/Google Calendar, unmerged, far behind master) is ON HOLD – don't touch unless asked. Other branches are stale.
- Owner edits all content directly in the TS data files; no admin/CMS wanted for now.
- Production domain is final: https://visagestudio.hr
