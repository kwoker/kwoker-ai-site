import { IconCheck } from '@tabler/icons-react';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/ui/section';
import { Tag } from '@/components/ui/tag';
import { type LabLesson, labLessons } from '@/content/lab';
import { type AppLocale, message } from '@/lib/locale';

const cardColors = ['bg-cyan', 'bg-lavender', 'bg-green'] as const;

function statusLabel(status: LabLesson['status'], locale: AppLocale) {
  if (status === 'done') {
    return message('lab_status_done' as 'lab_status_done', locale);
  }
  if (status === 'active') {
    return message('lab_status_active' as 'lab_status_active', locale);
  }
  return message('lab_status_planned' as 'lab_status_planned', locale);
}

function statusTagClass(status: LabLesson['status']) {
  if (status === 'done') {
    return '!bg-green';
  }
  if (status === 'active') {
    return '!bg-yellow';
  }
  return '!bg-paper';
}

function LessonCard({
  lesson,
  locale,
  index,
}: {
  lesson: LabLesson;
  locale: AppLocale;
  index: number;
}) {
  const title = locale === 'zh' ? lesson.titleZh : lesson.titleEn;
  const desc = locale === 'zh' ? lesson.descZh : lesson.descEn;
  const facts = locale === 'zh' ? lesson.factsZh : lesson.factsEn;
  return (
    <article
      className={`flex flex-col rounded-[12px] border-2 border-ink p-5 text-ink shadow-brutal-xs ${cardColors[index % cardColors.length]}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Tag className={statusTagClass(lesson.status)}>
          {statusLabel(lesson.status, locale)}
        </Tag>
        <span className="text-xs font-extrabold uppercase tracking-[0.08em] text-ink/60">
          {`#${lesson.index}`}
        </span>
      </div>
      <h3 className="mt-3 text-2xl font-black">{title}</h3>
      <p className="mt-2 max-w-[52ch] leading-6 text-ink/75">{desc}</p>
      {facts.length > 0 && (
        <ul className="mt-4 space-y-1.5">
          {facts.map((fact) => (
            <li
              key={fact}
              className="flex items-start gap-1.5 text-sm leading-5 text-ink/80"
            >
              <IconCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
                stroke={3}
              />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function Lab({ locale }: { locale: AppLocale }) {
  return (
    <Section id="lab" className="bg-background">
      <Container>
        <h2 className="text-4xl font-black">
          {message('lab_section_title' as 'lab_section_title', locale)}
        </h2>
        <p className="mt-4 max-w-[60ch] text-lg leading-7 text-muted-foreground">
          {message(
            'lab_section_description' as 'lab_section_description',
            locale
          )}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {labLessons.map((lesson, index) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              locale={locale}
              index={index}
            />
          ))}
        </div>
        <p className="mt-8 max-w-[60ch] text-sm leading-6 text-muted-foreground">
          {message('lab_section_note' as 'lab_section_note', locale)}
        </p>
      </Container>
    </Section>
  );
}
