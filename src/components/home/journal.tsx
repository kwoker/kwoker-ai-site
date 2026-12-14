import { IconArrowRight } from '@tabler/icons-react';
import { Container } from '@/components/layout/container';
import { ButtonLink } from '@/components/ui/button-link';
import { Section } from '@/components/ui/section';
import { Tag } from '@/components/ui/tag';
import { journalEntries } from '@/content/journal';
import { type AppLocale, localizedJournalPath, message } from '@/lib/locale';

const journalTypeKey = {
  morning: 'journal_type_morning',
  daily: 'journal_type_daily',
  weekly: 'journal_type_weekly',
} as const;

// 徽章配色与 journal-page.tsx 保持一致：晨报绿、日报青、周报黄。
const journalTypeBg = {
  morning: '!bg-green',
  daily: '!bg-cyan',
  weekly: '!bg-yellow',
} as const;

export function Journal({ locale }: { locale: AppLocale }) {
  const latest = journalEntries.slice(0, 3);

  return (
    <Section id="journal" className="bg-cyan text-ink">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:self-center">
            <h2 className="text-balance text-4xl font-black leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              {message('journal_title', locale)}
            </h2>
            <p className="mt-6 max-w-[65ch] text-lg leading-8 text-ink/75">
              {message('journal_description', locale)}
            </p>
            <ButtonLink href={localizedJournalPath(locale)} className="mt-9">
              {message('journal_read_all', locale)}
              <IconArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="space-y-4">
            {latest.map((entry) => (
              <article
                key={entry.date}
                className="rounded-[12px] border-2 border-ink bg-paper p-5 text-ink shadow-brutal-xs"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Tag className={journalTypeBg[entry.type]}>
                    {message(journalTypeKey[entry.type], locale)}
                  </Tag>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink/55">
                    {entry.date}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-black">
                  {locale === 'zh' ? entry.titleZh : entry.titleEn}
                </h3>
                <p className="mt-2 line-clamp-2 leading-6 text-ink/70">
                  {
                    (locale === 'zh'
                      ? entry.paragraphsZh
                      : entry.paragraphsEn)[0]
                  }
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
