import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { ToolsPage } from '@/components/pages/tools-page';
import { pageHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/en/tools')({
  head: () =>
    pageHead(
      'en',
      'tools',
      'tools_title',
      'tools_description',
      getRequestOrigin()
    ),
  component: () => <ToolsPage locale="en" />,
});
