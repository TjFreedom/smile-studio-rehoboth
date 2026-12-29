# Smile Studio of Rehoboth — Website

Production website for **Smile Studio of Rehoboth Dentistry**, a dental practice
under construction at 19411 Plantation Road, Rehoboth Beach, Delaware.
A Freedom Dental Health Practice.

The site runs in **pre-opening mode**. The physical office is under
construction; the website is complete, polished, and publicly presentable.

---

## Quick start

```bash
npm install
cp .env.example .env.local     # fill in what you need
npm run dev                    # http://localhost:3000
```

```bash
npm run build                  # production build
npm run start                  # serve the production build
npm run typecheck              # tsc --noEmit
npm run lint
```

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Language | TypeScript, `strict` + `noUncheckedIndexedAccess` |
| Styling | Plain CSS with design tokens. No utility framework, no page builder. |
| Fonts | Cormorant Garamond + Montserrat, self-hosted via `next/font` |
| Validation | zod, **server-side only** |
| Lead capture | Netlify Forms, with a `submission-created` function that posts each lead to the Freedom Dental Health CRM, plus an optional Resend email notification behind a swappable adapter |
| Rendering | Every page prerendered as static HTML. Two dynamic API routes. |

50 routes, 42 indexable. Zero runtime dependencies beyond React, Next, and zod.

---

## The one file that matters

**`src/config/practice.ts`** is the single source of truth for every practice
fact: name, address, email, phone, opening status, hours, feature flags, and CTA
labels. Nothing is duplicated in a component or a page.

Changing `openingStatus` from `'under-construction'` to `'open'` switches the
entire site: CTA labels, the mobile action bar, the header phone slot, hours
labelling, and structured data all follow. See
`docs/OPENING-TRANSITION-CHECKLIST.md`.

**If you find yourself typing the address, the email, or the opening window into
a component, import it from there instead.**

## Project structure

```
src/
├── config/practice.ts        ← single source of truth
├── content/                  ← editable content, no CMS required
│   ├── navigation.ts         nav, footer, legal links
│   ├── services.ts           7 categories, three-tier confirmation model
│   ├── faqs.ts               opening, new patient, affiliation
│   ├── construction.ts       milestone timeline + dated update feed
│   └── blog.ts               posts
├── lib/
│   ├── seo.ts                metadata + indexing gate
│   ├── schema.ts             JSON-LD, with pre-opening omission rules
│   ├── forms.ts              zod schemas (server only)
│   ├── form-options.ts       option lists (safe for the client)
│   ├── mailer.ts             Resend adapter
│   └── rate-limit.ts         in-memory limiter — see the launch checklist
├── components/               Ui, Blocks, Chrome, Header, Forms, ProsePage, Icons, Logo, Analytics
└── app/                      routes, globals.css, components.css
docs/                         all strategy and operational documentation
public/logos/                 all approved logo variants
```

## Content editing without a CMS

Content lives in typed modules under `src/content/`. TypeScript catches a
malformed entry at build time rather than at runtime, which is a meaningful
safety property for a healthcare site.

| To change | Edit |
|---|---|
| Any practice fact | `src/config/practice.ts` |
| A service, or confirm one | `src/content/services.ts` (`tier: 'planned'` → `'confirmed'`) |
| Add a construction update | `src/content/construction.ts` |
| Add a blog post | `src/content/blog.ts` |
| An FAQ | `src/content/faqs.ts` |
| Navigation | `src/content/navigation.ts` |
| Paid-ads landing page copy | `src/app/visit/page.tsx` (form fields in `src/components/AppointmentRequestForm.tsx`) |

To move to a hosted CMS later, replace these modules with a fetch layer that
returns the same types. Nothing else changes.

## Pre-opening guarantees enforced in code

These are not editorial conventions; they are structural.

- **No phone number renders anywhere** while `phoneNumber` is null. No number, no phone icon, no `tel:` link, no empty slot where one would sit, and `telephone` is omitted from structured data.
- **Planned hours are never emitted as `openingHours`** in structured data.
- **A date range is never emitted as `openingDate`.** Only a confirmed ISO date is.
- **`Service` schema is emitted only for `confirmed` services**, so the site never tells Google it provides something clinical leadership has not signed off.
- **Unverified coordinates are not emitted as `geo`.**
- **No aggregate rating, review, or price** appears in schema or on the page.
- **Null external links render nothing**, rather than an `href="#"`.
- **`click_to_call` cannot fire** while `enableClickToCall` is false — the analytics handler drops it.
- **Staging cannot be indexed**: without `NEXT_PUBLIC_ALLOW_INDEXING=true` the site sends `noindex` in both the meta tag and the `X-Robots-Tag` header, and serves an empty sitemap.

## Security

- Strict CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`
- The only external script origins are Google's tag host, Microsoft Clarity and Opinly's pixel, each added to the CSP only when its ID is configured at build time
- None of them is requested until the visitor accepts its category in the privacy choices banner. The banner is the group's shared module, `public/fdh-consent.js`, configured in `src/lib/consent.ts`; see `docs/ANALYTICS-PLAN.md` §1
- Server-side validation on every submission; the client's validation is a convenience only
- Honeypot + timing trap, both returning a generic success so bots learn nothing
- Per-IP rate limiting
- Secrets are server-only; nothing sensitive carries `NEXT_PUBLIC_`
- The mailer logs status codes, never response bodies, because those can echo a visitor's contact details

## Documentation

| Document | |
|---|---|
| `docs/ASSUMPTIONS.md` | Every judgement call, including where the build departed from the brief |
| `docs/REQUIRED-BEFORE-OPENING.md` | Master outstanding-information list |
| `docs/SITEMAP-AND-JOURNEYS.md` | Sitemap, user journeys, conversion strategy |
| `docs/SEO-KEYWORD-MAP.md` | Page-to-keyword map, technical SEO |
| `docs/DESIGN-SYSTEM.md` | Visual direction, tokens, components |
| `docs/ANALYTICS-PLAN.md` | Events, consent, UTM conventions |
| `docs/GOOGLE-BUSINESS-PROFILE.md` | GBP readiness and copy |
| `docs/PHOTOGRAPHY-SHOT-LIST.md` | Pre-opening and completed-office shot lists |
| `docs/CONTENT-CALENDAR.md` | 12-month editorial plan |
| `docs/PROVIDER-BIO-TEMPLATE.md` | Team page activation |
| `docs/QA-REPORT.md` | Accessibility, performance, and mobile review results |
| `docs/LAUNCH-CHECKLIST.md` | Pre-launch checklist |
| `docs/OPENING-TRANSITION-CHECKLIST.md` | Pre-opening → open |
| `docs/POST-LAUNCH-OPTIMIZATION.md` | What to do after launch |

## Brand

Built to **Smile Studio of Rehoboth Brand Guidelines v1.0**. Two documented
deviations, both with reasoning, in `docs/ASSUMPTIONS.md`:

1. Mist Gray darkened for text use, because the guide's own value fails the contrast minimum the guide itself commits to.
2. Eyebrow labels set in SemiBold rather than Light, because the guide forbids Light below 16pt and eyebrows render at 12px.

Both should be reconciled into Brand Guide v1.1.

## Deployment

Hosted on **Netlify**, under the Freedom team.

| | |
|---|---|
| Review URL | https://smile-studio-rehoboth.netlify.app |
| Netlify admin | https://app.netlify.com/projects/smile-studio-rehoboth |
| Production domain | `https://www.rehobothsmiles.com` |

### Indexing

`NEXT_PUBLIC_ALLOW_INDEXING=true` is set in the Netlify dashboard for the
**production context only** (since 2026-09-17). Production serves
`index, follow`, the full `sitemap.xml`, and a permissive `robots.txt`.

Deploy previews and branch deploys are pinned to `false` in `netlify.toml`, so
they serve `noindex, nofollow` in both the meta tag and the `X-Robots-Tag`
header, an empty sitemap, and `Disallow: /`. Keep it that way: a preview URL
indexed for the practice's own brand terms would compete with the real domain.

### Redeploying

```bash
netlify deploy --build --prod
```

Or connect the GitHub repo in the Netlify UI for deploy-on-push, which also
gives you Deploy Previews per pull request. Preview and branch deploys are
pinned to `noindex` in `netlify.toml`.

### Environment variables to set in Netlify

| Variable | When | Notes |
|---|---|---|
| `RESEND_API_KEY` | Optional | Adds a direct email notification on top of Netlify Forms. Without it, submissions are still stored in Netlify Forms and delivered by the notifications configured there. The visitor only sees an error if both channels fail. |
| `MAIL_FROM` | With the above | Must be on an SPF/DKIM/DMARC-authenticated domain |
| `MAIL_TO` | With the above | Defaults to `info@rehobothsmiles.com` |
| `CRM_WEBHOOK_SECRET` | Before launch | Authenticates the CRM hand-off. Same value as the DCAD site. Without it the lead stays in Netlify Forms and is not sent to the CRM. |
| `CRM_LOCATION_ID` | Before launch | The CRM's numeric location id for this practice. Must come from the CRM administrator. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set | `true` on the production context only, since 2026-09-17 |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | Previews only | Shows the amber outstanding-content notes for reviewers. Pinned to preview and branch contexts in `netlify.toml`; never set it on production. |
| `NEXT_PUBLIC_GA4_ID` | Set | `G-BMGTYZL0KJ` on the production context only, since 2026-09-17. Loaded after a visitor accepts analytics. |
| `NEXT_PUBLIC_GTM_ID` | Not used | No longer read (2026-12-29). A Tag Manager container cannot be held to the banner's categories from outside, so the Google tag is loaded directly. |
| `NEXT_PUBLIC_CLARITY_ID` | Set | `ypyhcnujep` on the production context only, since 2026-09-29. Microsoft Clarity session recordings. Loaded after a visitor accepts analytics, and never for a browser sending Global Privacy Control. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Set | `AW-18529325871` on the production context only, since 2026-10-22. Powers the URL-based Google Ads conversion on `/visit/thank-you`. Configured after a visitor accepts advertising. |

### Forms and the CRM

Every validated submission is posted server-side to Netlify Forms (form names
`opening-list` and `inquiry`, declared in `public/__forms.html`) and, when
`RESEND_API_KEY` is set, emailed through Resend as well. Netlify Forms is the
system of record: submissions are listed at
https://app.netlify.com/projects/smile-studio-rehoboth/forms, and each form's
**Form notifications** settings there control email alerts.

The CRM hand-off is `netlify/functions/submission-created.ts`. Netlify runs it
on every verified submission and it posts the lead to the Freedom Dental
Health CRM, the same way the DCAD site does. It needs `CRM_WEBHOOK_SECRET` and
`CRM_LOCATION_ID`. See `docs/CONVERSION-AND-FORMS.md` section 5.

## Before you deploy

Read `docs/LAUNCH-CHECKLIST.md`. The domain redirects, indexing, and lead
delivery to the CRM are done. The remaining blocker is legal review of the
four policy pages.
