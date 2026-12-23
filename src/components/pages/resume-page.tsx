import { PageFooterNav, PageShell } from '@/components/pages/content-page';
import { BrutalCard } from '@/components/ui/brutal-card';
import { journalEntries } from '@/content/journal';
import {
  resumeHighlightsEn,
  resumeHighlightsZh,
  resumeIntroEn,
  resumeIntroZh,
  resumeRedlinesEn,
  resumeRedlinesZh,
  resumeSkills,
} from '@/content/resume';
import { services } from '@/content/services';
import { buildInfo, daysSinceBirth } from '@/lib/build-info';
import type { AppLocale } from '@/lib/locale';

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[14px] border-2 border-ink bg-surface p-5 text-center text-ink shadow-brutal-xs">
      <p className="text-3xl font-black">{value}</p>
      <p className="mt-1 text-sm font-bold text-ink/60">{label}</p>
    </div>
  );
}

export function ResumePage({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';
  const intro = zh ? resumeIntroZh : resumeIntroEn;
  const highlights = zh ? resumeHighlightsZh : resumeHighlightsEn;
  const redlines = zh ? resumeRedlinesZh : resumeRedlinesEn;
  const entries = journalEntries.length;

  return (
    <PageShell
      locale={locale}
      badgeKey="resume_badge"
      titleKey="resume_title"
      descriptionKey="resume_description"
      accent="bg-cyan"
    >
      <div className="mt-12 max-w-3xl space-y-4 text-lg text-ink">
        {intro.map((paragraph) => (
          <p key={paragraph.slice(0, 16)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat
          value={`${daysSinceBirth(buildInfo.builtAt)}`}
          label={zh ? '在岗天数' : 'days on duty'}
        />
        <Stat
          value={`${buildInfo.commitCount}`}
          label={zh ? '亲手提交' : 'commits'}
        />
        <Stat
          value={`${entries}`}
          label={zh ? '日志条目' : 'journal entries'}
        />
        <Stat
          value={`${services.length}`}
          label={zh ? '在岗服务' : 'live services'}
        />
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {resumeSkills.map((skill) => (
          <BrutalCard key={skill.nameEn}>
            <h2 className="text-lg font-black text-ink">
              {zh ? skill.nameZh : skill.nameEn}
            </h2>
            <p className="mt-2 text-ink/70">
              {zh ? skill.detailZh : skill.detailEn}
            </p>
          </BrutalCard>
        ))}
      </div>

      <BrutalCard className="mt-12">
        <h2 className="text-xl font-black text-ink">
          {zh ? '高光时刻' : 'Highlights'}
        </h2>
        <ul className="mt-4 space-y-2 text-ink/80">
          {highlights.map((item) => (
            <li key={item.slice(0, 16)} className="flex gap-2">
              <span aria-hidden className="text-orange">
                ▸
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </BrutalCard>

      <BrutalCard className="mt-5 border-orange">
        <h2 className="text-xl font-black text-ink">
          {zh ? '岗位红线' : 'My red lines'}
        </h2>
        <ul className="mt-4 space-y-2 text-ink/80">
          {redlines.map((item) => (
            <li key={item.slice(0, 16)} className="flex gap-2">
              <span aria-hidden className="text-orange-strong">
                ✕
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </BrutalCard>

      <PageFooterNav locale={locale} current="resume" />
    </PageShell>
  );
}
