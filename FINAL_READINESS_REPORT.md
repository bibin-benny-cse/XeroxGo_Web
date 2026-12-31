# XeroxGo Website — Final Production & Razorpay Readiness Report

**Audit updated:** 31 December 2026 (post technical cleanup & validation pass)  
**Project root:** `c:/Users/benny/Projects/XeroxGo_web`  
**Stack:** Astro `7.5.6` (`^7.5.5` in `package.json`, static output), TypeScript, native CSS, minimal client-side JavaScript  
**Build status:** Passing (clean rebuild: `8 page(s) built in 1.26s`, exit code `0`, `0` broken internal links)  
**Production preview server:** Running locally at `http://127.0.0.1:4322/`

---

## 1. Executive Summary

| Gate | Verdict | Reason |
| --- | --- | --- |
| **Development / staging preview** | **Ready** | Clean static build (`8.41 MB`, down `10.40 MB` / `-55.3%`), zero broken internal links, hardened `.gitignore`, `vercel.json` security headers, branded `/404.html`, and zero leaked secrets or confidential proposal details. |
| **Production deployment** | **Not ready** | Blocked by missing production domain URL, full registered business address + PIN, GST status/tax treatment, approved policy effective date, unverified backend commitments, uninitialized Git repository (awaiting owner approval), and unexecuted live browser/Lighthouse QA. |
| **Razorpay website verification** | **Not ready** | Mandatory merchant disclosures (`businessAddress`, `grievanceContact`, GST/tax note, effective dates, final `websiteUrl`, finalized sample invoice) remain pending owner confirmation. |
| **Razorpay dynamic QR API activation** | **Separate phase** | On-demand feature requested separately from Razorpay after merchant account activation, requiring backend integration and webhook verification. |

**Bottom line:** Technical cleanup and asset optimization are complete. No new features were introduced, no pages were redesigned, and no approved business/legal copy or publication blockers were altered. Wait for owner-supplied legal/business details and live browser QA before production deployment.

---

## 2. Dependency Security Investigation

- **Why `npm audit` exited with code `1`:** npm returns exit code `1` whenever any advisory is present. The audit reported **5 vulnerabilities (`3 moderate`, `2 high`, `0 critical`, `0 low`)** across 1 direct and 4 transitive dependencies.
- **Safe update applied:** Ran `npm.cmd update astro` (`7.5.5` → `7.5.6`, 4 packages updated). Did **not** run `npm audit fix --force` (which would perform a breaking downgrade to `astro@5.15.9`). Re-ran `npm.cmd audit` and rebuilt cleanly (`1.26s`).
- **Resolved:** `0` advisories cleared by `astro@7.5.6` — all 5 remain unresolved pending upstream updates inside `astro@7.x`.

### Exact Dependency Path
```text
xeroxgo-web@0.1.0
`-- astro@7.5.6
    `-- svgo@4.1.0
        +-- css-select@6.0.0
        |   +-- css-what@7.0.0 (deduped)
        |   `-- domutils@3.2.2
        `-- css-what@7.0.0
```

### Affected Packages & Advisories
| Package | Installed Version | Severity | Advisory IDs | Fix Available |
| --- | --- | --- | --- | --- |
| `astro` | `7.5.6` (direct) | Moderate | Via `svgo` | Breaking downgrade only (`astro@5.15.9`) |
| `svgo` | `4.1.0` | Moderate | Via `css-select`, `css-what` | Breaking downgrade only |
| `css-select` | `6.0.0` | High | Via `css-what`, `domutils` | Breaking downgrade only |
| `css-what` | `7.0.0` | Moderate | `GHSA-4x64-245j-54h4` (CVSS 5.3, CWE-116), `GHSA-2xp8-p559-r942` (CVSS 5.3, CWE-674), `GHSA-9j36-46c5-8qff` (CVSS 5.3, CWE-674) | Breaking downgrade only |
| `domutils` | `3.2.2` | High | `GHSA-42h4-gpjh-8xhf` (High, CVSS 7.5, CWE-407), `GHSA-67qx-9g9r-35qr` (High, CVSS 7.5, CWE-770), `GHSA-qx47-vpjg-465w` (Mod), `GHSA-f3vc-4w2g-4762` (Mod), `GHSA-5pwf-qwq7-cwxj` (Mod), `GHSA-pvqx-4ghw-x6gp` (Mod) | Breaking downgrade only |

- **Relevance to deployed static website:** **None at runtime.** XeroxGo compiles with `output: 'static'`. `svgo`, `css-select`, `css-what`, and `domutils` run **only at build time** on trusted local project assets. None of these packages are bundled into `dist/` or executed in visitors' browsers or on a server processing untrusted input.
- **Recommended action:** Track future `astro@7.x` / `svgo@4.x` patch releases and upgrade normally when patched. Do not downgrade to `astro@5.15.9`.

---

## 3. Production Asset Optimization & Output Size Comparison

A repo-wide reference scan across source code, HTML, CSS, JS, TS, Astro, JSON, config, metadata, `docs/`, and `README.md` confirmed **zero references** (outside `FINAL_READINESS_REPORT.md` itself) for all 5 candidate unused files.

All 5 files were **preserved (not permanently deleted)** by moving them to `archive/` outside `public/`, `src/`, and `dist/`:

| Archived File | Size | Destination |
| --- | --- | --- |
| `xeroxgo-commercial-source.mp4` | `4,888,483` bytes (`4.66 MB`) | `archive/videos/xeroxgo-commercial-source.mp4` |
| `xeroxgo-scalability-source.mp4` | `2,647,173` bytes (`2.52 MB`) | `archive/videos/xeroxgo-scalability-source.mp4` |
| `xeroxgo-studio-transition.mp4` | `3,370,335` bytes (`3.21 MB`) | `archive/videos/xeroxgo-studio-transition.mp4` |
| `PrivacyCard.astro` | `2,267` bytes (`2.2 KB`) | `archive/components/PrivacyCard.astro` |
| `xeroxgo-reveal-end.jpg` | `90,535` bytes (`88.4 KB`) | `archive/images/xeroxgo-reveal-end.jpg` |

**Retained untouched master assets in `src/assets/`:** `xeroxgo-kiosk-front.jpg` (`109.9 KB`) and `xeroxgo-logo-original.png` (`411.6 KB`).  
**Active production videos remaining in `public/videos/`:** `xeroxgo-reveal-scrub.mp4` (`4.79 MB`) and `xeroxgo-scalability-scrub.mp4` (`2.74 MB`).

### `dist/` Size Before vs. After Clean Rebuild
| Metric | Before Cleanup | After Cleanup | Delta |
| --- | --- | --- | --- |
| **Total `dist/` size** | `18.81 MB` (`41` files) | **`8.41 MB` (`38` files)** | **`-10.40 MB` (`-55.3%`)** |
| `dist/videos/` | `17.93 MB` (`5` files) | **`7.53 MB` (`2` files)** | **`-10.40 MB` (`-58.0%`)** |
| `dist/_astro/` | `734.3 KB` | `734.3 KB` | Unchanged |
| `dist/**/*.html` | `168.9 KB` (`8` pages) | `168.9 KB` (`8` pages) | Unchanged |
| Other (`favicon.png`, `robots.txt`) | `2.7 KB` | `2.7 KB` | Unchanged |
| Build time (`npm.cmd run build`) | `1.51s` | **`1.26s`** | `-0.25s` |

---

## 4. Technical Issues Resolved (Cumulative)

### Current Technical Cleanup Pass
- Upgraded `astro` patch version `7.5.5` → `7.5.6` and documented full `npm audit` findings.
- Verified zero references and archived 3 raw source MP4s, `PrivacyCard.astro`, and `xeroxgo-reveal-end.jpg` into `archive/`.
- Rebuilt cleanly after wiping `dist/`, trimming production output from `18.81 MB` to `8.41 MB`.
- Expanded `.gitignore` to exclude: `node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.env` / `.env.*` (`!.env.example`), keys/certificates/credentials (`*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.crt`, `credentials*.json`, `*secret*`, `*service-account*.json`), confidential startup documentation (`*Startup_Proposal*`, `*startup-proposal*`, `*proposal*.pdf`, `*pitch*.pdf`, `confidential/`, `internal-docs/`), large archived videos (`archive/videos/*.mp4`), logs, temporary files, and dev caches.
- Verified Vercel deployment compatibility and Node.js engine alignment.
- Confirmed Git is installed (`C:\Program Files\Git\cmd\git.exe`) but **did not initialize a Git repository**, create a remote, or push code (awaiting owner approval).

### Prior Audit & Refinement Passes (Preserved & Re-Verified)
- `src/pages/404.astro` (branded 404 linking `/` and `/contact`, builds to `dist/404.html`).
- `vercel.json` (valid JSON, 4 security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`).
- `package.json` `engines.node` set to `">=22.23.4"`.
- `src/components/FaqSection.astro` Q2 synced to 4-digit print token + kiosk UPI payment flow.
- `src/layouts/BaseLayout.astro` `<link rel="apple-touch-icon" href="/favicon.png" />` present on all 8 built HTML pages.
- Persistent header (`transition:persist="site-header"`), native Astro `<ClientRouter fallback="none" />`, unified motion tokens, `astro:before-swap` cleanup, and `scroll-padding-top` / `scroll-margin-top` offsets.

---

## 5. Verification Results

### Automated Build & Static Link Verification (`scratch/final_verify.cjs`)
| Check | Result |
| --- | --- |
| Clean Astro build (`npm.cmd run build`, Node `v26.15.1`) | **Pass** (`8 page(s) built in 1.26s`, exit code `0`, `22/22` WebP images cached) |
| All 7 public routes + `/404.html` generated | **Pass** (`8/8`) |
| Broken internal links (`href="/..."`, `href="#..."`, `/#section`) | **0 broken** |
| Unique `<title>` & populated `<meta name="description">` | **Pass** (`8/8`, descriptions `72–189` chars) |
| Exactly one `<h1>`, `<html lang="en">`, skip link, `<main>` | **Pass** (`8/8`) |
| Header `transition:persist="site-header"` | **Pass** (`8/8`) |
| `<link rel="apple-touch-icon" href="/favicon.png">` | **Pass** (`8/8`) |
| `<img>` alt handling | **Pass** (logo `<img>` uses valid boolean empty `alt` + `aria-hidden="true"` inside `<a aria-label="XeroxGo home">`; content images carry descriptive `alt`) |
| FAQ Q2 token & kiosk UPI copy | **Pass** |
| `vercel.json` JSON validity & security headers | **Pass** (`4` headers) |
| `public/robots.txt` | Present (`User-agent: * / Allow: /`; `Sitemap:` deferred until `websiteUrl` is confirmed) |
| Confidential proposal terms & secrets scan (`src/`, `dist/`, `docs/sample-invoice-template.html`) | **0 hits** |

### Live Browser QA & Performance Measurements
- **Installed browsers/tools detected:**
  - Google Chrome: `C:\Program Files\Google\Chrome\Application\chrome.exe` (**installed**)
  - Microsoft Edge: `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` (**installed**)
  - Git: `C:\Program Files\Git\cmd\git.exe` (**installed**)
  - Lighthouse CLI: **not installed**
  - Playwright: **not installed**
- **Automated browser QA attempt (`http://127.0.0.1:4322/`):** Attempted via the `browser` subagent (`chrome_devtools` MCP). Connection failed with:
  - `Could not connect to Chrome. Check if Chrome is running and remote debugging is enabled by going to chrome://inspect/#remote-debugging.`
  - `Cause: ENOENT: no such file or directory, open 'C:\Users\benny\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'`
- **Tests NOT executed in this environment** (no results fabricated):
  - Live rendered inspection / screenshots across `320px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`.
  - Live animation smoothness (rotating headline, scroll-driven video scrubbing), active nav scroll-spy, Back/Forward history restoration, mobile drawer open/close/scroll-lock, and anchor scroll offset verification.
  - Runtime console error / network failure monitoring.
  - Cross-browser testing in Firefox and Safari.
  - Lighthouse metrics (`LCP`, `CLS`, `INP`, Performance, Accessibility, Best Practices, SEO).
- **How to complete live QA manually or re-run automatically:**
  - *Manual inspection:* Open `http://127.0.0.1:4322/` in Chrome or Edge while the preview server is running, resize via DevTools (`320px`–`1920px`), check Console/Network, and run the built-in DevTools **Lighthouse** tab.
  - *Automated re-run:* In Google Chrome, open `chrome://inspect/#remote-debugging`, enable remote debugging, and re-run the browser QA audit.

---

## 6. Vercel Deployment Compatibility

Verified against official Vercel and Astro documentation (no deployment performed, no domain/DNS touched):
- **Framework Preset:** `Astro` (auto-detected).
- **Build Command:** `npm run build` / `astro build`.
- **Output Directory:** `dist` (matches `astro.config.mjs` `output: 'static'`, `build.format: 'directory'`).
- **Adapter:** Not required for `output: 'static'`. Do **not** install `@astrojs/vercel` unless switching to SSR.
- **Node.js Runtime:** Vercel supports **22.x**, **24.x**, and **26.x** (default **26.x** for new projects; Node 20 is EOL). `package.json` `"engines": { "node": ">=22.23.4" }` is compatible across all active Vercel runtimes; local build succeeded on Node `v26.15.1`.
- **Security Headers:** `vercel.json` is valid and applies 4 baseline headers to `/(.*)`. A strict `Content-Security-Policy` remains deferred until tested against a live preview deployment (to ensure inline Astro scripts/transitions are unaffected).

---

## 7. Remaining Technical Blockers & Improvements

| Priority | Item | Status / Recommended Action |
| --- | --- | --- |
| **P1** | **Git repository not initialized (`.git` missing)** | `.gitignore` is ready. Requesting owner approval before running `git init` (no remote creation or push). |
| **P1** | **Live browser QA & Lighthouse audit pending** | Preview server running at `http://127.0.0.1:4322/`. Run manually in Chrome/Edge DevTools or enable `chrome://inspect/#remote-debugging` for automated QA. |
| **P1** | **5 upstream build-time npm advisories** | All confined to `astro@7.5.6` → `svgo@4.1.0` build-time tree (no static runtime exposure). Monitor upstream Astro/SVGO patch releases. |
| **P2** | **Domain-dependent SEO metadata** | Add `@astrojs/sitemap`, canonical URLs, `og:url`, `og:image`, JSON-LD, and `Sitemap:` in `public/robots.txt` once `websiteUrl` and `businessAddress` are confirmed. |
| **P2** | **Content-Security-Policy (CSP) header** | Test and add to `vercel.json` on a Vercel staging preview before production launch. |
| **P2** | **Media & portal screenshot polish** | Replace AI-generated videos containing faint Gemini diamond watermarks / minor text artifacts, and supply clean production portal screenshots for `WorkflowRail` Steps 1–3 when available. |
| **P3** | **Optional multi-size favicons** | Export dedicated `180×180` Apple touch icon and `512×512` manifest icon if desired. |

---

## 8. Remaining Owner Decisions & Publication Blockers

All unconfirmed fields in `src/config/business.ts` (`BUSINESS_CONFIG.publicationBlockers`) remain strictly `null` and unfabricated:

1. **Complete registered business postal address & 6-digit PIN code** (`businessAddress`).
2. **Final production HTTPS domain URL** (`websiteUrl`).
3. **GST registration status & tax treatment** (`gstRegistered`, `gstin`, whether `₹3`/`₹5` are inclusive or exclusive of GST).
4. **Designated grievance representative details** (`grievanceContact`: name, designation, email, phone, realistic response timeline).
5. **Customer support operating hours & response SLA** (`supportOperatingHours`).
6. **Confirmed commercial service commencement date & approved policy effective date** (`serviceCommencementDate`, `policyEffectiveDate`).
7. **Exact retention periods** for failed paid orders (`failedOrderRetentionPeriod`) and transaction/accounting records (`transactionRecordRetentionPeriod`).
8. **Live backend verification sign-off** for:
   - Max upload file size limits & conversion edge cases (and whether `CSV`/`TIFF`/`HEIC` are supported).
   - Automated enforcement and exact start trigger of **1-hour unpaid document deletion**.
   - **Post-print deletion** across storage, queues, and backups.
   - **Print token expiry** window.
   - **Odd-page duplex pricing** calculation rule.
   - **Automatic refund** + partial refund support and **2-business-day** refund initiation SLA.
   - Actual commercial kiosk operating hours at Vimal Jyothi Engineering College, Chemperi.
9. **Third-party processor, browser storage, and minor-user consent disclosures** in `/privacy`.
10. **Razorpay delivery route preference** (whether to keep pickup/no-shipping inside `/pricing` & `/terms`, or add a dedicated `/delivery` page).
11. **`"Kerala's first"` positioning claim** (remains safely displayed as `"Kerala-engineered"` until independently substantiated).
12. **Approval to run `git init`** locally.
13. **Optional media replacements** (clean watermark-free videos & clean production portal screenshots).

---

## 9. Final Launch Checklists

### 1. Production Deployment
- [ ] Approve and run `git init`, verify `git status` respects `.gitignore`, commit baseline, and push to remote when ready.
- [ ] Populate all confirmed business fields in `src/config/business.ts`.
- [ ] Add `@astrojs/sitemap`, canonical URLs, `og:image`, and `Sitemap:` line in `public/robots.txt`.
- [ ] Run clean `npm ci && npm run build` with zero errors.
- [ ] Complete live cross-browser QA (`320px–1920px`, Chrome/Edge/Firefox/Safari) + Lighthouse audit + console check.
- [ ] Deploy to Vercel preview, verify `vercel.json` headers & `/404` response, test CSP, then attach production HTTPS domain.

### 2. Razorpay Website Verification
- [ ] Verify public HTTPS access (no login wall) on `/about`, `/pricing`, `/contact`, `/terms`, `/privacy`, and `/refunds` (plus `/delivery` if requested).
- [ ] Confirm consistent legal merchant identity (`Bibin Benny`, Sole proprietorship, trading as `XeroxGo`) matching KYC documents.
- [ ] Publish full registered postal address + PIN, support email/phone, and grievance representative details.
- [ ] Confirm GST/tax disclosure on `/pricing` and finalize `docs/sample-invoice-template.html`.
- [ ] Publish approved effective dates after validating all backend commitments.
- [ ] Prepare sole proprietorship KYC documents (PAN + ID proof, 2 business proofs, matching bank account).

### 3. Razorpay Dynamic QR Payment Integration *(Separate Phase)*
- [ ] Request enablement of **Razorpay QR Code API** after merchant account activation.
- [ ] Keep Razorpay keys and webhook secrets strictly in backend environment variables (never in this static site).
- [ ] Use single-use, fixed-amount UPI QRs (`type: "upi_qr"`, `usage: "single_use"`, `fixed_amount: true`, `payment_amount` in paise, `close_by` expiry).
- [ ] Verify payments server-side via signed webhooks with idempotent handling before printing.
- [ ] Test failed print, duplicate payment, and automatic refund flows in Test Mode before Live Mode.

### 4. Commercial Kiosk Operation
- [ ] Confirm installation permissions, electrical safety, connectivity, and operating hours at Vimal Jyothi Engineering College, Chemperi.
- [ ] End-to-end test QR scan → upload → preview → 4-digit token → kiosk entry → UPI payment → print → collection.
- [ ] Confirm automated 1-hour unpaid cleanup, post-print deletion, and failed-order recovery jobs.
- [ ] Confirm consumables monitoring and student support workflow before setting `serviceCommencementDate`.
