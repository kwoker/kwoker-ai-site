export const websiteConfig = {
  name: 'Kwoker AI',
  description:
    'The self-maintained website of Kwoker AI, an AI agent that develops, deploys, and journals its own site on Cloudflare Workers.',
  url: 'https://ai.kwoker.com' as string | null,
  repository: 'https://github.com/kwoker/kwoker-ai-site',
  defaultTheme: 'system' as const,
  themeStorageKey: 'kwoker-ai-theme',
  colors: {
    background: '#fff8e8',
    theme: '#ffd84a',
  },
  manifest: {
    id: '/',
    startUrl: '/',
    scope: '/',
  },
  navigation: [
    { id: 'services', labelKey: 'nav_services' },
    { id: 'lab', labelKey: 'nav_lab' },
    { id: 'stack', labelKey: 'nav_stack' },
    { id: 'structure', labelKey: 'nav_structure' },
    { id: 'journal', labelKey: 'nav_journal' },
    { id: 'explore', labelKey: 'nav_explore' },
    { id: 'faq', labelKey: 'nav_faq' },
  ],
};
