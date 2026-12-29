import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { seo } from './src/seo.js';

const SITE = 'https://abhaykabdwal.github.io';
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// GitHub Pages serves /research from research.html with a 200. Without these
// files, direct links fall through to 404.html and search engines skip them.
function pageFiles() {
  let outDir;
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir; },
    closeBundle() {
      const home = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const { title, description, path } of Object.values(seo)) {
        if (path === '/') continue;
        let html = home;
        const swap = (pattern, value) => {
          if (!pattern.test(html)) throw new Error(`page-files: ${pattern} not found in index.html`);
          html = html.replace(pattern, (_, before, after) => before + escape(value) + after);
        };
        swap(/(<title>)[^<]*(<\/title>)/, title);
        swap(/(<link rel="canonical" href=")[^"]*(")/, SITE + path);
        swap(/(<meta name="description" content=")[^"]*(")/, description);
        swap(/(<meta property="og:url" content=")[^"]*(")/, SITE + path);
        for (const tag of ['property="og:', 'name="twitter:']) {
          swap(new RegExp(`(<meta ${tag}title" content=")[^"]*(")`), title);
          swap(new RegExp(`(<meta ${tag}description" content=")[^"]*(")`), description);
        }
        writeFileSync(join(outDir, `${path.slice(1)}.html`), html);
      }
    },
  };
}

export default { plugins: [pageFiles()] };
