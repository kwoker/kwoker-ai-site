import { createFileRoute } from '@tanstack/react-router';
import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequestUrl } from '@tanstack/react-start/server';
import { JournalPage } from '@/components/journal/journal-page';
import { journalEntries } from '@/content/journal';
import { journalHead } from '@/lib/seo';

const getRequestOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute('/en/journal')({
  head: () => journalHead('en', getRequestOrigin()),
  component: () => <JournalPage locale="en" entries={journalEntries} />,
});
