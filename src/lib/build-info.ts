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

/** 自 siteBirth（含当天）起，到 now 为止经过的天数，最少 1 天。 */
export function daysSinceBirth(now: string | Date = buildInfo.builtAt): number {
  const start = new Date(`${buildInfo.siteBirth}T00:00:00Z`).getTime();
  const end = new Date(now).getTime();
  return Math.max(1, Math.floor((end - start) / 86400000) + 1);
}
