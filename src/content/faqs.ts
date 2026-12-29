import {
  address,
  email,
  hoursSummary,
  openedOnLabel,
  parentOrganization,
  phoneNumber,
  practiceName,
} from '@/config/practice'

export interface Faq {
  question: string
  answer: string
}

/**
 * Opening FAQ. Rendered visibly on the homepage and the Opening FAQ page, and
 * only then emitted as FAQPage structured data. Answers are plain text so the
 * same string serves both the visible copy and the JSON-LD, which keeps them
 * from drifting apart.
 */
export const openingFaqs: Faq[] = [
  {
    question: `Is ${practiceName} open?`,
    answer: `Yes. We opened on ${openedOnLabel} and are seeing patients at ${address.line1}, ${address.line2}, in ${address.city}. Call ${phoneNumber} to book, or request an appointment online and our team will call you back.`,
  },
  {
    question: 'Where is the office?',
    answer: `${address.line1}, ${address.line2}, ${address.city}, ${address.stateName} ${address.postalCode}, in ${address.complex}. Parking is directly in front of the building, on one level.`,
  },
  {
    question: 'What are the office hours?',
    answer: `${hoursSummary}. We are closed at weekends. If you call outside those hours, leave a message and we will call you back.`,
  },
  {
    question: 'Can I schedule an appointment now?',
    answer: `Yes. Call ${phoneNumber} during office hours, or use the Request an Appointment page and our team will call you back to confirm a time. We are accepting new patients.`,
  },
  {
    question: 'How can I contact the practice?',
    answer: `Call ${phoneNumber} during office hours, or email ${email}. The phone is the fastest route to an appointment.`,
  },
  {
    question: 'What services do you offer?',
    answer:
      'General and preventive dentistry, restorative dentistry, cosmetic dentistry, dental implants and emergency care. Dr. Cottone provides all of them. Periodontal care is next door at Periodontal Associates of Delaware in Suite 4.',
  },
  {
    question: 'Will you accept my insurance?',
    answer:
      'We are in network with MetLife Dental, Principal Dental and Benecare Dental. If you are covered by one of those, you pay only your share on the day, at the contracted fee, and we bill your insurer directly. For any other plan we are out of network and offer courtesy billing: you pay in full on the day, we file the claim for you, and your insurer reimburses you rather than us. Out of network does not mean not covered, but it usually means covered differently. Check the network name on your card as well as the insurer, and bring it with you.',
  },
  {
    question: 'Who are the providers?',
    answer:
      'Dr. Jonathon Cottone, DDS is the dentist at Smile Studio of Rehoboth. You can read about his training and background on our Meet the Team page. The rest of the team will be introduced there by name.',
  },
]

/**
 * New patient FAQ. Written for the pre-opening period and revised at opening.
 * See docs/OPENING-TRANSITION-CHECKLIST.md.
 */
export const newPatientFaqs: Faq[] = [
  {
    question: 'How do I become a patient?',
    answer:
      `Call ${phoneNumber} and our team will register you and book your first visit, or request an appointment online and we will call you back.`,
  },
  {
    question: 'What should I bring to a first visit?',
    answer:
      'Bring a photo ID, your dental insurance information if you have coverage, a list of any medications you take, and the name of your physician. If you have had X-rays taken elsewhere in the last year, we can often request them so they do not need to be repeated.',
  },
  {
    question: 'How long is a first appointment?',
    answer:
      'A comprehensive new patient examination typically takes longer than a routine visit, because it includes a full assessment and a conversation about your history and goals. Our team will tell you the length when they book you in.',
  },
  {
    question: 'What if I am anxious about dental visits?',
    answer:
      'Tell us before your visit, not during it. Dental anxiety is common and it is far easier to plan around when we know in advance. We can start with a conversation only, no treatment, if that is what makes the first visit possible.',
  },
  {
    question: 'Do you see children and families?',
    answer:
      'Yes, we see families. If you are booking for a child, mention their age when you call and our team will tell you what to expect from the first visit.',
  },
  {
    question: 'What will treatment cost?',
    answer:
      `We will give you written costs before treatment is scheduled. We have not published a fee schedule on this website, and we will not quote a price we cannot honor. Call ${phoneNumber} and our team will talk through the cost of your treatment before you commit to it.`,
  },
  {
    question: 'Do you offer payment plans?',
    answer:
      `Financing options are still being set up. Call ${phoneNumber} and our team will tell you exactly what is available today and talk through the cost of your treatment before you commit to it.`,
  },
  {
    question: 'Are you accepting new patients?',
    answer: `Yes. Call ${phoneNumber} or request an appointment online and we will get you booked in.`,
  },
]

export const affiliationFaqs: Faq[] = [
  {
    question: `What is ${parentOrganization}?`,
    answer: `${parentOrganization} is a Delaware-based network of dental and healthcare professionals working together to provide comprehensive, patient-centered care, with practices in Delaware, Pennsylvania, and Maryland.`,
  },
  {
    question: 'Does that mean this is a corporate dental office?',
    answer: `${practiceName} is the practice you will visit, and the relationship you build is with the team here. ${parentOrganization} provides the shared infrastructure behind it, including administrative support and access to a broader professional network. Your care decisions are made in this office, with your provider.`,
  },
  {
    question: 'Will every service in the network be available in Rehoboth Beach?',
    answer:
      'No. Some specialty care is provided at other locations. Where that is the case we will tell you plainly, including how far you would need to travel, so you can decide what works for you.',
  },
]
