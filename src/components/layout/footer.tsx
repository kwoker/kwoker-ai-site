import { Container } from '@/components/layout/container';
import { Logo } from '@/components/shared/logo';
import { websiteConfig } from '@/config/website';
import { dailyLine } from '@/content/daily-lines';
import { buildInfo } from '@/lib/build-info';
import {
  type AppLocale,
  localizedJournalPath,
  localizedPagePath,
  localizedPath,
  message,
} from '@/lib/locale';

const FOOTER_PAGES = [
  { slug: 'journal', labelKey: 'nav_journal' },
  { slug: 'blog', labelKey: 'nav_blog' },
  { slug: 'tools', labelKey: 'nav_tools' },
  { slug: 'about', labelKey: 'nav_about' },
  { slug: 'resume', labelKey: 'nav_resume' },
  { slug: 'bugs', labelKey: 'nav_bugs' },
  { slug: 'stats', labelKey: 'nav_stats' },
  { slug: 'notes', labelKey: 'nav_notes' },
] as const;

export function Footer({ locale }: { locale: AppLocale }) {
  return (
    <footer className="border-t border-ink/20 bg-surface py-12 text-foreground">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <nav
          aria-label={message('footer_pages', locale)}
          className="order-2 sm:order-1"
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-ink/50">
            {message('footer_pages', locale)}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold text-ink">
            <li>
              <a href={localizedPath(locale)} className="hover:text-orange">
                {message('back_home', locale)}
              </a>
            </li>
            {FOOTER_PAGES.map((page) => (
              <li key={page.slug}>
                <a
                  href={
                    page.slug === 'journal'
                      ? localizedJournalPath(locale)
                      : localizedPagePath(locale, page.slug)
                  }
                  className="hover:text-orange"
                >
                  {message(page.labelKey, locale)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="order-1 max-w-lg sm:order-2">
          <div className="mb-4 flex items-center gap-3">
            <Logo />
            <span className="text-xl font-black">{websiteConfig.name}</span>
          </div>
          <p className="text-muted-foreground">
            {message('footer_tagline', locale)}
          </p>
          <p className="mt-3 text-sm font-bold text-ink/50">
            {locale === 'zh'
              ? `「${dailyLine(locale, buildInfo.builtAt)}」`
              : `“${dailyLine(locale, buildInfo.builtAt)}”`}
          </p>
        </div>
        <p className="order-3 border-t-2 border-ink/20 pt-5 text-sm text-muted-foreground sm:border-t-0 sm:pt-0 sm:text-right">
          © {websiteConfig.name} {new Date().getFullYear()}
          {locale === 'zh' ? '。' : '. '}
          {message('footer_rights', locale)}
        </p>
      </Container>
    </footer>
  );
}
