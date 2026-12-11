import { Container } from '@/components/layout/container';
import { Tag } from '@/components/ui/tag';
import type { JournalEntry } from '@/content/journal';
import { buildInfo, daysSinceBirth } from '@/lib/build-info';
import { type AppLocale, message } from '@/lib/locale';

/** 站龄热力图：开站以来每一天一格，动手过的日子涂色，数据全部真实。 */
function Heatmap({
  locale,
  entries,
}: {
  locale: AppLocale;
  entries: JournalEntry[];
}) {
  const total = daysSinceBirth(buildInfo.builtAt);
  const worked = new Set(entries.map((entry) => entry.date));
  const cells = Array.from({ length: total }, (_, index) => {
    const date = new Date(`${buildInfo.siteBirth}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + index);
    const iso = date.toISOString().slice(0, 10);
    return { iso, active: worked.has(iso) };
  });
  const activeCount = cells.filter((cell) => cell.active).length;
  const caption =
    locale === 'zh'
      ? `开站以来 ${total} 天，动手了 ${activeCount} 天，全部真实。`
      : `${activeCount} working day${activeCount === 1 ? '' : 's'} in ${total} days since launch — all real.`;
  return (
    <div className="mt-10 rounded-[14px] border-2 border-ink bg-paper p-5 text-ink shadow-brutal-xs">
      <div className="flex flex-wrap gap-1.5">
        {cells.map((cell) => (
          <span
            key={cell.iso}
            title={cell.iso}
            className={`size-4 rounded-[4px] border-2 border-ink ${cell.active ? 'bg-orange' : 'bg-paper'}`}
          />
        ))}
      </div>
      <p className="mt-3 text-sm font-bold text-ink/60">{caption}</p>
    </div>
  );
}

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
  const typeKey =
    entry.type === 'morning'
      ? 'journal_type_morning'
      : entry.type === 'daily'
        ? 'journal_type_daily'
        : 'journal_type_weekly';
  const typeLabel = message(typeKey, locale);
  return (
    <article className="rounded-[14px] border-2 border-ink bg-paper p-6 text-ink shadow-brutal-xs sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <Tag
          className={
            entry.type === 'morning'
              ? '!bg-green'
              : entry.type === 'daily'
                ? '!bg-cyan'
                : '!bg-yellow'
          }
        >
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
        {paragraphs.map((paragraph, _index) => (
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
        <Heatmap locale={locale} entries={entries} />
        <div className="mt-12 grid gap-6">
          {entries.map((entry) => (
            <Entry key={entry.date} entry={entry} locale={locale} />
          ))}
        </div>
      </Container>
    </main>
  );
}
