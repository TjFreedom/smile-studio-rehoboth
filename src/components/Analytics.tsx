'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { enableClickToCall } from '@/config/practice'
import { CONSENT_STORAGE_KEY, ConsentBanner, GRANTED } from '@/components/ConsentBanner'

/**
 * ANALYTICS
 * =========
 * Google Tag Manager, loaded only when a container ID is configured.
 *
 * Consent: Google Consent Mode v2 is initialised in *denied* state before GTM
 * loads, so no advertising or analytics storage is written until the visitor
 * grants it. The visitor grants or declines it through `ConsentBanner.tsx`,
 * and a stored choice is restored in the first inline script below, before
 * any tag loads. `docs/ANALYTICS-PLAN.md` documents the event schema.
 *
 * `click_to_call` fires from every `tel:` link on the site (header, footer,
 * mobile bar, /request-appointment, and the /visit landing page). It is
 * dropped while `enableClickToCall` is false, which is the state the site was
 * in before it had a real phone number. It is an analytics event only: it is
 * not reported to Google Ads as a conversion.
 *
 * Opinly's pixel loads alongside the Google tags when a key is configured. See
 * the note on OPINLY_PIXEL_KEY for how it differs from them on consent.
 */

/** Standard Opinly events. Narrow on purpose: this site sells nothing, so
 *  `purchase` is not among them and `generate_lead` is the conversion that
 *  matters. */
type OpinlyEvent = 'generate_lead' | 'sign_up' | 'search'

declare global {
  interface Window {
    opinly?: {
      track: (name: string, props?: Record<string, unknown>) => void
      identify: (traits: Record<string, unknown>) => void
      anonId?: string
    }
  }
}

/**
 * Report a conversion to Opinly. Safe to call before the pixel has loaded, or
 * when it is not configured at all: it does nothing, so submitting a form never
 * depends on an analytics script being present.
 *
 * Deliberately takes NO email address. The only emails on this site are typed
 * into lead forms by prospective patients, and forwarding those to an analytics
 * vendor is a decision for the practice and its counsel, not a default.
 * `identify()` is likewise never called: there is no sign-in on this site, so
 * there is no authenticated user to identify.
 */
export function trackLead(event: OpinlyEvent, props?: Record<string, unknown>) {
  try {
    window.opinly?.track(event, props)
  } catch {
    // An analytics failure must never surface to a patient mid-form.
  }
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID
/** Google Ads tag (AW-...). Conversions are URL-based, so config alone is enough. */
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID

/**
 * Opinly web analytics. Public, write-only key, so it is safe in client code
 * and carries the NEXT_PUBLIC_ prefix by design rather than by accident.
 *
 * NOTE FOR THE PRIVACY REVIEW: unlike GTM and Clarity, this pixel is NOT
 * governed by Google Consent Mode. It writes an anonymous id to localStorage
 * as soon as it loads. The Privacy Policy approved on 2026-10-21 says
 * "Analytics and advertising storage default to denied and are only enabled
 * with your consent", which this does not currently satisfy. The practice
 * chose to ship it and send the policy delta back to counsel. If the answer
 * comes back no, unset this one env var: the pixel, its CSP hosts and the lead
 * event all disappear together.
 */
const OPINLY_PIXEL_KEY = process.env.NEXT_PUBLIC_OPINLY_PIXEL_KEY

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Push a named event with optional parameters. Safe before any tag loads.
 *
 * GTM reads plain `{event, ...}` objects from the dataLayer. gtag.js does not:
 * it only understands `gtag('event', name, params)` calls, so when GA4 is
 * loaded directly the event goes through `gtag` instead.
 */
export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return
  if (!GTM_ID && GA4_ID && typeof window.gtag === 'function') {
    window.gtag('event', event, params)
    return
  }
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
}

export function Analytics() {
  /**
   * Delegated click tracking.
   * Any element carrying `data-event="name"` reports that event. One listener
   * for the whole document beats a handler per button, and it keeps analytics
   * concerns out of the presentational components.
   */
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-event]')
      if (!target) return

      const name = target.dataset.event
      if (!name) return

      // Guard: never emit a call event while no phone number is configured.
      if (name === 'click_to_call' && !enableClickToCall) return

      trackEvent(name, {
        link_text: target.textContent?.trim().slice(0, 100),
        link_url: target.getAttribute('href') ?? undefined,
      })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Opinly is deliberately part of this test. It is an independent provider,
  // so the component must still render when it is the only one configured.
  // Without it in the guard the pixel loads on production purely by accident,
  // because GA4 and Clarity happen to be set there, and silently does nothing
  // anywhere they are not.
  if (!GTM_ID && !GA4_ID && !CLARITY_ID && !OPINLY_PIXEL_KEY && !ADS_ID) return null

  return (
    <>
      {/* Consent defaults. Must execute before any tag that reads consent.
          beforeInteractive is permitted in the App Router root layout, which is
          the only place this component is rendered (src/app/layout.tsx). */}
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script id="consent-default" strategy="beforeInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{
  ad_storage:'denied',
  ad_user_data:'denied',
  ad_personalization:'denied',
  analytics_storage:'denied',
  functionality_storage:'granted',
  security_storage:'granted',
  wait_for_update: 500
});
gtag('set','ads_data_redaction', true);
gtag('set','url_passthrough', true);
try{
  if(localStorage.getItem('${CONSENT_STORAGE_KEY}')==='granted'){
    gtag('consent','update',${JSON.stringify(GRANTED)});
  }
}catch(e){}
        `}
      </Script>

      {GTM_ID ? (
        <Script id="gtm" strategy="afterInteractive">
          {`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>
      ) : null}

      {/* Direct gtag.js, used only when there is no GTM container to manage
          it. One loader serves both GA4 and the Google Ads tag; each gets its
          own config call. Loads after the consent defaults above, so the
          first hit already carries the denied consent state. */}
      {!GTM_ID && (GA4_ID || ADS_ID) ? (
        <>
          <Script
            id="ga4-loader"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID || ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-config" strategy="afterInteractive">
            {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${GA4_ID ? `gtag('config', '${GA4_ID}');` : ''}
${ADS_ID ? `gtag('config', '${ADS_ID}');` : ''}
            `}
          </Script>
        </>
      ) : null}

      {/* Microsoft Clarity session recordings and heatmaps. Rendered into the
          server HTML (beforeInteractive) so Clarity's installation check, which
          reads the page source, can find the snippet. It still runs after the
          consent defaults above, and Clarity reads Google Consent Mode when
          that option is enabled in the Clarity project settings.

          The element id must NOT be "clarity". Browsers expose every element
          with an id as a property on `window`, so a script tag with
          id="clarity" makes `window.clarity` an HTMLScriptElement, the snippet's
          `c[a] = c[a] || function...` keeps it, and Clarity's tag then throws
          "a[c] is not a function" and never starts. */}
      {CLARITY_ID ? (
        // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
        <Script id="ms-clarity-loader" strategy="beforeInteractive">
          {`
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");
          `}
        </Script>
      ) : null}

      {/* Opinly pixel. afterInteractive, so it never competes with first paint.
          The key is public and write-only; `data-key` is how the script reads
          it, per Opinly's loader. The pixel posts to https://static.opinly.ai
          /track, which is why that host is in connect-src as well as
          script-src in next.config.mjs. */}
      {OPINLY_PIXEL_KEY ? (
        <Script
          id="opinly-pixel"
          strategy="afterInteractive"
          src="https://static.opinly.ai/p.js"
          data-key={OPINLY_PIXEL_KEY}
        />
      ) : null}

      {/* Asks once, then stays out of the way. Renders nothing unless a tag
          governed by Consent Mode is configured. */}
      <ConsentBanner />
    </>
  )
}
