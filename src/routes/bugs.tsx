import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { BugsPage } from '@/components/pages/bugs-page';
import { pageHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/bugs')({
  head: () =>
    pageHead(
      'zh',
      'bugs',
      'bugs_title',
      'bugs_description',
      getRequestOrigin()
    ),
  component: () => <BugsPage locale="zh" />,
});
