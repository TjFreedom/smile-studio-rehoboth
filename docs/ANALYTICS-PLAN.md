# Analytics, Tracking, and Consent Plan

Implemented in `src/components/Analytics.tsx`. Nothing loads unless
`NEXT_PUBLIC_GTM_ID` or `NEXT_PUBLIC_GA4_ID` is set. With only the GA4 ID set
(the current production state), gtag.js loads directly and custom events go
through `gtag('event', …)`. With a GTM ID set, GTM loads instead and events
are pushed to the dataLayer for the container to route.

---

## 1. Consent posture

Google Consent Mode v2 initialises **before** GTM, in a denied state:

```js
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500,
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
```

**No advertising or analytics storage is written until the visitor accepts.**
A visitor who declines, or who never answers, is measured with cookieless pings
only, exactly as before.

**Consent banner (added 2026-11-30).** `src/components/ConsentBanner.tsx` asks
once, at the bottom of the page, with Accept and Decline. It was added because
the denied default with no way to change it meant Google Ads could not tie an
appointment request to the ad click behind it: the Rehoboth campaign recorded
540 clicks and one conversion in its first 40 days. With url_passthrough the
click id reached the thank-you URL, but ads_data_redaction strips it from the
ping while ad storage is denied, and the account is too small for Google to
model the gap.

- **Accept** grants `ad_storage`, `ad_user_data` and `analytics_storage`.
- **Decline** leaves everything denied.
- `ad_personalization` is never granted. The site runs no remarketing.
- The choice is stored in localStorage under `ssr-consent` and restored in the
  first inline script in `Analytics.tsx`, before any Google tag loads.
- "Cookie Settings" in both footers reopens the banner. Switching from Accept
  to Decline also removes Google's first-party cookies.
- A browser sending Global Privacy Control is treated as a decline and is not
  shown the banner.
- The banner renders only when a tag governed by Consent Mode is configured, so
  previews without the analytics env vars never show it.

The Privacy Policy already states that Google analytics and advertising storage
"are only enabled with your consent", so the banner implements the approved
wording. Whether a banner is legally *required* is still counsel's question
(see the launch checklist); this one exists for measurement, not because of a
ruling either way.

Expect Google Ads to count conversions only for visitors who accept. The CRM
and Netlify Forms remain the true lead count.

## 1b. Paid-traffic landing page events

`/visit` emits `appointment_request_form_start`, `appointment_request_form_submit`,
`landing_cta_click`, and `landing_sticky_cta_click`.

**Google Ads conversion (set up 2026-10-22).** The Ads account (130-819-0739)
has a conversion action named **Landing page appointment request**, category
Submit lead form, primary, counted once per click, data-driven attribution. It
is URL-based: a page load whose URL starts with
`www.rehobothsmiles.com/visit/thank-you`. The Google Ads tag `AW-18529325871`
is loaded by `Analytics.tsx` from `NEXT_PUBLIC_GOOGLE_ADS_ID` (production only),
alongside GA4 through the same gtag.js loader. The landing form redirects with a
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
| Google Analytics 4 | **Live** | `G-BMGTYZL0KJ`, set as `NEXT_PUBLIC_GA4_ID` on the production context only (2026-09-17). Loaded directly via gtag.js. |
| Google Tag Manager | Prepared | Set `NEXT_PUBLIC_GTM_ID`. If added later, GTM replaces the direct GA4 loader and GA4 should be configured inside the container. |
| Google Search Console | **Required at launch** | Verify the `www` property, submit the sitemap. |
| Google Ads | **Live** | `AW-18529325871`, production only (2026-10-22). See 1b. Conversions are only attributed for visitors who accept cookies. |
| Meta Pixel | Not yet | Requires approval, and a consent decision. |
| Microsoft Clarity | **Live** | Project `ypyhcnujep`, set as `NEXT_PUBLIC_CLARITY_ID` on the production context only (2026-09-29). Enable "Google Consent Mode" in the Clarity project settings so it honours the denied default. |
| Consent Mode v2 | **Implemented** | Denied by default. Granted by the visitor through the consent banner (2026-11-30). |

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
- The mailer logs provider status codes only, never response bodies, because those can echo a visitor's contact details.
- The interactive map loads only on an explicit click, so Google sets no cookies until the visitor asks for it.
- IP addresses are used transiently for rate limiting and are not persisted.
