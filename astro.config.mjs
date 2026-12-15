import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = (env.PUBLIC_SITE_URL || 'https://matematikozeldersal.com').replace(/\/$/, '');

const blogDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'src/content/blog');
const blogLastmod = new Map();
for (const file of readdirSync(blogDir)) {
  if (!file.endsWith('.md')) continue;
  const raw = readFileSync(path.join(blogDir, file), 'utf8');
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const read = (key) =>
    frontmatter
      .match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]
      ?.trim()
      .replace(/^['"]|['"]$/g, '');
  const date = read('updatedDate') ?? read('pubDate');
  if (date) blogLastmod.set(file.replace(/\.md$/, ''), new Date(date).toISOString());
}


export default defineConfig({
  site,
  output: 'static',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/tesekkurler') && !page.includes('/404'),
      serialize(item) {
        if (item.url !== `${site}/`) {
          item.url = item.url.replace(/\/$/, '');
        }
        const pathname = new URL(item.url).pathname.replace(/\/$/, '');
        const blogSlug = pathname.startsWith('/blog/')
          ? pathname.slice('/blog/'.length)
          : '';
        const lastmod = blogLastmod.get(blogSlug);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
});
