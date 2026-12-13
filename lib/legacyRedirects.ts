/**
 * Addresses from the old WordPress site (found in the Wayback Machine, Dec 2026)
 * and the page that now covers each one. proxy.ts sends them there with a
 * single 301, so Google and AI crawlers stop ending on a 404 after 3 hops.
 *
 * Keys: lower-case, no trailing slash. Add a line here when another old
 * address shows up in Search Console → Pages → Not found (404).
 */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/about-us': '/about',
  '/management-team': '/about',
  '/infrastructure': '/capabilities',
  '/manufacturing-and-rd': '/capabilities',
  '/manufacturing-shop-floor': '/capabilities',
  '/lab-testing-facilities': '/capabilities',
  '/product-design-and-development': '/capabilities',
  '/automotive-exterior-parts': '/product-line',
  '/electrical-products': '/product-line',
  '/household-product': '/product-line',
  '/medical-industies': '/product-line',
  '/medical-industries': '/product-line',
  '/power-tool-parts': '/product-line',
  '/feed': '/blog/rss.xml',
  '/home': '/',
};
