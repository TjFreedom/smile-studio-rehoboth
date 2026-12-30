# Google Business Profile Readiness

For a local dental practice, the Business Profile is usually a larger source of
patient contact than the website itself. This is the pre-opening plan and the
copy to use.

---

## 1. Status: PUBLISHED

The profile is live. Confirmed by the practice on 2026-12-29: the review QR code
on the reception counter resolves to the Smile Studio of Rehoboth profile.

The practice opened on 2026-12-28, so the eligibility question this section used
to agonize over is closed. What remains is maintenance, not creation: the
sections below are now a checklist for what the live profile should say, not a
pre-launch gate.

**Still to do on the live profile** (none of it is website work):

- **Correct the street spelling on the profile — low priority, see why.** The
  address entered in Business Profile Manager reads "19411 Plantations Road"
  (plural), but Google Maps displays the listing as **"19411 Plantation Rd
  #1"** (singular). Google normalized it against its own address database, so
  what the public actually sees is already correct and matches the website.

  That makes this a tidy-up of the stored value rather than a live NAP defect.
  It is still worth doing, because the raw value is what some aggregators pull,
  but it does not need to happen today. Editing a verified address can
  occasionally trigger re-verification, so do it deliberately and on its own.

  Google's normalization is also the strongest evidence yet that the singular
  is right: it now agrees with the website, the practice's FINAL postcard, and
  the verified listing for Periodontal Associates of Delaware in Suite 4 of
  this same building.
- ~~Fill `externalLinks.googleBusinessProfile` and `googleMaps`~~ **DONE
  2026-12-29.** Both are set to `https://maps.google.com/?cid=7259774855027371810`,
  the canonical account-independent URL, and the site now emits `sameAs` and
  `hasMap`. `geoIsVerified` is also true, with the pin's own coordinates
  (38.7278083, -75.1485162), so `geo` is emitted too.
- ~~Reconcile the exterior directory~~ **IN PROGRESS 2026-12-30.** It read
  "Freedom Dental" against Suite 1 while the profile and every patient-facing
  piece say Smile Studio of Rehoboth. Operations is updating it. This was the
  last unresolved item from the original launch gate.
- Upload photographs. Thirteen of the finished office were published to the
  website on 2026-12-29 and are in `public/images/office/`.

## 2. NAP consistency

The single most important technical detail. These must match **character for
character** everywhere: website, JSON-LD, Business Profile, social profiles,
directories, and any future scheduling platform.

> ### The address is settled: use it exactly as written below
>
> **`19411 Plantation Road`, SINGULAR**, corrected by the practice 2026-12-01.
>
> This reversed an earlier answer. On 2026-10-21 the plural was confirmed and
> the postcard was recorded here as a misprint; on 2026-12-01 the practice
> corrected that, and the postcard turns out to have been right. The site and
> every document have been changed back to the singular.
>
> **Watch the asymmetry.** The STREET is singular and the PARK is plural:
> `19411 Plantation Road, Plantations Professional Park`. It looks like a typo
> and it is not. Expect a well-meaning reviewer to "fix" one of them.
>
> **If any listing was already submitted with the plural**, correct it now
> rather than later. An address that disagrees across Google, Apple, Bing and
> the aggregators is slow to unwind, and the aggregators propagate whichever
> version they saw first to hundreds of downstream directories.

```
Name:     Smile Studio of Rehoboth
Street:   19411 Plantation Road, Suite 1
City:     Rehoboth Beach
State:    DE
ZIP:      19971
Website:  https://www.rehobothsmiles.com
Email:    info@rehobothsmiles.com
Phone:    (302) 715-0020
```

**Phone confirmed 2026-10-21** from the practice's own FINAL postcard and
coming-soon sign, and now live on the website. Use this exact number and this
exact formatting everywhere.

**Suite 1 confirmed 2026-10-21** from the same postcard.

**Do not enter a personal mobile, a construction-office line, or a Freedom
Dental Health central number instead.** A phone number in the profile becomes a
citation that propagates across data aggregators, and changing it later degrades
local ranking.

**One further warning specific to this practice — being resolved.** The
exterior building directory read **"Freedom Dental"** under Suite 1, while every
piece of marketing says **Smile Studio of Rehoboth**. Operations confirmed on
2026-12-30 that the directory is being updated.

The profile is already submitted, verified and live, so this is no longer a
verification risk. It is a suspension risk on a live listing: Google re-checks
published profiles against street-level and photographic evidence, and the
listing is now accumulating reviews, which makes a suspension more costly to
absorb than it would have been pre-launch. Completing the directory change
closes it.

## 3. Categories

**Primary:** `Dentist`

**Secondary (only once the corresponding service is confirmed):**
`Cosmetic Dentist` · `Emergency Dental Service` · `Dental Implants Periodontist`
(only if implants are placed on site) · `Teeth Whitening Service` ·
`Denture Care Center`

Do **not** add `Orthodontist`, `Endodontist`, `Periodontist`, `Oral Surgeon`, or
`Pediatric Dentist` unless a provider holding that recognised specialty
credential practises at this location. Brand Guide §10 and Delaware advertising
rules both prohibit implying specialty status that is not held.

## 4. Business description (750 char limit)

**Use verbatim once opening is within 90 days.** 712 characters:

> Smile Studio of Rehoboth is a new dental practice in Rehoboth Beach, Delaware,
> at 19411 Plantation Road in Plantations Professional Park. We provide
> comprehensive, patient-centered dentistry for families, year-round residents,
> and visitors to the Delaware beaches, serving Rehoboth Beach, Lewes, Dewey
> Beach, Milton, Harbeson, Long Neck, and Millsboro. Our approach is
> straightforward: unhurried appointments, findings explained in plain language,
> and written costs before any treatment is scheduled. The office is
> conveniently located just off the Coastal Highway and Route 1 corridor, with
> access from Route 24 and Route 9. Smile Studio of Rehoboth is a Freedom Dental
> Health Practice.

**Short description / social bio:**
> Modern, comfortable dentistry at the Delaware beaches. Families, residents, and visitors welcome. Rehoboth Beach, DE.

## 5. Services to list

Only services confirmed by clinical leadership. Until then, list none.
When confirmed, add with short descriptions drawn from the matching
`/services/[slug]` page so the wording is consistent everywhere.

## 6. Hours

- Before opening: use Google's **"Opening soon"** state with the opening date, only once the date is confirmed. Do not enter the planned hours as operating hours.
- At opening: enter verified hours, including any lunch closure. Weekend hours only if actually offered.
- Set holiday hours in advance. Missing holiday hours is one of the most common causes of a bad first review.

## 7. Photography at launch

Ordered by impact. See `docs/PHOTOGRAPHY-SHOT-LIST.md`.

1. **Exterior with signage**, so patients recognise the building from the road.
2. **Building entrance**, ideally showing the accessible route.
3. **Parking**, which is a genuine differentiator in a resort town.
4. **Reception and waiting area.**
5. **A treatment room**, clean and uncluttered.
6. **Provider and team photographs**, with signed releases.
7. **Logo** — vertical lockup as the profile image, per Brand Guide §6.
8. **Cover** — exterior or reception.

No stock photography, ever. Patients recognise it and trust drops.

## 8. Posts

**Before opening:** an opening announcement, construction progress, provider
introductions, a "what to expect" post, and an opening-list invitation.

**At opening:** now open, first-week welcome, services now available, meet the
team, insurance information.

Every post should link to the matching page with UTM parameters so Business
Profile traffic is attributable.

## 9. Q&A

Seed the Q&A section with real questions and post the answers from the practice
account. Draw them from `/our-new-office/opening-faq` so the answers match the
website exactly:

- When are you opening?
- Where exactly are you located?
- Are you accepting new patients?
- What insurance do you accept? *(answer: in network with MetLife Dental,
  Principal Dental and Benecare Dental; courtesy billing for other plans. Keep
  this answer identical to the insurance page, and update it in both places or
  neither.)*
- Do you see children?
- Do you handle dental emergencies?
- Is there parking?

### Insurances accepted

Google Business Profile has a structured field for this, and it feeds the
"accepts insurance" filters in Maps. Populate it with exactly the three
contracts in force, no more:

```
MetLife Dental
Principal Dental
Benecare Dental
```

Do not add an insurer the practice is not contracted with, and do not list one
whose contract has lapsed. This field is one of the few things on a profile a
patient treats as a promise, and Google surfaces it in results where there is
no room for the "courtesy billing for other plans" nuance. That nuance belongs
in the description and the Q&A, not here.

## 10. Reviews

**Do not solicit any review before the practice has treated patients.** Review
gating and incentivised reviews violate Google's policies and, for a healthcare
practice, create a regulatory problem as well.

When review requests begin, note the Brand Guide §10 rule that is most often
broken: **never confirm or deny that a reviewer is a patient in a public
response.** That is the most common HIPAA exposure in local dental marketing.
All responses are drafted or approved by the Director of Marketing &
Communications.

## 11. Before publishing the profile, confirm

- [x] Opening is within Google's eligibility window and the date is firm — **opened 2026-12-28**
- [x] Public phone number assigned — **(302) 715-0020**. Still confirm it is active and answered during the hours the profile advertises, before the profile goes live.
- [x] **Street number and name verified**: **19411 Plantation Road**, street
      SINGULAR, in **Plantations Professional Park**, park PLURAL. Confirmed by
      the practice 2026-12-29. The Certificate of Occupancy reads "19407
      PLANTATIONS ROAD" and is wrong on the number; do not syndicate it. The
      postcard was right all along and is not a misprint.
- [ ] **Name on the exterior signage reconciled** with the name being submitted
- [x] Suite number confirmed — **Suite 1**
- [x] Someone can receive verification at the address — the office is staffed
- [ ] Name, address, and website match the site character for character
- [ ] Categories reflect only confirmed, credentialed services
- [x] At least eight approved photographs, none of them stock — **13 of the finished office, supplied by the practice, in `public/images/office/`**
- [ ] Description approved by Marketing
- [ ] Hours verified
- [ ] `externalLinks.googleBusinessProfile` and `googleMaps` set in `src/config/practice.ts` (this also populates `sameAs` and `hasMap` in structured data)
- [ ] `geoIsVerified` set to true once the map pin is confirmed, which enables `geo` in structured data
