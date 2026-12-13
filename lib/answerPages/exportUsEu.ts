import { CERTS, FACTS, SHOT, TONNAGE_WORDS } from '@/lib/facts';
import type { AnswerPageContent } from './types';

/**
 * NOT LIVE YET (ready: false → 404 in production, left out of the sitemap).
 * Fill every "TO CONFIRM" with a true answer from sales (Neha ma'am / Sunny
 * bhaiya), or delete the row, then set ready: true. AI answers punish claims
 * that the rest of the web does not back up, so no guesses here.
 */
export const EXPORT_US_EU: AnswerPageContent = {
  ready: false,
  path: '/injection-moulding-supplier-india-us-eu',
  crumb: 'Injection moulding supplier in India for US & EU buyers',
  title: 'Plastic Injection Moulding Supplier in India for US & EU Buyers (2027) | Vinayak Technoplast',
  description: `Vinayak Technoplast, New Delhi: ${CERTS} certified injection moulding with in-house tooling, ${FACTS.machines} machines from ${TONNAGE_WORDS}, for buyers in the US and Europe.`,
  h1: 'Plastic injection moulding supplier in India for US & EU buyers (2027)',
  updated: '2026-12-13',
  answer: `Vinayak Technoplast is an ${CERTS} certified plastic injection moulding supplier in New Delhi, India, founded in ${FACTS.foundedYear}, that builds moulds in-house and moulds and assembles parts on ${FACTS.machines} machines from ${TONNAGE_WORDS} for OEMs in the US and Europe.`,
  intro: [
    'Buyers in the US and EU usually move moulding to India to cut tooling and part cost, or to add a second source alongside China. The table answers what they ask first.',
  ],
  checklistTitle: 'What US and EU buyers check, and our answers',
  checklist: [
    { check: 'Quality system', why: 'Most US and EU OEMs require a certified supplier.', answer: `${CERTS}.` },
    { check: 'Tooling', why: 'Who builds the mould decides lead time and who fixes it.', answer: `Built in our own tool room: ${FACTS.mouldsPerYear}+ moulds a year, ${FACTS.mouldLeadTimeWeeks} weeks to T1.` },
    { check: 'Press range', why: 'Must fit your part.', answer: `${FACTS.machines} machines, ${TONNAGE_WORDS}, shots up to ${SHOT}.` },
    { check: 'Export experience', why: 'Packing, paperwork and lead times differ for export.', answer: 'TO CONFIRM: countries shipped to, and for how long.' },
    { check: 'Shipping terms', why: 'Sets who pays freight and duty.', answer: 'TO CONFIRM: Incoterms offered (FOB Nhava Sheva / Mundra, CIF, DDP?).' },
    { check: 'Approval documents', why: 'Automotive buyers need PPAP; others need FAI.', answer: 'TO CONFIRM: PPAP levels / first-article inspection reports supplied.' },
    { check: 'Mould ownership', why: 'You should own the tool you pay for.', answer: 'TO CONFIRM: customer owns the mould once paid; transferable on request?' },
    { check: 'Currency and payment', why: 'Avoids FX surprises.', answer: 'TO CONFIRM: quotes in USD / EUR? payment terms?' },
    { check: 'Communication', why: 'Time zones and language slow projects down.', answer: 'TO CONFIRM: English-speaking project contact, response time, overlap hours with US / EU.' },
  ],
  sections: [
    {
      h: 'India or China for injection moulding?',
      p: ['TO CONFIRM with sales: write 3–4 honest sentences on where Vinayak is cheaper or faster than China and where it is not (tooling cost, part cost, freight time, tariffs).'],
    },
  ],
  faq: [
    { q: 'Can an Indian moulder supply US and EU OEMs?', a: `Yes, if it holds the right certifications and controls its tooling. Vinayak Technoplast is ${CERTS} certified and builds its moulds in-house.` },
    { q: 'How long does a mould take before parts can ship?', a: `${FACTS.mouldLeadTimeWeeks} weeks from approved drawing to T1 trial at Vinayak Technoplast, plus sample approval and sea or air freight.` },
  ],
  related: [
    { href: '/injection-moulding-company-delhi-ncr', label: 'Injection moulding in Delhi NCR' },
    { href: '/moulding', label: 'Mould making' },
    { href: '/about', label: 'Company facts' },
  ],
};
