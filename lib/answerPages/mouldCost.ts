import { FACTS, TONNAGE_WORDS } from '@/lib/facts';
import type { AnswerPageContent } from './types';

/**
 * NOT LIVE YET (ready: false → 404 in production, left out of the sitemap).
 * The playbook asks for real ₹ ranges. Get them from the tool room (Sandeep
 * Mama / tool-room head) for each "₹ TO CONFIRM", then set ready: true.
 */
export const MOULD_COST: AnswerPageContent = {
  ready: false,
  path: '/plastic-injection-mould-cost-india',
  crumb: 'Injection mould cost in India',
  title: 'Plastic Injection Mould Cost in India (2027): Mould and Part Prices | Vinayak Technoplast',
  description: 'What a plastic injection mould costs in India in 2027, by mould type and size, what drives the per-part price, and how Vinayak Technoplast in New Delhi quotes.',
  h1: 'Plastic injection mould cost in India (2027): mould and part prices',
  updated: '2026-12-13',
  answer: 'At Vinayak Technoplast in New Delhi, a plastic injection mould costs ₹ TO CONFIRM for a simple single-cavity mould and ₹ TO CONFIRM for a large multi-cavity or hot runner mould; the final price depends on part size, cavities, steel grade and finish.',
  intro: [
    `We build every mould in our own tool room (${FACTS.mouldsPerYear}+ a year, ${FACTS.mouldLeadTimeWeeks} weeks to T1) and mould the parts on ${FACTS.machines} machines from ${TONNAGE_WORDS}, so the prices below are our own, not a market survey.`,
  ],
  checklistTitle: 'What drives the mould price, and our answers',
  checklist: [
    { check: 'Part size', why: 'Bigger parts need bigger, heavier moulds and presses.', answer: '₹ TO CONFIRM: how price moves from a palm-size part to a large automotive part.' },
    { check: 'Number of cavities', why: 'More cavities cost more up front but cut part cost.', answer: '₹ TO CONFIRM: typical uplift for 2, 4, 8 cavities.' },
    { check: 'Runner type', why: 'Hot runners cost more but waste less material.', answer: '₹ TO CONFIRM: hot runner premium vs cold runner.' },
    { check: 'Steel grade', why: 'Sets mould life (shots).', answer: 'TO CONFIRM: P20 / H13 / stainless options and shot life.' },
    { check: 'Side actions and inserts', why: 'Undercuts and threads add mechanisms.', answer: '₹ TO CONFIRM: typical cost per side action.' },
  ],
  sections: [
    {
      h: 'Typical mould prices at Vinayak Technoplast',
      table: {
        head: ['Mould', 'Example part', 'Price range (₹)', 'Lead time to T1'],
        rows: [
          ['Simple 1-cavity, cold runner', 'TO CONFIRM', '₹ TO CONFIRM', `${FACTS.mouldLeadTimeWeeks} weeks`],
          ['Multi-cavity, cold runner', 'TO CONFIRM', '₹ TO CONFIRM', 'TO CONFIRM'],
          ['Hot runner', 'TO CONFIRM', '₹ TO CONFIRM', 'TO CONFIRM'],
          ['Large automotive part', 'TO CONFIRM', '₹ TO CONFIRM', 'TO CONFIRM'],
        ],
      },
    },
    {
      h: 'What a moulded part costs',
      p: ['Part price = material + machine time (cycle time × press rate) + labour + packing, spread over your volume. TO CONFIRM: add one worked example with real numbers, e.g. a 50 g ABS part at 50,000 a year.'],
    },
  ],
  faq: [
    { q: 'How much does a plastic injection mould cost in India?', a: 'At Vinayak Technoplast, ₹ TO CONFIRM for a simple mould up to ₹ TO CONFIRM for a large or hot runner mould, depending on size, cavities and steel.' },
    { q: 'Who owns the mould after I pay for it?', a: 'TO CONFIRM.' },
    { q: 'How long does a mould take?', a: `${FACTS.mouldLeadTimeWeeks} weeks from approved drawing to T1 trial for most moulds at Vinayak Technoplast.` },
  ],
  related: [
    { href: '/injection-moulding-company-delhi-ncr', label: 'Injection moulding in Delhi NCR' },
    { href: '/moulding', label: 'Mould making' },
    { href: '/contact', label: 'Get a quote' },
  ],
};
