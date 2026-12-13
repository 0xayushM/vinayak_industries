#!/usr/bin/env node
/**
 * Builds docs/disavow.txt for Google Search Console from a backlink export.
 *
 *   node scripts/build-disavow.mjs <export.csv> [more.csv ...]
 *
 * Works with an SE Ranking / Moz / Ahrefs backlink export (rows with the
 * linking URL, anchor text and page title) or Search Console's
 * "Top linking sites" export (domains only). A row is treated as spam when its
 * text matches the patterns the Dec 2026 teardown found (anchor "Increase
 * Organic Traffic with High Quality … Backlinks", "Premium Link Building
 * Services", URL shorteners, auto "domain report" pages, throwaway TLDs).
 * Known-good domains are never disavowed. Review docs/disavow-review.txt
 * before uploading: it lists every domain the script kept back.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const SEED = [
  // Seen in the teardown (12 Dec 2026); the rest come from the export.
  '1stcallglasscare.com', 'quero.party', 'analyticshaven.top', 'dailymusings.top', 'factmags.com',
  'urls-shortener.eu', 'bye.fyi', 'anchorurl.cloud', 'backlinks-checker.com', 'byteshort.xyz',
  'blogsphere.top', 'shortenurls.eu', 'businessvocal.com',
];
const KEEP = [
  'vinayaktechnoplast.com', 'ayushmangal.com', 'edhway.com', 'edhway.studio', 'linkedin.com', 'google.com',
  'indiamart.com', 'tradeindia.com', 'kompass.com', 'justdial.com', 'facebook.com', 'instagram.com', 'youtube.com', 'x.com', 'twitter.com',
];
const SPAM_TEXT = [
  /increase organic traffic/i, /high quality .*backlinks?/i, /backlink service/i, /link building/i, /guest[- ]post/i,
  /buy (?:cheap )?backlinks?/i, /seo (?:package|service)/i, /url shortener|shorten(?:er)? url/i, /domain (?:report|stats|value|worth)/i,
  /website (?:worth|value|stats)/i,
];
const SPAM_HOST = [/\.(top|xyz|party|cloud|fyi|icu|buzz|click|link|site|online|space|monster)$/i, /short|url|link|backlink|seo|stats|worth|rank/i];

const files = process.argv.slice(2);
if (!files.length) { console.error('Usage: node scripts/build-disavow.mjs <export.csv> [more.csv ...]'); process.exit(1); }

const hostOf = (s) => {
  const m = String(s).trim().replace(/^"|"$/g, '').match(/^(?:https?:\/\/)?([a-z0-9.-]+\.[a-z]{2,})(?:[/:?#]|$)/i);
  return m ? m[1].toLowerCase().replace(/^www\./, '') : null;
};
const root = (h) => h.split('.').slice(-2).join('.') === 'co.in' || h.endsWith('.co.uk') ? h.split('.').slice(-3).join('.') : h.split('.').slice(-2).join('.');
const kept = (h) => KEEP.some((k) => h === k || h.endsWith(`.${k}`));

const spam = new Set(SEED);
const review = new Map();
for (const f of files) {
  for (const line of readFileSync(f, 'utf8').split(/\r?\n/).slice(1)) {
    if (!line.trim()) continue;
    const host = line.split(/[,\t;]/).map(hostOf).find(Boolean);
    if (!host) continue;
    const domain = root(host);
    if (kept(domain)) continue;
    if (SPAM_TEXT.some((r) => r.test(line)) || SPAM_HOST.some((r) => r.test(domain))) spam.add(domain);
    else review.set(domain, (review.get(domain) ?? 0) + 1);
  }
}
for (const d of spam) review.delete(d);

const today = new Date().toISOString().slice(0, 10);
writeFileSync('docs/disavow.txt', [
  `# Disavow file for www.vinayaktechnoplast.com, built ${today} by scripts/build-disavow.mjs`,
  '# Spam link network that appeared Oct–Nov 2026 (anchor "Increase Organic Traffic with High Quality … Backlinks") plus URL-shortener and auto-report pages.',
  ...[...spam].sort().map((d) => `domain:${d}`),
  '',
].join('\n'));
writeFileSync('docs/disavow-review.txt', [
  `# Domains NOT disavowed (${today}). Check each; add a real spam one to SEED in scripts/build-disavow.mjs and run again.`,
  ...[...review.entries()].sort((a, b) => b[1] - a[1]).map(([d, n]) => `${d}\t${n} link(s)`),
  '',
].join('\n'));
console.log(`docs/disavow.txt: ${spam.size} domains · docs/disavow-review.txt: ${review.size} to check by hand`);
