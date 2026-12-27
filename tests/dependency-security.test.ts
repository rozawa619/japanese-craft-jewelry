import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Resolve the actual transitive packages from Astro, not a separately installed copy.
const projectRequire = createRequire(import.meta.url);
const astroRequire = createRequire(projectRequire.resolve('astro/package.json'));
const svgoRequire = createRequire(astroRequire.resolve('svgo'));
const selectRequire = createRequire(svgoRequire.resolve('css-select'));
const cssWhat = svgoRequire('css-what');

function packageVersion(entry: string, name: string): string {
  let directory = dirname(realpathSync(entry));
  while (true) {
    const manifest = join(directory, 'package.json');
    if (existsSync(manifest)) {
      const pkg = JSON.parse(readFileSync(manifest, 'utf8'));
      if (pkg.name === name) return pkg.version;
    }
    const parent = dirname(directory);
    assert.notEqual(parent, directory, `Cannot find ${name} manifest`);
    directory = parent;
  }
}

test('Astro SVG processing uses a patched css-what on both dependency paths', () => {
  const direct = svgoRequire.resolve('css-what');
  const throughSelector = selectRequire.resolve('css-what');
  assert.equal(realpathSync(direct), realpathSync(throughSelector));
  const version = packageVersion(direct, 'css-what');
  assert.match(version, /^\d+\.\d+\.\d+$/);
  const [major, minor] = version.split('.').map(Number);
  assert.ok(major > 8 || (major === 8 && minor >= 1), `Vulnerable css-what version: ${version}`);
});

test('Astro SVG selectors use a patched domutils', () => {
  const entry = selectRequire.resolve('domutils');
  const version = packageVersion(entry, 'domutils');
  assert.match(version, /^\d+\.\d+\.\d+$/);
  const [major, minor] = version.split('.').map(Number);
  assert.ok(major > 4 || (major === 4 && minor >= 1), `Vulnerable domutils version: ${version}`);
});

test('selector parsing and serialization preserve escaped delimiters and work at bounded nesting depth', () => {
  const escaped = '.scope\\{\\} body';
  const serialized = cssWhat.stringify(cssWhat.parse(escaped));
  assert.doesNotMatch(serialized, /(?<!\\)[{}]/);
  assert.deepEqual(cssWhat.parse(serialized), cssWhat.parse(escaped));

  const nested = ':not('.repeat(6000) + 'a' + ')'.repeat(6000);
  assert.equal(cssWhat.stringify(cssWhat.parse(nested)), nested);
});

test('the same version remains compatible with SVGO and css-select style optimization', () => {
  const { optimize } = astroRequire('svgo');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>rect.mark{fill:red}g > rect[stroke]{stroke:blue}</style><g><rect class="mark" stroke="black" width="10" height="10"/></g></svg>';
  const optimized = optimize(svg, { plugins: ['inlineStyles', 'convertStyleToAttrs'] }).data;
  assert.match(optimized, /fill="red"/);
  assert.match(optimized, /stroke="blue"/);
  assert.match(optimized, /viewBox="0 0 10 10"/);
});
