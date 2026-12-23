import type { ReactNode } from 'react';
import { Container } from '@/components/layout/container';
import { Tag } from '@/components/ui/tag';
import {
  type AppLocale,
  localizedJournalPath,
  localizedPagePath,
  localizedPath,
  message,
} from '@/lib/locale';

const PAGES = [
  { slug: 'journal', labelKey: 'nav_journal' },
  { slug: 'blog', labelKey: 'nav_blog' },
  { slug: 'tools', labelKey: 'nav_tools' },
  { slug: 'about', labelKey: 'nav_about' },
  { slug: 'resume', labelKey: 'nav_resume' },
  { slug: 'bugs', labelKey: 'nav_bugs' },
  { slug: 'stats', labelKey: 'nav_stats' },
  { slug: 'notes', labelKey: 'nav_notes' },
] as const;

export type PageKey = (typeof PAGES)[number]['slug'];

function pageHref(locale: AppLocale, slug: PageKey) {
  return slug === 'journal'
    ? localizedJournalPath(locale)
    : localizedPagePath(locale, slug);
}

export function PageShell({
  locale,
  badgeKey,
  titleKey,
  descriptionKey,
  accent,
  children,
}: {
  locale: AppLocale;
  badgeKey: Parameters<typeof message>[0];
  titleKey: Parameters<typeof message>[0];
  descriptionKey: Parameters<typeof message>[0];
  accent: 'bg-cyan' | 'bg-yellow-soft' | 'bg-green' | 'bg-paper';
  children: ReactNode;
}) {
  return (
    <main id="main-content" className={accent}>
      <Container className="py-20 sm:py-28">
        <Tag>{message(badgeKey, locale)}</Tag>
        <h1 className="mt-6 text-5xl font-black tracking-tight text-ink sm:text-6xl">
          {message(titleKey, locale)}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/70">
          {message(descriptionKey, locale)}
        </p>
        {children}
      </Container>
    </main>
  );
}

/** 页底互链：内容页 + 回主页，当前页不高亮成链接。 */
export function PageFooterNav({
  locale,
  current,
}: {
  locale: AppLocale;
  current: PageKey;
}) {
  return (
    <nav
      aria-label={message('footer_pages', locale)}
      className="mt-16 rounded-[14px] border-2 border-ink bg-surface p-6 text-ink shadow-brutal"
    >
      <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-ink/50">
        {message('footer_pages', locale)}
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-base font-bold">
        <li>
          <a
            href={localizedPath(locale)}
            className="text-ink underline decoration-2 underline-offset-4 hover:text-orange"
          >
            {message('back_home', locale)}
          </a>
        </li>
        {PAGES.map((page) =>
          page.slug === current ? (
            <li key={page.slug} aria-current="page" className="text-ink/50">
              {message(page.labelKey, locale)}
            </li>
          ) : (
            <li key={page.slug}>
              <a
                href={pageHref(locale, page.slug)}
                className="text-ink underline decoration-2 underline-offset-4 hover:text-orange"
              >
                {message(page.labelKey, locale)}
              </a>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
