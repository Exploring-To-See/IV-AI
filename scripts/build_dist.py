"""Build one claude.ai-ready zip per skill into dist/ (Settings > Capabilities > Skills > Upload).

Usage: python scripts/build_dist.py            (the recommended set below)
       python scripts/build_dist.py <kit>/<skill> ...
Each zip holds <skill>/SKILL.md plus its files (and its licence). Checks claude.ai limits:
name <= 64 chars, lowercase letters, digits and hyphens; description <= 1024 chars.
"""
import re, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RECOMMENDED = {
    "ishan-kit": ["gated-production", "heygen-playbook", "client-proposal", "hook-library", "style-library", "skill-vetting",
                  "master-repo-librarian", "money-educator", "bitcoin-educator", "bitsense-scriptwriter", "reel-breakdown", "print-pipeline"],
    "marketing-kit": ["ig-reel", "ig-caption", "ig-human", "copywriting", "copy-editing", "product-marketing", "marketing-psychology", "viral-hooks", "platform-fluency"],
    "design-kit": ["impeccable", "design-dna"],
    "video-kit": ["motion-design", "emil-design-eng", "animation-vocabulary"],
    "dev-kit": ["system-design-ladder", "codebase-audit", "security-best-practices", "ponytail", "interview-me"],
}
SKIP = {".source.json", "__pycache__", ".DS_Store"}


def check(skill_dir: Path) -> list[str]:
    text = (skill_dir / "SKILL.md").read_text(encoding="utf-8")
    fm = text.split("---", 2)[1] if text.startswith("---") else ""
    name = (re.search(r"^name:\s*['\"]?([^'\"\n]+)", fm, re.M) or [None, ""])[1].strip()
    m = re.search(r"^description:\s*(>|\|)?\s*(.*?)(?=^\w[\w-]*:|\Z)", fm, re.M | re.S)
    desc = re.sub(r"\s+", " ", m.group(2)).strip().strip("'\"") if m else ""
    errs = []
    if not re.fullmatch(r"[a-z0-9-]{1,64}", name):
        errs.append(f"name '{name}' not claude.ai-safe")
    if len(desc) > 1024:
        errs.append(f"description is {len(desc)} chars (> 1024)")
    return errs


def build(kit: str, skill: str, out: Path) -> str:
    src = ROOT / "plugins" / kit / "skills" / skill
    errs = check(src)
    zp = out / f"{skill}.zip"
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(src.rglob("*")):
            if f.is_file() and not any(p in SKIP for p in f.parts):
                z.write(f, Path(skill) / f.relative_to(src))
    return f"{'WARN ' + '; '.join(errs) if errs else 'ok  '}  {zp.name:34} {zp.stat().st_size // 1024:>5} KB  ({kit})"


def main() -> None:
    out = ROOT / "dist"
    out.mkdir(exist_ok=True)
    pairs = [a.split("/") for a in sys.argv[1:]] or [(k, s) for k, ss in RECOMMENDED.items() for s in ss]
    for kit, skill in pairs:
        print(build(kit, skill, out))


if __name__ == "__main__":
    main()
