# XeroxGo Web

Official business website for **XeroxGo**, a student-led automated self-service printing startup operated by **Bibin Benny** (Sole proprietorship, Kannur, Kerala, India).

Built with **Astro** (static site generation), **TypeScript**, native **CSS** custom properties, and minimal client-side JavaScript. Zero runtime frameworks or unnecessary dependencies. Ready for zero-config static deployment on **Vercel**.

## Public Routes

All routes are statically generated and publicly accessible without authentication:

- `/` — Homepage (Hero, Supported Formats, Kiosk Showcase videos, How It Works, Pricing Preview, FAQ, Closing CTA)
- `/about` — About XeroxGo, mission, vision, business information
- `/pricing` — Transparent A4 B&W printing rates (`₹3` single-sided, `₹5` double-sided per sheet)
- `/contact` — Customer support channels, registered business location, kiosk location, assistance & grievance guidance
- `/terms` — Terms and Conditions (15 sections, `PolicyLayout.astro`)
- `/privacy` — Privacy Policy (12 sections, `PolicyLayout.astro`)
- `/refunds` — Cancellation and Refund Policy (12 sections, `PolicyLayout.astro`)

## Development Commands

Requires **Node.js 22 LTS** (22.23.4 or higher for Astro 7) and **npm**.

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Sample Invoice Template

A standalone printable sample invoice for Razorpay verification review is located at:

- `docs/sample-invoice-template.html` (intentionally outside `public/` so it is not served as a live transaction page on production)

## Phase 4 Publication Blockers (Do Not Submit to Razorpay Until Resolved)

All unconfirmed items are kept `null` in `BUSINESS_CONFIG` inside `src/config/business.ts`:

1. **Complete registered business postal address & PIN code** (`businessAddress`) — required for `/contact`, legal pages, final invoice template, and Razorpay KYC.
2. **Grievance representative details** (`grievanceContact`) — name, designation, email, phone, and response timeline.
3. **Customer support operating hours & response SLA** (`supportOperatingHours`).
4. **GST registration status & tax treatment** (`gstRegistered` / `gstin`) — confirm whether GST-inclusive, GST-exclusive, or unregistered before finalising `/pricing` and invoice template.
5. **Confirmed production website URL** (`websiteUrl`) — required for canonical URLs, Open Graph URLs, sitemap generation, and Razorpay website verification.
6. **Service commencement date & approved policy effective date** (`serviceCommencementDate` / `policyEffectiveDate`) — legal policies currently display *"Pending approved publication date (development preview)"*.
7. **Exact retention periods** (`failedOrderRetentionPeriod` / `transactionRecordRetentionPeriod`) — confirm failed paid-order retention and transaction recordkeeping timelines.
8. **Technical commitment validation** — verify against live deployed systems before publication:
   - Automatic post-print deletion across storage, conversions, temp files, print queues, and backups.
   - Automatic 1-hour unpaid-order deletion (exact start trigger of expiry period).
   - Automatic refund initiation within 2 business days for qualifying failures.
   - Exact categories of collected data, third-party processors, data locations, browser storage/analytics, and minor/educational notice/consent requirements.
   - Odd-page duplex pricing calculation matches backend logic.
9. **Positioning claim substantiation** (`positioning.firstInKeralaClaimVerified`) — currently displaying `"Kerala-engineered..."` instead of `"Kerala's first..."` until independently verified.
10. **Confirmed extra file formats** — `CSV`, `TIFF`, and `HEIC` are omitted until confirmed supported by the backend (`https://xeroxgo.vercel.app/` currently accepts `PDF`, `DOC/DOCX`, `PPT/PPTX`, `XLS/XLSX`, `ODT/ODS/ODP`, `RTF`, `TXT`, `JPG/JPEG/PNG/WEBP/BMP`).
11. **Clean customer portal UI screenshots** — replace illustrative mockups in Steps 1–3 of `WorkflowRail.astro` with clean production screenshots (no dev-mode notices) when available.
