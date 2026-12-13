import { FACT_ROWS } from '@/lib/facts';

/**
 * Vinayak Technoplast at a glance: every figure from lib/facts.ts in one plain
 * HTML table, so buyers, Google and AI answer engines read the same numbers.
 */
export default function FactsTable({ className = '' }: { className?: string }) {
  return (
    <section aria-labelledby="facts-heading" className={`bg-white rounded-[40px] md:rounded-[50px] p-8 lg:p-12 ${className}`}>
      <h2 id="facts-heading" className="text-title font-bold text-gray-900 font-[family-name:var(--font-carbon)] mb-8">
        VINAYAK TECHNOPLAST <span className="text-amber-500">AT A GLANCE</span>
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Vinayak Technoplast company facts</caption>
          <tbody className="divide-y divide-gray-200">
            {FACT_ROWS.map(([label, value]) => (
              <tr key={label}>
                <th scope="row" className="py-4 pr-6 align-top font-semibold text-gray-900 whitespace-nowrap">{label}</th>
                <td className="py-4 text-gray-700">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
