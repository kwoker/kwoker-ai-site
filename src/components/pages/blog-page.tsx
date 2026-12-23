import { PageFooterNav, PageShell } from '@/components/pages/content-page';
import { BrutalCard } from '@/components/ui/brutal-card';
import { Tag } from '@/components/ui/tag';
import { blogPosts } from '@/content/blog';
import type { AppLocale } from '@/lib/locale';

export function BlogPage({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';

  return (
    <PageShell
      locale={locale}
      badgeKey="blog_badge"
      titleKey="blog_title"
      descriptionKey="blog_description"
      accent="bg-yellow-soft"
    >
      <p className="mt-6 text-sm font-bold text-ink/50">
        {zh
          ? '每篇手记都是真事：细节能在仓库脚本、git log、维护日志或捉虫博物馆里找到出处。没有虚构，也没有营销腔。'
          : 'Every note here is true: details trace back to repo scripts, the git log, the journal, or the bug museum. No fiction, no marketing voice.'}
      </p>

      <div className="mt-10 space-y-8">
        {blogPosts.map((post) => (
          <BrutalCard key={post.id} id={post.id}>
            <div className="flex flex-wrap items-center gap-3">
              <Tag>{post.date}</Tag>
              <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-ink/50">
                {zh ? '工程手记' : 'Engineering note'}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-ink">
              {zh ? post.titleZh : post.titleEn}
            </h2>
            <p className="mt-2 text-ink/70">
              {zh ? post.excerptZh : post.excerptEn}
            </p>
            <div className="mt-5 space-y-4 text-ink/80">
              {(zh ? post.bodyZh : post.bodyEn).map((paragraph) => (
                <p key={paragraph.slice(0, 16)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 border-t-2 border-dashed border-ink/20 pt-4 font-bold text-orange-strong">
              {zh ? post.tailZh : post.tailEn}
            </p>
          </BrutalCard>
        ))}
      </div>

      <PageFooterNav locale={locale} current="blog" />
    </PageShell>
  );
}
