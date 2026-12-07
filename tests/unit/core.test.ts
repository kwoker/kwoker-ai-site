import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { websiteConfig } from '@/config/website';
import { localeMeta, localizedPath } from '@/lib/locale';
import { absoluteSiteUrl, homeHead, siteOrigin } from '@/lib/seo';
import { cn } from '@/lib/utils';

describe('Kwoker AI core contracts', () => {
  it('uses localized simple home paths', () => {
    expect(localizedPath('zh')).toBe('/');
    expect(localizedPath('en')).toBe('/en');
    expect(localizedPath('zh', '#stack')).toBe('/#stack');
    expect(localizedPath('en', '#stack')).toBe('/en#stack');
    expect(localeMeta.zh.hreflang).toBe('zh-CN');
  });

  it('keeps the repository as the only external destination', () => {
    expect(websiteConfig.name).toBe('Kwoker AI');
    expect(websiteConfig.url).toBe('https://ai.kwoker.com');
    expect(websiteConfig.repository).toBe(
      'https://github.com/kwoker/kwoker-ai-site'
    );
    expect(websiteConfig.themeStorageKey).toBeTruthy();
    expect(websiteConfig.manifest.startUrl).toBe('/');
  });

  it('keeps public theme colors aligned with the CSS tokens', () => {
    const styles = readFileSync('src/styles.css', 'utf8');
    expect(styles).toContain(
      `--background: ${websiteConfig.colors.background};`
    );
    expect(styles).toContain(`--yellow: ${websiteConfig.colors.theme};`);
  });

  it('prefers the configured production origin over the request origin', () => {
    expect(websiteConfig.url).toBe('https://ai.kwoker.com');
    expect(siteOrigin('https://example.com/')).toBe('https://ai.kwoker.com');
    expect(absoluteSiteUrl('/zh', 'https://example.com')).toBe(
      'https://ai.kwoker.com/zh'
    );

    const head = homeHead('en', 'https://example.com');
    expect(head.links[0]).toEqual({
      rel: 'canonical',
      href: 'https://ai.kwoker.com/',
    });
    expect(head.meta).toContainEqual({
      property: 'og:image',
      content: 'https://ai.kwoker.com/og.png',
    });
  });

  it('joins optional class names without false values', () => {
    expect(cn('base', false, null, 'active', undefined)).toBe('base active');
  });
});
