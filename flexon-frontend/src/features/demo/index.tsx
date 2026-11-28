/**
 * D-27: the Demo dock, in mock builds only. Read straight from `process.env` in an if/else, as `src/api/index.ts`
 * does, so Metro folds the branch: a Supabase bundle holds none of the dock, its copy or its links (SEC-08).
 */
import type { ComponentType } from 'react';

import type { DemoDockProps } from './DemoDock';

let Dock: ComponentType<DemoDockProps> | null;
if (process.env.EXPO_PUBLIC_API_ADAPTER === 'supabase') {
  Dock = null;
} else {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  Dock = (require('./DemoDock') as typeof import('./DemoDock')).DemoDock;
}

/** The dock's button where `where` says; nothing on the real backend. */
export const DemoDock: ComponentType<DemoDockProps> = (props) =>
  Dock ? <Dock {...props} /> : null;
