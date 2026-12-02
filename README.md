# Inflection Point Site

Static GitHub Pages website for [inflectionpoint.me](https://inflectionpoint.me/). HTML, CSS, images and bundled fonts are served directly; no application framework, dependency installation or mailing-list backend is required.

## Deployment

- Repo: `nicholasrae/inflection-point-site`
- Branch: `main`
- Host: GitHub Pages
- Custom domain: `inflectionpoint.me`
- App Store ID: `6759310530` — public download: `https://apps.apple.com/app/id6759310530`

Pushes to `main` deploy automatically through GitHub Pages.

The initial redesign was published at `5963424` on September 30, 2026. Additional audit actions are delivered in [PR #3](https://github.com/nicholasrae/inflection-point-site/pull/3). That review and the external deployment record identify the deployed commit and fresh public verification; this source document does not substitute local results for live evidence.

## Launch and product copy

The website draft describes Inflection Point 2026.11.20 (Build 27), which requires iOS 27.0 or iPadOS 27.0 or later. The owner released it on November 23, 2026, and App Store Connect showed it Ready for Distribution; that day the US listing still showed 2026.11.11. Build 2026.11.16 (23) was never released publicly. The App Store download links still point to the public product page. Publish this branch only after the US storefront listing shows version 2026.11.20 and its US Lifetime Access price has been checked. Confirm the minimum OS in the signed app and the processed App Store Connect build. Keep the existing campaign parameters on the download links.

**November 14, 2026 local draft (not published):** the hero, a new "Your first day" section, the mobile header and the purchase terms beside the download button now describe the personal first-day plan that first ships publicly in 2026.11.20 (Build 27): suggestions built on the device from both answers, three small actions to choose from, the first-day card that leads Dashboard, and tonight's question first in Synthesis Quick Log. Publish only after an app version with that behaviour is live in Apple's US storefront, and re-verify the US$14.99 price at that time. On November 23, 2026 the three first-day captures were replaced with Build 27-source captures in the redesigned interface; see `screenshot-provenance-20261123-first-day-plan-build27.json`. The November 14 captures and their manifest remain as historical files. The hero no longer links to TestFlight; the FAQ and final section still do.


On November 11 this branch targeted version **2026.11.11**. The release verified that day was **2026.11.5 (18)**, which required iOS 27 or iPadOS 27 or later.

**Earlier release record:** On November 3, 2026, authenticated App Store Connect independently showed exact build `831707fb-1773-4d4f-b741-9a5e16b2121d` **Ready for Distribution** and **Lifetime Access v3** (`6767346963`, `inflection_lifetime_v3`) **Approved**. Apple's actual US storefront listing for app `6759310530` and its public lookup independently confirmed version **2026.10.23**, a free download and iOS 26.0 minimum. Build **2026.10.22 (13)** was an external TestFlight beta with the Duo Quests/Synthesis layouts and in-memory draft continuity. TestFlight approval does not establish physical-device QA, production commerce, notification delivery or public App Store availability. Fresh purchase verification remains incomplete and the explicit Restore request remained pending before the root agent quit the normal app; no successful fresh purchase/restore or resolution of historical strict acknowledgement failures is claimed. The October 15 build 6 activation and October 5 listing observations remain historical; see the prior release records for their original scope.

Header, hero, availability FAQ and final-section download CTAs use the same direct App Store campaign link; the JSON-LD download URL matches:

```text
https://apps.apple.com/app/id6759310530?pt=1329661&ct=inflection_site_first_day_plan&mt=8
```

The `pt=1329661` provider token was read from this app's App Store Connect campaign-link generator on November 16, 2026. `ct=inflection_site_first_day_plan` is the website campaign token (30 characters); `mt=8` identifies an app. These optional parameters use Apple's attribution, with no redirect service, new script or analytics upload from this site. Removing the query leaves the working direct fallback:

```text
https://apps.apple.com/app/id6759310530
```

This is a local draft change. It measures future visits only after publication; it does not label earlier website traffic. Apple generally requires at least 24 hours and five first-time users before a campaign appears, and individual metrics have privacy thresholds. A missing campaign row does not establish zero downloads. Recheck the live app/version release gate above before merging or publishing. See [Apple's campaign-link guide](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links).

Clearly labeled secondary links retain the existing TestFlight beta invitation:

```text
https://testflight.apple.com/join/kCAhUy1C
```

Beta visitors can check availability through the TestFlight link on an iPhone or iPad. Install TestFlight if needed and follow any available invitation. Contact/support email links remain separate and do not enroll a tester.

The app is **free to download**. Before purchase, you can draft your starting point and direction and edit a first-day goal, first quest and evening reflection prompt. The draft stays on your device. With an empty journal, a confirmed purchase from the completed plan opens Dashboard with your first quest after the plan is saved. The prompt appears in Quick Log on the setup day. One non-consumable **Lifetime Access** in-app purchase (`inflection_lifetime_v3`) is required to save your journey and use the core protocol, with no trial, free protocol tier, subscription or recurring charge. The US price is **US$14.99 once**, with Apple's localized price shown before purchase. Lifetime access includes daily quests, synthesis, unlimited projects and full saved history. Keep history-retention claims scoped to the current native behavior, not older Expo versions. Complete native **journey** export includes journal collections, the saved first-day reflection prompt and an embedded avatar when present; it excludes separate purchase, historical preview/usage and reminder preferences. Export and recovery of existing data remain available without purchase as data-protection utilities, not a free protocol tier. Historical preview and usage records remain preserved. See [the current payment-model change](PAYMENT-MODEL-20260930.md); prior audit reports describe the earlier model.

The guided reset moves through eight morning prompts, daytime pattern check-ins and an evening plan the user reviews before choosing **Create my plan**. It uses the user's own writing and does not require Apple Intelligence. Build 27 supports iOS 27 and iPadOS 27 or later.

The hero shows Dashboard, the reset section shows a saved guided plan, and the four-screen iPhone gallery follows Dashboard, Quests, Synthesis and Identity. A second gallery shows native iPad layouts. These are genuine simulator captures from the frozen uploaded build 11 source with fictional sample data and scripted test-only access. They do not establish execution of the Apple-distributed binary, physical-device behavior, real purchases or AI generation. Original PNGs and lossless WebP alternatives are linked at full size; no crops, resizing, retouching or generated UI are used. See `screenshot-provenance-20261021.json` for exact source, device and asset hashes. The October 5 and September captures and their manifests remain historical. The seven current PNGs total 2,396,186 bytes; lossless WebP totals 883,932 bytes (63.1% less). Decoded RGBA pixels match every original.

### iPhone Duo Quests and Synthesis promo

The Duo section adds the reviewed 10-second Quests/Synthesis film and two genuine unfolded **2026.10.22 (13)** simulator captures. Native video controls start playback only on request; `preload="none"` avoids downloading the film on page load. The silent film uses separate simulator stills composited into folding footage and is labeled and credited accordingly. It does not demonstrate Inflection Point running continuously on a physical device or prove folding, caret or draft continuity. The current four tabs and lifetime-only policy are unchanged.

Build 13 was approved for external TestFlight. The FAQ explains that open Quests and Synthesis drafts stay in memory until saved and can be lost on termination. Build 12 guided-reset captures and their original provenance remain intact below the new preview; build 11 iPhone/iPad captures remain unchanged. See `promo-provenance-20261022-build13.json` for media hashes, version and capture scope. Full source-footage provenance and the local creative-review record remain in the owner's release artifacts; no reuse license or endorsement is asserted by this page.

Media inspection and browser preview checks are separate from app tests, physical-device QA and verified commerce.

The optional daily AI debrief uses Apple’s on-device Foundation Models on eligible, enabled, supported and model-ready iPhones and iPads, with Quick Log as its fallback and no cloud debrief fallback. Optional avatars open Apple’s system Image Playground after agreement to share selected active traits, optional name and up to two vision descriptions. The app offers only Illustration, Animation and Sketch styles, with no external-provider style and no source photo supplied. Apple controls processing and system usage limits. On iOS 27 and iPadOS 27, image generation uses Apple’s Private Cloud Compute and requires internet access. Photo/camera alternatives remain. Do not describe avatars as offline or unlimited or imply all supported devices have AI features. Screenshots do not exercise or establish system image generation.

TestFlight purchase tests use Apple’s sandbox, are free of charge, and do not carry over as production App Store purchases. Existing eligible lifetime ownership and preserved historical paid grants remain separate. The public release has a free download and US$14.99 one-time lifetime in-app purchase, with no trial, free protocol tier or subscription. This website does not change app access, products or prices.

The policy effective date is October 23, 2026. The revised disclosures were first prepared November 20, 2026 for 2026.11.16 and updated November 23, 2026 for 2026.11.20, adding that native import keeps a local copy of the replaced journal, that starting a new journal from recovery archives the unreadable journal and its backup, and that Reset all data removes those archives. These additions need the owner's review before publication. At publication, record the actual updated date. The November 6 disclosures from the public pages are preserved in the archives. The current pages distinguish 2026.11.20 from 2026.11.5. They retain the October 21 disclosures of bounded local reliability counters, optional usage counts (off by default), MetricKit diagnostic report categories without raw payloads, explicit report preview/sharing and local review-request timing. Apple’s separate TestFlight crash/usage reporting is disclosed independently. Recovery retains open editor drafts in memory for an explicit save retry; no survival across app termination is promised. Prior policies are archived without changing their substantive text.

## Files and local preview

- `index.html`, `styles.css`: landing page, guided reset, six-step protocol, access and FAQ.
- `privacy.html`, `terms.html`, `legal.css`: first-day plan release scope and shared presentation.
- `privacy-2026-11-06.html`, `terms-2026-11-06.html`, `privacy-2026-10-21.html`, `terms-2026-10-21.html`, `privacy-2026-10-05.html`, `terms-2026-10-05.html`, `privacy-2026-09-30.html`, `terms-2026-09-30.html`, `privacy-2026-04-26.html`, `terms-2026-04-26.html`: previous policies, marked archival and excluded from indexing.
- `404.html`: branded missing-page navigation with external CSS.
- `images/`: app captures and versioned branding assets. Current November 23 icons derive from the Build 27 native 1024×1024 icon (curve with inflection-point dot): 32×32 favicon, 128×128 brand and 180×180 touch icon. The social card remains 1200×630. Preserve earlier assets as historical files; see [November 23 icon provenance](BRANDING-20261123.md) and [October 5 icon provenance](BRANDING-20261005.md).
- `videos/`: the reviewed build 13 Duo promo, served from the same origin without an external player or tracking script.
- `_design/social-card.html`: editable source for the current social card, using bundled fonts and the versioned native icon. Render locally at 1200×630 after fonts and images finish loading. The underscore-prefixed source directory is excluded by the current GitHub Pages/Jekyll build.
- `fonts/`: self-hosted Manrope and Barlow Condensed, with their SIL Open Font License files. Retain those notices.
- `robots.txt`, `sitemap.xml`, `CNAME`: indexing and GitHub Pages configuration.

From this directory:

```sh
python3 -m http.server 8766 --bind 127.0.0.1
```

Open `http://127.0.0.1:8766/`. No dependency installation is needed.

## Audit and legal boundaries

The [September 30 audit](WEBSITE-AUDIT-20260930.md) is historical. [Audit follow-ups](AUDIT-FOLLOWUPS-20260930.md) record that round of changes and prerequisites. The [October 5 alignment](VERSION-ALIGNMENT-20261005.md) records historical website fixes; its source-linked evidence is in `/Users/nick/Documents/InflectionPoint-Releases/WebsiteAlignment-20261005`. Earlier evidence remains in `/Users/nick/Documents/InflectionPoint-Releases/WebsiteAudit-20260930`, `WebsiteAuditFollowup-20260930` and `WebsiteNativeScreens-20260930`; those records retain their original source/version scope. Local scores do not establish new live scores.

Current legal copy corrects known behavior claims and distinguishes earlier Expo versions, native RevenueCat betas and the current StoreKit release. It separates on-device daily debriefs from Apple-controlled Image Playground avatars and historical Rork requests, and covers conditional legacy analytics, platform backups, local photos, partial legacy export, native history/reset/recovery and historical grants. Toolkit-specific retention, training, human review, deletion and downstream processing remain unverified for historical Rork avatar requests and online debriefs; moving the maintained avatar path does not delete those records or resolve their processing facts. The two April 26 archives preserve 63 non-title substantive items, with two titles intentionally identifying them as previous policies. [Draft policy PR #1](https://github.com/nicholasrae/inflection-point-site/pull/1) remains separate; review its overlap before any merge.

## Security metadata maintenance

All twelve HTML pages place `no-referrer` and CSP metadata immediately after charset. CSP permits same-origin CSS/images/fonts and blocks connections, forms, frames, objects and base-URL changes. The homepage additionally permits same-origin video via `media-src 'self'`. Eleven pages prohibit scripts; the homepage permits only the exact hashes of its SoftwareApplication and FAQPage JSON-LD blocks. No inline style exception or external runtime script is needed.

The homepage uses `styles.css?v=20261202-image-sizing`; the 404 page retains its existing cache token because its presentation is unchanged. Legal pages retain `legal.css?v=20260930-native` because that stylesheet is unchanged. Advance the homepage query token when its styles change so returning visitors request the current CSS; retain the correct `styles.css` or `legal.css` file for each page. Resource checks should resolve the URL pathname independently of its query string.

Changing a JSON-LD block, including its whitespace, requires replacing its digest in the homepage `script-src` directive. Calculate both digests from the exact block bodies:

```sh
python3 - <<'PY'
import base64, hashlib, re
from pathlib import Path
html = Path('index.html').read_bytes()
blocks = re.findall(rb'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script\s*>', html, re.S | re.I)
if len(blocks) != 2:
    raise SystemExit('Expected two JSON-LD blocks; review script inventory.')
for block in blocks:
    print('sha256-' + base64.b64encode(hashlib.sha256(block).digest()).decode())
PY
```

Review any new script/resource before weakening CSP. Meta CSP cannot replace response-header protection. HSTS, `frame-ancestors`/X-Frame-Options, `nosniff` and Permissions-Policy remain host-capability constraints; another host's `_headers` file will not configure GitHub Pages. No hosting/DNS migration is part of this work. Retain bundled font OFL notices.

## Verification checklist

Before and after deployment:

1. Review product/version scope, native screenshot provenance and dimensions, eager hero/lazy gallery loading, transferred asset bytes, CSP hash/order, local assets/fragment links, archive notices, font licenses, keyboard focus, mobile layout, FAQ and reduced motion.
2. Review the diff before committing/pushing the intended work to `main`; this publishes through GitHub Pages.
3. Wait for the Pages deployment, then fetch fresh public content and confirm the expected source/assets are served.
4. Verify the root, both current policies, all eight archives, robots/sitemap, social card/fonts/icons and a genuinely missing route. Recheck intended-resource/CSP behavior, mobile layout/accessibility and performance against the deployed site. A direct local `404.html` response does not prove the production host's missing-route status.

Safari WebDriver authorization, genuine VoiceOver interaction and real iPhone testing remain separate coverage. Do not claim those checks, field performance or WCAG certification without evidence. Email links should be inspected without sending a message during QA.

Public URLs:

- `https://inflectionpoint.me/`
- `https://inflectionpoint.me/privacy.html`
- `https://inflectionpoint.me/terms.html`
- `https://inflectionpoint.me/robots.txt`
- `https://inflectionpoint.me/sitemap.xml`
