'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

/**
 * COOKIE CONSENT
 * ==============
 * The consent update that `Analytics.tsx` has been waiting for. Google Consent
 * Mode v2 starts every visit in a denied state. Until this banner existed
 * nothing ever changed that, which kept the site private but also meant Google
 * Ads could not tie an appointment request back to the ad click that produced
 * it: the paid landing page reported almost no conversions however many forms
 * came in.
 *
 * What a visitor's choice does:
 *
 *   Accept   grants `ad_storage`, `ad_user_data` and `analytics_storage`. That
 *            is what conversion measurement and GA4 need.
 *   Decline  leaves everything denied, exactly as before.
 *
 * `ad_personalization` is never granted. The site runs no remarketing, and a
 * dental practice should not start building ad audiences from its visitors as
 * a side effect of fixing conversion counting. If remarketing is ever wanted,
 * that is a separate decision: add the signal to GRANTED and reword the banner.
 *
 * The choice is kept in localStorage. `Analytics.tsx` reads the same key in its
 * first inline script, so a returning visitor's consent is in place before any
 * Google tag loads. That matters for the landing form in particular, which
 * finishes with a full page load of /visit/thank-you.
 *
 * A browser sending Global Privacy Control is treated as a decline and is not
 * shown the banner.
 *
 * The Privacy Policy already says Google analytics and advertising storage
 * "are only enabled with your consent", so this implements the approved
 * wording rather than changing it.
 */

export const CONSENT_STORAGE_KEY = 'ssr-consent'

/** Signals granted on Accept. Also used by the restore script in Analytics.tsx. */
export const GRANTED = {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  analytics_storage: 'granted',
} as const

const DENIED = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  analytics_storage: 'denied',
} as const

/** True when a tag governed by Consent Mode is configured for this build. */
export const consentManaged = Boolean(
  process.env.NEXT_PUBLIC_GTM_ID ||
    process.env.NEXT_PUBLIC_GA4_ID ||
    process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ||
    process.env.NEXT_PUBLIC_CLARITY_ID,
)

const OPEN_EVENT = 'ssr:open-consent'

type Choice = 'granted' | 'denied'

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    // Storage blocked (private mode, strict settings). Treat as no choice.
    return null
  }
}

function sendConsent(choice: Choice) {
  window.dataLayer = window.dataLayer || []
  // gtag.js only recognises commands pushed as an Arguments object, not as an
  // array, so this cannot be written with rest parameters.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  gtag('consent', 'update', choice === 'granted' ? GRANTED : DENIED)
}

/** Best effort: drop Google's first-party cookies when consent is withdrawn. */
function clearGoogleCookies() {
  try {
    const host = window.location.hostname
    const root = host.split('.').slice(-2).join('.')
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0]?.trim()
      if (!name || !/^(_ga|_gcl|_gid|_gac)/.test(name)) continue
      for (const domain of [host, `.${host}`, `.${root}`]) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`
      }
      document.cookie = `${name}=; Max-Age=0; path=/`
    }
  } catch {
    // Never let cookie housekeeping break the page.
  }
}

export function ConsentBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)

    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
    // Deferred a tick so the banner never competes with first paint or shifts
    // the layout during hydration.
    const timer = window.setTimeout(() => {
      if (readChoice() === null && gpc !== true) setOpen(true)
    }, 0)

    return () => {
      window.removeEventListener(OPEN_EVENT, reopen)
      window.clearTimeout(timer)
    }
  }, [])

  function choose(choice: Choice) {
    const previous = readChoice()
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice)
    } catch {
      // The choice still applies to this page view.
    }
    sendConsent(choice)
    if (choice === 'denied' && previous === 'granted') clearGoogleCookies()
    setOpen(false)
  }

  if (!consentManaged || !open) return null

  return (
    <section className="consent" aria-label="Cookie choices">
      <div className="consent__inner">
        <p className="consent__text">
          We use cookies to understand how visitors find and use this site and to measure our
          advertising. You can accept or decline.{' '}
          <Link href="/privacy-policy">Privacy Policy</Link>
        </p>
        <div className="consent__actions">
          <button type="button" className="btn btn--outline" onClick={() => choose('denied')}>
            Decline
          </button>
          <button type="button" className="btn" onClick={() => choose('granted')}>
            Accept
          </button>
        </div>
      </div>
    </section>
  )
}

/**
 * Reopens the banner so a visitor can change an earlier answer. Lives in both
 * footers. Withdrawing consent has to be as easy as giving it.
 */
export function CookieSettingsButton() {
  if (!consentManaged) return null
  return (
    <button
      type="button"
      className="link-button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Cookie Settings
    </button>
  )
}
