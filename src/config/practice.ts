/**
 * CENTRAL PRACTICE CONFIGURATION
 * ==============================
 * Single source of truth for every practice fact on the website.
 *
 * Nothing in this file should be duplicated in a component, a page, or a piece
 * of copy. If you find yourself typing the address, the email, or the opening
 * window into a component, import it from here instead.
 *
 * THE THREE OPENING STATES
 * ------------------------
 *   'under-construction'  Building. No phone, no booking. CTA: join the opening list.
 *   'scheduling'          Not open yet, but taking appointments by phone. This is
 *                         what the printed postcard advertises ("CURRENTLY
 *                         SCHEDULING APPOINTMENTS"), so the site must match it.
 *   'open'                Seeing patients. Hours become real opening hours.
 *
 * Two derived booleans carry the distinction, and they are NOT the same test:
 *   `isPreOpening`            not yet seeing patients. Keeps hours labeled
 *                             "Planned", keeps openingHoursSpecification out of
 *                             structured data, keeps services marked planned.
 *   `isAcceptingAppointments` booking is live. Swaps every CTA to Request an
 *                             Appointment and puts Call in the mobile bar.
 * In 'scheduling' mode BOTH are true. Use the one that matches the claim you
 * are making, or the site will either promise care it cannot give or hide a
 * phone line that is already printed on a postcard.
 *
 * TO FLIP TO FULLY OPEN:
 *   1. Set `exactOpeningDate` to the confirmed ISO date.
 *   2. Set `openingStatus` to 'open'.
 *   3. Confirm hours in `plannedHours` are the real hours.
 *   4. Work through docs/OPENING-TRANSITION-CHECKLIST.md.
 * Everything else (labels, CTAs, structured data, nav, mobile action bar) follows automatically.
 */

export type OpeningStatus = 'under-construction' | 'scheduling' | 'open'

export interface DayHours {
  readonly day: string
  readonly opens: string | null // 24h "HH:MM" for schema.org, null = closed
  readonly closes: string | null
  readonly display: string
}

/* ------------------------------------------------------------------ *
 * IDENTITY
 * ------------------------------------------------------------------ */

/**
 * Practice name.
 *
 * DECISION LOG: Brand Guidelines v1.0 p.23 (Style Quick Reference) mandates
 * "Smile Studio of Rehoboth" and explicitly prohibits "Rehoboth Smile Studio".
 * The finalized logo lockups read SMILE STUDIO of REHOBOTH DENTISTRY.
 * The original brief specified "Rehoboth Smile Studio", which the brand guide
 * forbids by name. Resolved in favor of the brand guide and the finalized
 * logo artwork, since both are later and more specific than the brief.
 * NOT YET RATIFIED BY THE PRACTICE — see docs/REQUIRED-BEFORE-OPENING.md.
 * Changing this one value renames the practice across every page, meta tag,
 * and structured-data block.
 */
export const practiceName = 'Smile Studio of Rehoboth'

/** Short reference, used after the first full mention. Brand Guide p.23. */
export const practiceNameShort = 'Smile Studio'

/** Formal and legal contexts only. Brand Guide p.23. */
export const practiceNameLegal = 'Smile Studio of Rehoboth Dentistry'

export const parentOrganization = 'Freedom Dental Health'
export const parentOrganizationUrl = 'https://freedomdentalhealth.com/'
export const affiliationLabel = 'A Freedom Dental Health Practice'

/* ------------------------------------------------------------------ *
 * DOMAIN
 * ------------------------------------------------------------------ */

/**
 * Canonical origin. Always the www host, always https.
 * Non-www and http variants redirect here at the DNS and host layer.
 * See docs/LAUNCH-CHECKLIST.md, "Domain and redirects".
 */
export const siteUrl = 'https://www.rehobothsmiles.com'

/**
 * Absolute URL helper. Use for canonicals, OG tags, JSON-LD, and the sitemap.
 *
 * The home page resolves to the bare origin with no trailing slash, which is
 * what Next.js emits for the canonical tag. Returning a trailing slash here
 * would make the sitemap disagree with the canonical on the single most
 * important URL on the site.
 */
export function absoluteUrl(path = '/'): string {
  if (path === '/') return siteUrl
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

/* ------------------------------------------------------------------ *
 * CONTACT
 * ------------------------------------------------------------------ */

export const email = 'info@rehobothsmiles.com'
export const emailSubject = 'Smile Studio of Rehoboth Inquiry'
export const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`

/**
 * PHONE
 * Confirmed 2026-10-21 by two pieces of the practice's own printed collateral:
 * "Smile Studio of Rehoboth Postcard - FINAL.pdf" (job code MAR070SSR10092026)
 * and "Smile Studio of Rehoboth - Coming Soon Sign.pdf". The postcard pairs it
 * with "CURRENTLY SCHEDULING APPOINTMENTS", which is why openingStatus below is
 * 'scheduling' rather than 'under-construction'.
 *
 * Display form follows the postcard's own punctuation style for the sign
 * ((302) 715-0020); the E.164 form drives tel: links and schema.org.
 */
export const phoneNumber: string | null = '(302) 715-0020'
export const showPhoneNumber = true
export const enableClickToCall = true

/** E.164 for schema.org and tel: links. */
export const phoneNumberE164: string | null = '+13027150020'

/* ------------------------------------------------------------------ *
 * ADDRESS
 * ------------------------------------------------------------------ */

export const address = {
  /**
   * "Plantation Road", SINGULAR. This is the string to syndicate to Google,
   * Apple, Bing and the data aggregators, character for character.
   *
   * History, because this flipped once and should not flip again by accident:
   * the site was built with "Plantations Road" (plural) from the project brief.
   * The practice's FINAL postcard printed the singular; that was queried on
   * 2026-10-21 and confirmed at the time as plural, so the plural stayed and
   * the postcard was recorded as a misprint. On 2026-12-01 the practice
   * corrected that. The street is singular and the postcard was right all
   * along. 49 occurrences were changed back.
   *
   * Note the asymmetry, which is what makes this easy to get wrong: the STREET
   * is singular, the PARK is plural. "19411 Plantation Road, Plantations
   * Professional Park" is correct, however odd it looks written down.
     *
     * THE NUMBER IS 19411, confirmed by the practice on 2026-12-29.
     *
     * This needs saying because the Certificate of Occupancy, dated 2026-12-23,
     * reads "19407 PLANTATIONS ROAD" - a different number AND the plural
     * street. It is the most official-looking document in the project and it
     * disagrees with the practice on both counts. Do not "correct" this line to
     * match it. The number was put to the practice directly and 19411 is right;
     * the postcard, the sign and the practice all agree.
     *
     * THE STREET IS SINGULAR. Settled 2026-12-29, and this time against
     * evidence rather than recollection, which is why it should not move again:
     *
     *   Website .................... Plantation Road   SINGULAR
     *   Practice's FINAL postcard .. Plantation Road   SINGULAR
     *   Google Business Profile for
     *     Periodontal Associates of
     *     Delaware, Suite 4 of THIS
     *     SAME BUILDING ............ Plantation Rd     SINGULAR
     *   Google Business Profile for
     *     Smile Studio, Suite 1 .... Plantations Road  plural
     *   Certificate of Occupancy ... PLANTATIONS ROAD  plural, and wrong
     *                                                  on the number (19407)
     *
     * Three sources agree on the singular, including a sibling practice's own
     * verified listing at the same street address. The two that disagree are
     * the Smile Studio listing and a certificate already known to be wrong
     * about the number. The practice chose the singular on 2026-12-29 and the
     * Google listing is being corrected to match, not the other way round.
     */
  line1: '19411 Plantation Road',
  /** Confirmed 2026-10-21 by the FINAL postcard: "19411 Plantation Road, Suite 1". */
  line2: 'Suite 1' as string | null,
  city: 'Rehoboth Beach',
  state: 'DE',
  stateName: 'Delaware',
  postalCode: '19971',
  country: 'US',
  countryName: 'United States',
  /** Plantations Professional Park. Confirmed in the project brief. */
  complex: 'Plantations Professional Park',
} as const

export const addressLines: readonly string[] = [
  address.line1,
  ...(address.line2 ? [address.line2] : []),
  `${address.city}, ${address.state} ${address.postalCode}`,
]

export const addressSingleLine = `${address.line1}, ${address.city}, ${address.state} ${address.postalCode}`

/**
 * VERIFIED 2026-12-29, from the practice's own Google Business Profile pin
 * (CID 7259774855027371810). Google's plus code for it is PVH2+4H Rehoboth
 * Beach, which agrees.
 *
 * The previous values, 38.7185 / -75.1355, were a guess at the Plantation Road
 * corridor and sat roughly 1.5 km from the building. They were correctly kept
 * out of structured data by `geoIsVerified: false`; these replace them and are
 * now emitted, because they come from the pin itself.
 *
 * The name is kept as `approximateGeo` only because schema.ts imports it; the
 * values are no longer approximate.
 */
export const approximateGeo = { latitude: 38.7278083, longitude: -75.1485162 } as const
export const geoIsVerified = true

/** Directions deep link. Address based, so it works before a GBP pin exists. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  addressSingleLine,
)}`

/* ------------------------------------------------------------------ *
 * OPENING STATUS
 * ------------------------------------------------------------------ */

/**
 * OPEN. The practice began seeing patients on the date in `exactOpeningDate`
 * below, which is the only place that date is written.
 *
 * This single value turns off pre-opening behaviour across the site: hours stop
 * being labelled "Planned", openingHoursSpecification and openingDate are
 * emitted in structured data, the construction timeline leaves the home page,
 * and the opening-list calls to action give way to booking.
 */
export const openingStatus: OpeningStatus = 'open'

/**
 * The full truth table for the three states, rather than a chain of equality
 * checks. Two reasons: TypeScript narrows a `const` to its literal type, so
 * `openingStatus === 'open'` reads as a provably-false comparison and fails the
 * build; and a Record keyed by OpeningStatus means adding a fourth state will
 * not compile until someone decides what it does to booking and to care.
 */
const STATUS: Record<OpeningStatus, { readonly seeingPatients: boolean; readonly booking: boolean }> = {
  'under-construction': { seeingPatients: false, booking: false },
  scheduling: { seeingPatients: false, booking: true },
  open: { seeingPatients: true, booking: true },
}

/** Seeing patients. Only this unlocks real opening hours and openingDate. */
export const isOpen: boolean = STATUS[openingStatus].seeingPatients

/**
 * Not yet seeing patients. True for BOTH 'under-construction' and 'scheduling',
 * because a practice taking bookings for a future date still cannot claim to be
 * open, publish current opening hours, or present planned services as delivered.
 */
export const isPreOpening: boolean = !isOpen

/** Booking is live: drives CTAs, the mobile Call action, and nav labels. */
export const isAcceptingAppointments: boolean = STATUS[openingStatus].booking

/**
 * Approved phrasing. Do not tighten this to an exact date.
 *
 * These two constants are the ONLY place the opening window is written. They
 * feed the announcement banner, the hero, the footer, every service and blog
 * page, and the practice description in structured data: 16 files in all. That
 * is deliberate. Updating the banner alone would leave the hero still promising
 * a window that had already passed.
 *
 * Moved to late December on 2026-12-01, from "late November or early December
 * 2026", which by that date was describing a window the practice was already
 * inside.
 */
export const anticipatedOpening = 'late December 2026'
export const anticipatedOpeningTitleCase = 'Late December 2026'

/**
 * The day the practice opened. Emitted as `openingDate` in structured data,
 * which is a factual claim, so it stays exact.
 *
 * Was '2026-12-16' until 2026-12-29. That date could not have been right: the
 * Certificate of Occupancy is dated 2026-12-23, and the practice cannot have
 * seen patients a week before it was permitted to occupy the building. It came
 * from a marketing audit that said the site was stale "a week after you
 * opened", which was read as a date rather than as the loose phrase it was.
 *
 * Now the day the practice saw its first patients, 2026-12-28, as reported by
 * the owner on 2026-12-29. That is what openingDate means for a business open
 * to the public, and it is the only one of the candidate dates a patient could
 * have experienced.
 */
export const exactOpeningDate: string | null = '2026-12-28'

/**
 * The opening date as prose, so no page hardcodes it. Two FAQ answers carried
 * their own copy of "December 16, 2026" and both were wrong; deriving the
 * string here means the next correction is one line.
 */
export const openedOnLabel: string | null = (() => {
  if (!exactOpeningDate) return null
  const [y, m, d] = exactOpeningDate.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
})()

/** Required qualifier. Appears near every statement of the opening window. */
export const openingQualifier =
  'Construction schedules can change. Join our opening list for the confirmed opening date and early scheduling information.'

/* ------------------------------------------------------------------ *
 * FEATURE FLAGS
 * ------------------------------------------------------------------ */

export const features = {
  enableOnlineScheduling: false,
  enableAppointmentRequests: false,
  enableOpeningList: true,
  enablePatientForms: false,
  enablePayOnline: false,
  enableEmergencyInstructions: false,
  enableTeamPages: true,
  enableInsuranceList: false,
  enableBlog: true,
  enableSocialLinks: false,
} as const

/* ------------------------------------------------------------------ *
 * BILLING AND INSURANCE
 * ------------------------------------------------------------------ */

/**
 * BILLING. There are now TWO paths, and conflating them is the one mistake
 * this section exists to prevent.
 *
 *   IN NETWORK (MetLife, Principal, Benecare). The practice has a contract, so
 *     the patient pays only their estimated share at the contracted fee, the
 *     practice bills the insurer directly, and benefits are assigned to the
 *     practice. The practice confirmed these terms for MetLife; the same
 *     process is assumed for Principal and Benecare, because this is the
 *     practice's billing workflow rather than a per-insurer arrangement. If
 *     any one of them differs, it needs its own entry here.
 *
 *   EVERYONE ELSE. Out of network with courtesy billing: the patient pays in
 *     full on the day, the practice files the claim for them as a convenience,
 *     and the insurer reimburses the PATIENT.
 *
 * Those are opposite answers to "what do I pay today and who gets the cheque".
 * Any copy derived from this must say which path it is describing. A blanket
 * sentence like "we are not in network with any plan" or "you pay in full at
 * the visit" is now false for a MetLife patient, and those sentences were on
 * four pages until 2026-12-01.
 */

/** Executed contracts only, named exactly as a patient would read it on their
 *  card. Never pre-populate, and never add a plan before it is in force.
 *  All three confirmed in force 2026-12-01.
 *
 *  [TO CONFIRM] the exact network name on each contract. MetLife runs several
 *  (PDP, PDP Plus) and Principal has more than one network too. A patient
 *  checks the network printed on their card rather than the insurer's name, so
 *  if a contract is with a specific network, name it here. Listing the insurer
 *  when the practice is only in one of its networks is the commonest way a
 *  patient arrives expecting in-network pricing and does not get it. */
export const inNetworkPlans: readonly string[] = [
  'MetLife Dental',
  'Principal Dental',
  'Benecare Dental',
]

export const isInNetworkWithAnyPlan: boolean = inNetworkPlans.length > 0

/** How an IN-NETWORK patient pays. Standard contracted arrangement. */
export const inNetworkBilling = {
  /** Estimated patient share at the visit, not the full fee. */
  paymentDueAtService: 'estimated-share',
  /** The practice bills the insurer and is paid by them. */
  assignmentOfBenefits: 'practice',
} as const

/** How everyone else pays. Unchanged, confirmed 2026-10-21. */
export const outOfNetworkBilling = {
  paymentDueAtService: 'in-full',
  /** The insurer reimburses the patient, not the practice. */
  assignmentOfBenefits: 'patient',
} as const

/**
 * [TO CONFIRM] still: accepted payment methods, any third-party financing, and
 * whether an in-house membership plan will exist for uninsured patients.
 */
export const insuranceDetailsConfirmed = true

/* ------------------------------------------------------------------ *
 * HOURS
 * ------------------------------------------------------------------ */

/**
 * PLANNED hours. Labeled "Planned Office Hours" everywhere while
 * `isPreOpening` is true, and deliberately NOT emitted as `openingHours`
 * in structured data until the office is actually open.
 *
 * Saturday and Sunday are absent on purpose. No weekend hours have been
 * confirmed, and inventing them would be a factual claim we cannot support.
 */
export const plannedHours: readonly DayHours[] = [
  { day: 'Monday', opens: '08:00', closes: '17:00', display: '8:00 a.m. to 5:00 p.m.' },
  { day: 'Tuesday', opens: '08:00', closes: '17:00', display: '8:00 a.m. to 5:00 p.m.' },
  { day: 'Wednesday', opens: '08:00', closes: '17:00', display: '8:00 a.m. to 5:00 p.m.' },
  { day: 'Thursday', opens: '08:00', closes: '17:00', display: '8:00 a.m. to 5:00 p.m.' },
  { day: 'Friday', opens: '08:00', closes: '17:00', display: '8:00 a.m. to 5:00 p.m.' },
]

export const hoursLabel = isPreOpening ? 'Planned Office Hours' : 'Office Hours'
export const hoursSummary = 'Monday through Friday, 8:00 a.m. to 5:00 p.m.'
export const hoursSummaryShort = 'Mon to Fri, 8:00 a.m. to 5:00 p.m.'

/* ------------------------------------------------------------------ *
 * SERVICE AREA
 * ------------------------------------------------------------------ */

export const serviceArea: readonly string[] = [
  'Rehoboth Beach',
  'Lewes',
  'Dewey Beach',
  'Henlopen Acres',
  'Milton',
  'Harbeson',
  'Long Neck',
  'Millsboro',
]

/* ------------------------------------------------------------------ *
 * EXTERNAL LINKS  [ALL TO CONFIRM]
 * ------------------------------------------------------------------ *
 * Every value here is null until the real destination exists. Components check
 * for null and hide the link rather than rendering a dead "#" href.
 */
export const externalLinks: Record<string, string | null> = {
  onlineScheduling: null,
  patientForms: null,
  payOnline: null,
  /**
   * The canonical, account-independent profile URL, built from the listing's
   * CID. Prefer this form over a share link or a search result: those carry
   * `authuser`, `stick` and `ved` parameters tied to one signed-in session, and
   * `sameAs` needs a stable public identity, not a copy of someone's search.
   *
   * Verified 2026-12-29: resolves to Smile Studio of Rehoboth, 19411 Plantation
   * Rd #1, with the practice's phone number and this website.
   */
  googleBusinessProfile: 'https://maps.google.com/?cid=7259774855027371810',
  googleMaps: 'https://maps.google.com/?cid=7259774855027371810',
  noticeOfPrivacyPractices: null,
  facebook: null,
  instagram: null,
  careers: null,
}

/* ------------------------------------------------------------------ *
 * DERIVED CTA LABELS
 * ------------------------------------------------------------------ *
 * Centralised so the pre/post-opening language swap is one flag, not a
 * find-and-replace across forty files.
 */
export type MobileAction = {
  readonly label: string
  readonly href: string
  readonly icon: 'bell' | 'mail' | 'pin' | 'phone' | 'calendar'
}

const preOpeningMobileBar: readonly MobileAction[] = [
  { label: 'Opening Updates', href: '/opening-list', icon: 'bell' },
  { label: 'Email', href: mailtoUrl, icon: 'mail' },
  { label: 'Directions', href: '/contact/directions', icon: 'pin' },
]

/**
 * Booking is live. Call comes first: the postcard and the coming-soon sign both
 * lead with the phone number, so a patient arriving from either expects to find
 * it immediately. Falls back to /contact if the number is ever unset again,
 * rather than rendering a dead tel: link.
 */
const bookingMobileBar: readonly MobileAction[] = [
  { label: 'Call', href: phoneNumberE164 ? `tel:${phoneNumberE164}` : '/contact', icon: 'phone' },
  { label: 'Request', href: '/request-appointment', icon: 'calendar' },
  { label: 'Directions', href: '/contact/directions', icon: 'pin' },
]

export const cta = {
  primaryLabel: isAcceptingAppointments ? 'Request an Appointment' : 'Request an Appointment',
  primaryHref: isAcceptingAppointments ? '/request-appointment' : '/opening-list',
  secondaryLabel: 'Email Our Team',
  secondaryHref: mailtoUrl,
  tertiaryLabel: 'View Our Location',
  tertiaryHref: '/contact/directions',
  mobileBar: isAcceptingAppointments ? bookingMobileBar : preOpeningMobileBar,
} as const

/**
 * Announcement bar. Split into two elements rather than joined with an em dash,
 * because Brand Guide p.23 rules out em dashes in running copy.
 */
/**
 * The announcement bar's copy. AnnouncementBar() returns null while the
 * practice is open (see Chrome.tsx), so the isOpen branch below is not rendered
 * today — it is here so the bar reads correctly if it is ever shown in the open
 * state, rather than falling through to the scheduling copy, which keys off
 * isAcceptingAppointments and is true for 'open' as well as 'scheduling'.
 */
export const announcement = isOpen
  ? ({
      lead: `Now Open in ${address.city}`,
      detail: 'Accepting New Patients',
      linkLabel: 'Request an Appointment',
      linkHref: '/request-appointment',
    } as const)
  : isAcceptingAppointments
  ? ({
      lead: `Now Scheduling Appointments in ${address.city}`,
      detail: `Opening ${anticipatedOpeningTitleCase}`,
      linkLabel: 'Request an Appointment',
      linkHref: '/request-appointment',
    } as const)
  : ({
      lead: `A New Dental Office Is Coming to ${address.city}`,
      detail: `Anticipated Opening ${anticipatedOpeningTitleCase}`,
      linkLabel: 'Request an Appointment',
      linkHref: '/opening-list',
    } as const)
