# src/contract

Zod schemas for every entity and every API payload (tournaments, matches, players, teams, entries, payments, enquiries), with the TypeScript types inferred from them. This is the single source of truth for data shapes (decision L-05): `src/api` adapters, the mock data and every view import their types from here, and the backend engineer reads it as the contract. No code yet.
