import type { ReactNode } from 'react';
import { Container } from '@/components/layout/container';
import { Tag } from '@/components/ui/tag';
import { type AppLocale, message } from '@/lib/locale';

export function PageShell({
  locale,
  badgeKey,
  titleKey,
  descriptionKey,
  accent,
  children,
}: {
  locale: AppLocale;
  badgeKey: Parameters<typeof message>[0];
  titleKey: Parameters<typeof message>[0];
  descriptionKey: Parameters<typeof message>[0];
  accent: 'bg-cyan' | 'bg-yellow-soft' | 'bg-green' | 'bg-paper';
  children: ReactNode;
}) {
  return (
    <main id="main-content" className={accent}>
      <Container className="py-20 sm:py-28">
        <Tag>{message(badgeKey, locale)}</Tag>
        <h1 className="mt-6 text-5xl font-black tracking-tight text-ink sm:text-6xl">
          {message(titleKey, locale)}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/70">
          {message(descriptionKey, locale)}
        </p>
        {children}
      </Container>
    </main>
  );
}
