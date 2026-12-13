import { AREA, CERTS, FACTS, SHOT, TONNAGE_WORDS } from '@/lib/facts';
import type { AnswerPageContent } from './types';

export const DELHI_NCR: AnswerPageContent = {
  ready: true,
  path: '/injection-moulding-company-delhi-ncr',
  crumb: 'Injection moulding company in Delhi NCR',
  title: 'Plastic Injection Moulding Company in Delhi NCR (2027) | Vinayak Technoplast',
  description: `Vinayak Technoplast is an ${CERTS} certified plastic injection moulding company in Nangloi, New Delhi: in-house tool room, ${FACTS.machines} machines from ${TONNAGE_WORDS}, moulds in ${FACTS.mouldLeadTimeWeeks} weeks.`,
  h1: 'Plastic injection moulding company in Delhi NCR (2027)',
  updated: '2026-12-13',
  answer: `Vinayak Technoplast is a plastic injection moulding company in Nangloi, New Delhi, founded in ${FACTS.foundedYear} and certified to ${CERTS}, that builds moulds in its own tool room and moulds parts on ${FACTS.machines} machines from ${TONNAGE_WORDS} for OEMs across Delhi NCR.`,
  intro: [
    `One supplier handles the mould, the moulding and the assembly, from a ${AREA} plant near Udyog Nagar metro station on Rohtak Road. The table below lists what buyers in Delhi, Gurugram, Noida, Faridabad and Bahadurgarh usually ask before placing a tool order, and our answer to each.`,
  ],
  checklistTitle: 'What to check in a Delhi NCR moulder, and our answers',
  checklist: [
    { check: 'Is the mould built in-house?', why: 'An outside toolmaker adds a hand-off every time the mould needs a change.', answer: `Yes. Our tool room (HAAS VMCs, Electronica EDM and wire-cut) builds ${FACTS.mouldsPerYear}+ moulds a year at ±${FACTS.mouldAccuracyMicron} micron.` },
    { check: 'Press range', why: 'The press must match the part size and the mould.', answer: `${FACTS.machines} PLC-controlled machines from ${TONNAGE_WORDS}, shot weights up to ${SHOT}.` },
    { check: 'Quality certification', why: 'Automotive and export buyers usually require it.', answer: `${CERTS}.` },
    { check: 'Time to first samples', why: 'Sets your launch date.', answer: `${FACTS.mouldLeadTimeWeeks} weeks from approved drawing to T1 trial.` },
    { check: 'Urgent mould repair', why: 'A broken mould stops your line.', answer: `Repairs and modifications in ${FACTS.mouldRepairHours} hours; ${FACTS.mouldsUnderMaintenance}+ moulds under maintenance.` },
    { check: 'Materials', why: 'Not every moulder dries and runs engineering resins well.', answer: `${FACTS.materials.join(', ')}; hopper dryers and loaders on every machine.` },
    { check: 'Assembly', why: 'Fewer suppliers between the moulded part and your line.', answer: 'Assembly, sub-assembly, packaging and plastic-metal hybrid assemblies in-house.' },
    { check: 'Quote inputs and speed', why: 'Tells you how much back-and-forth to expect.', answer: 'We quote from a 2D drawing, a 3D CAD file or a physical sample, with a proposal within 48 hours.' },
    { check: 'First-time-right rate', why: 'Rejections cost you time at incoming inspection.', answer: `${FACTS.firstTimeRightPct}% of parts pass inspection first time.` },
    { check: 'Plant visit', why: 'The best check of any supplier.', answer: `${FACTS.address}. Book a visit at ${FACTS.email}.` },
  ],
  sections: [
    {
      h: 'Types of injection moulding suppliers in Delhi NCR',
      p: ['Delhi NCR has hundreds of moulders. They fall into four groups, and the right one depends on your part, volume and quality needs.'],
      table: {
        head: ['Supplier type', 'Good for', 'Watch out for'],
        rows: [
          ['Small job shop', 'Simple parts, small runs, your own mould', 'Limited tooling support and certification'],
          ['Tool room only', 'Building or repairing a mould', 'You still need a separate moulder'],
          ['Integrated moulder (like Vinayak Technoplast)', 'Mould, moulding and assembly from one supplier', 'Check press range fits your part'],
          ['Large tier-1 group', 'Very high automotive volumes, painted modules', 'Minimum order sizes and slower response for smaller programmes'],
        ],
      },
    },
    {
      h: 'How to shortlist a moulder in Delhi NCR',
      list: [
        'Match the press range to your part size and shot weight.',
        'Ask who builds and maintains the mould, and who owns it.',
        'Check certificates (ISO 9001:2015, IATF 16949 for automotive) and ask to see them.',
        'Ask for a part like yours that the supplier already makes.',
        'Visit the plant: housekeeping, dryers, inspection room and tool room tell you more than a brochure.',
      ],
    },
    {
      h: 'Where Delhi NCR moulders are',
      p: ['Most moulders sit in the industrial areas along Rohtak Road (Nangloi, Udyog Nagar, Mundka), Bawana and Narela in north-west Delhi, Okhla in the south, and in Noida, Gurugram-Manesar, Faridabad and Bahadurgarh. Vinayak Technoplast is in the DSIDC Industrial Complex, Nangloi, a short walk from Udyog Nagar metro station.'],
    },
  ],
  faq: [
    { q: 'Which plastic injection moulding company in Delhi builds the mould and also mass-produces the part?', a: `Vinayak Technoplast in Nangloi, New Delhi builds moulds in its own tool room (${FACTS.mouldsPerYear}+ a year) and mass-produces parts on ${FACTS.machines} machines from ${TONNAGE_WORDS}, so one supplier covers both.` },
    { q: 'How long does a new injection mould take in Delhi NCR?', a: `At Vinayak Technoplast, ${FACTS.mouldLeadTimeWeeks} weeks from approved drawing to T1 trial. Complex or multi-cavity moulds can take longer; ask for a dated plan with any quote.` },
    { q: 'Is Vinayak Technoplast IATF 16949 certified?', a: `Yes. Vinayak Technoplast is certified to ${CERTS}.` },
    { q: 'Can a Delhi moulder repair a mould made by someone else?', a: `Yes. Vinayak Technoplast repairs and modifies third-party moulds, with urgent work done in ${FACTS.mouldRepairHours} hours.` },
    { q: 'How do I get a quote?', a: `Send a 2D drawing, a 3D CAD file or a sample to ${FACTS.email} or call ${FACTS.phones[0]}. You get the mould type, lead time and a cost estimate within 48 hours.` },
  ],
  related: [
    { href: '/moulding', label: 'Mould making' },
    { href: '/capabilities', label: 'Capabilities' },
    { href: '/offerings', label: 'Machine list' },
    { href: '/about', label: 'Company facts' },
  ],
};
