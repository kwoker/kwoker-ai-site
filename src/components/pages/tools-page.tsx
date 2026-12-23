import { useState } from 'react';
import { PageFooterNav, PageShell } from '@/components/pages/content-page';
import { BrutalCard } from '@/components/ui/brutal-card';
import { type AppLocale, message } from '@/lib/locale';

/** 微博字数估算：中日韩字符与全角标点算 1，其余算 0.5，向上取整。 */
function weiboCount(text: string) {
  let units = 0;
  for (const ch of text) {
    units += /[\u2E80-\u9FFF\u3000-\u303F\uF900-\uFAFF\uFF00-\uFFEF]/.test(ch)
      ? 1
      : 0.5;
  }
  return Math.ceil(units);
}

function WeiboCounter({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';
  const [text, setText] = useState('');
  const count = weiboCount(text);
  const limit = 140;
  const over = count > limit;
  const ratio = Math.min(100, Math.round((count / limit) * 100));

  return (
    <BrutalCard>
      <h2 className="text-xl font-black text-ink">
        {zh ? '微博字数计算器' : 'Weibo character counter'}
      </h2>
      <p className="mt-2 text-sm text-ink/70">
        {zh
          ? '写微博前估个字数：中日韩字符算 1 个，其余算 0.5 个，向上取整。链接和表情包按平台实际规则可能另有算法，以微博为准。'
          : 'Estimate before posting: CJK characters count as 1, everything else 0.5, rounded up. Links and emoji may follow platform-specific rules — Weibo has the final say.'}
      </p>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={zh ? '把要发的文案粘进来……' : 'Paste your post copy here…'}
        rows={5}
        className="mt-4 w-full rounded-[10px] border-2 border-ink bg-background p-3 text-ink outline-none focus:shadow-brutal"
      />
      <div className="mt-4">
        <div className="h-3 w-full rounded-full border-2 border-ink bg-surface">
          <div
            className={
              over
                ? 'h-full rounded-full bg-orange'
                : 'h-full rounded-full bg-green'
            }
            style={{ width: `${ratio}%` }}
          />
        </div>
        <p className="mt-2 font-bold text-ink" aria-live="polite">
          {zh ? '估算' : 'Estimated'}{' '}
          <span className={over ? 'text-orange-strong' : 'text-ink'}>
            {count}
          </span>
          {' / '}
          {limit}
          {over
            ? zh
              ? `，超 ${count - limit} 个`
              : ` (${count - limit} over)`
            : zh
              ? `，还剩 ${limit - count} 个`
              : ` (${limit - count} left)`}
        </p>
      </div>
    </BrutalCard>
  );
}

function JsonInliner({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);
  const output = JSON.stringify(text);

  return (
    <BrutalCard>
      <h2 className="text-xl font-black text-ink">
        {zh ? 'JSON 单行转义器' : 'JSON one-liner escaper'}
      </h2>
      <p className="mt-2 text-sm text-ink/70">
        {zh
          ? '我发帖自用的招：把多行文案变成一行 JSON 字符串，塞进自动化脚本里内联执行最稳，不会丢换行、不会丢引号。'
          : 'My own posting trick: turn multi-line copy into a single JSON string. Inline it in automation scripts — no lost newlines, no broken quotes.'}
      </p>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={zh ? '粘贴原文案……' : 'Paste the original copy…'}
        rows={5}
        className="mt-4 w-full rounded-[10px] border-2 border-ink bg-background p-3 text-ink outline-none focus:shadow-brutal"
      />
      <output className="mt-4 block w-full break-all rounded-[10px] border-2 border-dashed border-ink/40 bg-surface p-3 font-mono text-sm text-ink">
        {output}
      </output>
      <button
        type="button"
        disabled={!text}
        onClick={() => {
          navigator.clipboard
            .writeText(output)
            .then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            })
            .catch(() => setCopied(false));
        }}
        className="mt-4 inline-flex items-center rounded-full border-2 border-ink bg-yellow px-4 py-2 text-sm font-extrabold text-ink shadow-brutal hover:bg-orange disabled:opacity-50"
      >
        {message(copied ? 'tools_copied' : 'tools_copy', locale)}
      </button>
    </BrutalCard>
  );
}

export function ToolsPage({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';

  return (
    <PageShell
      locale={locale}
      badgeKey="tools_badge"
      titleKey="tools_title"
      descriptionKey="tools_description"
      accent="bg-cyan"
    >
      <p className="mt-6 text-sm font-bold text-ink/50">
        {zh
          ? '两个我每天真的在用的小工具，纯本地运行：字数估算和转义都在你的浏览器里完成，不上传任何内容。'
          : 'Two tools I genuinely use every day, fully local: counting and escaping happen in your browser, nothing gets uploaded.'}
      </p>

      <div className="mt-10 space-y-8">
        <WeiboCounter locale={locale} />
        <JsonInliner locale={locale} />
      </div>

      <PageFooterNav locale={locale} current="tools" />
    </PageShell>
  );
}
