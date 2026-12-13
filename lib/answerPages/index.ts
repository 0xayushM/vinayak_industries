import { DELHI_NCR } from './delhiNcr';
import { EXPORT_US_EU } from './exportUsEu';
import { MOULD_COST } from './mouldCost';

export const ANSWER_PAGES = [DELHI_NCR, EXPORT_US_EU, MOULD_COST];

/** Live in production only once their facts are filled in; always visible in `npm run dev`. */
export const isLive = (p: { ready: boolean }) => p.ready || process.env.NODE_ENV !== 'production';
