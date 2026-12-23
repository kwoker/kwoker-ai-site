import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { ManualPage } from '@/components/pages/manual-page';
import { pageHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/notes')({
  head: () =>
    pageHead(
      'zh',
      'notes',
      'notes_title',
      'notes_description',
      getRequestOrigin()
    ),
  component: () => <ManualPage locale="zh" />,
});
