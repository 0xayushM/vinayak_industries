/**
 * Vinayak Technoplast: the one facts sheet.
 *
 * Every figure the site states about the company comes from here (pages,
 * schema.org data, /llms.txt, the About-page facts table). AI answer engines
 * cross-check figures and called out the old contradictions (60 vs 75 T,
 * 30 vs 30+ machines, 4,000 vs 4,500 g), so change a number here and nowhere
 * else, then update the LinkedIn page and directory listings to match.
 *
 * Plant figures are for the Delhi (Nangloi) plant; the machine-by-machine list is
 * the table on app/offerings/page.tsx. Confirmed by Ayush, 13 Dec 2026.
 */

export const FACTS = {
  name: 'Vinayak Technoplast',
  foundedYear: 1990,
  city: 'New Delhi',
  address: 'F-6, DSIDC Industrial Complex, Rohtak Road, Near Udyog Nagar Metro Station, Nangloi, New Delhi 110041, India',
  certifications: ['ISO 9001:2015', 'IATF 16949'],
  machines: 30,
  tonnageMin: 75,
  tonnageMax: 850,
  maxShotWeightG: 4500,
  machineMakes: ['Haitian', 'Shibaura', 'Milacron', 'Toshiba', 'Bole', 'JSW', 'L&T', 'Niigata'],
  facilitySqFt: 35000,
  mouldsPerYear: 200,
  mouldAccuracyMicron: 2,
  mouldLeadTimeWeeks: '2–4',
  mouldMachineRangeT: '10–700',
  mouldsUnderMaintenance: 50,
  mouldRepairHours: '24–72',
  firstTimeRightPct: 99.9,
  materials: ['ABS', 'polycarbonate (PC)', 'nylon (PA)', 'polypropylene (PP)', 'PMMA', 'polystyrene', 'SAN', 'glass-filled grades'],
  industries: ['automotive', 'EV', 'electrical', 'telecom', 'medical', 'household and kitchenware', 'power tools', 'industrial'],
  email: 'sales@vinayaktechnoplast.com',
  phones: ['+91-9311378904', '+91-9999394814'],
  /** Other firms AI answers and directories confuse Vinayak with. */
  notToBeConfusedWith: ['Vinayak Engineering Works', 'Vinayak Mould and Die System', 'Vinayak Technoplast, Roorkee'],
} as const;

/** "1990" → years in business today, e.g. 36. */
export const yearsInBusiness = () => new Date().getFullYear() - FACTS.foundedYear;

/** "75–850 T" */
export const TONNAGE = `${FACTS.tonnageMin}–${FACTS.tonnageMax} T`;
/** "75 to 850 tonnes" */
export const TONNAGE_WORDS = `${FACTS.tonnageMin} to ${FACTS.tonnageMax} tonnes`;
/** "4,500 g" */
export const SHOT = `${FACTS.maxShotWeightG.toLocaleString('en-IN')} g`;
/** "35,000 sq ft" */
export const AREA = `${FACTS.facilitySqFt.toLocaleString('en-IN')} sq ft`;
/** "ISO 9001:2015 and IATF 16949" */
export const CERTS = FACTS.certifications.join(' and ');

/** One line, reused verbatim wherever the company is introduced (site, directories, LinkedIn). */
export const ONE_LINE_PITCH =
  `Vinayak Technoplast is an ${CERTS} certified plastic injection moulding manufacturer in New Delhi, founded in ${FACTS.foundedYear}, ` +
  `that builds moulds in its own tool room and moulds parts on ${FACTS.machines} machines from ${TONNAGE_WORDS}.`;

/** Rows for the About-page facts table and /llms.txt. */
export const FACT_ROWS: Array<[string, string]> = [
  ['Founded', `${FACTS.foundedYear}, New Delhi`],
  ['Certifications', CERTS],
  ['Injection moulding machines', `${FACTS.machines}, PLC-controlled, ${TONNAGE_WORDS} clamp force`],
  ['Maximum shot weight', SHOT],
  ['Machine makes', FACTS.machineMakes.join(', ')],
  ['Facility', `${AREA}, Nangloi, New Delhi`],
  ['In-house tool room', `${FACTS.mouldsPerYear}+ moulds a year, ±${FACTS.mouldAccuracyMicron} micron, for ${FACTS.mouldMachineRangeT} T machines`],
  ['Mould lead time', `${FACTS.mouldLeadTimeWeeks} weeks from approved drawing to T1 trial`],
  ['Mould repair', `${FACTS.mouldsUnderMaintenance}+ moulds under maintenance; urgent repairs in ${FACTS.mouldRepairHours} hours`],
  ['First-time-right rate', `${FACTS.firstTimeRightPct}%`],
  ['Materials', FACTS.materials.join(', ')],
  ['Industries served', FACTS.industries.join(', ')],
  ['Contact', `${FACTS.email} · ${FACTS.phones.join(' · ')}`],
];
