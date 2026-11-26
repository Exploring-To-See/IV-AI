# src/api

The typed client that every view reads and writes through (decision L-05): one interface, two adapters. The **mock** adapter is in-memory, seeded from the prototype's Kolkata data, with a live-score ticker; the **supabase** adapter is a stub with every method signed and documented. Realtime goes through `subscribe()`. Views never import an adapter directly, so swapping the backend changes no view. No code yet.
