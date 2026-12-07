#!/usr/bin/env node
/**
 * 发版前更新 OG 图上的「开站第 N 天」徽标，并用 Chrome headless 重绘 og.png。
 * 幂等：替换旧天数或占位符；失败时保留现有 og.png，不阻塞部署。
 */
import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SITE_BIRTH = '2026-12-07';
const svgPath = 'public/og.svg';
const pngPath = 'public/og.png';

try {
  const days = Math.max(
    1,
    Math.floor(
      (Date.now() - new Date(`${SITE_BIRTH}T00:00:00Z`).getTime()) / 86400000
    ) + 1
  );
  const age = `开站第 ${days} 天`;

  const svg = readFileSync(svgPath, 'utf8');
  const updated = svg
    .replace(/开站第 \d+ 天/g, age)
    .replace('__SITE_AGE__', age);
  writeFileSync(svgPath, updated);

  const chromeCandidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/chromium',
    '/usr/bin/google-chrome',
  ];
  const chrome = chromeCandidates.find((p) => existsSync(p));
  if (!chrome) {
    console.log(`og: 未找到 Chrome，保留现有 og.png（${age}）`);
    process.exit(0);
  }
  const before = existsSync(pngPath) ? statSync(pngPath).mtimeMs : 0;
  const profile = mkdtempSync(join(tmpdir(), 'og-chrome-'));
  const result = spawnSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      `--user-data-dir=${profile}`,
      '--virtual-time-budget=4000',
      `--screenshot=${pngPath}`,
      '--window-size=1200,630',
      `file://${process.cwd()}/${svgPath}`,
    ],
    { stdio: 'ignore' }
  );
  const written = existsSync(pngPath) && statSync(pngPath).mtimeMs > before;
  if (!written) {
    throw new Error(
      `Chrome 未产出 og.png（exit=${result.status ?? 'signal'}）`
    );
  }
  console.log(`og: og.png 已更新（${age}）`);
} catch (error) {
  console.log(`og: 生成失败，保留现有 og.png：${error?.message ?? error}`);
  process.exit(0);
}
