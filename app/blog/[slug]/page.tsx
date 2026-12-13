import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, ChevronDown, Clock } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { BLOG_PATH, canonicalFor, displayTitle, formatDate, getPost, readingMinutes, seoTitle, seoTitleCore } from '@/lib/blog';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: 'Post not found | Vinayak Technoplast' };
  const title = seoTitleCore(post);
  const description = post.meta?.description || post.excerpt;
  const url = canonicalFor(post);
  return {
    title: seoTitle(post),
    description,
    alternates: { canonical: url },
    robots: post.meta?.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      siteName: 'Vinayak Technoplast',
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: post.author ? [post.author] : undefined,
      tags: post.tags,
      images: post.cover ? [post.cover] : ['/logo/logo.png'],
    },
    twitter: { card: 'summary_large_image', title, description, images: post.cover ? [post.cover] : ['/logo/logo.png'] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <div className="min-h-full bg-white">
      <Navigation />

      {/* Grows downward with long titles; the top padding keeps the title clear of the fixed navbar */}
      <section className="min-h-[60vh] relative overflow-hidden flex items-end z-0 pt-32 lg:pt-40">
        <div className="absolute inset-0 z-0">
          {post.cover ? (
            // eslint-disable-next-line @next/next/no-img-element -- Beacon serves short-lived signed image links
            <img src={post.cover} alt="" className="h-full w-full object-cover" />
          ) : (
            <Image src="/images/bg-image.png" alt="" fill className="object-cover" priority />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/60 to-gray-900/30" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10 w-full px-(--spacing-gutter) pb-12">
          <Link href={BLOG_PATH} className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-amber-400">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All posts
          </Link>
          <h1 className="text-heading font-bold text-white leading-tight font-[family-name:var(--font-carbon)]">{displayTitle(post)}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
            {post.author ? <span>{post.author}</span> : null}
            {post.publishedAt ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {formatDate(post.publishedAt)}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {readingMinutes(post.html)} min read
            </span>
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-(--spacing-gutter) py-(--spacing-section-sm)">
        {/* Beacon sanitises the HTML before it leaves Beacon. */}
        <article className="beacon-prose" dangerouslySetInnerHTML={{ __html: post.html ?? '' }} />

        {/* The questions Beacon also sends as FAQPage JSON-LD; search engines want them visible on the page too. */}
        {post.faq?.length ? (
          <section aria-labelledby="faq-heading" className="mt-14 border-t border-gray-200 pt-10">
            <h2 id="faq-heading" className="text-title font-bold text-gray-900 font-[family-name:var(--font-carbon)]">
              Frequently asked <span className="text-amber-500">questions</span>
            </h2>
            {/* Native <details>: works without JavaScript, and the answers stay in the HTML for crawlers */}
            <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
              {post.faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lead font-semibold text-gray-900 hover:text-amber-600 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-amber-500 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-6 whitespace-pre-line leading-relaxed text-gray-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {post.tags.length ? (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Link key={t} href={`${BLOG_PATH}?tag=${encodeURIComponent(t)}`} className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-700 hover:border-amber-500 hover:text-amber-600">
                {t}
              </Link>
            ))}
          </div>
        ) : null}

        <aside className="mt-14 rounded-3xl bg-gray-900 p-8 text-white">
          <h2 className="text-title font-bold font-[family-name:var(--font-carbon)]">
            Have a part to <span className="text-amber-500">mould</span>?
          </h2>
          <p className="mt-3 text-white/80">Share your drawing or sample. We reply with a quote, the right material and a realistic timeline.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center rounded-full bg-amber-500 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-400">
            Get a quote
          </Link>
        </aside>
      </main>

      {post.jsonLd?.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j).replace(/</g, '\\u003c') }} />
      ))}

      <Footer />
    </div>
  );
}
