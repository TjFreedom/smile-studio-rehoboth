import { practiceName } from '@/config/practice'

/**
 * CONSENT CONFIGURATION
 * =====================
 * Builds the settings for the shared Freedom Dental Health consent module,
 * `public/fdh-consent.js`. That file is an unchanged copy of the group's master
 * and is the only thing on this site allowed to load an analytics, advertising
 * or session-recording tool. Do not edit the copy: change the master and
 * re-copy it, so every practice site behaves the same way.
 *
 * The rule the module enforces (Google calls it Consent Mode "basic"):
 *
 *   Before a visitor chooses   nothing is requested from Google, Microsoft
 *                              Clarity or Opinly, and none of them can set a
 *                              cookie or write to browser storage.
 *   Analytics accepted         Google Analytics, Clarity and the Opinly pixel
 *                              load.
 *   Advertising accepted       the Google Ads tag is configured.
 *   Global Privacy Control     counts as an opt-out: advertising cannot be
 *                              switched on and Clarity never loads, even after
 *                              "Accept all".
 *
 * Every id comes from a NEXT_PUBLIC_ variable, so a preview build without them
 * loads no tool, shows no banner and renders no "Your Privacy Choices" control.
 */

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID
const OPINLY_PIXEL_KEY = process.env.NEXT_PUBLIC_OPINLY_PIXEL_KEY
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

/** Names shown to the visitor. A category with no provider is not offered. */
const analyticsVendors = [
  GA4_ID ? 'Google Analytics' : null,
  CLARITY_ID ? 'Microsoft Clarity' : null,
  OPINLY_PIXEL_KEY ? 'Opinly' : null,
].filter((v): v is string => v !== null)

/**
 * Meta is an ADVERTISING vendor, not an analytics one. It is a conversion and
 * audience tool for Facebook and Instagram ads, so it belongs in the category a
 * visitor can refuse without losing the site's own measurement, and it must not
 * load for anyone whose browser sends Global Privacy Control.
 */
const advertisingVendors = [
  ADS_ID ? 'Google Ads' : null,
  META_PIXEL_ID ? 'Meta (Facebook and Instagram)' : null,
].filter((v): v is string => v !== null)

/** True when this build has a tool that needs the visitor's consent. */
export const consentManaged = analyticsVendors.length > 0 || advertisingVendors.length > 0

/** Where the module posts each choice. See netlify/functions/consent-log.mjs. */
export const CONSENT_LOG_ENDPOINT = '/.netlify/functions/consent-log'

const config = {
  siteName: practiceName,
  // Harbor Navy, the brand primary. White text on it is 14:1.
  accent: '#0b2859',
  privacyUrl: '/privacy-policy',
  google: {
    analytics: GA4_ID ? [GA4_ID] : [],
    ads: ADS_ID ? [ADS_ID] : [],
    // The practice runs no remarketing (docs/ANALYTICS-PLAN.md §1). The Ads tag
    // is here to count conversions, so it is told not to build ad audiences
    // even when a visitor accepts advertising.
    config: ADS_ID ? { [ADS_ID]: { allow_ad_personalization_signals: false } } : {},
  },
  ...(CLARITY_ID ? { clarity: CLARITY_ID } : {}),
  // Opinly's pixel reads its key from `data-key` and posts to the origin it
  // was served from, which is why static.opinly.ai is in both script-src and
  // connect-src in next.config.mjs.
  scripts: [
    ...(OPINLY_PIXEL_KEY
      ? [
          {
            category: 'analytics',
            src: 'https://static.opinly.ai/p.js',
            attrs: { 'data-key': OPINLY_PIXEL_KEY },
          },
        ]
      : []),
    // fbevents.js only. The pixel is initialised by MetaPixel.tsx on the
    // `fdh:consent` event, because init takes an id argument a script tag
    // cannot carry, and the module's onGrant hooks are functions that cannot
    // survive the JSON round trip into FDH_CONSENT_CONFIG.
    ...(META_PIXEL_ID
      ? [{ category: 'advertising', src: 'https://connect.facebook.net/en_US/fbevents.js' }]
      : []),
  ],
  vendors: { analytics: analyticsVendors, advertising: advertisingVendors },
  logEndpoint: CONSENT_LOG_ENDPOINT,
}

/**
 * The inline script that hands the settings to the module. It must run before
 * `/fdh-consent.js`. `<` is escaped so no value can close the script element.
 */
export const consentConfigScript = `window.FDH_CONSENT_CONFIG=${JSON.stringify(config).replace(
  /</g,
  '\\u003c',
)};`
