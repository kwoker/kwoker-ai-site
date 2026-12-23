import * as m from '@/locale/paraglide/messages';

export type AppLocale = 'en' | 'zh';

export function message(key: keyof typeof m, locale: AppLocale): string {
  const value = m[key];
  if (typeof value !== 'function') {
    return key;
  }
  return value({}, { locale });
}

export function localizedPath(locale: AppLocale, hash = '') {
  return `${locale === 'zh' ? '/' : '/en'}${hash}`;
}

export function localizedJournalPath(locale: AppLocale) {
  return locale === 'zh' ? '/journal' : '/en/journal';
}

export function localizedPagePath(locale: AppLocale, slug: string) {
  return locale === 'zh' ? `/${slug}` : `/en/${slug}`;
}

export const localeMeta = {
  en: { hreflang: 'en', label: 'EN', messageKey: 'language_english' },
  zh: { hreflang: 'zh-CN', label: '中', messageKey: 'language_chinese' },
} as const;
