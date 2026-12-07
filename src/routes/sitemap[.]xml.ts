import { createFileRoute } from '@tanstack/react-router';
import { siteOrigin } from '@/lib/seo';

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = siteOrigin(new URL(request.url).origin);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${origin}/</loc><xhtml:link rel="alternate" hreflang="en" href="${origin}/en"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/"/></url>
  <url><loc>${origin}/en</loc><xhtml:link rel="alternate" hreflang="en" href="${origin}/en"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/"/></url>
  <url><loc>${origin}/journal</loc><xhtml:link rel="alternate" hreflang="en" href="${origin}/en/journal"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/journal"/></url>
  <url><loc>${origin}/en/journal</loc><xhtml:link rel="alternate" hreflang="en" href="${origin}/en/journal"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/journal"/></url>
</urlset>`;
        return new Response(xml, {
          headers: { 'content-type': 'application/xml; charset=utf-8' },
        });
      },
    },
  },
});
