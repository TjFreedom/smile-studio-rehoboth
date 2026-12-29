import type { Metadata } from 'next'
import { JsonLd, PageHero, SectionHead, PlaceholderNote, Button } from '@/components/Ui'
import { CtaBand, Timeline } from '@/components/Blocks'
import { ConstructionStory, StoryNav } from '@/components/ConstructionStory'
import { webPageSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { sortedUpdates, totalStoryPhotos, progressGraphic } from '@/content/construction'
import { formatDate } from '@/content/blog'
import { isOpen, openedOnLabel, openingQualifier } from '@/config/practice'

const TITLE = 'Construction Updates'
const DESCRIPTION =
  'Follow the build of Smile Studio of Rehoboth at 19411 Plantation Road, Rehoboth Beach, DE, from trenching the underground plumbing to the concrete floor.'
const PATH = '/our-new-office/construction-updates'

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  // Sharing this page shows the branded five-stage progress graphic rather
  // than the generic site card.
  ogImage: progressGraphic.og,
})

export default function Page() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our New Office', path: '/our-new-office' },
    { name: 'Construction Updates', path: PATH },
  ]

  return (
    <>
      <JsonLd nodes={[webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH })]} />

      <PageHero
        eyebrow="Building your practice"
        title={isOpen ? 'How Your Dental Office Was Built' : 'Watch Your Dental Office Being Built'}
        lede="Most people meet a dental practice on the day it opens. You get to see it from the dirt up. This is the real build at 19411 Plantation Road, photographed on site."
        crumbs={crumbs}
      >
        <div className="btn-row" style={{ marginTop: 'var(--sp-6)' }}>
          <Button href="/request-appointment">
            {isOpen ? 'Request an Appointment' : 'Get Updates by Email'}
          </Button>
          <Button href="#story" variant="outline">
            Start the Story
          </Button>
        </div>
      </PageHero>

      {/* ---------------------------------------------------------------- *
       * PROGRESS AT A GLANCE
       * ---------------------------------------------------------------- */}
      <section className="section section--sm section--soft">
        <div className="container">
          <div className="glance">
            <figure className="glance__figure">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimized static JPEG */}
              <img
                src={progressGraphic.square}
                alt={progressGraphic.alt}
                width={1200}
                height={1200}
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="glance__body">
              <span className="eyebrow">Progress at a glance</span>
              <h2>Five Stages, One Floor</h2>
              <p className="lede" style={{ marginTop: 'var(--sp-4)' }}>
                Everything below the concrete happens in a fixed order, and each stage has to pass
                before the next can start. Here is where the build stands today.
              </p>

              {/* The list is the accessible version of the graphic: a screen
                  reader gets the same five stages as text, not just alt text. */}
              <ol className="glance__stages">
                {progressGraphic.stages.map((st) => (
                  <li key={st.n}>
                    <span className="glance__num" aria-hidden="true">
                      {st.n}
                    </span>
                    <span>
                      <strong>{st.name}.</strong> {st.detail}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="glance__note">
                All five are complete. The concrete pour is next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- *
       * THE PHOTO STORY
       * ---------------------------------------------------------------- */}
      <section className="section" id="story">
        <div className="container">
          <SectionHead
            eyebrow={`${totalStoryPhotos} photographs from site`}
            title="From String Lines to a Floor Ready for Concrete"
            lede="Underground plumbing is the stage of a dental build with the least room for error, because all of it disappears under the slab. Here is how it went in."
          />

          <StoryNav />
          <ConstructionStory />
        </div>
      </section>

      {/* ---------------------------------------------------------------- *
       * MILESTONES + WRITTEN UPDATES
       * ---------------------------------------------------------------- */}
      <section className="section section--soft">
        <div className="container">
          <div className="split">
            <div>
              <SectionHead eyebrow="Written updates" title="Progress Reports" as="h2" />

              <ul className="post-list">
                {sortedUpdates.map((u) => (
                  <li key={u.slug}>
                    <article className="card post-card">
                      <div className="post-card__meta">
                        <time dateTime={u.date}>{formatDate(u.date)}</time>
                        <span>Construction update</span>
                      </div>
                      <h3 style={{ fontSize: 'var(--fs-h3)' }}>{u.title}</h3>

                      {u.image ? (
                        <figure style={{ margin: 'var(--sp-4) 0 0' }}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimized static JPEG */}
                          <img
                            src={u.image.src}
                            alt={u.image.alt}
                            loading="lazy"
                            decoding="async"
                            width={1600}
                            height={2134}
                            style={{
                              width: '100%',
                              height: 'auto',
                              maxHeight: '420px',
                              objectFit: 'cover',
                              objectPosition: 'center 60%',
                              borderRadius: 'var(--radius)',
                              border: '1px solid var(--line)',
                              filter: 'saturate(0.94)',
                            }}
                          />
                          {u.image.caption ? <figcaption>{u.image.caption}</figcaption> : null}
                        </figure>
                      ) : null}

                      <div className="article-body" style={{ marginTop: 'var(--sp-4)' }}>
                        {u.body.map((p) => (
                          <p key={p.slice(0, 40)} style={{ fontSize: 'var(--fs-body)' }}>
                            {p}
                          </p>
                        ))}
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="split__aside">
              <div className="card card--soft">
                <h3>{isOpen ? 'How it came together' : 'Where we are'}</h3>
                <div style={{ marginTop: 'var(--sp-5)' }}>
                  <Timeline />
                </div>
              </div>

              <div className="card">
                <h3>{isOpen ? 'The office is open' : 'Get updates by email'}</h3>
                <p style={{ fontSize: 'var(--fs-small)', marginTop: 'var(--sp-2)' }}>
                  {isOpen
                    ? `We opened${openedOnLabel ? ` on ${openedOnLabel}` : ''} and are accepting new patients. Call us, or request a time and our team will call you back to confirm it.`
                    : 'Construction progress, provider introductions, and the confirmed opening date go to the opening list first.'}
                </p>
                <div style={{ marginTop: 'var(--sp-4)' }}>
                  <Button href="/request-appointment" full>
                    Request an Appointment
                  </Button>
                </div>
              </div>

              <PlaceholderNote label="Needed: dates for the photo story">
                The site photography arrived without EXIF timestamps, so the story is ordered by
                construction phase rather than by date, and no dates have been invented. Ask the
                construction manager to confirm when each phase happened, then set the `date` field
                on each chapter in src/content/construction.ts.
              </PlaceholderNote>
            </aside>
          </div>

          {isOpen ? null : (
            <p
              style={{
                marginTop: 'var(--sp-8)',
                fontSize: 'var(--fs-caption)',
                color: 'var(--mist)',
                maxWidth: '76ch',
              }}
            >
              {openingQualifier}
            </p>
          )}
        </div>
      </section>

      <CtaBand
        eyebrow={isOpen ? 'Come and see it' : 'Follow along'}
        title={isOpen ? 'See It for Yourself' : 'See the Concrete Go Down'}
        lede={
          isOpen
            ? 'The build is finished and we are seeing patients. Book a first visit and see the room in the last of these photographs from the chair.'
            : 'The next update from this room will have a floor in it. Opening list subscribers get progress photos, provider introductions, and the confirmed opening date first.'
        }
      />
    </>
  )
}
