'use client'

import { useEffect } from 'react'
import { enableClickToCall } from '@/config/practice'
import { ConsentScripts } from '@/components/Consent'

/**
 * ANALYTICS
 * =========
 * Event tracking. This component no longer loads any tag itself.
 *
 * Consent: every analytics and advertising tool on the site (Google Analytics,
 * the Google Ads tag, Microsoft Clarity, the Opinly pixel) is loaded by the
 * shared consent module, and only after the visitor accepts the category it
 * belongs to. Nothing is requested from any of them before that. See
 * `src/lib/consent.ts` for the settings and `docs/ANALYTICS-PLAN.md` for the
 * event schema.
 *
 * `click_to_call` fires from every `tel:` link on the site (header, footer,
 * mobile bar, /request-appointment, and the /visit landing page). It is
 * dropped while `enableClickToCall` is false, which is the state the site was
 * in before it had a real phone number. It reaches Google Ads only as a GA4
 * key event imported there.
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

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
    /** Set by public/fdh-consent.js. Absent when no tool is configured. */
    FDHConsent?: {
      has: (category: 'analytics' | 'advertising') => boolean
      open: () => void
    }
  }
}

/** Events raised before the visitor has answered the banner. */
const held: Array<[string, Record<string, unknown>]> = []

function analyticsAllowed(): boolean {
  return typeof window.gtag === 'function' && window.FDHConsent?.has('analytics') === true
}

/**
 * Report a named event to Google Analytics.
 *
 * Events are analytics, so they follow the visitor's analytics choice. Until
 * that is granted an event is held in memory here and goes nowhere: it is not
 * put on the dataLayer, where the Google Ads tag could pick it up for a visitor
 * who accepted advertising but declined analytics. If the visitor accepts
 * analytics later on the same page, the held events are sent then, which is
 * what keeps `appointment_request_form_start` for someone who starts the form
 * before answering the banner. Declined or unanswered, they are discarded with
 * the page.
 */
export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined' || !GA4_ID) return
  if (analyticsAllowed()) {
    window.gtag?.('event', event, params)
    return
  }
  // A bound, so a page left open cannot grow this without limit.
  if (held.length < 50) held.push([event, params])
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

  /**
   * Send anything held back once analytics is accepted. The module raises
   * `fdh:consent` after it has configured the Google tag, so these arrive
   * behind the config call, in the order they happened.
   */
  useEffect(() => {
    function onConsent() {
      if (!analyticsAllowed()) return
      for (const [event, params] of held.splice(0)) window.gtag?.('event', event, params)
    }
    window.addEventListener('fdh:consent', onConsent)
    return () => window.removeEventListener('fdh:consent', onConsent)
  }, [])

  // Renders nothing unless a tool that needs consent is configured.
  return <ConsentScripts />
}
