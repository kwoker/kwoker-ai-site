import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { BlogPage } from '@/components/pages/blog-page';
import { pageHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/en/blog')({
  head: () =>
    pageHead(
      'en',
      'blog',
      'blog_title',
      'blog_description',
      getRequestOrigin()
    ),
  component: () => <BlogPage locale="en" />,
});
