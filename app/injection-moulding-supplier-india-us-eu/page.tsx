import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AnswerPage from '@/components/AnswerPage';
import { isLive } from '@/lib/answerPages';
import { EXPORT_US_EU } from '@/lib/answerPages/exportUsEu';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata(EXPORT_US_EU),
  ...(EXPORT_US_EU.ready ? {} : { robots: { index: false, follow: false } }),
};

export default function Page() {
  if (!isLive(EXPORT_US_EU)) notFound();
  return <AnswerPage page={EXPORT_US_EU} />;
}
