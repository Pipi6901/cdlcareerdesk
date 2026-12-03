import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const site = process.env.SITE_URL || 'https://cdlcareerdesk.com';
const files = [];
function walk(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) walk(path);
    else if (path.endsWith('.html')) files.push(path);
  }
}
walk('dist');
const articles = files.filter((file) => /[\\/]guides[\\/][^\\/]+[\\/]index\.html$/.test(file));
assert.equal(articles.length, 12, 'Expected twelve complete guide pages');
const topics = files.filter((file) => /[\\/]topics[\\/][^\\/]+[\\/]index\.html$/.test(file));
assert.equal(topics.length, 4, 'Expected four populated topic pages');
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  assert.ok(!/lorem ipsum|placeholder\.com|SAMPLE:/i.test(html), `${file}: unfinished copy`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${file}: one H1`);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (raw.startsWith('#')) {
      assert.ok(ids.has(raw.slice(1)), `${file}: broken page anchor ${raw}`);
      continue;
    }
    const route = '/' + file.replaceAll('\\', '/').replace(/^dist\//, '').replace(/index\.html$/, '');
    const url = new URL(raw, site + route);
    if (url.origin !== new URL(site).origin) continue;
    let target = decodeURIComponent(url.pathname).replace(/^\//, '');
    if (!target || target.endsWith('/')) target += 'index.html';
    assert.ok(existsSync(join('dist', target)), `${file}: missing local resource ${raw}`);
  }
  if (articles.includes(file)) {
    assert.ok(html.includes('https://cdlscan.com/'), `${file}: CDLscan link missing`);
    assert.ok(html.includes('References for this guide'), `${file}: sources missing`);
    assert.ok(!html.includes('noindex'), `${file}: production article is noindex`);
  }
}
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
assert.equal((sitemap.match(/<loc>[^<]*\/guides\/[^<]+\//g) || []).length, 12);
assert.ok(readFileSync('dist/robots.txt', 'utf8').includes(site + '/sitemap.xml'));
console.log(`Verified ${files.length} pages, 12 guides, 4 topics, page anchors, local links, images, sources and search assets.`);
