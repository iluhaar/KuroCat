import { execFileSync } from 'node:child_process';

// Point this checkout at the committed hooks. Safe to run outside a git repo.
try {
  execFileSync('git', ['rev-parse', '--git-dir'], { stdio: 'ignore' });
  execFileSync('git', ['config', 'core.hooksPath', '.githooks']);
} catch {
  // npm install of a packed copy, or git is unavailable.
}
