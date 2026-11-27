/**
 * The one client the web app uses. Hooks import `api` from here; nothing outside `src/api` imports an adapter.
 *
 * `EXPO_PUBLIC_API_ADAPTER` picks the adapter when the web app is built: `mock` (the default) or `supabase`.
 */
import { z } from 'zod';

import type { ApiClient } from './client';
import { type MockControls, mockClient, mockControls } from './mock';
import { supabaseClient } from './supabase';

export * from './client';

const AdapterNameSchema = z.enum(['mock', 'supabase']);
export type AdapterName = z.infer<typeof AdapterNameSchema>;

/** The adapter a value of `EXPO_PUBLIC_API_ADAPTER` names. A misspelt name stops the build's first load: it never falls back to the mock in silence. */
export function adapterName(value: string | undefined): AdapterName {
  return AdapterNameSchema.parse(value === undefined || value === '' ? 'mock' : value);
}

const adapters: Record<AdapterName, ApiClient> = { mock: mockClient, supabase: supabaseClient };

// shortcut: both adapters are in the bundle; split them by a build-time import once the mock's size shows up in the performance budget (HRD-002).
export const api: ApiClient = adapters[adapterName(process.env.EXPO_PUBLIC_API_ADAPTER)];

declare global {
  /** The mock adapter's controls, for Playwright and the browser console. There only while the mock is the adapter. */
  var __FLEXON_MOCK__: MockControls | undefined;
}
if (api === mockClient) globalThis.__FLEXON_MOCK__ = mockControls;
