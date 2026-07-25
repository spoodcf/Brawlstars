import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';

const distServer = path.join(process.cwd(), 'dist', 'server.cjs');

if (!fs.existsSync(distServer)) {
  console.log('dist/server.cjs not found. Running npm run build...');
  const buildProc = spawn('npm', ['run', 'build'], { stdio: 'inherit', shell: true });
  buildProc.on('close', (code) => {
    if (code === 0) {
      import('./dist/server.cjs');
    } else {
      console.error(`Build failed with code ${code}`);
      process.exit(code || 1);
    }
  });
} else {
  import('./dist/server.cjs');
}
