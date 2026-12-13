import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';
import { beaconBotTap } from '@beacon/next/middleware';
import { LEGACY_REDIRECTS } from '@/lib/legacyRedirects';

const CANONICAL_HOST = 'www.vinayaktechnoplast.com';
const APEX_HOST = 'vinayaktechnoplast.com';

/**
 * Next 16 renamed middleware.ts to proxy.ts.
 *
 * 1. Redirects, always in one hop (next.config.ts turns off Next's own
 *    trailing-slash redirect so it cannot add a hop in front of these):
 *    - an old WordPress address → its new page (301)
 *    - the bare domain → www, same path (301; only reached if the bare domain
 *      is attached to this project in Vercel without Vercel's own redirect)
 *    - any other address ending in "/" → the same address without it (308)
 * 2. Beacon's AI-bot tap on every page that is actually served.
 */
export function proxy(req: NextRequest, event: NextFetchEvent) {
  const url = req.nextUrl;
  const host = (req.headers.get('host') ?? '').toLowerCase();
  const isApex = host === APEX_HOST;

  const trimmed = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') || '/' : url.pathname;
  const legacy = LEGACY_REDIRECTS[trimmed.toLowerCase()];

  if (legacy || isApex || trimmed !== url.pathname) {
    // A plain URL, not url.clone(): NextURL re-adds the trailing slash it was
    // given, which turned "/offerings/" into a redirect loop.
    const base = isApex ? `https://${CANONICAL_HOST}` : url.origin;
    const target = new URL(`${legacy ?? trimmed}${url.search}`, base);
    return NextResponse.redirect(target, legacy || isApex ? 301 : 308);
  }

  beaconBotTap(req, { event }); // only AI and search bots; never slows the page
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
