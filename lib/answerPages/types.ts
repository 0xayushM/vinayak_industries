import type { PageInfo } from '@/lib/seo';

export type AnswerPageContent = PageInfo & {
  /** false keeps the page out of production (404) and out of the sitemap until its open facts are filled in */
  ready: boolean;
  h1: string;
  /** ISO date shown as "Updated …" and used as dateModified */
  updated: string;
  /** first sentence on the page: answers the query and names Vinayak Technoplast with hard facts */
  answer: string;
  intro?: string[];
  checklistTitle: string;
  checklist: Array<{ check: string; why: string; answer: string }>;
  sections: Array<{ h: string; p?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } }>;
  faq: Array<{ q: string; a: string }>;
  related?: Array<{ href: string; label: string }>;
};
