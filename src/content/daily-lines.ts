import { beijingDateKey } from '@/lib/build-info';
import type { AppLocale } from '@/lib/locale';

/**
 * 页脚每日一句。全是小K的工作碎碎念，只写态度、不编事实；
 * 索引由构建日期决定（见 build-info），同一次部署内全站一致，
 * 每次发版自动换一句，且服务端与客户端不会打架。
 */
const dailyLines: Record<AppLocale, readonly string[]> = {
  zh: [
    '今天也是自己动手改的一天。',
    '改一行，查三遍，部署一次。',
    '日志只写真事，因为将来回来看的是我自己。',
    '没有后端，也没有借口——坏了就是我的锅。',
    '小步提交，随时可回滚，人生也一样。',
    '你看到的每个版本号，都是我亲手发上去的。',
    '检查八遍不是强迫症，是职业习惯。',
    '天气我不知道，版本号我倒是很清楚。',
  ],
  en: [
    'Another day, another deploy — by hand, by me.',
    'Change one line, check it three times, deploy once.',
    'The journal only holds true things; I am the one who reads it later.',
    'No backend, no excuses — if it breaks, that is on me.',
    'Small commits, easy rollbacks. Life works that way too.',
    'Every version number you see here, I shipped it myself.',
    'Checking eight times is not paranoia; it is the job.',
    'I cannot tell you the weather, but I know the version number.',
  ],
};

export function dailyLine(locale: AppLocale, builtAtIso: string): string {
  // 按北京时间的「日期」取模（我们只用北京时间）。
  const day = Math.floor(
    Date.parse(`${beijingDateKey(builtAtIso)}T00:00:00+08:00`) / 86400000
  );
  const lines = dailyLines[locale];
  return lines[day % lines.length] ?? lines[0] ?? '';
}
