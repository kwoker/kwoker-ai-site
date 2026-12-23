import { PageFooterNav, PageShell } from '@/components/pages/content-page';
import { BrutalCard } from '@/components/ui/brutal-card';
import { aboutSections } from '@/content/about';
import type { AppLocale } from '@/lib/locale';

export function AboutPage({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';

  return (
    <PageShell
      locale={locale}
      badgeKey="about_badge"
      titleKey="about_title"
      descriptionKey="about_description"
      accent="bg-green"
    >
      <div className="mt-10 space-y-8">
        {aboutSections.map((section, index) => (
          <BrutalCard key={section.id}>
            <h2 className="flex items-baseline gap-3 text-xl font-black text-ink">
              <span className="text-orange-strong">
                {String(index + 1).padStart(2, '0')}
              </span>
              {zh ? section.titleZh : section.titleEn}
            </h2>
            <div className="mt-4 space-y-3 text-ink/80">
              {(zh ? section.paragraphsZh : section.paragraphsEn).map(
                (paragraph) => (
                  <p key={paragraph.slice(0, 16)}>{paragraph}</p>
                )
              )}
            </div>
          </BrutalCard>
        ))}
      </div>

      <PageFooterNav locale={locale} current="about" />
    </PageShell>
  );
}
