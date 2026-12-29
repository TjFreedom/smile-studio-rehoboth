# Analytics, Tracking, and Consent Plan

Event tracking is in `src/components/Analytics.tsx`. The tools themselves are
loaded by the consent module, `public/fdh-consent.js`, from the settings in
`src/lib/consent.ts`. Nothing loads unless `NEXT_PUBLIC_GA4_ID`,
`NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_CLARITY_ID` or
`NEXT_PUBLIC_OPINLY_PIXEL_KEY` is set, and nothing loads before the visitor
accepts. gtag.js is loaded directly and custom events go through
`gtag('event', …)`. `NEXT_PUBLIC_GTM_ID` is no longer read (see below).

---

## 1. Consent posture

**Changed 2026-12-29.** The site now follows the Freedom Dental Health group
standard, the same on every practice site:

- **Before a visitor chooses, nothing is requested** from Google, Microsoft
  Clarity or Opinly, and none of them can set a cookie or write to browser
  storage. This is Google Consent Mode v2 in *basic* mode: gtag.js itself is
  not loaded until consent. There are no cookieless pings.
- The banner offers **Accept all** and **Reject all** with identical styling,
  and **Choose**, which opens the two categories separately:
  - **Analytics**: Google Analytics (`NEXT_PUBLIC_GA4_ID`), Microsoft Clarity
    (`NEXT_PUBLIC_CLARITY_ID`) and the Opinly pixel
    (`NEXT_PUBLIC_OPINLY_PIXEL_KEY`).
  - **Advertising**: the Google Ads tag (`NEXT_PUBLIC_GOOGLE_ADS_ID`).
- **Global Privacy Control is an opt-out.** A browser that sends it cannot
  switch advertising on, and Clarity never loads for it, even after
  "Accept all".
- **"Your Privacy Choices"** is in both footers and on `/visit/thank-you`, so
  it is on every page. It reopens the preferences. Withdrawing clears the
  tracking cookies, removes Opinly's and Clarity's identifiers from web storage,
  and reloads the page so nothing that was already running carries on.
- The choice is kept for 12 months in localStorage under `fdh_consent`. An
  answer given to the earlier banner (`ssr-consent`) is not carried over: that
  banner asked one combined question and did not mention session recording, so
  every visitor is asked again.
- Each choice is recorded by `netlify/functions/consent-log.mjs` in the
  Netlify Blobs store `consent-log`: a random id kept in the visitor's own
  browser, the choice, whether Global Privacy Control was on, the page, the
  banner version and the time. No IP address and no name.
- The banner and the footer control render only when one of the four ids
  above is set, so previews without them never show either.

**The module is a copy.** `public/fdh-consent.js` and
`netlify/functions/consent-log.mjs` are unchanged copies of the group's master
files. Do not edit them here. A change is made in the master and re-copied to
every site.

**What this replaced.** From 2026-11-30 the site had its own banner
(`ConsentBanner.tsx`, now removed) on top of Consent Mode in *advanced* mode:
gtag.js, Clarity and the Opinly pixel loaded for every visitor, and Google was
sent cookieless pings while consent was denied. That is what the group standard
rules out.

**Remarketing stays off.** The module grants `ad_personalization` together
with the other advertising signals. This site runs no remarketing, so
`src/lib/consent.ts` configures the Ads tag with
`allow_ad_personalization_signals: false`. If remarketing is ever wanted, that
is a separate decision: remove that setting.

**Events follow the analytics choice.** `trackEvent` holds an event in memory
until analytics is accepted and sends it then, if that happens on the same
page. Without analytics consent an event is never put on the dataLayer, so a
visitor who accepts advertising only does not have site events sent to the
Google Ads tag.

**Why there is no Tag Manager option.** `NEXT_PUBLIC_GTM_ID` used to swap the
direct Google tag for a GTM container. A container decides for itself what to
load, and the banner cannot see into it, so the site could no longer promise
that advertising tags stay off for a visitor who accepted analytics only. The
variable is ignored. Adding GTM back means auditing the container against the
two categories first.

**A Content-Security-Policy fix found on the way.** When a visitor accepts
advertising as well as analytics, Google Analytics reports to
`analytics.google.com` and `stats.g.doubleclick.net` instead of
`www.google-analytics.com`. Neither was in `connect-src`. In the 2026-12-29
consent tests every Analytics hit after "Accept all" was blocked by the site's
own policy. The first banner (2026-11-30) granted the same signals on Accept,
so GA4 very likely lost those visitors on the live site too; that was not
checked against production. Both hosts were added to `next.config.mjs` on
2026-12-29.

**What it costs in measurement.** Google Analytics, Clarity, Opinly and Google
Ads now see only visitors who accept. Visitors who decline or never answer are
not measured at all, where before they were counted without cookies. The CRM
and Netlify Forms remain the true lead count, and the landing form still passes
`gclid` and `utm_*` to the CRM whatever the visitor chose (see 1b).

## 1b. Paid-traffic landing page events

`/visit` emits `appointment_request_form_start`, `appointment_request_form_submit`,
`landing_cta_click`, and `landing_sticky_cta_click`.

**Google Ads conversion (set up 2026-10-22).** The Ads account (130-819-0739)
has a conversion action named **Landing page appointment request**, category
Submit lead form, primary, counted once per click, data-driven attribution. It
is URL-based: a page load whose URL starts with
`www.rehobothsmiles.com/visit/thank-you`. The Google Ads tag `AW-18529325871`
is loaded by the consent module from `NEXT_PUBLIC_GOOGLE_ADS_ID` (production only),
through the same gtag.js loader as GA4, once a visitor accepts advertising. The landing form redirects with a
full page load, not the client router, because URL-based conversions only count
real page loads. The lead's `gclid` and `utm_*` values also reach the CRM, so
offline conversion matching is possible later.

**Phone calls (`click_to_call`, added 2026-11-30).** `/visit` shows the practice
number in its header, under the form, and in its footer. Each is a `tel:` link
that emits `click_to_call`, which reaches GA4 with `link_text` and `link_url`.
It measures a tap on the number, not a completed call.

It started the day as an analytics event only. Later on 2026-11-30 TJ Hammer
chose to count it in Google Ads, because about 80% of the campaign's clicks are
on phones and calls would otherwise be invisible there. Nothing changed in the
site code. The setup lives in Google's tools:

- GA4 property 554701744 (Rehoboth Smiles): `click_to_call` is registered as a
  key event, counted once per session, no default value.
- Google Ads account 130-819-0739: conversion action **Website phone tap
  (click_to_call)** (ID 7924322833), imported from that GA4 key event, category
  Phone call lead, primary, counted once per click, no value.

So the campaign now counts two website actions: the form's thank-you page and a
tap on the phone number. Like the form conversion, a tap is only attributed for
visitors who accept cookies. Do not rename the `click_to_call` event without
updating the GA4 key event and the Google Ads import, or the conversion goes
quiet. To stop counting taps, set the Google Ads action to secondary; no deploy
is needed.

**Keyword tagging (added 2026-11-30).** The campaign has a Final URL suffix:
`utm_source=google&utm_medium=cpc&utm_campaign=rehoboth_search_new_patients&utm_term={keyword}&utm_content={creative}`.
The landing form already passes `utm_*` through, so each Google Ads request now
records the keyword that produced it, whatever the visitor chose on the banner.

## 2. Event implementation

A single delegated `click` listener reads `data-event="…"` from any element.
One listener for the whole document, and no analytics concerns inside
presentational components.

```tsx
<Button href={directionsUrl} event="directions_click">Get Directions</Button>
```

Form events fire from the submission hook: `*_form_start` on first interaction,
`*_form_submit` on a successful response.

## 3. Pre-opening events (live now)

| Event | Fires when | Where |
|---|---|---|
| `opening_list_form_start` | First focus in the opening-list form | Home §12, `/opening-list` |
| `opening_list_form_submit` | Successful submission | Same |
| `general_inquiry_form_start` | First focus in the inquiry form | `/contact` |
| `general_inquiry_form_submit` | Successful submission | Same |
| `email_click` | Any mailto link | Header, footer, mobile bar, contact, CTA bands |
| `directions_click` | Directions or map link | Home §10, contact, directions, mobile bar |
| `planned_service_click` | Service card or related-service link | Home §6, `/services`, service sidebars |
| `construction_update_view` | Construction updates link | Home §7, `/our-new-office` |
| `freedom_dental_health_click` | Outbound link to the parent organisation | Home §9, footer, about |
| `click_to_call` | Tap on any phone link | Header, footer, mobile bar, `/request-appointment`, `/visit` |

`click_to_call` has been live since the phone number was published. The handler
keeps an explicit guard: if `enableClickToCall` is false the event is dropped
even if something tries to fire it.

## 4. Post-opening events (prepared, dormant)

Register these in GTM at the opening transition, not before:

`appointment_form_start`, `appointment_form_submit`, `click_schedule`,
`click_patient_forms`, `click_pay_online`, `click_insurance`,
`click_provider_profile`, `emergency_call_click`.

## 5. GA4 conversion configuration

Mark as key events **in this order of value**:

1. `opening_list_form_submit` — the primary conversion
2. `general_inquiry_form_submit`
3. `email_click`
4. `directions_click`

Do not mark `planned_service_click` or `construction_update_view` as
conversions. They are engagement signals; treating them as conversions inflates
the numbers and hides whether the list is actually growing.

**Also track the thank-you pageviews** (`/thank-you/opening-list`,
`/thank-you/inquiry`) as a cross-check against the event counts. If the two
disagree, something is wrong with the event layer.

## 6. Platforms to configure

| Platform | Status | Notes |
|---|---|---|
| Google Analytics 4 | **Live** | `G-BMGTYZL0KJ`, set as `NEXT_PUBLIC_GA4_ID` on the production context only (2026-09-17). Loaded directly via gtag.js, after a visitor accepts analytics. |
| Google Tag Manager | Not used | `NEXT_PUBLIC_GTM_ID` is no longer read (2026-12-29). See §1. |
| Google Search Console | **Required at launch** | Verify the `www` property, submit the sitemap. |
| Google Ads | **Live** | `AW-18529325871`, production only (2026-10-22). See 1b. Loaded only for visitors who accept advertising, so conversions are only counted for them. |
| Meta Pixel | Not yet | Requires approval, and a consent decision. |
| Microsoft Clarity | **Live** | Project `ypyhcnujep`, set as `NEXT_PUBLIC_CLARITY_ID` on the production context only (2026-09-29). Loaded only after a visitor accepts analytics, and never for a browser sending Global Privacy Control. |
| Consent Mode v2 | **Implemented** | Basic mode (2026-12-29): no Google tag loads until the visitor accepts in the privacy choices banner. See §1. |

## 7. UTM conventions

Use consistently so pre-opening spend is attributable:

```
utm_source   = google | facebook | instagram | email | print | signage | partner
utm_medium   = cpc | organic_social | email | qr | referral
utm_campaign = preopening-2026 | opening-announcement | provider-intro | construction-update
utm_content  = <asset identifier, e.g. rack-card-a>
```

**Exterior signage and print should carry a QR code with
`?utm_source=signage&utm_medium=qr&utm_campaign=preopening-2026`.** For a
practice with construction hoarding on a well-travelled road, that is likely to
be a meaningful acquisition channel and it is otherwise invisible.

## 8. What to watch before opening

The single number that matters is **opening-list growth rate**, segmented by
source. Supporting metrics:

- Opening-list conversion rate by landing page (home vs `/opening-list` vs a service page).
- Service-interest distribution from the form. This is genuine market research: it tells clinical leadership what this catchment is actually asking for before the service list is locked.
- ZIP code distribution, to sanity-check the assumed service area.
- `/our-new-office/construction-updates` return visits, as an engagement proxy.
- Emergency-page traffic. High volume before opening is a strong signal that emergency care should be prioritised on day one.

## 9. Privacy

- No personal data in URL parameters or query strings.
- Form submissions post to first-party API routes; nothing is sent to a third party from the browser.
- No analytics, advertising or session-recording tool is requested before the visitor accepts it. See §1.
- The mailer logs provider status codes only, never response bodies, because those can echo a visitor's contact details.
- The interactive map loads only on an explicit click, so Google sets no cookies until the visitor asks for it.
- IP addresses are used transiently for rate limiting and are not persisted.
