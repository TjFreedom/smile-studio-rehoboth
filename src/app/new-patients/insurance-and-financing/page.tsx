import type { Metadata } from 'next'
import { ProsePage, type Block } from '@/components/ProsePage'
import { pageMetadata } from '@/lib/seo'
import { inNetworkPlans } from '@/config/practice'

const TITLE = 'Insurance and Financing'
const DESCRIPTION =
  'Smile Studio of Rehoboth in Rehoboth Beach, DE is in network with MetLife, Principal and Benecare Dental. For other plans we offer courtesy billing and submit your claim for you.'
const PATH = '/new-patients/insurance-and-financing'

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

const blocks: Block[] = [
  {
    type: 'p',
    text: 'Dental costs are one of the main reasons people postpone care, and dental insurance is one of the more confusing products a person is expected to understand. Here is exactly where we stand, in plain terms.',
  },

  { type: 'h2', text: 'Plans we are in network with' },
  {
    type: 'ul',
    items: [...inNetworkPlans],
  },
  {
    type: 'p',
    text: 'Being in network means we hold a contract with that insurer setting the fees we charge their members. If you are covered by one of the plans above, you pay only your share on the day, at the contracted rate, and we bill your insurer directly for the rest.',
  },
  {
    type: 'p',
    text: 'Check the network name printed on your insurance card as well as the insurer. Large insurers run more than one network, and the card is what decides how your claim is priced. If you are not sure, bring the card and our team will check it before any treatment is agreed.',
  },

  { type: 'h2', text: 'If your plan is not on that list' },
  {
    type: 'p',
    text: 'We are out of network with it, and we offer courtesy billing instead. Two phrases get used almost interchangeably and they are not the same thing. "We take your insurance" means a practice is in network, having signed a contract that sets discounted fees. "We bill your insurance" means the practice submits the paperwork on your behalf. For plans outside the list above, we do the second.',
  },
  {
    type: 'p',
    text: 'In practice: you do not file your own claim, we prepare it and send it. But because we are out of network with that plan, it may reimburse at a different rate than it would for a contracted practice, and the difference is yours. Out of network does not mean not covered. It usually means covered differently, and how differently depends entirely on your plan.',
  },

  { type: 'h2', text: 'What you pay on the day' },
  {
    type: 'p',
    text: 'This is the part worth reading twice, because the answer is different depending on which of the two groups above you are in, and it decides what happens to your money.',
  },
  {
    type: 'p',
    text: 'If you are covered by one of our in-network plans: you pay your estimated share at the visit, which is the copay, coinsurance or remaining deductible calculated at the contracted fee. We bill your insurer for the rest and they pay us directly. You do not wait for a reimbursement.',
  },
  {
    type: 'p',
    text: 'If your plan is not one of those: you pay in full on the day, we file the claim for you, and your insurer reimburses YOU rather than us. The practical effect is that you are out of pocket between the visit and your insurer paying you back, and how long that takes is up to them. In exchange you are never waiting on a claim to find out what you owe, and you will not get an invoice months later for a balance an insurer declined.',
  },
  {
    type: 'p',
    text: 'Either way, you will know the number before treatment is agreed, not after. If a claim is slow or questioned we will help you chase it, including when the payment is going to you rather than to us.',
  },

  { type: 'h2', text: 'What is not settled yet' },
  {
    type: 'ul',
    items: [
      'Whether the practice will join further networks beyond the three above',
      'Whether an in-house membership plan will be offered for patients without insurance',
      'Which third-party financing options will be available',
      'The fee schedule, and accepted payment methods',
    ],
  },
  {
    type: 'p',
    text: 'Our scheduling team can answer these for your specific situation when they call to confirm your appointment, and every one of them will be published here before we open.',
  },

  { type: 'h2', text: 'How we will handle costs' },
  {
    type: 'p',
    text: 'You will have written costs before treatment is scheduled. Where insurance is involved, that estimate will show what we expect the plan to cover and what we expect to remain your responsibility.',
  },
  {
    type: 'p',
    text: 'An estimate is an estimate. Coverage depends on your specific plan, your annual maximum, what you have already used this year, waiting periods, and how the insurer classifies a given procedure. Any practice that tells you exactly what insurance will pay before the claim is processed is guessing, and we would rather say so.',
  },
  {
    type: 'p',
    text: 'If an estimate changes, you will hear about it before the work happens rather than on the invoice.',
  },

  { type: 'h2', text: 'A few things worth knowing about dental insurance' },
  {
    type: 'p',
    text: 'None of this is specific to us, and all of it is worth understanding before you need it.',
  },
  {
    type: 'ul',
    items: [
      'Most dental plans have an annual maximum, and it is often lower than people expect. Once it is used, further treatment in that plan year is generally your responsibility.',
      'Benefits usually reset each plan year and unused benefit does not carry over. Where a treatment plan can reasonably be sequenced across two plan years, that is worth discussing.',
      'Many plans have waiting periods for major treatment after enrolment.',
      'Being "in network" affects the fee, not the quality of care. This is worth repeating because it is the single most misunderstood point, and it is directly relevant to us: out of network does not mean not covered.',
      'A pre-treatment estimate submitted to your insurer before major work is often the clearest way to find out what will actually be paid. Where a case warrants it, we will submit one.',
    ],
  },

  { type: 'h2', text: 'If you do not have dental insurance' },
  {
    type: 'p',
    text: 'A substantial number of adults do not, and it should not be a barrier to being seen. Whether we will offer an in-house membership plan has not been decided. If we do, it will be described plainly, with what it includes, what it does not, and what it costs.',
  },
  {
    type: 'p',
    text: 'What we can commit to now is transparency: you will know the cost before you agree to treatment, and treatment that can be staged over time will be offered that way rather than presented as all or nothing.',
  },

  { type: 'h2', text: 'What we will not do' },
  {
    type: 'ul',
    items: [
      'Claim to "accept most insurance" without being able to substantiate it.',
      'List a named plan before participation is verified.',
      'Present an estimate as a guarantee of coverage.',
      'Advertise a discount or new-patient offer without stating its conditions and expiry.',
    ],
  },
]

export default function Page() {
  return (
    <ProsePage
      eyebrow="New patients"
      title="Insurance and Financing"
      lede="What we can tell you today, what is still being confirmed, and how we will handle costs once we open."
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'New Patients', path: '/new-patients' },
        { name: 'Insurance and Financing', path: PATH },
      ]}
      seo={{ name: TITLE, description: DESCRIPTION, path: PATH }}
      blocks={blocks}
      related={[
        { label: 'New Patient Information', href: '/new-patients' },
        { label: 'What to Expect', href: '/new-patients/what-to-expect' },
        { label: 'Frequently Asked Questions', href: '/new-patients/faq' },
      ]}
    />
  )
}
