import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AnswerPage from '@/components/AnswerPage';
import { isLive } from '@/lib/answerPages';
import { DELHI_NCR } from '@/lib/answerPages/delhiNcr';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata(DELHI_NCR),
  ...(DELHI_NCR.ready ? {} : { robots: { index: false, follow: false } }),
};

export default function Page() {
  if (!isLive(DELHI_NCR)) notFound();
  return <AnswerPage page={DELHI_NCR} />;
}
