/**
 * The blog's posts come from Beacon (beacon.vinayaktechnoplast.com → Blog).
 * Marketers write and approve them there; these helpers read the published
 * ones. They never throw: if Beacon is unreachable or the site key is not
 * set, the blog shows an empty state instead of breaking the build or page.
 */

import { getPost as beaconGetPost, listPosts as beaconListPosts, type BeaconPost, type PostList } from '@beacon/next/content';
import { POST_OVERRIDES } from '@/lib/postOverrides';

export type { BeaconPost };

/** The site's own address; post links and canonicals use it. */
export const SITE_URL = 'https://www.vinayaktechnoplast.com';
export const BLOG_PATH = '/blog';

export async function listPosts(page = 1, tag?: string): Promise<PostList> {
  try {
    const list = await beaconListPosts({ page, tag });
    return { ...list, posts: list.posts.map(withOverride) };
  } catch (error) {
    console.error('Blog: could not list posts from Beacon:', (error as Error).message);
    return { posts: [], page: 1, pages: 1, total: 0 };
  }
}

export async function getPost(slug: string): Promise<BeaconPost | null> {
  try {
    const post = await beaconGetPost(slug);
    return post ? withOverride(post) : null;
  } catch (error) {
    console.error(`Blog: could not load "${slug}" from Beacon:`, (error as Error).message);
    return null;
  }
}

/** Every published post (for the sitemap); at most 20 pages of 12. */
export async function allPosts(): Promise<BeaconPost[]> {
  const first = await listPosts(1);
  const out = [...first.posts];
  for (let p = 2; p <= Math.min(first.pages, 20); p++) out.push(...(await listPosts(p)).posts);
  return out;
}

const escapeHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Applies lib/postOverrides.ts: the new opening replaces the first paragraph
 * Beacon sent (and becomes the card excerpt); a new title replaces the
 * Beacon title on the page and in the post's BlogPosting JSON-LD.
 */
function withOverride(post: BeaconPost): BeaconPost {
  const o = POST_OVERRIDES[post.slug];
  if (!o) return post;
  const opening = `<p>${escapeHtml(o.opening)}</p>`;
  const html = post.html === undefined ? undefined : /^\s*<p[\s>][\s\S]*?<\/p>/i.test(post.html) ? post.html.replace(/^\s*<p[\s>][\s\S]*?<\/p>/i, opening) : opening + post.html;
  const title = o.title ?? post.title;
  const jsonLd = post.jsonLd?.map((node) =>
    o.title && (node['@type'] === 'BlogPosting' || node['@type'] === 'Article') ? { ...node, headline: o.title } : node,
  );
  return { ...post, title, excerpt: o.opening, html, jsonLd };
}

export function postPath(slug: string): string {
  return `${BLOG_PATH}/${slug}`;
}

/**
 * The canonical address: the post's page on this site, unless the marketer
 * set a different canonical in Beacon (a post first published elsewhere).
 */
export function canonicalFor(post: BeaconPost): string {
  const own = `${SITE_URL}${postPath(post.slug)}`;
  const set = post.meta?.canonical;
  if (!set) return own;
  try {
    const u = new URL(set);
    // Beacon builds its default canonical from the site's domain; treat that as ours.
    if (u.hostname.replace(/^www\./, '') === 'vinayaktechnoplast.com' && u.pathname === postPath(post.slug)) return own;
    return set;
  } catch {
    return own;
  }
}

export function formatDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

/** Minutes to read, from the post's HTML (about 220 words a minute). */
export function readingMinutes(html: string | undefined): number {
  const words = (html ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

const BRAND = 'Vinayak Technoplast';

/**
 * The post's title as readers see it. Beacon's older drafts appended a
 * template tail (": Types, Uses and How to Choose") that made titles read as
 * machine-made; strip it, and a stray full stop, until the posts are fixed in Beacon.
 */
export function displayTitle(post: Pick<BeaconPost, 'title'>): string {
  return post.title
    .replace(/\s*:\s*types,\s*uses\s+and\s+how\s+to\s+choose\.?\s*$/i, '')
    .replace(/\.\s*$/, '')
    .trim();
}

/** The <title> without the brand: some Beacon SEO titles already end in "| Vinayak (Technoplast)". */
export function seoTitleCore(post: Pick<BeaconPost, 'title' | 'meta'>): string {
  const raw = post.meta?.title || displayTitle(post);
  return raw.replace(/\s*[|\-–—]\s*vinayak(\s+technoplast)?\s*$/i, '').trim();
}

/** The full <title>: the brand exactly once. */
export function seoTitle(post: Pick<BeaconPost, 'title' | 'meta'>): string {
  return `${seoTitleCore(post)} | ${BRAND}`;
}
