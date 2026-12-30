# Required Before Opening

Every fact the website is currently missing, who owns it, and what unblocks when
it arrives. This is the master outstanding-information list.

Each item is marked in code with a `[TO CONFIRM]` comment or a
`<PlaceholderNote>` block, so nothing here can be quietly forgotten. Placeholder
notes are visible on staging (`NEXT_PUBLIC_SHOW_PLACEHOLDERS=true`) and hidden
in production.

---

## Priority 1 — Blocks the practice from opening

| # | Item | Owner | Unblocks |
|---|---|---|---|
| 1 | ~~**Public phone number**~~ **RESOLVED 2026-10-21** | Operations | **(302) 715-0020**, confirmed by the practice's own FINAL postcard and coming-soon sign. Now live in `practice.ts`: header, footer, click-to-call, mobile Call action, and `telephone` in structured data. |
| 2 | ~~**Exact opening date**~~ **RESOLVED 2026-12-29** — opened **2026-12-28**, the day the first patients were seen. The Certificate of Occupancy is dated 2026-12-23; the earlier '2026-12-16' was a misreading of a marketing audit and was wrong. | Construction + Operations | "Now Open" mode, `openingDate` schema, Google Business Profile eligibility, opening-list announcement |
| 3 | **Provider roster** PARTLY RESOLVED 2026-10-21 | Clinical Lead | **Dr. Jonathon Cottone** confirmed as the practice's dentist, with biography sourced from Freedom Dental Health's own Provider Spotlight. `/team` is live with `Person` schema. **Still needed:** (a) the degree designation Maryland awarded, DDS or DMD, which is deliberately NOT stated anywhere on the site until confirmed; (b) his Delaware license number; (c) hygienists, assistants and front-office staff, who are described as being hired but not named. |
| 4 | ~~**Confirmed service list**~~ **RESOLVED 2026-10-21** | Clinical Lead | Dr. Cottone provides all seven categories. All tiers flipped to `confirmed`, `Service` schema now emits on every category page, and booking CTAs are live. Specialty referrals remain separate, with periodontics now next door rather than a referral out. |
| 5 | **Emergency procedures** | Clinical Lead + Compliance | Rewrite of the emergency page, `emergency-dentist` keyword activation |
| 6 | **Scheduling workflow and URL** | Operations | **Partly resolved 2026-10-21.** The postcard advertises "CURRENTLY SCHEDULING APPOINTMENTS" by phone, so `openingStatus` is now `'scheduling'` and `/request-appointment` is live (phone first, request form second, team calls back to confirm). Still outstanding: a real online-booking URL for `externalLinks.onlineScheduling`, and who owns callbacks and how fast. |
| 7 | ~~**Legal review of all four policy pages**~~ **RESOLVED** — counsel reviewed and approved all four. Deltas since then (the Opinly pixel, the Meta pixel, the consent banner) are marked `[PENDING COUNSEL RE-REVIEW]` in `src/app/privacy-policy/page.tsx` and should go to counsel as a diff, not a fresh review. | Marketing + counsel | Done |

## Priority 2 — Needed at opening

| # | Item | Owner | Notes |
|---|---|---|---|
| 8 | **Suite number** RESOLVED; **exterior signage name** IN PROGRESS 2026-12-30 | Operations + Marketing | **Suite 1 confirmed 2026-10-21** by the FINAL postcard and set in `address.line2`. The signage conflict remains: the building directory photographed on site lists Suite 1 under the name **"Freedom Dental"**, while this website and the postcard are branded **Smile Studio of Rehoboth**. Two things to settle: (a) confirm the suite number so it can be set in `address.line2`, and (b) decide which name goes on the exterior sign and the directory. A patient who searches for Smile Studio of Rehoboth and arrives at a sign reading Freedom Dental will think they are in the wrong place. Affects NAP consistency, Google Business Profile, and wayfinding. |
| 9 | **Insurance** UPDATED 2026-12-01 | Operations | **In network with MetLife Dental, Principal Dental and Benecare Dental** (confirmed in force 2026-12-01). Those patients pay their estimated share at the contracted fee and the practice bills the insurer. Every other plan stays out of network with courtesy billing: pay in full, insurer reimburses the patient. **Still open:** the exact network name on each contract (MetLife and Principal each run more than one), accepted payment methods, financing, and any membership plan. Never publish a plan name before its contract is in force. |
| 10 | Financing options and any membership plan | Operations | |
| 11 | Patient forms + intake system with a signed BAA | Operations + Compliance | |
| 12 | Notice of Privacy Practices | Compliance | Linked from the footer and privacy policy |
| 13 | Payment portal URL | Operations | |
| 14 | ~~**Office technology**~~ **RESOLVED 2026-10-21** | Clinical Lead | Confirmed: digital X-rays, intraoral photography, digital scanning, and an **i-CAT CBCT**. The page now presents these as the committed equipment list rather than aspirations, while being explicit that nothing is installed yet because the office is still a building site. Name each system by manufacturer and model as it is commissioned. |
| 15 | Parking details | Operations, by site walk | Space count, accessible spaces, distance to door |
| 16 | Accessibility details | Operations, by site walk | Step-free entry, door widths, restroom, operatory access |
| 17 | Confirmed office hours, including any lunch closure | Operations | Weekend hours only if actually offered |
| 18 | ~~**Completed-office photography**~~ **RESOLVED 2026-12-29** — 13 photographs of the finished office supplied by the practice and published as the final chapter of the construction story. Files in `public/images/office/`. | Marketing | Done |
| 19 | Provider headshots | Marketing | Brand Guide §5 standard |
| 20 | ~~Google Business Profile~~ **PUBLISHED**, confirmed 2026-12-29 (the counter review QR resolves to it). Still to set: `externalLinks.googleBusinessProfile` in `src/config/practice.ts`, which is null, so the site emits no `sameAs` link to it. | Marketing | Live |
| 21 | ~~Verified Google Maps pin~~ **RESOLVED 2026-12-29** — pin read from the live profile (CID 7259774855027371810); `geoIsVerified` true, `geo` and `hasMap` now emitted | Marketing | Done |
| 22 | Social media profiles | Marketing | Enables `sameAs` and footer links |

## Priority 3 — Should be settled, not blocking

| # | Item | Owner |
|---|---|---|
| 23 | Response-time standard for `info@rehobothsmiles.com` | Operations. **No promise appears on the site because none has been agreed.** |
| 24 | Whether visiting specialists will hold sessions at Rehoboth | Clinical Lead |
| 25 | Whether a cookie consent banner is legally required | Counsel | **A banner shipped 2026-12-29 regardless** (`public/fdh-consent.js`, the group's shared module): analytics and advertising default to denied and load only on consent, and Global Privacy Control is honored. The legal question is therefore no longer blocking; it only decides whether the banner could be simplified. |
| 26 | Rate-limiter strategy, once the hosting model is fixed | Engineering |
| 27 | Trademark filing status for the name and mark | Legal |
| 28 | Careers: named roles, compensation bands, ATS link | HR |
| 29 | Community sponsorships and partnerships | Marketing |
| 30 | Pantone matches for print | Marketing. Brand Guide flags these as pending. |

---

## Neighboring practice

**Periodontal Associates of Delaware** is opening in **Suite 4** at Plantations
Professional Park, in the same building as us. The services page now presents
periodontics as "next door" rather than as a coordinated referral out, because
those are materially different promises to a patient.

[TO CONFIRM] whether that practice has its own opening date, website, and phone
number to link to, and whether the relationship should be described anywhere
beyond the services page.

## Provider credentials — do not fill these in from assumption

| Item | Detail |
|---|---|
| ~~**Degree designation**~~ **RESOLVED 2026-10-21** | **DDS**, confirmed by the practice. The site now renders "Dr. Jonathon Cottone, DDS" and emits `honorificSuffix` in Person schema. The Provider Spotlight never named the award, which is why it was left blank until asked. |
| **Delaware license number** | Not supplied. `licenseNumber` is `null`. Needed if the site is to carry a regulatory footer. |
| **Years in practice** | No graduation year was supplied, so no "X years of experience" claim appears anywhere. Do not add one without a date to support it. |

## Local listings — the address is settled

**CONFIRMED: `19411 Plantation Road` (street SINGULAR), Suite 1, in
`Plantations Professional Park` (park PLURAL).**

Street number AND spelling confirmed by the practice 2026-12-29. Syndicate the
singular.

Two sources disagree and both are known-bad: the Certificate of Occupancy reads
"19407 PLANTATIONS ROAD", wrong on the number; and the Smile Studio Google
Business Profile reads "19411 Plantations Road", which **is being corrected to
the singular**. Weighing against them: the website, the practice's FINAL
postcard, and the verified Google listing for Periodontal Associates of
Delaware at Suite 4 of this same building, which reads "19411 Plantation Rd".

Do not re-open this from the certificate or from a stale listing screenshot.

Submit this string character for character to Google Business Profile, Apple
Business Connect, Bing Places, and the data aggregators:

```
Smile Studio of Rehoboth
19411 Plantation Road, Suite 1
Rehoboth Beach, DE 19971
(302) 715-0020
https://www.rehobothsmiles.com
```

> **The street name flipped once. It is now SINGULAR.** The site was built with
> "Plantations Road" from the project brief. The practice's postcard printed the
> singular, which was queried on 2026-10-21 and confirmed at the time as plural.
> On 2026-12-01 the practice corrected that: singular is right, and the postcard
> was correct all along. The printed material needs no change.
>
> **The street is singular, the park is plural.** `19411 Plantation Road,
> Plantations Professional Park`. That asymmetry is correct and is the single
> easiest thing on this page to "helpfully" break.
>
> **If any directory listing already went out with the plural, fix it now.** The
> aggregators propagate whichever spelling they saw first across hundreds of
> downstream sites, and a disagreement between them is slow to unwind.

**IN PROGRESS 2026-12-30: the building directory is being updated.**

The exterior directory read **"Freedom Dental"** against Suite 1 while every
patient-facing piece says Smile Studio of Rehoboth. That is now being corrected
by Operations.

The advice this section used to give — settle the signage *before* submitting —
has been overtaken: the profile was submitted, verified, and is live. The risk
therefore changed shape rather than going away. It is no longer a verification
risk at submission; it is a **suspension risk on a live profile that is already
collecting reviews**, because Google re-checks listings against street-level and
photographic evidence after publication, not only before it. Finishing the
directory change closes it.

Once the new directory is installed, replace the photograph of it in
`src/content/construction.ts` (`15-suite-directory-sign`) and drop the caveat on
its caption, which was written to point at the suite number and make no claim
about the name on the board.

## Brand-level items to reconcile

These are genuine inconsistencies between the source documents, not build gaps.

| Item | Detail | Action |
|---|---|---|
| **Domain** | Brand Guide v1.0 prints `www.smilestudiorehoboth.com` in its own page footers and boilerplate, and marks the final domain `[TO CONFIRM]`. The build uses `www.rehobothsmiles.com` per the brief. | Confirm which is correct. If the brand guide's domain wins, it is one config value here, but the guide's own collateral and any printed material must change too. |
| **Practice name** | Resolved for the website: **Smile Studio of Rehoboth**, per Brand Guide p.23 which explicitly prohibits "Rehoboth Smile Studio". Chosen over the brief's "Rehoboth Smile Studio" on the basis of the brand guide and the final logo artwork, but **not yet ratified by the practice**. **However, the exterior building directory at the site reads "Freedom Dental".** | Reconcile the physical signage with the website branding, or vice versa. This is now a live inconsistency a patient can see, not a theoretical one. |
| **Parent org attribution** | Site uses "A Freedom Dental Health Practice" per the brief. Brand Guide boilerplate uses "Freedom Dental Health System" and marks the attribution `[TO CONFIRM]`. | Ratify one form and apply it everywhere. |
| **Mist Gray accessibility** | `#7A8899` fails the 4.5:1 minimum the guide itself commits to. Site uses `#657384`. | Adopt into Brand Guide v1.1. |
| **Eyebrow weight** | Guide nominates Montserrat Light 300 for eyebrows, but also forbids Light below 16pt. Eyebrows render at 12px. Site uses SemiBold. | Clarify in v1.1. |
| **Tagline** | None approved. None invented. | Decide whether one will exist. |

---

## Placeholder inventory in code

Searchable with `grep -rn "TO CONFIRM\|PlaceholderNote" src/`.

| Location | Awaiting |
|---|---|
| `config/practice.ts` | Phone, suite, exact date, geo verification, all `externalLinks` |
| `content/services.ts` | Tier confirmation on all seven categories |
| `content/construction.ts` | Milestone statuses, update photography |
| `content/blog.ts` | Provider reviewers on all posts |
| Home hero | Rendering or construction photograph |
| Home §7, `/our-new-office` | Construction photography |
| `/our-new-office/office-features` | Verified office description |
| `/our-new-office/technology` | Installed equipment inventory |
| `/our-new-office/planned-hours` | Confirmed hours |
| `/contact/directions` | Parking and accessibility |
| `/new-patients/insurance-and-financing` | Verified plan list |
| `/new-patients/patient-forms` | Live forms URL and BAA confirmation |
| `/patient-resources/dental-emergency-information` | Emergency procedures |
| `/patient-resources/post-operative-instructions` | Provider-reviewed instruction sets |
| `/patient-resources/referring-providers` | Referral process |
| `/team` | Entire provider roster |
| `/careers` | Named roles |
| `/about` | Provider announcement |
| `/about/community` | Confirmed community commitments |
| `/privacy-policy`, `/website-terms` | Legal review |

**Never invent any of these.** The site's entire pre-opening credibility rests
on the fact that it does not.
