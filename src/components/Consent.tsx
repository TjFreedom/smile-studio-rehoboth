'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { consentConfigScript, consentManaged } from '@/lib/consent'

/**
 * PRIVACY CHOICES
 * ===============
 * Loads the shared consent module and nothing else. The banner, the
 * preferences dialog, the stored choice, Global Privacy Control and the
 * loading of every analytics and advertising tool all live in
 * `public/fdh-consent.js`; the settings are built in `src/lib/consent.ts`.
 *
 * Both scripts are `beforeInteractive`, so a returning visitor's choice is
 * applied before the page hydrates. That matters for the landing form, which
 * finishes with a full page load of /visit/thank-you: the Google Ads tag has
 * to be running on that page for the conversion to count.
 */
export function ConsentScripts() {
  useConsentBarOffset()
  useStorageSweep()

  if (!consentManaged) return null

  return (
    <>
      {/* beforeInteractive is permitted in the App Router root layout, which is
          the only place this is rendered (via Analytics in src/app/layout.tsx). */}
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script id="fdh-consent-config" strategy="beforeInteractive">
        {consentConfigScript}
      </Script>
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script id="fdh-consent" src="/fdh-consent.js" strategy="beforeInteractive" />
    </>
  )
}

/**
 * Keeps the banner from covering the bottom-edge bars on phones.
 *
 * The module fixes its bar to the bottom of the screen, which is where the
 * mobile action bar and the landing page's sticky button already sit. While
 * the banner is open its height is published as `--consent-bar-h`, and those
 * two bars sit on top of it (see components.css). A visitor can then still
 * call or request an appointment before answering the banner.
 *
 * The bar lives in the module's open shadow root, so its presence is read from
 * there rather than from an event: it also comes back when a first-time
 * visitor opens the preferences and presses Escape.
 */
function useConsentBarOffset() {
  useEffect(() => {
    if (!consentManaged) return

    const html = document.documentElement
    let sizes: ResizeObserver | null = null
    let changes: MutationObserver | null = null

    function measure() {
      sizes?.disconnect()
      const bar = document
        .getElementById('fdh-consent-root')
        ?.shadowRoot?.querySelector<HTMLElement>('.bar')
      if (!bar) {
        html.style.removeProperty('--consent-bar-h')
        return
      }
      const publish = () => html.style.setProperty('--consent-bar-h', `${bar.offsetHeight}px`)
      publish()
      sizes = new ResizeObserver(publish)
      sizes.observe(bar)
    }

    function attach() {
      const shadow = document.getElementById('fdh-consent-root')?.shadowRoot
      if (!shadow || changes) return
      changes = new MutationObserver(measure)
      changes.observe(shadow, { childList: true })
      measure()
    }

    attach()
    // The module creates its root on DOMContentLoaded, which can be later than
    // this effect on a slow connection.
    document.addEventListener('DOMContentLoaded', attach)

    return () => {
      document.removeEventListener('DOMContentLoaded', attach)
      sizes?.disconnect()
      changes?.disconnect()
      html.style.removeProperty('--consent-bar-h')
    }
  }, [])
}

/**
 * Identifiers the analytics tools keep in web storage rather than in cookies.
 * The module clears tracking cookies itself but cannot know about these.
 */
const ANALYTICS_LOCAL_KEYS = [
  '_opinly_anon',
  '_opinly_first_visit_sent',
  '_opinly_utm',
  '_opinly_session',
  'opinly_identified_email',
  // The answer given to the site's earlier banner. No longer read.
  'ssr-consent',
]
const ANALYTICS_SESSION_KEYS = ['_cltk'] // Microsoft Clarity

/**
 * Removes those identifiers whenever analytics is not allowed: on every page
 * load, and when a choice is made. Three cases need it. A visitor who withdraws
 * (the module reloads the page, and a tool that was still running can rewrite
 * its storage as the old page closes, so the sweep has to run after the
 * reload). A visitor who declines. And a visitor from before 2026-12-29, when
 * the Opinly pixel wrote its id for everyone without asking.
 */
function useStorageSweep() {
  useEffect(() => {
    if (!consentManaged) return

    function sweep() {
      if (window.FDHConsent?.has('analytics')) return
      try {
        for (const key of ANALYTICS_LOCAL_KEYS) window.localStorage.removeItem(key)
        for (const key of ANALYTICS_SESSION_KEYS) window.sessionStorage.removeItem(key)
      } catch {
        // Storage blocked. Nothing was kept there either.
      }
    }

    sweep()
    window.addEventListener('fdh:consent', sweep)
    return () => window.removeEventListener('fdh:consent', sweep)
  }, [])
}

/**
 * Reopens the preferences so a visitor can change an earlier answer. The
 * module opens them for any element carrying `data-fdh-consent-open`. Lives in
 * both footers and on the landing thank-you page, so it is on every page:
 * withdrawing consent has to be as easy as giving it.
 */
export function PrivacyChoicesButton() {
  if (!consentManaged) return null
  return (
    <button type="button" className="link-button" data-fdh-consent-open="">
      Your Privacy Choices
    </button>
  )
}
