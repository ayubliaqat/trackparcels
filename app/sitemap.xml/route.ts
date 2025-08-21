import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const appDir = path.join(process.cwd(), 'app');

  function getPages(dir: string, parentPath = ''): string[] {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    let urls: string[] = [];

    for (const entry of entries) {
      if (entry.name.startsWith('_') || entry.name === 'api') continue; // skip private folders or api
      const fullPath = path.join(dir, entry.name);
      const routePath = `${parentPath}/${entry.name.replace(/\/?page\.tsx$/, '')}`;

      if (entry.isDirectory()) {
        urls = urls.concat(getPages(fullPath, routePath));
      } else if (entry.isFile() && entry.name.endsWith('page.tsx')) {
        const cleanPath = routePath.replace(/\/page$/, '') || '/';
        urls.push(cleanPath);
      }
    }

    return urls;
  }

  const pages = getPages(appDir);

  const sitemapEntries = pages.map(page => `
    <url>
      <loc>${baseUrl}${page}</loc>
      <changefreq>weekly</changefreq>
      <priority>0.8</priority>
    </url>
  `);

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${sitemapEntries.join('')}
    </urlset>
  `;

  return new NextResponse(sitemap, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
