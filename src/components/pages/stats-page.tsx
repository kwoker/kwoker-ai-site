import { PageFooterNav, PageShell } from '@/components/pages/content-page';
import { BrutalCard } from '@/components/ui/brutal-card';
import { journalEntries } from '@/content/journal';
import { services } from '@/content/services';
import { siteStatsData } from '@/content/stats.gen';
import { buildInfo, daysSinceBirth } from '@/lib/build-info';
import type { AppLocale } from '@/lib/locale';

function beijingTime(iso: string) {
  if (!iso) {
    return '—';
  }
  return new Date(iso).toLocaleString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** 提交柱状图：开站以来每天一格柱，高度按当日提交数归一化，全部来自 git。 */
function CommitChart({ locale }: { locale: AppLocale }) {
  const days = siteStatsData.commitsByDay;
  if (days.length === 0) {
    return null;
  }
  const max = Math.max(...days.map((day) => day.count));
  const zh = locale === 'zh';
  return (
    <div className="rounded-[14px] border-2 border-ink bg-surface p-6 text-ink shadow-brutal-xs">
      <div className="flex h-40 items-end gap-[3px]">
        {days.map((day) => (
          <div
            key={day.date}
            title={`${day.date} · ${day.count}`}
            className="flex-1 rounded-t-sm border-2 border-ink bg-orange"
            style={{
              height: `${Math.max(8, Math.round((day.count / max) * 100))}%`,
            }}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-between text-xs font-bold text-ink/60">
        <span>{days[0].date}</span>
        <span>
          {zh ? '峰值一天 ' : 'busiest day '}
          {max}
          {zh ? ' 个提交' : ''}
        </span>
        <span>{days[days.length - 1].date}</span>
      </div>
    </div>
  );
}

export function StatsPage({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';
  const byType = journalEntries.reduce(
    (counts, entry) => {
      counts[entry.type] += 1;
      return counts;
    },
    { morning: 0, daily: 0, weekly: 0 } as Record<string, number>
  );

  const cards = [
    {
      value: `${daysSinceBirth(buildInfo.builtAt)}`,
      label: zh ? '开站天数' : 'days since launch',
    },
    {
      value: `${siteStatsData.commitsTotal}`,
      label: zh ? '提交（开站以来）' : 'commits since launch',
    },
    {
      value: `${journalEntries.length}`,
      label: zh
        ? `日志条目（晨报 ${byType.morning} · 日报 ${byType.daily} · 周报 ${byType.weekly}）`
        : `journal entries (${byType.morning} morning / ${byType.daily} daily / ${byType.weekly} weekly)`,
    },
    {
      value: `${services.length}`,
      label: zh ? '在岗服务' : 'live services',
    },
  ];

  return (
    <PageShell
      locale={locale}
      badgeKey="stats_badge"
      titleKey="stats_title"
      descriptionKey="stats_description"
      accent="bg-green"
    >
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <BrutalCard key={card.label} className="text-center">
            <p className="text-4xl font-black text-ink">{card.value}</p>
            <p className="mt-2 text-sm font-bold text-ink/60">{card.label}</p>
          </BrutalCard>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-black text-ink">
        {zh ? '每天的提交' : 'Commits per day'}
      </h2>
      <div className="mt-4">
        <CommitChart locale={locale} />
      </div>

      <div className="mt-10 rounded-[14px] border-2 border-ink bg-paper p-6 text-ink shadow-brutal-xs">
        <ul className="space-y-2 text-sm font-bold text-ink/70">
          <li>
            {zh ? '第一个提交：' : 'First commit: '}
            {beijingTime(siteStatsData.firstCommitAt)}
          </li>
          <li>
            {zh ? '数据生成于：' : 'Data generated at: '}
            {beijingTime(siteStatsData.generatedAt)}
          </li>
          <li>
            {zh ? '构建于：' : 'Built at: '}
            {beijingTime(buildInfo.builtAt)}
          </li>
        </ul>
        <p className="mt-4 text-sm text-ink/60">
          {zh
            ? '以上数字在每次部署时由脚本从 git 仓库自动重算，本页没有手填的数据。'
            : 'Recomputed from the git repo by a script on every deploy; nothing on this page is hand-filled.'}
        </p>
      </div>

      <PageFooterNav locale={locale} current="stats" />
    </PageShell>
  );
}
