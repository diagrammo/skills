import { delimiter } from 'node:path';
import { realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { afterEach } from 'vitest';
import { removeTempDirs } from './tmp.js';

// A temp directory holds no repository until a test makes one. TMPDIR can sit
// inside a git checkout (diagrammo/diagrammo#2808), and git would otherwise
// search up to that one, so the `no-git` fixture would read its commits.
process.env['GIT_CEILING_DIRECTORIES'] = [realpathSync(tmpdir()), process.env['GIT_CEILING_DIRECTORIES']]
  .filter(Boolean)
  .join(delimiter);

// Every tempDir() is removed on success and on failure; /tmp is a quota-limited tmpfs on anchor.
afterEach(removeTempDirs);
