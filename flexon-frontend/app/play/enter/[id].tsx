import { tournamentIds } from '@/features/placeholder';
import { PlayEnterScreen } from '@/features/play/PlayEnterScreen';

/**
 * Pre-rendered ids. Any other id still works on a hard refresh: the server
 * falls back to this route's `[id].html` shell (see scripts/serve-dist.mjs).
 */
export function generateStaticParams(): { id: string }[] {
  return tournamentIds.map((id) => ({ id }));
}

export default PlayEnterScreen;
