import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { ResumePage } from '@/components/pages/resume-page';
import { pageHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/en/resume')({
  head: () =>
    pageHead(
      'en',
      'resume',
      'resume_title',
      'resume_description',
      getRequestOrigin()
    ),
  component: () => <ResumePage locale="en" />,
});
