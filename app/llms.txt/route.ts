import { SITE_URL, allPosts, canonicalFor, displayTitle, postPath } from '@/lib/blog';
import { ANSWER_PAGES } from '@/lib/answerPages';
import { FACT_ROWS, FACTS, ONE_LINE_PITCH } from '@/lib/facts';

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants,
 * with the facts sheet up front so they quote the right figures. Rendered per
 * request like the sitemap; the Beacon post list underneath is cached 5 minutes.
 */
export const dynamic = 'force-dynamic';

const PAGES: Array<[string, string, string]> = [
  ['/', 'Home', 'What Vinayak Technoplast does, in one page'],
  ['/about', 'About and company facts', 'History, management team, quality policy and the facts table'],
  ['/capabilities', 'Capabilities', 'Tool room, moulding shop floor, assembly and testing lab'],
  ['/offerings', 'Offerings and machine list', 'Services and every moulding machine with tonnage and shot weight'],
  ['/moulding', 'Mould making', 'Mould types, tool-room machines, lead times and mould repair'],
  ['/product-line', 'Product line', 'Parts made for automotive, household, industrial, power-tool, electrical, medical and telecom OEMs'],
  ['/ev', 'EV components', 'Injection-moulded plastic parts for electric vehicles'],
  ['/contact', 'Contact and quotes', 'Address, phone numbers and the quote form'],
];

export async function GET() {
  const posts = (await allPosts()).filter((p) => !p.meta?.noindex && canonicalFor(p) === `${SITE_URL}${postPath(p.slug)}`);
  const link = (path: string, label: string, note: string) => `- [${label}](${SITE_URL}${path === '/' ? '' : path}): ${note}`;

  const body = [
    `# ${FACTS.name}`,
    '',
    `> ${ONE_LINE_PITCH}`,
    '',
    `${FACTS.name} is based at ${FACTS.address}. It is a different company from ${FACTS.notToBeConfusedWith.join(', ')}.`,
    '',
    '## Facts',
    '',
    ...FACT_ROWS.map(([k, v]) => `- ${k}: ${v}`),
    '',
    '## Pages',
    '',
    ...PAGES.map(([path, label, note]) => link(path, label, note)),
    ...ANSWER_PAGES.filter((p) => p.ready).map((p) => link(p.path, p.h1, p.description)),
    '',
    '## Buyer guides (blog)',
    '',
    ...posts.map((p) => link(postPath(p.slug), displayTitle(p), p.excerpt.replace(/\s+/g, ' ').trim())),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600' } });
}
