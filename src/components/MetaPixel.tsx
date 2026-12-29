'use client'

import { useEffect } from 'react'

/**
 * META (FACEBOOK) PIXEL
 * =====================
 * Initialises the pixel, and only once the visitor has accepted ADVERTISING.
 *
 * WHY THIS IS NOT A <Script> TAG
 * ------------------------------
 * The shared consent module loads fbevents.js for us, under the advertising
 * category (see src/lib/consent.ts). What it cannot do is call
 * `fbq('init', '<id>')`, because that takes an argument a script tag cannot
 * carry, and the module's `onGrant` hooks are functions, which do not survive
 * the JSON round trip into FDH_CONSENT_CONFIG. So the load is the module's job
 * and the init is this component's, joined by the `fdh:consent` event.
 *
 * Nothing here runs before a choice is made. The stub below defines a function
 * and an array; it sets no cookie and writes no storage, and no network request
 * happens until the module loads fbevents.js, which it does only on consent.
 *
 * WHY ADVERTISING RATHER THAN ANALYTICS
 * -------------------------------------
 * The pixel exists to attribute and optimise Facebook and Instagram ads. A
 * visitor who accepts measurement of the practice's own site has not thereby
 * agreed to be matched against an advertising profile, and Global Privacy
 * Control must switch it off. The consent module enforces both for the
 * advertising category.
 */

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

declare global {
  interface Window {
    fbq?: FbqFn
    _fbq?: FbqFn
  }
}

interface FbqFn {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[]) => void
  queue?: unknown[]
  push?: unknown
  loaded?: boolean
  version?: string
}

/**
 * Meta's own stub, which queues calls until fbevents.js arrives and drains
 * them. Defining it early means a `Lead` fired the instant a form returns is
 * not lost to a race with the script finishing its download.
 */
function ensureStub(): FbqFn | null {
  if (typeof window === 'undefined') return null
  if (window.fbq) return window.fbq

  const fbq: FbqFn = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else (fbq.queue ??= []).push(args)
  }
  fbq.queue = []
  fbq.loaded = true
  fbq.version = '2.0'
  window.fbq = fbq
  window._fbq = fbq
  return fbq
}

/** True once the visitor has accepted advertising and the pixel is initialised. */
let initialised = false

function initPixel() {
  if (initialised || !PIXEL_ID) return
  const fbq = ensureStub()
  if (!fbq) return
  initialised = true
  fbq('init', PIXEL_ID)
  fbq('track', 'PageView')
}

/**
 * Report a standard Meta event. Does nothing when the pixel is not configured,
 * or when the visitor has not accepted advertising, so a form submission never
 * depends on an ad tool being present or permitted.
 */
export function trackMeta(event: 'Lead' | 'Contact' | 'Schedule', props?: Record<string, unknown>) {
  if (!initialised) return
  try {
    window.fbq?.('track', event, props)
  } catch {
    // An ad pixel failing must never surface to a patient mid-form.
  }
}

export function MetaPixel() {
  useEffect(() => {
    if (!PIXEL_ID) return

    // The module dispatches this on every apply(), including the first one on a
    // return visit where the choice is already stored.
    function onConsent(e: Event) {
      const detail = (e as CustomEvent<{ advertising?: boolean }>).detail
      if (detail?.advertising) initPixel()
    }

    window.addEventListener('fdh:consent', onConsent)
    return () => window.removeEventListener('fdh:consent', onConsent)
  }, [])

  return null
}
