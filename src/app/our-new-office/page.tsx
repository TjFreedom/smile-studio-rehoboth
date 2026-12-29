import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd, PageHero, SectionHead, PlaceholderNote, Button } from '@/components/Ui'
import { CtaBand, LocationDetails, StaticMap, Timeline } from '@/components/Blocks'
import { webPageSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { sortedUpdates } from '@/content/construction'
import { formatDate } from '@/content/blog'
import {
  address,
  hoursLabel,
  isOpen,
  openingQualifier,
} from '@/config/practice'

const TITLE = 'Our New Rehoboth Beach Office'
const DESCRIPTION =
  'Inside the new Smile Studio of Rehoboth office: the rooms, the technology, our hours, and the story of how it was built, from dirt floors to opening day.'
const PATH = '/our-new-office'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

const subpages = [
  {
    h: 'Construction Updates',
    p: 'Progress from the build-out, posted as it actually happens.',
    href: '/our-new-office/construction-updates',
  },
  {
    h: 'Office Features',
    p: 'What we are designing into the space, and what has not been finalised.',
    href: '/our-new-office/office-features',
  },
  {
    h: 'Technology',
    p: 'What we intend to install, described honestly as a plan rather than an inventory.',
    href: '/our-new-office/technology',
  },
  {
    h: 'Office Hours',
    p: 'Monday through Friday, 8:00 a.m. to 5:00 p.m., and why weekends are still open.',
    href: '/our-new-office/planned-hours',
  },
  {
    h: 'Opening FAQ',
    p: 'Everything we are being asked about the opening, answered.',
    href: '/our-new-office/opening-faq',
  },
]

export default function Page() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our New Office', path: PATH },
  ]
  const latest = sortedUpdates[0]

  return (
    <>
      <JsonLd nodes={[webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH })]} />

      <PageHero
        eyebrow="Our office"
        title="Our New Rehoboth Beach Office"
        lede={`We are open at ${address.line1} in ${address.complex}. Here is what the office is like, and how it came together.`}
        crumbs={crumbs}
      >
        <div className="btn-row" style={{ marginTop: 'var(--sp-6)' }}>
          <Button href="/request-appointment">Request an Appointment</Button>
          <Button href="/our-new-office/construction-updates" variant="outline">
            See Construction Updates
          </Button>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <SectionHead
                eyebrow={isOpen ? 'The build' : 'Progress'}
                title={isOpen ? 'How the Office Came Together' : 'Where Things Stand'}
                as="h2"
              />
              <Timeline />
              <p style={{ marginTop: 'var(--sp-6)', fontSize: 'var(--fs-caption)', color: 'var(--mist)' }}>
                {isOpen ? (
                  <>
                    The build is finished and the office is open. The construction story shows how
                    it came together, from the dirt floor up.
                  </>
                ) : (
                  <>
                    Only completed milestones are marked complete. We are not going to publish a
                    percentage or a milestone date we have not been given. {openingQualifier}
                  </>
                )}
              </p>

              <PlaceholderNote label="Still needed: renderings and later-stage photography">
                Site photography through the slab preparation stage is published on the
                construction story. Still outstanding: approved architectural renderings, and
                photography of the concrete pour, interior build-out, cabinetry, operatories, and
                completed signage. See docs/PHOTOGRAPHY-SHOT-LIST.md.
              </PlaceholderNote>
            </div>

            <aside className="split__aside">
              {latest ? (
                <article className="card">
                  <span className="eyebrow" style={{ marginBottom: 'var(--sp-2)' }}>
                    {isOpen ? 'From the build' : 'Latest update'}
                  </span>
                  <h3>{latest.title}</h3>
                  <p style={{ fontSize: 'var(--fs-caption)', color: 'var(--mist)', marginTop: '0.35rem' }}>
                    {formatDate(latest.date)}
                  </p>
                  <p style={{ fontSize: 'var(--fs-small)', marginTop: 'var(--sp-3)' }}>
                    {latest.summary}
                  </p>
                  <Link
                    href="/our-new-office/construction-updates"
                    className="link-arrow"
                    style={{ marginTop: 'var(--sp-4)' }}
                    data-event="construction_update_view"
                  >
                    Read all updates
                  </Link>
                </article>
              ) : null}

              <div className="card card--soft">
                <h3>{hoursLabel}</h3>
                <p style={{ fontSize: 'var(--fs-small)', marginTop: 'var(--sp-2)' }}>
                  Monday through Friday, 8:00 a.m. to 5:00 p.m.{' '}
                  {isOpen ? 'We are closed at weekends.' : 'Weekend hours have not been set.'}
                </p>
                <Link href="/our-new-office/planned-hours" className="link-arrow" style={{ marginTop: 'var(--sp-3)' }}>
                  {isOpen ? 'About our hours' : 'About the planned hours'}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Explore" title="More About the New Office" center ruled />
          <div className="grid grid-3">
            {subpages.map((s) => (
              <article key={s.href} className="card card--link">
                <h3>{s.h}</h3>
                <p style={{ marginTop: 'var(--sp-3)', fontSize: 'var(--fs-small)' }}>{s.p}</p>
                <Link href={s.href} className="link-arrow" style={{ marginTop: 'var(--sp-4)' }}>
                  Read more
                  <span className="sr-only"> about {s.h}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Location"
            title="Plantations Professional Park"
            lede="Just off the Coastal Highway and Route 1 corridor, with access from the Route 24 and Route 9 corridors."
          />
          <div className="split">
            <StaticMap />
            <aside className="split__aside">
              <LocationDetails />
            </aside>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
