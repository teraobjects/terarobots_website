import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'out');

if (!fs.existsSync(outDir)) {
  throw new Error('Missing out/ directory. Run "pnpm build" first.');
}

// Clean previous hashed Next.js static output so stale chunks do not accumulate
for (const dir of [
  '_next',
  '404',
  'speakup',
  'courses',
  'field-trips',
  'rentals',
  'gaming',
  'careers',
]) {
  fs.rmSync(path.join(root, dir), { recursive: true, force: true });
}

fs.cpSync(outDir, root, { recursive: true, force: true });

// Ensure GitHub Pages serves _next/ instead of ignoring underscore directories
fs.writeFileSync(path.join(root, '.nojekyll'), '');

console.log('Synced static export from out/ to repository root for GitHub Pages.');
