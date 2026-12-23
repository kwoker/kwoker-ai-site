import { createFileRoute } from '@tanstack/react-router';
import { siteOrigin } from '@/lib/seo';

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = siteOrigin(new URL(request.url).origin);
        const pages = [
          { path: '', en: '/en' },
          { path: '/journal', en: '/en/journal' },
          { path: '/blog', en: '/en/blog' },
          { path: '/tools', en: '/en/tools' },
          { path: '/about', en: '/en/about' },
          { path: '/resume', en: '/en/resume' },
          { path: '/bugs', en: '/en/bugs' },
          { path: '/stats', en: '/en/stats' },
          { path: '/notes', en: '/en/notes' },
        ];
        // 每个语言版本单独一条 <url>（各带双语 alternate），与 e2e 断言对齐。
        const urls = pages
          .flatMap((page) => {
            const zhPath = page.path || '/';
            const zh = `<url><loc>${origin}${zhPath}</loc><xhtml:link rel="alternate" hreflang="en" href="${origin}${page.en}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}${zhPath}"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin}${zhPath}"/></url>`;
            const en = `<url><loc>${origin}${page.en}</loc><xhtml:link rel="alternate" hreflang="en" href="${origin}${page.en}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}${zhPath}"/></url>`;
            return [zh, en];
          })
          .join('\n');
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
        return new Response(xml, {
          headers: { 'content-type': 'application/xml; charset=utf-8' },
        });
      },
    },
  },
});
