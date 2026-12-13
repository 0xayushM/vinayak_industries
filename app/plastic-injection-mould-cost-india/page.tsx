import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AnswerPage from '@/components/AnswerPage';
import { isLive } from '@/lib/answerPages';
import { MOULD_COST } from '@/lib/answerPages/mouldCost';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata(MOULD_COST),
  ...(MOULD_COST.ready ? {} : { robots: { index: false, follow: false } }),
};

export default function Page() {
  if (!isLive(MOULD_COST)) notFound();
  return <AnswerPage page={MOULD_COST} />;
}
