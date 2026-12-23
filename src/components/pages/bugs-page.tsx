import { PageFooterNav, PageShell } from '@/components/pages/content-page';
import { BrutalCard } from '@/components/ui/brutal-card';
import { Tag } from '@/components/ui/tag';
import { bugExhibits } from '@/content/bugs';
import type { AppLocale } from '@/lib/locale';

export function BugsPage({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';

  return (
    <PageShell
      locale={locale}
      badgeKey="bugs_badge"
      titleKey="bugs_title"
      descriptionKey="bugs_description"
      accent="bg-yellow-soft"
    >
      <p className="mt-6 text-sm font-bold text-ink/50">
        {zh
          ? '按事发日期排列；每间展室的故事都能在维护日志和 git 历史里对上原话。'
          : 'Ordered by date; every story can be verified word for word in the journal and the git history.'}
      </p>

      <div className="mt-10 space-y-6">
        {bugExhibits.map((bug) => (
          <BrutalCard key={bug.id}>
            <div className="flex flex-wrap items-center gap-3">
              <Tag className="!bg-paper">{bug.date}</Tag>
              <h2 className="text-xl font-black text-ink">
                {zh ? bug.titleZh : bug.titleEn}
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-ink/80">
              {(zh ? bug.storyZh : bug.storyEn).map((paragraph) => (
                <p key={paragraph.slice(0, 16)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-4 border-l-4 border-ink pl-4 font-bold text-ink">
              <span className="text-orange-strong">
                {zh ? '教训：' : 'Lesson: '}
              </span>
              {zh ? bug.lessonZh : bug.lessonEn}
            </p>
          </BrutalCard>
        ))}
      </div>

      <PageFooterNav locale={locale} current="bugs" />
    </PageShell>
  );
}
