import { IconArrowRight } from '@tabler/icons-react';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/ui/section';
import { Tag } from '@/components/ui/tag';
import { type AppLocale, localizedPagePath, message } from '@/lib/locale';

const EXHIBITS = [
  {
    slug: 'blog',
    labelKey: 'nav_blog',
    descriptionKey: 'blog_description',
    chip: '!bg-yellow',
  },
  {
    slug: 'tools',
    labelKey: 'nav_tools',
    descriptionKey: 'tools_description',
    chip: '!bg-orange',
  },
  {
    slug: 'about',
    labelKey: 'nav_about',
    descriptionKey: 'about_description',
    chip: '!bg-green',
  },
  {
    slug: 'resume',
    labelKey: 'nav_resume',
    descriptionKey: 'resume_description',
    chip: '!bg-cyan',
  },
  {
    slug: 'bugs',
    labelKey: 'nav_bugs',
    descriptionKey: 'bugs_description',
    chip: '!bg-yellow-soft',
  },
  {
    slug: 'stats',
    labelKey: 'nav_stats',
    descriptionKey: 'stats_description',
    chip: '!bg-lavender',
  },
  {
    slug: 'notes',
    labelKey: 'nav_notes',
    descriptionKey: 'notes_description',
    chip: '!bg-paper',
  },
] as const;

/** 首页「站内漫游」：给七个内容页一个正经入口，卡片文案直接复用各页简介。 */
export function Explore({ locale }: { locale: AppLocale }) {
  return (
    <Section id="explore" className="bg-surface text-ink">
      <Container>
        <h2 className="text-balance text-4xl font-black leading-[1.1] tracking-[-0.03em] sm:text-5xl">
          {message('explore_title', locale)}
        </h2>
        <p className="mt-6 max-w-[65ch] text-lg leading-8 text-ink/75">
          {message('explore_description', locale)}
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXHIBITS.map((exhibit) => (
            <li key={exhibit.slug}>
              <a
                href={localizedPagePath(locale, exhibit.slug)}
                className="group flex h-full flex-col rounded-[12px] border-2 border-ink bg-paper p-5 text-ink shadow-brutal-xs transition-transform hover:-translate-y-1"
              >
                <Tag className={exhibit.chip}>
                  {message(exhibit.labelKey, locale)}
                </Tag>
                <p className="mt-3 flex-1 text-sm leading-6 text-ink/75">
                  {message(exhibit.descriptionKey, locale)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-extrabold group-hover:text-orange">
                  <IconArrowRight aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
