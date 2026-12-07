import { Container } from '@/components/layout/container';
import { Tag } from '@/components/ui/tag';
import type { JournalEntry } from '@/content/journal';
import { type AppLocale, message } from '@/lib/locale';

function entryDate(entry: JournalEntry, locale: AppLocale) {
  if (locale === 'en') {
    return entry.date;
  }
  const [year, month, day] = entry.date.split('-');
  return `${year} / ${month} / ${day}`;
}

function Entry({ entry, locale }: { entry: JournalEntry; locale: AppLocale }) {
  const title = locale === 'zh' ? entry.titleZh : entry.titleEn;
  const paragraphs = locale === 'zh' ? entry.paragraphsZh : entry.paragraphsEn;
  const typeLabel = message(
    entry.type === 'daily' ? 'journal_type_daily' : 'journal_type_weekly',
    locale
  );
  return (
    <article className="rounded-[14px] border-2 border-ink bg-paper p-6 text-ink shadow-brutal-xs sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <Tag className={entry.type === 'daily' ? '!bg-cyan' : '!bg-yellow'}>
          {typeLabel}
        </Tag>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink/55">
          {entryDate(entry, locale)}
        </span>
      </div>
      <h2 className="mt-4 text-balance text-2xl font-black leading-[1.2] sm:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-3">
        {paragraphs.map((paragraph, index) => (
          <p key={paragraph} className="max-w-[68ch] leading-7 text-ink/75">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

export function JournalPage({
  locale,
  entries,
}: {
  locale: AppLocale;
  entries: JournalEntry[];
}) {
  return (
    <main id="main-content" className="bg-cyan text-ink">
      <Container className="py-20 sm:py-28">
        <span className="inline-flex items-center rounded-full border-2 border-ink bg-yellow px-3 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-ink">
          {message('journal_page_badge', locale)}
        </span>
        <h1 className="mt-6 text-balance text-5xl font-black leading-[1.08] tracking-[-0.03em] sm:text-6xl">
          {message('journal_page_title', locale)}
        </h1>
        <p className="mt-6 max-w-[66ch] text-lg leading-8 text-ink/75">
          {message('journal_page_description', locale)}
        </p>
        <div className="mt-12 grid gap-6">
          {entries.map((entry) => (
            <Entry key={entry.date} entry={entry} locale={locale} />
          ))}
        </div>
      </Container>
    </main>
  );
}
