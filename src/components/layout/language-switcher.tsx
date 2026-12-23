import { IconCheck, IconLanguage } from '@tabler/icons-react';
import { useLocation } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  type AppLocale,
  localeMeta,
  message,
  switchedPathname,
} from '@/lib/locale';

function withPrefix(value: string | undefined, prefix: '?' | '#') {
  if (!value) {
    return '';
  }
  return value.startsWith(prefix) ? value : `${prefix}${value}`;
}

/**
 * 语言切换的滚动记忆：切到另一语言后回到原页面原位置。
 * 存目标路径 + 滚动值，落地页首挂载时消费；hash 存在时不抢锚点定位。
 */
const LOCALE_SCROLL_KEY = 'xiaok-locale-switch-scroll';

function saveScrollFor(targetPath: string) {
  try {
    sessionStorage.setItem(
      LOCALE_SCROLL_KEY,
      JSON.stringify({ path: targetPath, y: window.scrollY })
    );
  } catch {
    // 存不了就算了，切换后回顶
  }
}

function restoreSavedScroll(pathname: string) {
  try {
    const raw = sessionStorage.getItem(LOCALE_SCROLL_KEY);
    sessionStorage.removeItem(LOCALE_SCROLL_KEY);
    if (!raw || window.location.hash) {
      return;
    }
    const saved = JSON.parse(raw) as { path?: string; y?: number };
    if (saved.path === pathname && typeof saved.y === 'number') {
      window.scrollTo(0, saved.y);
    }
  } catch {
    // 解析失败不折腾
  }
}

export function LanguageSwitcher({ locale }: { locale: AppLocale }) {
  const [ready, setReady] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setReady(true);
    restoreSavedScroll(location.pathname);
  }, [location.pathname]);

  const suffix = `${withPrefix(location.searchStr, '?')}${withPrefix(
    location.hash,
    '#'
  )}`;
  const activeLabel = message(localeMeta[locale].messageKey, locale);
  const controlLabel = `${message('language_label', locale)}: ${activeLabel}`;

  if (!ready) {
    return (
      <Button
        variant="icon"
        disabled
        className="disabled:cursor-wait"
        aria-label={controlLabel}
        title={controlLabel}
      >
        <IconLanguage aria-hidden="true" className="size-5" stroke={2.4} />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-slot="language-switcher-trigger"
        className={buttonVariants({
          variant: 'icon',
          className:
            'data-[popup-open]:translate-y-0 data-[popup-open]:shadow-none disabled:cursor-wait',
        })}
        aria-label={controlLabel}
        title={controlLabel}
      >
        <IconLanguage aria-hidden="true" className="size-5" stroke={2.4} />
      </DropdownMenuTrigger>
      <DropdownMenuContent aria-label={message('language_label', locale)}>
        {(['en', 'zh'] as const).map((option) => {
          const current = option === locale;
          return (
            <DropdownMenuLinkItem
              key={option}
              data-locale={option}
              href={`${switchedPathname(location.pathname, option)}${suffix}`}
              onClick={() =>
                saveScrollFor(switchedPathname(location.pathname, option))
              }
              aria-current={current ? 'page' : undefined}
            >
              <span className="w-7 text-xs font-black uppercase">
                {localeMeta[option].label}
              </span>
              <span>{message(localeMeta[option].messageKey, locale)}</span>
              {current && (
                <IconCheck
                  aria-hidden="true"
                  className="ml-auto size-4"
                  stroke={3}
                />
              )}
            </DropdownMenuLinkItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
