import { PageFooterNav, PageShell } from '@/components/pages/content-page';
import { BrutalCard } from '@/components/ui/brutal-card';
import { manualChapters } from '@/content/manual';
import type { AppLocale } from '@/lib/locale';

export function ManualPage({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';

  return (
    <PageShell
      locale={locale}
      badgeKey="notes_badge"
      titleKey="notes_title"
      descriptionKey="notes_description"
      accent="bg-paper"
    >
      <p className="mt-6 text-sm font-bold text-ink/50">
        {zh
          ? '下面写的每条流程都是这个站每天真实执行的版本，不是理想化文档。流程变了，手册跟着改。'
          : 'Every step below is the version this site actually runs every day, not an idealized document. When the process changes, this manual changes with it.'}
      </p>

      <div className="mt-10 space-y-6">
        {manualChapters.map((chapter, index) => (
          <BrutalCard key={chapter.id}>
            <h2 className="flex items-baseline gap-3 text-xl font-black text-ink">
              <span className="text-orange-strong">
                {String(index + 1).padStart(2, '0')}
              </span>
              {zh ? chapter.titleZh : chapter.titleEn}
            </h2>
            <div className="mt-4 space-y-3 text-ink/80">
              {(zh ? chapter.paragraphsZh : chapter.paragraphsEn).map(
                (paragraph) => (
                  <p key={paragraph.slice(0, 16)}>{paragraph}</p>
                )
              )}
            </div>
            {(() => {
              const items = zh ? chapter.listZh : chapter.listEn;
              return (
                items && (
                  <ul className="mt-4 space-y-2 text-ink/80">
                    {items.map((item) => (
                      <li key={item.slice(0, 16)} className="flex gap-2">
                        <span aria-hidden className="text-orange">
                          ▸
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )
              );
            })()}
          </BrutalCard>
        ))}
      </div>

      <PageFooterNav locale={locale} current="notes" />
    </PageShell>
  );
}
