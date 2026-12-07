/**
 * 构建时注入的真实信息（见 vite.config.ts 的 define.__BUILD_INFO__）。
 * 全部来自 git 仓库与构建时刻，没有一处虚构。
 */
declare const __BUILD_INFO__: BuildInfo | undefined;

export type BuildInfo = {
  committedAt: string;
  commitCount: number;
  builtAt: string;
  siteBirth: string;
};

const fallback: BuildInfo = {
  committedAt: '',
  commitCount: 0,
  builtAt: '2026-12-07T00:00:00Z',
  siteBirth: '2026-12-07',
};

// vite define 直接内联对象字面量（见 vite.config.ts），无需再 JSON.parse。
export const buildInfo: BuildInfo =
  typeof __BUILD_INFO__ === 'undefined' ? fallback : __BUILD_INFO__;

const BEIJING = 'Asia/Shanghai';

/** ISO 时间换算成北京时间（我们只用北京时间）的年月日时分。 */
export function beijingParts(iso: string | Date): {
  y: number;
  m: number;
  d: number;
  hh: number;
  mm: number;
} {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: BEIJING,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date(iso));
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  const hh = get('hour') % 24; // 部分 ICU 会把午夜输出成 24
  return {
    y: get('year'),
    m: get('month'),
    d: get('day'),
    hh,
    mm: get('minute'),
  };
}

/** 北京时间的 YYYY-MM-DD，用于按「天」取模或比对日期。 */
export function beijingDateKey(iso: string | Date): string {
  const { y, m, d } = beijingParts(iso);
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** 自 siteBirth（含当天，按北京时间）到 now 的天数，最少 1 天。 */
export function daysSinceBirth(now: string | Date = buildInfo.builtAt): number {
  const diff =
    (Date.parse(`${beijingDateKey(now)}T00:00:00+08:00`) -
      Date.parse(`${buildInfo.siteBirth}T00:00:00+08:00`)) /
    86400000;
  return Math.max(1, diff + 1);
}
