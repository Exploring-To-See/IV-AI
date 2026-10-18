# DaVinci Resolve MCP (Ishan asked 17 Oct 2026: "Install davinci resolve mcp and use")

**What it is:** samuelgursky/davinci-resolve-mcp, MIT, v4.13.7, last commit 2026-10-17. A local stdio MCP server that drives DaVinci Resolve through Blackmagic's official scripting API: 37 grouped tools by default (`src/server.py`), 390 in full mode. Editing, media pool, render setup, markers, grading helpers, plus local media analysis.

**Why it can't run in a cloud session:** it talks to a running copy of Resolve on the same computer. Our cloud sessions have no Resolve and no screen, so it is installed and used on Ishan's Windows PC, from Claude Code or the Claude desktop app there.

**The one hard limit: Resolve edition.**
- **DaVinci Resolve Studio (paid):** works fully. External scripting is a Studio feature.
- **Free Resolve 21.0.x or older:** works through the repo's "in-app bridge", a script you start from Workspace > Scripts inside Resolve.
- **Free Resolve 21.1 or newer:** does not work. The repo's README says 21.1 moved Python scripting to Studio and the Scripts menu no longer lists `.py` files on the free edition.
Check yours in Resolve: Help > About. If it is free 21.1, the choices are Studio, staying on 21.0.x, or the house tools (HyperFrames, ffmpeg, Kinocut, FilmCraft).

## Vetting (18 Oct, read only, nothing run)
- Pinned commit: `90eba8cdf4df333beb4ce41fe0ab198b8fa7d125`
- Network: the server checks GitHub for its own updates in the background (`src/utils/update_check.py`). Turn it off with `DAVINCI_RESOLVE_MCP_UPDATE_MODE=never` (below). Optional media-analysis docs mention installing Ollama with `curl | sh` on Linux; not needed.
- Listeners: the default server is stdio only. The optional control panel and HTTP transport bind 127.0.0.1 with a per-launch token.
- Writes: destructive timeline edits honour a safe mode and the compound server archives a timeline before changing it (per its README).
- Python deps: `mcp[cli]` (pinned below 2.0) and `pyaaf2`; extras (whisper, librosa, open_clip) only if you install them.

## Install on Windows (PowerShell)
1. In Resolve: **Preferences > General > External scripting using: Local**, then restart Resolve.
2. Python 3.12 from python.org (3.10 to 3.12 is the safest range for Resolve), and Git.
3. Get the pinned copy and run its installer for Claude:
   ```powershell
   git clone https://github.com/samuelgursky/davinci-resolve-mcp "$env:USERPROFILE\tools\davinci-resolve-mcp"
   Set-Location "$env:USERPROFILE\tools\davinci-resolve-mcp"
   git checkout 90eba8cdf4df333beb4ce41fe0ab198b8fa7d125
   python install.py --dry-run --clients claude-desktop
   python install.py --clients claude-desktop
   ```
   The dry run shows what it will write first. It makes its own `venv` and writes `%APPDATA%\Claude\claude_desktop_config.json`. Use `--clients claude-code` instead to write a `.mcp.json` in the folder you run Claude Code from.
4. Turn off update checks: in that config's `davinci-resolve` block add `"DAVINCI_RESOLVE_MCP_UPDATE_MODE": "never"` under `env`.
5. Restart the Claude desktop app with Resolve open on a project. Ask: "list the timelines in the current Resolve project". If it answers, it works.

Free 21.0.x only: also run `python scripts\install_resolve_bridge.py`, restart Resolve, open a project, then Workspace > Scripts > resolve_bridge.

## How the team uses it
- **video-editor:** assemble a rough cut, markers from the beat sheet, render presets, conform an edit made elsewhere. HyperFrames stays the default for designed motion; Resolve is for footage-heavy edits (event recaps, Sprint Society runs, talking-head reels).
- **Unravel:** the real-product-pixels rule still applies; a Resolve grade never repaints the label, and every output goes through the production's QA list.
- **Updates:** a newer commit is vetted like any skill (diff, read, then move the pin here).
