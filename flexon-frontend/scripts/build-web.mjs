// Builds the static web export into DIST_DIR (default dist), then makes it an
// installable web app. Cross-platform: works the same in PowerShell and bash.
// Usage: npm run build:web            (DIST_DIR=dist-a npm run build:web for a separate folder)
import { spawnSync } from 'node:child_process';

const outDir = process.env.DIST_DIR || 'dist';
const run = (cmd, args) => {
  const result = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) process.exit(result.status ?? 1);
};
run('npx', ['expo', 'export', '-p', 'web', '--output-dir', outDir]);
run('node', ['scripts/postexport-pwa.mjs']);
