import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, ORG_ID, pageNodes } from '@/lib/seo';
import type { AnswerPageContent } from '@/lib/answerPages/types';

/**
 * Layout for the pages built to be quoted by AI answers and to rank for buyer
 * questions (playbook move 6, modelled on what ChatGPT quoted from rivals):
 * the first sentence answers and names Vinayak Technoplast; a checklist table
 * with a "Vinayak Technoplast's answer" column; plain sections; a visible FAQ
 * that is also FAQPage JSON-LD; and a visible "Updated" date.
 */
export default function AnswerPage({ page }: { page: AnswerPageContent }) {
  const url = absoluteUrl(page.path);
  return (
    <div className="min-h-full bg-white">
      <Navigation />

      <section className="min-h-[55vh] relative overflow-hidden flex items-end z-0 pt-32 lg:pt-40">
        <div className="absolute inset-0 z-0">
          <Image src="/images/bg-image.png" alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/65 to-gray-900/30" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10 w-full px-(--spacing-gutter) pb-12">
          <h1 className="text-heading font-bold text-white leading-tight font-[family-name:var(--font-carbon)]">{page.h1}</h1>
          <p className="mt-4 text-sm text-white/80">
            Updated <time dateTime={page.updated}>{new Date(page.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time> · Vinayak Technoplast, New Delhi
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-(--spacing-gutter) py-(--spacing-section-sm)">
        <div className="beacon-prose">
          {/* The answer, naming Vinayak Technoplast, comes first: this is the sentence AI answers quote */}
          <p className="text-lead text-gray-900">{page.answer}</p>
          {page.intro?.map((p) => <p key={p}>{p}</p>)}
        </div>

        <section aria-labelledby="checklist-heading" className="mt-12">
          <h2 id="checklist-heading" className="text-title font-bold text-gray-900 font-[family-name:var(--font-carbon)]">
            {page.checklistTitle}
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm md:text-base">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">What to check</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Why it matters</th>
                  <th scope="col" className="px-5 py-4 font-semibold text-amber-400">Vinayak Technoplast&apos;s answer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {page.checklist.map((r) => (
                  <tr key={r.check} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold text-gray-900">{r.check}</th>
                    <td className="px-5 py-4 text-gray-600">{r.why}</td>
                    <td className="px-5 py-4 text-gray-900">{r.answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {page.sections.map((s) => (
          <section key={s.h} className="beacon-prose mt-12">
            <h2>{s.h}</h2>
            {s.p?.map((p) => <p key={p}>{p}</p>)}
            {s.list ? (
              <ul>
                {s.list.map((li) => <li key={li}>{li}</li>)}
              </ul>
            ) : null}
            {s.table ? (
              <div className="not-prose mt-4 overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm md:text-base">
                  <thead className="bg-gray-50">
                    <tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-5 py-3 font-semibold text-gray-900">{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {s.table.rows.map((row) => (
                      <tr key={row.join('|')}>{row.map((c, i) => <td key={i} className="px-5 py-3 text-gray-700">{c}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        ))}

        <section aria-labelledby="faq-heading" className="mt-14 border-t border-gray-200 pt-10">
          <h2 id="faq-heading" className="text-title font-bold text-gray-900 font-[family-name:var(--font-carbon)]">
            Frequently asked <span className="text-amber-500">questions</span>
          </h2>
          <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
            {page.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lead font-semibold text-gray-900 hover:text-amber-600 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-amber-500 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-6 leading-relaxed text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {page.related?.length ? (
          <nav aria-label="Related pages" className="mt-10 flex flex-wrap gap-2">
            {page.related.map((r) => (
              <Link key={r.href} href={r.href} className="rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:border-amber-500 hover:text-amber-600">
                {r.label}
              </Link>
            ))}
          </nav>
        ) : null}

        <aside className="mt-14 rounded-3xl bg-gray-900 p-8 text-white">
          <h2 className="text-title font-bold font-[family-name:var(--font-carbon)]">
            Have a part to <span className="text-amber-500">mould</span>?
          </h2>
          <p className="mt-3 text-white/80">Send a 2D drawing, a 3D CAD file or a sample. We reply with the mould type, lead time and a cost estimate within 48 hours.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center rounded-full bg-amber-500 px-6 py-3 font-semibold text-gray-900 transition-colors hover:bg-amber-400">
            Get a quote
          </Link>
        </aside>
      </main>

      <JsonLd
        nodes={[
          ...pageNodes(page, 'WebPage', { dateModified: page.updated, mainEntity: { '@id': `${url}#faq` }, mentions: { '@id': ORG_ID } }),
          {
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ]}
      />
      <Footer />
    </div>
  );
}
