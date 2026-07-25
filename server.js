import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const distServer = path.join(process.cwd(), 'dist', 'server.cjs');

if (!fs.existsSync(distServer)) {
  console.log('dist/server.cjs not found. Running npm run build...');
  const res = spawnSync('npm', ['run', 'build'], { stdio: 'inherit', shell: true });
  if (res.status !== 0) {
    console.error(`Build failed with exit code ${res.status}`);
  }
}

if (fs.existsSync(distServer)) {
  require('./dist/server.cjs');
} else {
  console.error('Fatal: dist/server.cjs does not exist after build attempt.');
  process.exit(1);
}

