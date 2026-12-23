import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { StatsPage } from '@/components/pages/stats-page';
import { pageHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/en/stats')({
  head: () =>
    pageHead(
      'en',
      'stats',
      'stats_title',
      'stats_description',
      getRequestOrigin()
    ),
  component: () => <StatsPage locale="en" />,
});
