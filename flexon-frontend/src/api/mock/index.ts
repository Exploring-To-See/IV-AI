/**
 * The mock adapter. Part 1 ships its data (`./seed`); its behaviour (the in-memory store, permissions, the
 * live-score ticker, the rolling clock, latency and failure switches, test hooks) is part 2. Until then this
 * placeholder has every method of `ApiClient` and answers each with the typed `not_implemented` error, so the
 * build and the adapter switch work.
 */
import { type Result, err } from '../../contract';
import { type ApiClient, type ApiNamespace, type RealtimeApi, apiSpec } from '../client';

type Method = () => Promise<Result<never>>;

const placeholder = (namespace: ApiNamespace): Record<string, Method> =>
  Object.fromEntries(
    Object.keys(apiSpec[namespace]).map((name): [string, Method] => {
      const method = `${namespace}.${name}`;
      return [name, async () => err('not_implemented', `${method} is not in the mock adapter yet`, undefined, { method })];
    }),
  );

const namespaces = Object.fromEntries(
  (Object.keys(apiSpec) as ApiNamespace[]).map((namespace) => [namespace, placeholder(namespace)]),
);

const realtime: RealtimeApi = {
  subscribe: () => () => {},
  onStatus: (handler) => {
    handler('offline');
    return () => {};
  },
};

// shortcut: built by name from `apiSpec`, so the cast is unchecked (contract.test.ts checks every method is
// there); part 2 replaces it with the real adapter, typed method by method.
export const mockClient = { adapter: 'mock', ...namespaces, realtime } as unknown as ApiClient;
