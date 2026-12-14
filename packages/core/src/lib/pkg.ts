import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

interface PackageJson {
  name: string;
  version: string;
}

/**
 * Walks up from `startDir` until a `package.json` is found.
 *
 * This is resolved at runtime (not via a static `resolveJsonModule` import)
 * so it works both in dev mode (`tsx src/index.ts`, files nested under
 * `src/`) and after bundling (`tsup` flattens everything into
 * `dist/index.js`), without hardcoding a relative depth that only holds
 * true for one of those two layouts.
 */
function findPackageJson(startDir: string): string {
  let dir = startDir;

  for (;;) {
    const candidate = join(dir, 'package.json');
    if (existsSync(candidate)) {
      return candidate;
    }

    const parent = dirname(dir);
    if (parent === dir) {
      throw new Error('Could not locate package.json');
    }
    dir = parent;
  }
}

const pkgPath = findPackageJson(dirname(fileURLToPath(import.meta.url)));
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as PackageJson;

export const pkgName = pkg.name;
export const pkgVersion = pkg.version;
