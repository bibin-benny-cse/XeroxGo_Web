# XeroxGo Website — Final Production & Razorpay Verification Readiness Report

**Audit updated:** 1 January 2027 (finalized business/legal content, single-page A4 sample invoice PDF, fresh Playwright QA & Lighthouse audit)  
**Repository:** `https://github.com/bibin-benny-cse/XeroxGo_Web` (`main`)  
**Project root:** `c:/Users/benny/Projects/XeroxGo_web`  
**Stack:** Astro `7.5.6` (`^7.5.5` in `package.json`, static output), TypeScript, native CSS, minimal client-side JavaScript  
**Build status:** Passing (`8 page(s) built in 587ms`, exit code `0`, `dist/` = **`8.42 MB`**, `0` broken internal links)  
**Preview server:** `http://127.0.0.1:4322/`

---

## 1. Readiness Tracking by Workstream

| Workstream | Status | Notes |
| --- | --- | --- |
| **Business Website Build & Quality** | **Ready for deployment** | Clean static build (`587ms`, `8.42 MB`), `0` console/page/network errors, `48/48` overflow checks passed (`320px–1920px`), Lighthouse **Desktop `100/100/100/100`** & **Mobile `98/100/100/100`**, zero public dev placeholders. |
| **Razorpay Website Verification** | **Ready after deployment** | All 6 required business/legal pages + `docs/XeroxGo-Sample-Invoice-XG-SAMPLE-001.pdf` (`1` A4 page) finalized consistently with `Bibin Benny`. Requires live HTTPS deployment URL, setting `policyEffectiveDate` to actual publication date, and confirming whether Razorpay KYC requires a house name/building number in the address. |
| **Live Payment Integration (Dynamic UPI QR)** | **Pending** | Separate from website verification. Requires Razorpay QR Code API enablement after account activation, backend key/webhook setup (never in this static site), and Test Mode → Live Mode validation. |
| **Automatic Refunds** | **Pending backend validation** | Intended implementation is automatic full refunds (initiated within `2` business days). Must NOT be claimed as operational until failure detection, duplicate-payment handling, and reconciliation are verified live. |
| **Digital Receipts** | **Pending backend validation** | Referenced as the planned receipt format; end-to-end generation and delivery must be verified against the live backend prior to commercial launch. |
| **Commercial Kiosk Launch** | **Pre-launch** | Business status accurately set to `Pre-launch, awaiting payment integration`. Initial kiosk at Vimal Jyothi Engineering College, Chemperi is presented as the planned initial deployment location (`8:00 AM – 6:00 PM IST`). |

---

## 2. Summary of Finalized Deliverables & Modified Files

1. **Centralized business configuration:** [src/config/business.ts](file:///c:/Users/benny/Projects/XeroxGo_web/src/config/business.ts)
   - Authoritative source for `XeroxGo` trading brand, `Bibin Benny` legal merchant / Razorpay registered business & brand name, `Sole proprietorship`, `Chittarikkal P.O., Kasaragod, Kerala – 671326, India`, `gstRegistered: false`, `udyamRegistered: false`, `businessStatus: Pre-launch, awaiting payment integration`, `grievanceContact` (`Bibin Benny`, `Proprietor & Grievance Officer`), `supportOperatingHours: 8:00 AM – 10:00 PM IST`, separate `productCapabilities` (`24/7` round-the-clock design capability), `kioskLocation` & scalable `locationSchedules` (`Vimal Jyothi Engineering College, Chemperi, Kannur, Kerala, India`, `8:00 AM – 6:00 PM IST`), INR pricing formulas (`calculateSingleSidedTotal`, `calculateDoubleSidedTotal`), and `policyCommitments`.
   - Unresolved verification items tracked in `publicationBlockers` instead of public placeholders.
2. **Six finalized business & legal pages** (no visible development placeholders; `PolicyLayout.astro` renders `Effective date:` only when `policyEffectiveDate` is set to the real publication date):
   - [src/pages/about.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/pages/about.astro) — Exact identity statement, capabilities (incl. rated 48 PPM subject to verification, digital receipts), VJEC as planned initial deployment separate from Kasaragod address, GST/Udyam `Not registered`.
   - [src/pages/pricing.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/pages/pricing.astro) — `₹3` single-sided, `₹5` double-sided, `₹0` additional service charges, odd-page duplex rule + formulas (`N × 3`, `floor(N / 2) × 5 + (N mod 2) × 3`) + `1/2/3/4/5/10` table, backend-authoritative note, no delivery/shipping, GST not registered.
   - [src/pages/contact.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/pages/contact.astro) — 4 separate blocks: **Registered merchant** (Kasaragod), **Customer support** (`8:00 AM – 10:00 PM IST`), **Grievance redressal** (`Bibin Benny`, Proprietor & Grievance Officer), **Kiosk location** (VJEC, Kannur, `8:00 AM – 6:00 PM IST`, subject to campus accessibility/holidays).
   - [src/pages/terms.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/pages/terms.astro) — 16 sections including 9-step actual printing workflow, informational-website notice, required round-the-clock/location-varying clause, no invented token expiry rules.
   - [src/pages/privacy.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/pages/privacy.astro) — 9 sections, proposed retention policy (`1 hour` unpaid, post-print, `24 hours` permanently failed — clearly framed as proposed operational policy), separate transaction records, exact required Razorpay payment privacy disclosure, Grievance Officer contact.
   - [src/pages/refunds.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/pages/refunds.astro) — 8 sections distinguishing intended automatic full refunds from confirmed live capability, no automatic partial refunds advertised, `2` business days refund initiation + Razorpay official normal UPI credit guidance (`2 to 7 working days` after initiation depending on banking partners, no fixed guarantee).
3. **Homepage, FAQ, layout & footer alignment:**
   - [src/components/Hero.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/components/Hero.astro) — Retained `24/7` (`Designed for round-the-clock operation. Actual availability depends on installation location.`), typography, animations, and `.sr-only` accessibility fix.
   - [src/components/FeatureGrid.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/components/FeatureGrid.astro) — Preserved layout/icons; adjusted `Private` note to `Privacy-focused handling`.
   - [src/components/FaqSection.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/components/FaqSection.astro) — Aligned pricing (`₹0` extra, odd-page duplex), 9-step workflow, dynamic UPI QR, 24×7 vs VJEC `8:00 AM – 6:00 PM IST` / support `8:00 AM – 10:00 PM IST`, and privacy note.
   - [src/components/Footer.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/components/Footer.astro) — All 6 required links, exact ownership statement `"XeroxGo is owned and operated by Bibin Benny."`, dynamic year copyright.
   - [src/layouts/PolicyLayout.astro](file:///c:/Users/benny/Projects/XeroxGo_web/src/layouts/PolicyLayout.astro) — Renders effective date only once actual publication date is set (no public dev placeholders).
4. **Sample invoice HTML & single-page A4 PDF** (outside `public/`, not published on website):
   - [docs/sample-invoice-template.html](file:///c:/Users/benny/Projects/XeroxGo_web/docs/sample-invoice-template.html)
   - [docs/XeroxGo-Sample-Invoice-XG-SAMPLE-001.pdf](file:///c:/Users/benny/Projects/XeroxGo_web/docs/XeroxGo-Sample-Invoice-XG-SAMPLE-001.pdf) (`page_count: 1`, `406,853` bytes, visually inspected — official XeroxGo logo embedded, `XG-SAMPLE-001`, `1 January 2027`, `4 sheets × ₹3.00 = ₹12.00`, `₹0.00` additional charges, GST not registered, banner `SAMPLE INVOICE — FOR MERCHANT VERIFICATION ONLY`).

---

## 3. Verification & Test Results

### Production Build & Static Checks
- **Build command:** clean `npm.cmd run build` (Node `v26.15.1` portable) → **`8 page(s) built in 587ms`**, exit code `0`.
- **`dist/` size:** **`8.42 MB`** (`39` files; `videos/` = `7.53 MB`, `_astro/` = `738.6 KB`, `*.html` = `176.7 KB`, other = `2.7 KB`).
- **Internal links:** **`0` broken** across all 8 built HTML files (`/`, `/about`, `/pricing`, `/contact`, `/terms`, `/privacy`, `/refunds`, `/404.html`).
- **Confidentiality & secrets scan:** **`0` real hits** in `src/`, `dist/`, and `docs/` *(note: `"CUPS"` matched a random 4-character sequence inside the base64-encoded PNG logo bytes in `sample-invoice-template.html`, not text)*.
- **Unverified claims check:** `0` incorporation, trademark, GSTIN, or `"Kerala's first"` claims in public copy.

### Automated Browser QA (Isolated Headless Chromium against `http://127.0.0.1:4322/`)
- **All `8` routes:** `7` pages `200`, unknown path renders branded `404`.
- **Responsive overflow (`320×568`, `390×844`, `768×1024`, `1280×800`, `1440×900`, `1920×1080` × `8` routes):** **`48/48` passed (`0` failures)**.
- **Console / page / network errors:** **`0` console errors, `0` page errors, `0` failed requests**.
- **Clipped text:** **`0` clipped headings/links/buttons**.
- **Rotating headline stability:** **`true`** (constant `144.8px` height).
- **Scroll-driven videos (`#kiosk-reveal`, `#scalability-reveal`):** both have posters, lazy-load cleanly (`readyState: 4`).
- **Anchor navigation:** `/#product`, `/#how-it-works` from `/` and `/about` → `/#how-it-works` settle at exact `top: 188px` below `66px` sticky header.
- **Mobile drawer, Back/Forward history, Keyboard Tab focus ring (`2px solid`), Reduced-motion (`opacity: 1`):** all **passed**.
- **Visually inspected fresh screenshots:** `about-desktop.png`, `pricing-desktop.png`, `pricing-mobile.png`, `contact-desktop.png`, `terms-desktop.png` + PDF page 1 of `XeroxGo-Sample-Invoice-XG-SAMPLE-001.pdf`.
- **Not executed in this environment:** Firefox and actual Safari (binaries not installed).

### Lighthouse (Fresh Lab Audit on `http://127.0.0.1:4322/`)
| Metric | Mobile | Desktop |
| --- | --- | --- |
| **Performance** | **`98`** | **`100`** |
| **Accessibility** | **`100`** | **`100`** |
| **Best Practices** | **`100`** | **`100`** |
| **SEO** | **`100`** | **`100`** |
| FCP / LCP / CLS / TBT / SI | `0.9 s` / `2.0 s` / `0` / `120 ms` / `1.2 s` | `0.3 s` / `0.4 s` / `0` / `0 ms` / `0.3 s` |
| Initial transfer | `199 KiB` | `244 KiB` |
| Failed audits | **`0`** | **`0`** |

### Dependency Security (`npm.cmd audit`)
- **5 build-time vulnerabilities (`3 moderate`, `2 high`, `0 critical`)** inside `astro@7.5.6` → `svgo@4.1.0` → `css-select@6.0.0` → `css-what@7.0.0` / `domutils@3.2.2`.
- Only npm-offered fix is a breaking downgrade to `astro@5.15.9` (intentionally **not** applied).
- **Zero runtime exposure** (`output: 'static'`; SVGO runs strictly at build time on trusted local assets). Monitor upstream `astro@7.x` / `svgo@4.x` releases.

---

## 4. Production Deployment Instructions (Vercel — Awaiting Owner Approval)

1. Review, commit, and push the finalized updates to `https://github.com/bibin-benny-cse/XeroxGo_Web` (`main`).
2. In **Vercel Dashboard → Add New Project**, import `bibin-benny-cse/XeroxGo_Web`.
3. Confirm auto-detected settings:
   - **Framework Preset:** `Astro`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node.js Version:** `22.x`, `24.x`, or `26.x` (matches `"engines": { "node": ">=22.23.4" }`)
   - **Adapter:** None required (`output: 'static'`).
   - **Environment variables:** None required for this informational website (keep Razorpay keys strictly in the backend).
4. Deploy preview → confirm HTTPS, `vercel.json` security headers, `/404` status, and public access on all 6 policy/business pages.
5. Once the final production HTTPS URL is known:
   - Set `websiteUrl` and `policyEffectiveDate` (actual publication date) in `src/config/business.ts`.
   - Optionally add `@astrojs/sitemap`, canonical tags, `og:image`, and `Sitemap:` in `public/robots.txt`.
   - Rebuild and redeploy.
   - Test a strict `Content-Security-Policy` header in `vercel.json` on preview before production.

*(Do not deploy or alter DNS without explicit owner approval.)*

---

## 5. Razorpay Merchant Website Verification Checklist

*Submit manually in Razorpay Dashboard → **Account & Settings → Business Website Details** after production deployment. Do not submit automatically.*

### URLs to Submit (replace `<LIVE_DOMAIN>` with actual deployed HTTPS URL)
- **Production Website:** `https://<LIVE_DOMAIN>/`
- **About Us:** `https://<LIVE_DOMAIN>/about`
- **Pricing:** `https://<LIVE_DOMAIN>/pricing`
- **Contact Us:** `https://<LIVE_DOMAIN>/contact`
- **Terms and Conditions:** `https://<LIVE_DOMAIN>/terms`
- **Privacy Policy:** `https://<LIVE_DOMAIN>/privacy`
- **Cancellation and Refund Policy:** `https://<LIVE_DOMAIN>/refunds`
- **Sample Invoice PDF:** Upload `docs/XeroxGo-Sample-Invoice-XG-SAMPLE-001.pdf`

### Approved Merchant Service Description
> "XeroxGo is a self-service document printing service owned and operated by Bibin Benny. Customers upload documents through a separate web portal, customize their printing preferences and receive a unique token. At the physical kiosk, customers enter the token and review the backend-calculated printing amount. The service is designed to generate a fixed-amount, single-use UPI payment QR code through Razorpay for each printing order. Printing begins after successful payment verification, and customers collect their documents directly from the kiosk."

### Pre-Submission Checks
- [ ] All 7 URLs are publicly reachable over HTTPS with no login wall.
- [ ] Note on Razorpay form: website verification covers business details & policies; **Razorpay dynamic UPI QR Code API** requires separate on-demand enablement after account activation.
- [ ] Confirm `Chittarikkal P.O., Kasaragod, Kerala – 671326, India` satisfies Razorpay's physical address check (some reviewers ask for a house name / building number matching KYC documents).
- [ ] Prepare sole proprietorship KYC docs (PAN + ID proof, matching bank account) for Razorpay onboarding.

---

## 6. Actual Remaining Blockers & Owner Decisions

1. **Address KYC precision (check before Razorpay submission):** `Chittarikkal P.O., Kasaragod, Kerala – 671326, India` is live on the website without inventing a house name or building number. Verify whether Razorpay requires the full street/house line matching KYC proof.
2. **Production URL & policy effective date:** Confirm final deployed Vercel/custom HTTPS URL and set `websiteUrl` + `policyEffectiveDate` in `src/config/business.ts` on launch day.
3. **Backend verification (before commercial launch):**
   - Enforce `1-hour` unpaid deletion, post-print deletion, and `24-hour` failed-job deletion in backend.
   - Verify exact odd-page duplex, multi-copy, and pages-per-sheet backend calculations match `/pricing`.
   - Verify automatic full refunds (`2` business days initiation), duplicate-payment reconciliation, and digital receipt generation.
   - Confirm rated `48 PPM` print speed against the deployed unit.
4. **Legal / accounting reviews:**
   - Confirm statutory retention period for separate payment/refund records.
   - Periodically review GST threshold status with an accountant (currently not registered).
   - Confirm specific operating days at VJEC, Chemperi.
5. **Cross-browser QA:** Manual verification on Firefox and actual Safari (not installed here).
6. **Optional media polish:** Replace AI-generated videos containing faint Gemini diamond watermarks / minor text artifacts and supply clean production portal screenshots for `WorkflowRail` Steps 1–3 when available.
7. **Git commit & push:** Review current uncommitted changes and approve committing & pushing to `https://github.com/bibin-benny-cse/XeroxGo_Web` before Vercel deployment.
