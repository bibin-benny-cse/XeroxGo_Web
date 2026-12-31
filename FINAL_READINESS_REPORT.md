# XeroxGo Website — Final Production & Razorpay Readiness Report

**Audit updated:** 31 December 2026 (post Git init, isolated Playwright QA, visual review & Lighthouse audit)  
**Project root:** `c:/Users/benny/Projects/XeroxGo_web`  
**Stack:** Astro `7.5.6` (`^7.5.5` in `package.json`, static output), TypeScript, native CSS, minimal client-side JavaScript  
**Build status:** Passing (clean rebuild: `8 page(s) built in 871ms`, exit code `0`, `dist/` = **`8.41 MB`**, `0` broken internal links)  
**Local Git repository:** Initialized (baseline commit `8743e85`, no remote configured, nothing pushed)  
**Production preview server:** `http://127.0.0.1:4322/`

---

## 1. Executive Summary

| Gate | Verdict | Reason |
| --- | --- | --- |
| **Development / staging preview** | **Ready** | Local Git initialized, isolated Playwright QA passed across `320px–1920px` (`0` console errors, `0` failed requests, `0` overflow failures), Lighthouse **Desktop `100 / 100 / 100 / 100`** and **Mobile `97 / 100 / 100 / 100`**, and `dist/` trimmed to `8.41 MB`. |
| **Production deployment** | **Not ready** | Blocked by owner-supplied P0 business/legal fields (full registered postal address + PIN, production domain URL, GST status/tax treatment, approved policy effective date, launch date, retention periods, and backend operational validation). |
| **Razorpay website verification** | **Not ready** | Mandatory merchant disclosures (`businessAddress`, `grievanceContact`, GST/tax disclosure, effective dates, final `websiteUrl`, finalized sample invoice) remain pending owner confirmation. |
| **Razorpay dynamic QR API activation** | **Separate phase** | On-demand feature requested separately from Razorpay after merchant account activation, requiring backend integration and webhook verification. |

---

## 2. Local Git Setup

- Ran `git init` after reviewing `.gitignore`.
- Verified `git ls-files --others --ignored --exclude-standard --directory` excludes:
  - `node_modules/`
  - `dist/`
  - `.astro/`
  - `archive/videos/` (`10.40 MB` of raw source MP4s: `xeroxgo-commercial-source.mp4`, `xeroxgo-scalability-source.mp4`, `xeroxgo-studio-transition.mp4`)
  - `.env*`, credentials/keys, confidential startup documentation patterns, temporary files, and dev caches
- Created initial baseline commit **`8743e85`** (`chore: initial baseline of XeroxGo business website`, `46 files changed, 11300 insertions(+)`).
- No remote repository was created and no code was pushed.

---

## 3. Isolated Automated Browser QA Results (Chromium)

Executed via isolated `playwright-core` in a temporary scratch workspace (`.../scratch/playwright-qa`) launching `C:\Program Files\Google\Chrome\Application\chrome.exe` with a fresh temporary headless profile (user's Chrome profile and remote debugging untouched) against `http://127.0.0.1:4322/`.

| Test | Scope | Result |
| --- | --- | --- |
| **Routes & HTTP status** | `/`, `/about`, `/pricing`, `/contact`, `/terms`, `/privacy`, `/refunds`, `/does-not-exist` | **Pass** (7 routes `200`, unknown path renders branded `404` page) |
| **Responsive horizontal overflow** | `6` viewports (`320×568`, `390×844`, `768×1024`, `1280×800`, `1440×900`, `1920×1080`) × `8` routes = **`48` checks** | **Pass (`0` failures)** |
| **Console errors / page errors** | All 8 routes (desktop & mobile) | **Pass (`0` console errors, `0` page errors)** |
| **Failed network requests** | All 8 routes (excluding intentional `/does-not-exist` `404`) | **Pass (`0` failed requests)** |
| **Text clipping** | `h1`, `h2`, `h3`, `nav a`, `button` across desktop & mobile | **Pass (`0` clipped elements)** |
| **Images rendered** | All visible content images across all 8 routes | **Pass** *(note: hidden lazy fallback `<img>` tags inside `CinematicReveal` stay unloaded with `0×0` dimensions while `<video>` is enhanced)* |
| **Rotating headline stability** | `6` samples across `3.25s` rotation window | **Pass (`stable: true`, constant `144.8px` height)** |
| **Scroll-driven videos** | `#kiosk-reveal` & `#scalability-reveal` after scrolling into view | **Pass** (both have posters, lazy-load cleanly, reach `readyState: 4`, `8s` & `5s`) |
| **Navigation active states** | `/`, `/about`, `/pricing`, `/contact`, `#product`, `#how-it-works` | **Pass** (`aria-current` updates accurately on route & scroll-spy) |
| **Anchor link offsets (post-fix)** | `/#product`, `/#how-it-works` from `/` **and** `/about` → `/#how-it-works` | **Pass** (all settle at exact `top: 188px` below `66px` sticky header) |
| **Back / Forward history** | `/about` → `/#how-it-works` → `/pricing` → Back → Forward | **Pass** (restores URL, hash, and active nav state) |
| **Mobile menu (`390×844`)** | Open, scroll-lock, `Escape` dismiss, link click dismiss, scroll restore | **Pass** (`body.overflow`: `hidden` → `clip visible`) |
| **Keyboard accessibility** | First & third `Tab` stops | **Pass** (focuses `Skip to main content` skip link; `2px solid` visible focus ring on nav links) |
| **Reduced motion** | `prefers-reduced-motion: reduce` | **Pass** (`h1` opacity `1`, hero image opacity `1`) |
| **External & contact links** | Portal, Razorpay privacy, `mailto:`, `tel:` | **Pass** (`https://xeroxgo.vercel.app/`, `https://razorpay.com/privacy/`, `mailto:bibin.benny.cse@gmail.com`, `tel:+917560923619`) |

### Visual Screenshot Inspection
19 screenshots captured in `C:\Users\benny\.gemini\antigravity\brain\424c4cff-30dc-4416-97f2-c5e3c5072884\scratch\qa-screenshots\`:
- **Visually reviewed directly:** `home-desktop-hero.png`, `home-desktop-how-it-works.png`, `home-mobile-menu-open.png`, `home-mobile.png`, `about-desktop.png`, `pricing-desktop.png`, `pricing-mobile.png`, `contact-desktop.png`, `privacy-desktop.png`, `terms-desktop.png`, `refunds-desktop.png`, `does-not-exist-desktop.png`.
- **Observations:** Typography, spacing, kiosk cutout grounding, sticky policy TOC, mobile drawer, 404 layout, and alternating pricing cards render cleanly with strong visual hierarchy. Note the hero `42 PPM` shown in the initial `+350ms` screenshot was mid count-up animation toward `48 PPM`.
- **Cross-browser tests NOT executed:** Firefox and WebKit browser binaries were not downloaded/installed in this session (note: WebKit is not equivalent to actual Safari testing even when run). Only isolated headless Chromium (Google Chrome) was executed.

---

## 4. Defects Discovered & Fixed During QA

| Defect | Root Cause | Fix Applied | Verified Result |
| --- | --- | --- | --- |
| **Lighthouse `aria-prohibited-attr` failure (Accessibility `96`/`97`)** | `<p class="hero-metric__value" aria-label="48 PPM">` placed prohibited `aria-label` on a paragraph role. | Replaced with `<span class="sr-only">48 PPM</span>` inside `src/components/Hero.astro` (zero visual change). | **Accessibility `100` on both mobile & desktop (`0` failed audits).** |
| **Desktop initial load fetched `4.79 MB` video immediately (`5,144 KiB`)** | `CinematicReveal.astro` `IntersectionObserver` used `rootMargin: '800px 0px 800px 0px'`, intersecting on `1440×900` initial load. | Tightened `rootMargin` to `'250px 0px 250px 0px'`. | **Desktop initial payload dropped `5,144 KiB` → `243 KiB` (`-95.3%`). Both videos still lazy-load cleanly (`readyState: 4`).** |
| **Cross-page anchor navigation (`/about` → `/#how-it-works`) stopped at `top: 1651px`** | Astro's `ClientRouter` jumped to `#how-it-works` before `CinematicReveal.astro` added `data-enhanced="true"` and expanded the two scroll tracks above it. | Added a `requestAnimationFrame` `target.scrollIntoView({ behavior: 'instant', block: 'start' })` realignment after reveal tracks enhance on `astro:page-load`. | **Exact alignment restored: `top: 188px` (`hdr: 66px`) from both same-page and cross-page navigation.** |

---

## 5. Lighthouse Performance Audit (`http://127.0.0.1:4322/`)

*Laboratory measurements from headless Chrome via isolated `lighthouse` package (not real-user field data).*

### Before Fixes
| Metric | Mobile | Desktop |
| --- | --- | --- |
| Performance / Accessibility / Best Practices / SEO | `98` / `97` / `100` / `100` | `100` / `96` / `100` / `100` |
| FCP / LCP / CLS / TBT / SI | `0.9 s` / `2.0 s` / `0` / `120 ms` / `1.1 s` | `0.3 s` / `0.4 s` / `0` / `0 ms` / `0.4 s` |
| Total initial transfer | `198 KiB` | `5,144 KiB` |
| Failed audits | `aria-prohibited-attr` | `aria-prohibited-attr` |

### After Fixes (Current Build)
| Metric | Mobile | Desktop |
| --- | --- | --- |
| **Performance** | **`97`** | **`100`** |
| **Accessibility** | **`100`** | **`100`** |
| **Best Practices** | **`100`** | **`100`** |
| **SEO** | **`100`** | **`100`** |
| FCP | `0.9 s` | `0.2 s` |
| LCP | `2.0 s` | `0.4 s` |
| CLS | `0` | `0` |
| TBT | `190 ms` | `0 ms` |
| Speed Index | `1.3 s` | `0.4 s` |
| Total initial transfer | **`198 KiB`** | **`243 KiB`** (`-95.3%`) |
| Failed audits | **`0`** | **`0`** |

---

## 6. Asset Optimization & Production Output Size

- Clean rebuild output: **`8.41 MB` (`38` files)** — down from **`18.81 MB` (`41` files)** (`-10.40 MB` / `-55.3%`).
- `dist/videos/`: **`7.53 MB`** (`xeroxgo-reveal-scrub.mp4` `4.79 MB`, `xeroxgo-scalability-scrub.mp4` `2.74 MB`).
- `dist/_astro/`: `734.3 KB` (CSS, JS, `22` WebP variants).
- `dist/**/*.html`: `168.9 KB` (`8` static pages).
- Preserved outside `public/`/`dist/`: `archive/videos/` (3 raw source MP4s, git-ignored), `archive/components/PrivacyCard.astro`, `archive/images/xeroxgo-reveal-end.jpg`.
- Untouched master assets retained in `src/assets/`: `xeroxgo-kiosk-front.jpg` (`109.9 KB`), `xeroxgo-logo-original.png` (`411.6 KB`).

---

## 7. Unresolved Dependency Advisories

- `npm.cmd audit` exits `1` due to **5 build-time vulnerabilities (`3 moderate`, `2 high`, `0 critical`, `0 low`)** inside `astro@7.5.6` → `svgo@4.1.0` → `css-select@6.0.0` → `css-what@7.0.0` (`GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff`) & `domutils@3.2.2` (`GHSA-42h4-gpjh-8xhf`, `GHSA-67qx-9g9r-35qr`, `GHSA-qx47-vpjg-465w`, `GHSA-f3vc-4w2g-4762`, `GHSA-5pwf-qwq7-cwxj`, `GHSA-pvqx-4ghw-x6gp`).
- Only available npm fix is a breaking downgrade to `astro@5.15.9` (`npm audit fix --force`, intentionally **not** run).
- **Runtime exposure:** None (`output: 'static'`; SVGO runs strictly at build time on trusted local project assets). Monitor upstream `astro@7.x` / `svgo@4.x` patch releases.

---

## 8. Remaining Publication Blockers & Owner Decisions

All unconfirmed fields in `src/config/business.ts` (`BUSINESS_CONFIG.publicationBlockers`) remain strictly `null` and unfabricated:

1. **Complete registered business postal address & 6-digit PIN code** (`businessAddress`).
2. **Final production HTTPS domain URL** (`websiteUrl`) — also unblocks canonical tags, `og:url`, `og:image`, `@astrojs/sitemap`, JSON-LD, and `Sitemap:` in `public/robots.txt`.
3. **GST registration status & tax treatment** (`gstRegistered`, `gstin`, GST-inclusive/exclusive wording).
4. **Designated grievance representative details** (`grievanceContact`).
5. **Customer support operating hours & response SLA** (`supportOperatingHours`).
6. **Commercial service commencement date & approved policy effective date** (`serviceCommencementDate`, `policyEffectiveDate`).
7. **Exact retention periods** for failed paid orders and transaction/accounting records.
8. **Live backend verification sign-off** (file size limits, conversion fidelity, `CSV`/`TIFF`/`HEIC` status, 1-hour unpaid deletion enforcement, post-print deletion across queues/backups, token expiry, odd-page duplex pricing, automatic/partial refunds, 2-business-day initiation SLA, kiosk hours at Vimal Jyothi Engineering College).
9. **Third-party processor, browser storage, and minor-user consent disclosures** in `/privacy`.
10. **Razorpay delivery route preference** (keep pickup/no-shipping inside `/pricing` & `/terms`, or add `/delivery`).
11. **`"Kerala's first"` claim substantiation** (currently safely published as `"Kerala-engineered"`).
12. **Optional media updates** (clean videos without Gemini diamond watermarks; clean production portal screenshots for `WorkflowRail` Steps 1–3).
13. **Manual cross-browser checks** on Firefox and actual Safari (not tested in this environment).
14. **Strict CSP header** in `vercel.json` once tested on a Vercel staging preview.

---

## 9. Final Launch Checklists

### 1. Production Deployment
- [x] Initialize local Git repository & verify `.gitignore` excludes secrets, raw videos, `node_modules/`, and `dist/`.
- [x] Run isolated Chromium QA (`320px–1920px`, `48/48` overflow checks, transitions, anchors, mobile menu, keyboard, reduced-motion).
- [x] Run Lighthouse (`Desktop 100/100/100/100`, `Mobile 97/100/100/100`).
- [ ] Run manual cross-browser checks in Firefox and actual Safari.
- [ ] Populate all confirmed business fields in `src/config/business.ts`.
- [ ] Add `@astrojs/sitemap`, canonical URLs, `og:image`, and `Sitemap:` in `public/robots.txt`.
- [ ] Push to remote repository, deploy Vercel preview, test CSP header & `/404`, then attach production HTTPS domain.

### 2. Razorpay Website Verification
- [ ] Verify public HTTPS access on `/about`, `/pricing`, `/contact`, `/terms`, `/privacy`, and `/refunds` (plus `/delivery` if requested).
- [ ] Confirm consistent legal merchant identity (`Bibin Benny`, Sole proprietorship, trading as `XeroxGo`).
- [ ] Publish complete registered postal address + PIN, support email/phone, and grievance representative details.
- [ ] Confirm GST/tax disclosure on `/pricing` and finalize `docs/sample-invoice-template.html`.
- [ ] Publish approved effective dates after validating backend commitments.
- [ ] Prepare sole proprietorship KYC documents (PAN + ID proof, 2 business proofs, matching bank account).

### 3. Razorpay Dynamic QR Payment Integration *(Separate Phase)*
- [ ] Request enablement of **Razorpay QR Code API** after merchant account activation.
- [ ] Keep Razorpay keys and webhook secrets strictly in backend environment variables.
- [ ] Use single-use, fixed-amount UPI QRs (`type: "upi_qr"`, `usage: "single_use"`, `fixed_amount: true`, `payment_amount` in paise, `close_by` expiry).
- [ ] Verify payments server-side via signed webhooks with idempotent handling before printing.
- [ ] Test failed print, duplicate payment, and automatic refund flows in Test Mode before Live Mode.

### 4. Commercial Kiosk Operation
- [ ] Confirm installation permissions, electrical safety, connectivity, and operating hours at Vimal Jyothi Engineering College, Chemperi.
- [ ] End-to-end test QR scan → upload → preview → 4-digit token → kiosk entry → UPI payment → print → collection.
- [ ] Confirm automated 1-hour unpaid cleanup, post-print deletion, and failed-order recovery jobs.
- [ ] Confirm consumables monitoring and student support workflow before setting `serviceCommencementDate`.
