#!/usr/bin/env bash
# Installs the pinned Craft apps (github.com/storytold, MIT OR Apache-2.0) for Linux cloud sessions.
#   tools/craft/install.sh                 every app in versions.json
#   tools/craft/install.sh effectcraft pdfcraft
# Each app lands in ${CRAFT_HOME:-~/.craft}/<app>/bin/<app>-cli. Downloads are checked against the
# sha256 pinned in versions.json; a mismatch stops the script. Windows: use the ArtCraft Launcher instead.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
dest="${CRAFT_HOME:-$HOME/.craft}"
mkdir -p "$dest"
if [ "$#" -eq 0 ]; then
  set -- $(python3 -c "import json,sys;print(' '.join(json.load(open(sys.argv[1]))['apps']))" "$here/versions.json")
fi
for app in "$@"; do
  read -r ver sha < <(python3 -c "import json,sys;a=json.load(open(sys.argv[1]))['apps'][sys.argv[2]];print(a['version'],a['sha256'])" "$here/versions.json" "$app")
  if [ -x "$dest/$app/bin/$app-cli" ] && [ "$(cat "$dest/$app/VERSION" 2>/dev/null)" = "$ver" ]; then
    echo "$app $ver already installed"; continue
  fi
  tmp="$(mktemp -d)"
  curl -fsSL --max-time 900 "https://github.com/storytold/$app/releases/download/v$ver/$app-$ver-linux-x86_64.tar.gz" -o "$tmp/app.tgz"
  echo "$sha  $tmp/app.tgz" | sha256sum -c --quiet
  rm -rf "$dest/$app"; mkdir -p "$dest/$app"
  tar -xzf "$tmp/app.tgz" -C "$dest/$app" --strip-components=1
  echo "$ver" > "$dest/$app/VERSION"
  rm -rf "$tmp"
  echo "$app $ver -> $dest/$app/bin/$app-cli"
done
