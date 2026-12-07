import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Adapt only the Pages artifact; the domain build remains unchanged.
const source = 'https://cdlcareerdesk.com';
const target = new URL(process.env.PAGES_URL || 'https://pipi6901.github.io/cdlcareerdesk/');
assert.equal(target.protocol, 'https:');
const base = target.pathname.replace(/\/$/, '');
assert.ok(base && base !== '/', 'Pages needs the repository subpath');
const destination = target.origin + base;
let count = 0;
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) { walk(file); continue; }
    if (!/\.(html|css|js|xml|txt|svg)$/.test(file)) continue;
    let text = readFileSync(file, 'utf8').replaceAll(source, destination);
    const prefix = (path) => path === base || path.startsWith(base + '/') ? path : base + path;
    text = text.replace(/\b(href|src|action|poster)=(['"])(\/(?!\/)[^'"\s]*)\2/g,
      (_, attr, quote, path) => `${attr}=${quote}${prefix(path)}${quote}`);
    text = text.replace(/url\((['"]?)(\/(?!\/)[^'"\s)]+)\1\)/g,
      (_, quote, path) => `url(${quote}${prefix(path)}${quote})`);
    // Keep the Pages copy navigable while identifying the custom domain as primary.
    if (file.endsWith('.html')) {
      const primary = (href) => href.startsWith(destination) ? source + href.slice(destination.length) : href;
      text = text.replace(/(<link\s+rel="canonical"\s+href=")([^"]+)"/g, (_, before, href) => before + primary(href) + '"');
      text = text.replace(/(<meta\s+property="og:url"\s+content=")([^"]+)"/g, (_, before, href) => before + primary(href) + '"');
      text = text.replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, (script) => script.replaceAll(destination, source));
    }
    writeFileSync(file, text);
    count++;
  }
}
walk('dist');
writeFileSync('dist/.nojekyll', '');
console.log(`Prepared ${count} text assets for ${destination}/`);
