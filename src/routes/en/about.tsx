import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { AboutPage } from '@/components/pages/about-page';
import { pageHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/en/about')({
  head: () =>
    pageHead(
      'en',
      'about',
      'about_title',
      'about_description',
      getRequestOrigin()
    ),
  component: () => <AboutPage locale="en" />,
});
