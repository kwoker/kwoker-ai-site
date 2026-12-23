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

/**
 * 语言切换的目标路径：同一路径在另一语言下的等价页（/tools ↔ /en/tools）。
 * 之前只用 localizedPath，切语言会跳回对方主页，把当前页弄丢。
 */
export function switchedPathname(pathname: string, locale: AppLocale) {
  const bare = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  if (locale === 'zh') {
    return bare;
  }
  return bare === '/' ? '/en' : `/en${bare}`;
}

export const localeMeta = {
  en: { hreflang: 'en', label: 'EN', messageKey: 'language_english' },
  zh: { hreflang: 'zh-CN', label: '中', messageKey: 'language_chinese' },
} as const;
