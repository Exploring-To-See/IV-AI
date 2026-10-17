# Roots cosmetic regulatory MCP

| Field | Value |
|---|---|
| id | roots-cosmetic-mcp |
| url | https://github.com/rootsbymenda/roots-mcp-server |
| kind | mcp |
| bucket | Social content and marketing (`social-marketing`) |
| status | active |
| summary | Free MIT hosted MCP for cosmetic ingredient safety: check_ingredient, check_formula (50 INCI max), search_ingredients, calculate_mos; 12 jurisdictions incl. EU, US FDA, Korea, Japan. No India CDSCO. |
| useWhen | Screening a skincare product's ingredient list for restricted or banned substances before writing claims, captions or scripts. |
| compare | Nothing comparable in this library. marketingskills and instagram-agent-skill write copy but do no regulatory checks; this only checks ingredients, not ad claims. |
| tags | cosmetics, regulatory, ingredients, mcp, compliance |
| priority | 0 |
| kit | — |
| repoPaths | — |
| basis | read |
| confidence | high |
| health | checkedAt: 2026-10-15; lastCommit: 2026-05-23; license: MIT |
| overlap | — |
| origin | scout |
| addedBy | — |
| addedAt | 2026-10-14 |
| updatedAt | 2026-10-14 |
| prevStatus | — |
| archivedAt | — |
| archivedReason | — |
| storedFiles | — |

**Kept.** Nothing comparable in this library. marketingskills and instagram-agent-skill write copy but do no regulatory checks; this only checks ingredients, not ad claims.

## How to use

1. Add the hosted endpoint as a connector or MCP server. 2. Paste the product INCI list into check_formula with a jurisdiction. 3. Use check_ingredient for flagged items. 4. Treat output as ingredient safety only; ad-claim wording and Indian rules still need a separate check.

## Install and setup

```
Claude Code / Desktop MCP config:
{"mcpServers": {"roots-by-benda": {"url": "https://roots-mcp-server.rootsbybenda.workers.dev/sse"}}}
Streamable HTTP endpoint: https://roots-mcp-server.rootsbybenda.workers.dev/mcp
Rate limit: 60 requests per minute per IP.
```

## Captured text

> First candidate for the cosmetics claims gap the Unravel mission found; helps the scriptwriter and creative QA once Unravel's ingredient list is known. Ingredient safety only, not ad-claim wording, and no Indian rules.
