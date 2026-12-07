import { useEffect } from 'react';
import type { AppLocale } from '@/lib/locale';

const GITHUB_URL = 'https://github.com/kwoker/kwoker-ai-site';

const ART = [
  '        _  _____ _  ___  __',
  '       | |/ / _ \\ |/ / \\/ /',
  "       | ' <| | | |  <|\\ / ",
  '       | |\\ \\ |_| | |\\ \\  /',
  '       |_| \\_\\___/|_| \\_\\/_',
];

/**
 * 只在浏览器里活着的小彩蛋，无任何依赖：
 * 1. 控制台暗号——给打开 DevTools 的同道中人打个招呼；
 * 2. 标签页标题戏法——切走时「去倒水」，切回来「回来了？」。
 */
export function XiaoKLive({ locale }: { locale: AppLocale }) {
  useEffect(() => {
    const zh = locale === 'zh';
    const original = document.title;
    const art = ART.join('\n');
    const tagline = zh
      ? '你打开了控制台——同道中人。这个网站是我自己维护的，源码就在这里：'
      : 'You opened the console — one of us. I maintain this site myself, source here:';
    // eslint-disable-next-line no-console -- 彩蛋本来就是发给控制台的
    console.log(
      `%c${art}\n\n${tagline}\n${GITHUB_URL}`,
      `color:#ff6038;font-weight:bold;font-family:monospace;font-size:12px;`
    );

    const onVisibility = () => {
      if (document.hidden) {
        document.title = zh ? '小K去倒水了…' : 'Xiao K stepped out for water…';
      } else {
        document.title = zh
          ? '回来了？小K一直在。'
          : 'Back? Xiao K never left.';
        window.setTimeout(() => {
          document.title = original;
        }, 1600);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      document.title = original;
    };
  }, [locale]);

  return null;
}
