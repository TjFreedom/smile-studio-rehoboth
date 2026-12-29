import type { Metadata } from 'next'
import { AppointmentRequestForm } from '@/components/AppointmentRequestForm'
import { PrivacyChoicesButton } from '@/components/Consent'
import { FaqList } from '@/components/Blocks'
import { Logo } from '@/components/Logo'
import { Button, SectionHead } from '@/components/Ui'
import { BuildingIcon, CheckIcon, PhoneIcon, PinIcon, UsersIcon } from '@/components/Icons'
import { legalNav } from '@/content/navigation'
import { pageMetadata } from '@/lib/seo'
import {
  address,
  addressLines,
  affiliationLabel,
  email,
  hoursSummary,
  mailtoUrl,
  openedOnLabel,
  parentOrganization,
  parentOrganizationUrl,
  phoneNumber,
  phoneNumberE164,
  practiceName,
  showPhoneNumber,
} from '@/config/practice'
import type { Faq } from '@/content/faqs'

/**
 * PAID-TRAFFIC LANDING PAGE
 * =========================
 * The destination for ads. One message, one form, no site navigation (the
 * chrome is withheld by components/ChromeGate.tsx). Not indexed and not in
 * the sitemap: organic visitors land on the home page instead.
 *
 * Brief: new office, come check us out. Lead with appointment availability
 * and experienced providers. Insurance is deliberately not a selling point
 * here; it is answered plainly once, in the FAQ, so a visitor who asks is not
 * surprised on the phone.
 *
 * Every factual claim here is already made elsewhere on the site. No provider
 * names or credentials appear because none have been published.
 */

const TITLE = 'Now Open in Rehoboth Beach'
const DESCRIPTION = `${practiceName} is open in Rehoboth Beach, Delaware and accepting new patients. Experienced care, a brand-new office, and appointments available now. Call ${phoneNumber}.`

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/visit',
  index: false,
})

const heroPoints = [
  'Experienced dentists and clinical team',
  'A brand-new office, designed from the ground up',
  'First appointments being reserved now',
  'Plantations Professional Park, minutes from Route 1',
]

const faqs: Faq[] = [
  {
    question: 'Is the office open yet?',
    answer: `Yes. We opened on ${openedOnLabel} and are seeing patients now, ${hoursSummary}. Call ${phoneNumber} or send the form and we will call you back to book a time.`,
  },
  {
    question: 'What happens after I send the form?',
    answer:
      `Our team calls or texts the number you give us to find a time that works, answer questions, and confirm what to bring. If you would rather not wait for a callback, call ${phoneNumber} during office hours and we can book you on the spot.`,
  },
  {
    question: 'Do you accept my insurance?',
    answer:
      'We are in network with MetLife Dental, Principal Dental and Benecare Dental. With those you pay only your share on the day and we bill your insurer directly. With any other plan we offer courtesy billing: you pay in full and your insurer reimburses you. Out of network does not mean not covered. We will explain costs clearly before any treatment, and we are happy to talk it through on the call.',
  },
  {
    question: 'What does a first visit include?',
    answer:
      'A conversation before an examination, an examination before a plan, and a plan before any treatment. We take the time to understand what you want from your dental care, not just what we see in your mouth.',
  },
  {
    question: 'Where are you?',
    answer: `${address.line1}, ${address.city}, ${address.state} ${address.postalCode}, in ${address.complex}.`,
  },
]

export default function VisitLandingPage() {
  const year = new Date().getFullYear()

  // The form stays the primary action. The number is offered beside it for
  // visitors who would rather call, and it follows the same config switch as
  // the site header, so it disappears everywhere at once if that is turned off.
  const phone =
    showPhoneNumber && phoneNumber && phoneNumberE164
      ? { display: phoneNumber, href: `tel:${phoneNumberE164}` }
      : null

  return (
    <>
      {/* Minimal header: identity and the phone number, no navigation. */}
      <header className="lp-header">
        <div className="container">
          <Logo variant="horizontal" width={220} priority />
          <div className="lp-header__aside">
            <span className="lp-header__tag">{affiliationLabel}</span>
            {phone ? (
              <a
                href={phone.href}
                className="lp-header__phone"
                data-event="click_to_call"
                aria-label={`Call ${phone.display}`}
              >
                <PhoneIcon size={16} aria-hidden="true" />
                <span>{phone.display}</span>
              </a>
            ) : null}
          </div>
        </div>
      </header>

      {/* Hero with the form beside it. */}
      <section className="lp-hero">
        <div className="container">
          <div className="lp-hero__grid">
            <div>
              <span className="eyebrow eyebrow--invert">
                Now open · {address.city}, {address.state}
              </span>
              <h1>Now Open in Rehoboth Beach, Accepting New Patients</h1>
              <p className="lp-hero__lede">
                {practiceName} brings experienced providers and a thoughtfully designed new office
                to {address.complex}. Tell us a little about you, and we will reach out to reserve
                your first appointment.
              </p>

              <ul className="lp-points">
                {heroPoints.map((p) => (
                  <li key={p}>
                    <CheckIcon size={18} aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <p className="lp-hero__qualifier">
                Open {hoursSummary}. New patients welcome. We are in network with MetLife, Principal
                and Benecare, and bill other plans for you as a courtesy.
              </p>

              <figure className="lp-hero__photo">
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimized static JPEGs */}
                <img
                  src="/images/office/building-front-800.jpg"
                  srcSet="/images/office/building-front-800.jpg 800w, /images/office/building-front.jpg 1400w"
                  sizes="(max-width: 960px) 92vw, 48vw"
                  width={1400}
                  height={1046}
                  alt={`The front of the ${practiceName} building: grey shingled siding with white trim, the practice sign with the lighthouse mark beside the entrance, and a covered walkway along the storefronts.`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption>{address.line1}, {address.complex}</figcaption>
              </figure>
            </div>

            <div className="form-card" id="reserve">
              <h2 style={{ fontSize: 'var(--fs-h3)', fontFamily: 'var(--font-sans)' }}>
                Reserve your first appointment
              </h2>
              <p
                style={{
                  fontSize: 'var(--fs-caption)',
                  color: 'var(--mist)',
                  marginTop: 'var(--sp-2)',
                  marginBottom: 'var(--sp-5)',
                }}
              >
                Takes about a minute. Our new patient concierge will text or call to find a time.
              </p>
              <AppointmentRequestForm />
              {phone ? (
                <p className="lp-form-call">
                  Prefer to call?{' '}
                  <a href={phone.href} data-event="click_to_call">
                    {phone.display}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Why here. */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Why Smile Studio of Rehoboth"
            title="Experienced Care in a Brand-New Office"
            center
            ruled
          />
          <div className="lp-cards">
            <article className="lp-card">
              <span className="lp-card__icon" aria-hidden="true">
                <UsersIcon size={22} />
              </span>
              <h3>Experienced providers</h3>
              <p>
                Our dentists and clinical team bring years of experience, with the support of{' '}
                {parentOrganization}, a Delaware dental group with offices across the state. Care
                decisions are made here, in this office, by the people treating you.
              </p>
            </article>
            <article className="lp-card">
              <span className="lp-card__icon" aria-hidden="true">
                <BuildingIcon size={22} />
              </span>
              <h3>Built for comfort</h3>
              <p>
                Not a renovation. A new office planned from the ground up around how a visit should
                feel: calm, unhurried, and clear about what happens next.
              </p>
            </article>
            <article className="lp-card">
              <span className="lp-card__icon" aria-hidden="true">
                <PinIcon size={22} />
              </span>
              <h3>Easy to reach</h3>
              <p>
                {address.line1} in {address.complex}, {address.city}, minutes from the Route 1
                corridor and convenient to Lewes, Dewey Beach, and Milton.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* How it works. */}
      <section className="section section--soft">
        <div className="container container--narrow">
          <SectionHead eyebrow="How it works" title="Three Simple Steps" center ruled />
          <ol className="lp-steps">
            <li>
              <h3>Tell us about you</h3>
              <p>Your name, a mobile number, and what brings you in. That is all we need to start.</p>
            </li>
            <li>
              <h3>We reach out to reserve your time</h3>
              <p>
                Our new patient concierge texts or calls you, answers your questions, and holds a
                first appointment for you.
              </p>
            </li>
            <li>
              <h3>Come check us out</h3>
              <p>
                Your first visit starts with a conversation, then an examination, then a plan you
                understand before anything else happens.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ. */}
      <section className="section">
        <div className="container container--narrow">
          <SectionHead eyebrow="Good to know" title="Questions People Ask" center ruled />
          <FaqList items={faqs} />
        </div>
      </section>

      {/* Closing CTA. */}
      <section className="section section--navy">
        <div className="container" style={{ textAlign: 'center' }}>
          <SectionHead
            eyebrow="Reserve your place"
            title="First Appointments Are Being Reserved Now"
            lede="Send us your details and we will reach out to find a time that suits you."
            center
            invert
          />
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Button href="#reserve" variant="invert" size="lg" event="landing_cta_click">
              Reserve My Appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Minimal footer: identity, address, email, legal. */}
      <footer className="lp-footer">
        <div className="container">
          <Logo variant="horizontal-reversed" width={200} decorative />
          <p>
            {affiliationLabel}
            <br />
            {addressLines.join(', ')} · {address.complex}
            <br />
            {phone ? (
              <>
                <a href={phone.href} data-event="click_to_call">
                  {phone.display}
                </a>
                {' · '}
              </>
            ) : null}
            <a href={mailtoUrl} data-event="email_click">
              {email}
            </a>
          </p>
          <p>
            This page does not book an appointment by itself and is not monitored for emergencies.
            If you are experiencing a life-threatening emergency, call 911.
          </p>
          <ul className="lp-footer__legal">
            {legalNav.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <PrivacyChoicesButton />
            </li>
          </ul>
          <p>
            &copy; {year} {practiceName}. All rights reserved.{' '}
            <a href={parentOrganizationUrl} target="_blank" rel="noopener noreferrer">
              {parentOrganization}
            </a>
            .
          </p>
        </div>
      </footer>

      {/* Mobile sticky CTA. Occupies the space the site's action bar normally reserves. */}
      <div className="lp-sticky">
        <a href="#reserve" className="btn" data-event="landing_sticky_cta_click">
          Reserve My Appointment
        </a>
      </div>
    </>
  )
}
