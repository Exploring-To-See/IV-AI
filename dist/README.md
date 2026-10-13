# Skills to upload to claude.ai

So your claude.ai chats (web, desktop, mobile) get the same skills as Claude Code, upload these zips once: **claude.ai → Settings → Capabilities → Skills → Upload skill**, one zip at a time. Rebuild after a skill changes with `python scripts/build_dist.py`.

Not included: skills claude.ai already has built in (frontend-design, canvas-design, theme-factory, skill-creator, pdf, docx, pptx, xlsx); `/team` and the agents (Claude Code only); video engines that need a local CLI (HyperFrames, Remotion: in chats use the **HyperFrames by HeyGen** connector instead).

| Upload first (daily use) | Why |
|---|---|
| `gated-production.zip` | Approval gates and cost discipline for any paid AI work |
| `heygen-playbook.zip` | Cost traps and fixes for the HeyGen connector you use in chats |
| `hook-library.zip`, `style-library.zip` | Your analysed hooks and styles |
| `ig-reel.zip`, `ig-caption.zip`, `ig-human.zip` | Reel scripts, captions, de-AI-ing |
| `client-proposal.zip` | The Flexon proposal format |
| `money-educator.zip`, `bitcoin-educator.zip`, `bitsense-scriptwriter.zip` | BitSense facts and scripts |

| Also useful | Why |
|---|---|
| `copywriting.zip`, `copy-editing.zip`, `product-marketing.zip`, `marketing-psychology.zip`, `viral-hooks.zip`, `platform-fluency.zip` | Marketing craft |
| `impeccable.zip`, `design-dna.zip`, `motion-design.zip`, `emil-design-eng.zip`, `animation-vocabulary.zip` | Design and motion taste |
| `skill-vetting.zip`, `master-repo-librarian.zip` | Vetting a skill and filing things into IV-AI from a chat |
| `system-design-ladder.zip`, `codebase-audit.zip`, `security-best-practices.zip`, `ponytail.zip`, `interview-me.zip` | Engineering advice in chats |
| `reel-breakdown.zip`, `print-pipeline.zip` | Work where the chat's code tool has ffmpeg or Python; otherwise run them in Claude Code |
